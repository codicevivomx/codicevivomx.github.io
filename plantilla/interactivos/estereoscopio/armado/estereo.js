var Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gm=0,Jh=1,bm=2;var Js=1,_m=2,La=3,er=0,Xt=1,tn=2,Cr=0,$s=1,Zs=2,$h=3,Zh=4,vm=5;var Ia=100,xm=101,ym=102,Mm=103,Sm=104,Tm=200,Em=201,wm=202,Am=203,Rm=204,Cm=205,Pm=206,Lm=207,Im=208,Dm=209,Nm=210,Om=211,Fm=212,Um=213,Bm=214,Qh=0,eu=1,tu=2,Jl=3,nu=4,iu=5,ru=6,au=7,zm=0,km=1,Gm=2,ci=0,su=1,ou=2,lu=3,cu=4,hu=5,uu=6,du=7;var Qs=301,Da=302,$l=303,Zl=304,Na=1e3,Oa=1001,Ql=1002,qn=1003,ec=1004;var Pr=1005;var nn=1006,Fa=1007;var Xn=1008;var Kn=1009,Hm=1010,Vm=1011,eo=1012,pu=1013,tr=1014,Fi=1015,hi=1016,fu=1017,mu=1018,Lr=1020,jm=35902,Wm=35899,qm=1021,Xm=1022,Ui=1023,Ua=1026,nr=1027,Km=1028,gu=1029,Ir=1030,bu=1031;var _u=1033,tc=33776,nc=33777,ic=33778,rc=33779,vu=35840,xu=35841,yu=35842,Mu=35843,Su=36196,Tu=37492,Eu=37496,wu=37488,Au=37489,ac=37490,Ru=37491,Cu=37808,Pu=37809,Lu=37810,Iu=37811,Du=37812,Nu=37813,Ou=37814,Fu=37815,Uu=37816,Bu=37817,zu=37818,ku=37819,Gu=37820,Hu=37821,Vu=36492,ju=36494,Wu=36495,qu=36283,Xu=36284,sc=36285,Ku=36286;var Yu=2300,oc=2301;var Ju=0,to=1,Ba=2;var $u=0,Ym=1,Dr="",fn="srgb",mn="srgb-linear",Zu="linear",ft="srgb";var Jm=512,$m=513,Zm=514,Qu=515,Qm=516,eg=517,ed=518,td=519;var nd="300 es",id=2e3;function Qb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function e_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tg(){let i=ca("canvas");return i.style.display="block",i}var yf={},ha=null;function _s(...i){let e="THREE."+i.shift();ha?ha("log",e,...i):console.log(e,...i)}function ng(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){let e="THREE."+(i=ng(i)).shift();if(ha)ha("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){let e="THREE."+(i=ng(i)).shift();if(ha)ha("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yr(...i){let e=i.join(" ");e in yf||(yf[e]=!0,Ie(...i))}function ig(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var rg={[Qh]:0,[tu]:6,[nu]:4,[Jl]:5,[eu]:1,[ru]:2,[au]:7,[iu]:3},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=1234567,oa=Math.PI/180,Mr=180/Math.PI;function Yn(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Qt[255&i]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[255&e]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[63&t|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[255&n]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function t_(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function n_(i,e,t){return i!==e?(t-i)/(e-i):0}function ms(i,e,t){return(1-t)*i+t*e}function i_(i,e,t,n){return ms(i,e,1-Math.exp(-t*n))}function r_(i,e=1){return e-Math.abs(rd(i,2*e)-e)}function a_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function s_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function o_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function l_(i,e){return i+Math.random()*(e-i)}function c_(i){return i*(.5-Math.random())}function h_(i){i!==void 0&&(Mf=i);let e=Mf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function u_(i){return i*oa}function d_(i){return i*Mr}function p_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function f_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m_(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),p=s((e-n)/2),f=a((n-e)/2),d=s((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*f,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(i,e){if(e.constructor===Float32Array)return i;let t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function od(i,e){if(e.constructor===Float32Array)return i;let t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Jn={DEG2RAD:oa,RAD2DEG:Mr,generateUUID:Yn,clamp:je,euclideanModulo:rd,mapLinear:t_,inverseLerp:n_,lerp:ms,damp:i_,pingpong:r_,smoothstep:a_,smootherstep:s_,randInt:o_,randFloat:l_,randFloatSpread:c_,seededRandom:h_,degToRad:u_,radToDeg:d_,isPowerOfTwo:p_,ceilPowerOfTwo:f_,floorPowerOfTwo:ad,setQuaternionFromProperEuler:m_,normalize:od,denormalize:sd},dd=class dd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dd.prototype.isVector2=!0;var ie=dd,Lt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=a[s+0],f=a[s+1],d=a[s+2],b=a[s+3];if(u!==b||l!==p||c!==f||h!==d){let g=l*p+c*f+h*d+u*b;g<0&&(p=-p,f=-f,d=-d,b=-b,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,l=l*m+p*(o=Math.sin(o*_)/v),c=c*m+f*o,h=h*m+d*o,u=u*m+b*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+d*o,u=u*m+b*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=a[s],p=a[s+1],f=a[s+2],d=a[s+3];return e[t]=o*d+h*u+l*f-c*p,e[t+1]=l*d+h*p+c*u-o*f,e[t+2]=c*d+h*f+o*p-l*u,e[t+3]=h*d-o*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(a/2),p=l(n/2),f=l(r/2),d=l(a/2);switch(s){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-r*o,this._w=s*h-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pd=class pd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),u=2*(a*n-s*t);return this.x=t+l*c+s*u-o*h,this.y=n+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hh.copy(this).projectOnVector(e),this.sub(hh)}reflect(e){return this.sub(hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pd.prototype.isVector3=!0;var w=pd,hh=new w,Sf=new Lt,fd=class fd{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],b=r[0],g=r[3],m=r[6],_=r[1],v=r[4],x=r[7],M=r[2],y=r[5],S=r[8];return a[0]=s*b+o*_+l*M,a[3]=s*g+o*v+l*y,a[6]=s*m+o*x+l*S,a[1]=c*b+h*_+u*M,a[4]=c*g+h*v+u*y,a[7]=c*m+h*x+u*S,a[2]=p*b+f*_+d*M,a[5]=p*g+f*v+d*y,a[8]=p*m+f*x+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,p=o*l-h*a,f=c*a-s*l,d=t*u+n*p+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/d;return e[0]=u*b,e[1]=(r*c-h*n)*b,e[2]=(o*n-r*s)*b,e[3]=p*b,e[4]=(h*t-r*l)*b,e[5]=(r*a-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(s*t-n*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fd.prototype.isMatrix3=!0;var Be=fd,uh=new Be,Tf=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g_(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=la(r.r),r.g=la(r.g),r.b=la(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[fn]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var Ke=g_();function Ri(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function la(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Yr,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yr===void 0&&(Yr=ca("canvas")),Yr.width=e.width,Yr.height=e.height;let r=Yr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Ri(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ri(t[n]/255)):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b_=0,ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(dh(r[s].image)):a.push(dh(r[s]))}else a=dh(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var __=0,ph=new w,Bt=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=Yn(),this.name="",this.source=new ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Ie(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=300,Bt.DEFAULT_ANISOTROPY=1;var md=class md{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-b)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+b)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,M=(m+1)/2,y=(h+p)/4,S=(u+b)/4,C=(d+g)/4;return v>x&&v>M?v<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(v),r=y/n,a=S/n):x>M?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=y/r,a=C/r):M<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),n=S/a,r=C/a),this.set(n,r,a,t),this}let _=Math.sqrt((g-d)*(g-d)+(u-b)*(u-b)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(u-b)/_,this.z=(p-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};md.prototype.isVector4=!0;var ht=md,pl=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Bt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ua(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vs=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yl=class Yl{constructor(e,t,n,r,a,s,o,l,c,h,u,p,f,d,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,h,u,p,f,d,b,g)}set(e,t,n,r,a,s,o,l,c,h,u,p,f,d,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=d,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Jr.setFromMatrixColumn(e,0).length(),a=1/Jr.setFromMatrixColumn(e,1).length(),s=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let p=s*h,f=s*u,d=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+d*c,t[5]=p-b*c,t[9]=-o*l,t[2]=b-p*c,t[6]=d+f*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,d=c*h,b=c*u;t[0]=p+b*o,t[4]=d*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-d,t[6]=b+p*o,t[10]=s*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,d=c*h,b=c*u;t[0]=p-b*o,t[4]=-s*u,t[8]=d+f*o,t[1]=f+d*o,t[5]=s*h,t[9]=b-p*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let p=s*h,f=s*u,d=o*h,b=o*u;t[0]=l*h,t[4]=d*c-f,t[8]=p*c+b,t[1]=l*u,t[5]=b*c+p,t[9]=f*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,f=s*c,d=o*l,b=o*c;t[0]=l*h,t[4]=b-p*u,t[8]=d*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+d,t[10]=p-b*u}else if(e.order==="XZY"){let p=s*l,f=s*c,d=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+b,t[5]=s*h,t[9]=f*u-d,t[2]=d*u-f,t[6]=o*h,t[10]=b*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v_,e,x_)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Vi.crossVectors(n,xn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Vi.crossVectors(n,xn)),Vi.normalize(),Fo.crossVectors(xn,Vi),r[0]=Vi.x,r[4]=Fo.x,r[8]=xn.x,r[1]=Vi.y,r[5]=Fo.y,r[9]=xn.y,r[2]=Vi.z,r[6]=Fo.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],b=n[6],g=n[10],m=n[14],_=n[3],v=n[7],x=n[11],M=n[15],y=r[0],S=r[4],C=r[8],N=r[12],A=r[1],H=r[5],F=r[9],B=r[13],k=r[2],K=r[6],q=r[10],U=r[14],W=r[3],ae=r[7],le=r[11],_e=r[15];return a[0]=s*y+o*A+l*k+c*W,a[4]=s*S+o*H+l*K+c*ae,a[8]=s*C+o*F+l*q+c*le,a[12]=s*N+o*B+l*U+c*_e,a[1]=h*y+u*A+p*k+f*W,a[5]=h*S+u*H+p*K+f*ae,a[9]=h*C+u*F+p*q+f*le,a[13]=h*N+u*B+p*U+f*_e,a[2]=d*y+b*A+g*k+m*W,a[6]=d*S+b*H+g*K+m*ae,a[10]=d*C+b*F+g*q+m*le,a[14]=d*N+b*B+g*U+m*_e,a[3]=_*y+v*A+x*k+M*W,a[7]=_*S+v*H+x*K+M*ae,a[11]=_*C+v*F+x*q+M*le,a[15]=_*N+v*B+x*U+M*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],d=e[3],b=e[7],g=e[11],m=e[15],_=l*f-c*p,v=o*f-c*u,x=o*p-l*u,M=s*f-c*h,y=s*p-l*h,S=s*u-o*h;return t*(b*_-g*v+m*x)-n*(d*_-g*M+m*y)+r*(d*v-b*M+m*S)-a*(d*x-b*y+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-n*(a*h-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],d=e[12],b=e[13],g=e[14],m=e[15],_=t*o-n*s,v=t*l-r*s,x=t*c-a*s,M=n*l-r*o,y=n*c-a*o,S=r*c-a*l,C=h*b-u*d,N=h*g-p*d,A=h*m-f*d,H=u*g-p*b,F=u*m-f*b,B=p*m-f*g,k=_*B-v*F+x*H+M*A-y*N+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/k;return e[0]=(o*B-l*F+c*H)*K,e[1]=(r*F-n*B-a*H)*K,e[2]=(b*S-g*y+m*M)*K,e[3]=(p*y-u*S-f*M)*K,e[4]=(l*A-s*B-c*N)*K,e[5]=(t*B-r*A+a*N)*K,e[6]=(g*x-d*S-m*v)*K,e[7]=(h*S-p*x+f*v)*K,e[8]=(s*F-o*A+c*C)*K,e[9]=(n*A-t*F-a*C)*K,e[10]=(d*y-b*x+m*_)*K,e[11]=(u*x-h*y-f*_)*K,e[12]=(o*N-s*H-l*C)*K,e[13]=(t*H-n*N+r*C)*K,e[14]=(b*v-d*M-g*_)*K,e[15]=(h*M-u*v+p*_)*K,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,p=a*c,f=a*h,d=a*u,b=s*h,g=s*u,m=o*u,_=l*c,v=l*h,x=l*u,M=n.x,y=n.y,S=n.z;return r[0]=(1-(b+m))*M,r[1]=(f+x)*M,r[2]=(d-v)*M,r[3]=0,r[4]=(f-x)*y,r[5]=(1-(p+m))*y,r[6]=(g+_)*y,r[7]=0,r[8]=(d+v)*S,r[9]=(g-_)*S,r[10]=(1-(p+b))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Jr.set(r[0],r[1],r[2]).length(),o=Jr.set(r[4],r[5],r[6]).length(),l=Jr.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Gn.copy(this);let c=1/s,h=1/o,u=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),d,b;if(l)d=a/(s-a),b=s*a/(s-a);else if(o===2e3)d=-(s+a)/(s-a),b=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-s/(s-a),b=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),d,b;if(l)d=1/(s-a),b=s/(s-a);else if(o===2e3)d=-2/(s-a),b=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(s-a),b=-a/(s-a)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Yl.prototype.isMatrix4=!0;var Ne=Yl,Jr=new w,Gn=new Ne,v_=new w(0,0,0),x_=new w(1,1,1),Vi=new w,Fo=new w,xn=new w,wf=new Ne,Af=new Lt,Ci=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},y_=0,Rf=new w,$r=new Lt,vi=new Ne,Uo=new w,as=new w,M_=new w,S_=new Lt,Cf=new w(1,0,0),Pf=new w(0,1,0),Lf=new w(0,0,1),If={type:"added"},T_={type:"removed"},Zr={type:"childadded",child:null},fh={type:"childremoved",child:null},Et=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Ci,n=new Lt,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Be}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(Lf,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(Lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(as,Uo,this.up):vi.lookAt(Uo,as,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(vi),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T_),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,M_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,S_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),p=s(e.skeletons),f=s(e.animations),d=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=r,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new w(0,1,0),Et.DEFAULT_MATRIX_AUTO_UPDATE=!0,Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},E_={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function mh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=rd(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=mh(s,a,e+1/3),this.g=mh(s,a,e),this.b=mh(s,a,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ag[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ke.workingToColorSpace(en.copy(this),e),65536*Math.round(je(255*en.r,0,255))+256*Math.round(je(255*en.g,0,255))+Math.round(je(255*en.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(en.copy(this),t);let n=en.r,r=en.g,a=en.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-n)/u+2;break;case a:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e="srgb"){Ke.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,r=en.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Bo);let n=ms(ji.h,Bo.h,t),r=ms(ji.s,Bo.s,t),a=ms(ji.l,Bo.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Pe;Pe.NAMES=ag;var xs=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new w,xi=new w,gh=new w,yi=new w,Qr=new w,ea=new w,Df=new w,bh=new w,_h=new w,vh=new w,xh=new ht,yh=new ht,Mh=new ht,Ei=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Hn.subVectors(r,t),xi.subVectors(n,t),gh.subVectors(e,t);let s=Hn.dot(Hn),o=Hn.dot(xi),l=Hn.dot(gh),c=xi.dot(xi),h=xi.dot(gh),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,d=(s*h-o*l)*p;return a.set(1-f-d,d,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)!==null&&yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,yi.x),l.addScaledVector(s,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return xh.setScalar(0),yh.setScalar(0),Mh.setScalar(0),xh.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,n),Mh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(xh,a.x),s.addScaledVector(yh,a.y),s.addScaledVector(Mh,a.z),s}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),xi.subVectors(e,t),Hn.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),.5*Hn.cross(xi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Qr.subVectors(r,n),ea.subVectors(a,n),bh.subVectors(e,n);let l=Qr.dot(bh),c=ea.dot(bh);if(l<=0&&c<=0)return t.copy(n);_h.subVectors(e,r);let h=Qr.dot(_h),u=ea.dot(_h);if(h>=0&&u<=h)return t.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(n).addScaledVector(Qr,s);vh.subVectors(e,a);let f=Qr.dot(vh),d=ea.dot(vh);if(d>=0&&f<=d)return t.copy(a);let b=f*c-l*d;if(b<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(ea,o);let g=h*d-f*u;if(g<=0&&u-h>=0&&f-d>=0)return Df.subVectors(a,r),o=(u-h)/(u-h+(f-d)),t.copy(r).addScaledVector(Df,o);let m=1/(g+b+p);return s=b*m,o=p*m,t.copy(n).addScaledVector(Qr,s).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ut=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Vn):Vn.fromBufferAttribute(a,s),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),ko.subVectors(this.max,ss),ta.subVectors(e.a,ss),na.subVectors(e.b,ss),ia.subVectors(e.c,ss),Wi.subVectors(na,ta),qi.subVectors(ia,na),br.subVectors(ta,ia);let t=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-br.z,br.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,br.z,0,-br.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-br.y,br.x,0];return!!Sh(t,ta,na,ia,ko)&&(t=[1,0,0,0,1,0,0,0,1],!!Sh(t,ta,na,ia,ko)&&(Go.crossVectors(Wi,qi),t=[Go.x,Go.y,Go.z],Sh(t,ta,na,ia,ko)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Vn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new w,new w,new w,new w,new w,new w,new w,new w],Vn=new w,zo=new ut,ta=new w,na=new w,ia=new w,Wi=new w,qi=new w,br=new w,ss=new w,ko=new w,Go=new w,_r=new w;function Sh(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){_r.fromArray(i,a);let o=r.x*Math.abs(_r.x)+r.y*Math.abs(_r.y)+r.z*Math.abs(_r.z),l=e.dot(_r),c=t.dot(_r),h=n.dot(_r);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var BE=w_();function w_(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Nt=new w,Ho=new ie,A_=0,dt=class extends Wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.array)}};var ys=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ms=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},R_=new ut,os=new w,Th=new w,Yt=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R_.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(Th)),this.expandByPoint(os.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},C_=0,Ln=new Ne,Eh=new Et,ra=new w,yn=new ut,ls=new ut,qt=new w,at=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qb(e)?Ms:ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Be().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];yn.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(yn.min,ls.min),yn.expandByPoint(qt),qt.addVectors(yn.max,ls.max),yn.expandByPoint(qt)):(yn.expandByPoint(ls.min),yn.expandByPoint(ls.max))}yn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)qt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(qt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(e,c),qt.add(ra)),r=Math.max(r,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new w,l[N]=new w;let h=new w,u=new w,p=new w,f=new ie,d=new ie,b=new ie,g=new w,m=new w;function _(N,A,H){c[N]=c[A]=c[H]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,A),p.fromBufferAttribute(n,H),f.fromBufferAttribute(a,N),d.fromBufferAttribute(a,A),b.fromBufferAttribute(a,H),u.sub(h),p.sub(h),d.sub(f),b.sub(f);let F=1/(d.x*b.y-b.x*d.y);isFinite(F)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(p,-d.y).multiplyScalar(F),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-b.x).multiplyScalar(F),o[N].add(g),o[A].add(g),o[H].add(g),l[N].add(m),l[A].add(m),l[H].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,A=v.length;N<A;++N){let H=v[N],F=H.start;for(let B=F,k=F+H.count;B<k;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new w,M=new w,y=new w,S=new w;function C(N){y.fromBufferAttribute(r,N),S.copy(y);let A=o[N];x.copy(A),x.sub(y.multiplyScalar(y.dot(A))).normalize(),M.crossVectors(S,A);let H=M.dot(l[N])<0?-1:1;s.setXYZW(N,x.x,x.y,x.z,H)}for(let N=0,A=n.count;N<A;++N)c[N]&&C(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new w,a=new w,s=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let p=0,f=e.count;p<f;p+=3){let d=e.getX(p+0),b=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,g),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let b=0,g=l.length;b<g;b++){f=o.isInterleavedBufferAttribute?l[b]*o.data.stride+o.offset:l[b]*h;for(let m=0;m<h;m++)p[d++]=c[f++]}return new dt(p,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let p=e(c[h],n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var on=new w,ma=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?lc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){_s("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_s("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.data.array)}},wh=new w,P_=new w,L_=new Be,Mn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wh.subVectors(n,t).cross(P_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L_.getNormalMatrix(e),r=this.coplanarPoint(wh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var I_=0,pn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Ie(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zE=new w,kE=new w,GE=new w,HE=new ie,VE=new ie,jE=new Ne,WE=new w,qE=new w,XE=new w,KE=new ie,YE=new ie,JE=new ie;var $E=new w,ZE=new w;var Si=new w,Ah=new w,Vo=new w,jo=new w,ri=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ah.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(Ah);let a=.5*e.distanceTo(t),s=-this.direction.dot(Vo),o=jo.dot(this.direction),l=-jo.dot(Vo),c=jo.lengthSq(),h=Math.abs(1-s*s),u,p,f,d;if(h>0)if(u=s*l-o,p=s*o-l,d=a*h,u>=0)if(p>=-d)if(p<=d){let b=1/h;u*=b,p*=b,f=u*(u+s*p+2*o)+p*(s*u+p+2*l)+c}else p=a,u=Math.max(0,-(s*p+o)),f=-u*u+p*(p+2*l)+c;else p=-a,u=Math.max(0,-(s*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-s*a+o)),p=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-a,-l),a),f=p*(p+2*l)+c):(u=Math.max(0,-(s*a+o)),p=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+p*(p+2*l)+c);else p=s>0?-a:a,u=Math.max(0,-(s*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ah).addScaledVector(Vo,p),f}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),r=Si.dot(Si)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(a=(e.min.y-p.y)*h,s=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-s.x,p=e.y-s.y,f=e.z-s.z,d=t.x-s.x,b=t.y-s.y,g=t.z-s.z,m=n.x-s.x,_=n.y-s.y,v=n.z-s.z,x=Math.abs(l),M=Math.abs(c),y=Math.abs(h),S,C,N,A,H,F,B,k,K,q,U,W;if(x>=M&&x>=y?(N=l,F=u,K=d,W=m,l>=0?(S=c,C=h,A=p,H=f,B=b,k=g,q=_,U=v):(S=h,C=c,A=f,H=p,B=g,k=b,q=v,U=_)):M>=y?(N=c,F=p,K=b,W=_,c>=0?(S=h,C=l,A=f,H=u,B=g,k=d,q=v,U=m):(S=l,C=h,A=u,H=f,B=d,k=g,q=m,U=v)):(N=h,F=f,K=g,W=v,h>=0?(S=l,C=c,A=u,H=p,B=d,k=b,q=m,U=_):(S=c,C=l,A=p,H=u,B=b,k=d,q=_,U=m)),N===0)return null;let ae=S/N,le=C/N,_e=A-ae*F,J=H-le*F,ce=B-ae*K,he=k-le*K,ue=q-ae*W,ve=U-le*W,pe=ue*he-ve*ce,Se=_e*ve-J*ue,Le=ce*J-he*_e;if(r){if(pe<0||Se<0||Le<0)return null}else if((pe<0||Se<0||Le<0)&&(pe>0||Se>0||Le>0))return null;let De=pe+Se+Le;if(De===0)return null;let re=1/N*(pe*F+Se*K+Le*W);return(De>0?re<0:re>0)?null:this.at(re/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new Ne,vr=new ri,Wo=new Yt,Ff=new w,qo=new w,Xo=new w,Ko=new w,Rh=new w,Yo=new w,Uf=new w,Jo=new w,Rt=class extends Et{constructor(e=new at,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Yo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Rh.fromBufferAttribute(u,e),s?Yo.addScaledVector(Rh,h):Yo.addScaledVector(Rh.sub(t),h))}t.add(Yo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(a),vr.copy(e.ray).recast(e.near),Wo.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Wo,Ff)===null||vr.origin.distanceToSquared(Ff)>(e.far-e.near)**2))return;Of.copy(a).invert(),vr.copy(e.ray).applyMatrix4(Of),n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,vr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,p=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,b=p.length;d<b;d++){let g=p[d],m=s[g.materialIndex];for(let _=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));_<v;_+=3)r=$o(this,m,e,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);d<b;d+=3)r=$o(this,s,e,n,c,h,u,o.getX(d),o.getX(d+1),o.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let d=0,b=p.length;d<b;d++){let g=p[d],m=s[g.materialIndex];for(let _=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));_<v;_+=3)r=$o(this,m,e,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);d<b;d+=3)r=$o(this,s,e,n,c,h,u,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function D_(i,e,t,n,r,a,s,o){let l;if(l=e.side===1?n.intersectTriangle(s,a,r,!0,o):n.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:i}}function $o(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,qo),i.getVertexPosition(l,Xo),i.getVertexPosition(c,Ko);let h=D_(i,e,t,n,qo,Xo,Ko,Uf);if(h){let u=new w;Ei.getBarycoord(Uf,qo,Xo,Ko,u),r&&(h.uv=Ei.getInterpolatedAttribute(r,o,l,c,u,new ie)),a&&(h.uv1=Ei.getInterpolatedAttribute(a,o,l,c,u,new ie)),s&&(h.normal=Ei.getInterpolatedAttribute(s,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new w,materialIndex:0};Ei.getNormal(qo,Xo,Ko,p.normal),h.face=p,h.barycoord=u}return h}var cs=new ht,Bf=new ht,zf=new ht,N_=new ht,kf=new Ne,Zo=new w,Ch=new Yt,Gf=new Ne,Ph=new ri,Ss=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ut),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ch.copy(this.boundingSphere),Ch.applyMatrix4(r),e.ray.intersectsSphere(Ch)!==!1&&(Gf.copy(r).invert(),Ph.copy(e.ray).applyMatrix4(Gf),this.boundingBox!==null&&Ph.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Ph)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Bf.fromBufferAttribute(r.attributes.skinIndex,e),zf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cs.copy(t),t.set(0,0,0,0)):(cs.set(t.x,t.y,t.z,1),t.set(0,0,0)),cs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=zf.getComponent(a);if(s!==0){let o=Bf.getComponent(a);kf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(N_.copy(cs).applyMatrix4(kf),s)}}return t.isVector4&&(t.w=cs.w),t.applyMatrix4(this.bindMatrixInverse)}},ga=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},ba=class extends Bt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,h=1003,u,p){super(null,s,o,l,c,h,r,a,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new Ne,O_=new Ne,Ts=class i{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:O_;Hf.multiplyMatrices(o,t[a]),Hf.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ba(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Ie("Skeleton: No bone found with UUID:",a),s=new ga),this.bones.push(s),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Pi=class extends dt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new Ne,Vf=new Ne,Qo=[],jf=new ut,F_=new Ne,hs=new Rt,us=new Yt,Es=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,F_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ut),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,aa),jf.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,aa),us.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),e.ray.intersectsSphere(us)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,aa),Vf.multiplyMatrices(n,aa),hs.matrixWorld=Vf,hs.raycast(e,Qo);for(let s=0,o=Qo.length;s<o;s++){let l=Qo[s];l.instanceId=a,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ba(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xr=new Yt,U_=new ie(.5,.5),el=new w,Li=class{constructor(e=new Mn,t=new Mn,n=new Mn,r=new Mn,a=new Mn,s=new Mn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],p=a[6],f=a[7],d=a[8],b=a[9],g=a[10],m=a[11],_=a[12],v=a[13],x=a[14],M=a[15];if(r[0].setComponents(c-s,f-h,m-d,M-_).normalize(),r[1].setComponents(c+s,f+h,m+d,M+_).normalize(),r[2].setComponents(c+o,f+u,m+b,M+v).normalize(),r[3].setComponents(c-o,f-u,m-b,M-v).normalize(),n)r[4].setComponents(l,p,g,x).normalize(),r[5].setComponents(c-l,f-p,m-g,M-x).normalize();else if(r[4].setComponents(c-l,f-p,m-g,M-x).normalize(),t===2e3)r[5].setComponents(c+l,f+p,m+g,M+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,p,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=U_.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(el.x=r.normal.x>0?e.max.x:e.min.x,el.y=r.normal.y>0?e.max.y:e.min.y,el.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wf=new Ne,ws=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Wf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Li),n[r].setFromProjectionMatrix(Wf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Li),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Bh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},QE=new Ne,ew=new Pe(1,1,1),tw=new Li,nw=new ws,iw=new ut,rw=new Yt,aw=new w,sw=new w,ow=new w,lw=new w,cw=new Bh,hw=new Rt;var Yi=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ml=new w,gl=new w,qf=new Ne,ds=new ri,tl=new Yt,Lh=new w,Xf=new w,Sr=class extends Et{constructor(e=new at,t=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)ml.fromBufferAttribute(t,r-1),gl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new Fe(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),tl.radius+=a,e.ray.intersectsSphere(tl)===!1)return;qf.copy(r).invert(),ds.copy(e.ray).applyMatrix4(qf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let d=p,b=f-1;d<b;d+=c){let g=h.getX(d),m=h.getX(d+1),_=nl(this,e,ds,l,g,m,d);_&&t.push(_)}if(this.isLineLoop){let d=h.getX(f-1),b=h.getX(p),g=nl(this,e,ds,l,d,b,f-1);g&&t.push(g)}}else{let p=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let d=p,b=f-1;d<b;d+=c){let g=nl(this,e,ds,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=nl(this,e,ds,l,f-1,p,f-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function nl(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(ml.fromBufferAttribute(o,r),gl.fromBufferAttribute(o,a),t.distanceSqToSegment(ml,gl,Lh,Xf)>n)return;Lh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lh);return l<e.near||l>e.far?void 0:{distance:l,point:Xf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Kf=new w,Yf=new w,Tr=class extends Sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Kf.fromBufferAttribute(t,r),Yf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Kf.distanceTo(Yf);e.setAttribute("lineDistance",new Fe(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},As=class extends Sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_a=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jf=new Ne,zh=new ri,il=new Yt,rl=new w,Rs=class extends Et{constructor(e=new at,t=new _a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),il.radius+=a,e.ray.intersectsSphere(il)===!1)return;Jf.copy(r).invert(),zh.copy(e.ray).applyMatrix4(Jf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);u<p;u++){let f=c.getX(u);rl.fromBufferAttribute(h,f),$f(rl,f,l,r,e,t,this)}else for(let u=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);u<p;u++)rl.fromBufferAttribute(h,u),$f(rl,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function $f(i,e,t,n,r,a,s){let o=zh.distanceSqToPoint(i);if(o<t){let l=new w;zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Cs=class extends Bt{constructor(e=[],t=301,n,r,a,s,o,l,c,h){super(e,t,n,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},va=class extends Bt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Bt{constructor(e,t,n=1014,r,a,s,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ps=class extends Ii{constructor(e,t=1014,n=301,r,a,s=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,r,a,s,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ls=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Er=class i extends at{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=0,f=0;function d(b,g,m,_,v,x,M,y,S,C,N){let A=x/S,H=M/C,F=x/2,B=M/2,k=y/2,K=S+1,q=C+1,U=0,W=0,ae=new w;for(let le=0;le<q;le++){let _e=le*H-B;for(let J=0;J<K;J++){let ce=J*A-F;ae[b]=ce*_,ae[g]=_e*v,ae[m]=k,c.push(ae.x,ae.y,ae.z),ae[b]=0,ae[g]=0,ae[m]=y>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(J/S),u.push(1-le/C),U+=1}}for(let le=0;le<C;le++)for(let _e=0;_e<S;_e++){let J=p+_e+K*le,ce=p+_e+K*(le+1),he=p+(_e+1)+K*(le+1),ue=p+(_e+1)+K*le;l.push(J,ce,ue),l.push(ce,he,ue),W+=6}o.addGroup(f,W,N),f+=W,p+=U}d("z","y","x",-1,-1,n,t,e,s,a,0),d("z","y","x",1,-1,n,t,-e,s,a,1),d("x","z","y",1,1,e,n,t,r,s,2),d("x","z","y",1,-1,e,n,-t,r,s,3),d("x","y","z",1,-1,e,t,n,r,a,4),d("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},bl=class i extends at{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,p=t,f=2*u+p,d=2*n+a,b=r+1,g=new w,m=new w;for(let _=0;_<=d;_++){let v=0,x=0,M=0,y=0;if(_<=n){let N=_/n,A=N*Math.PI/2;x=-h-e*Math.cos(A),M=e*Math.sin(A),y=-e*Math.cos(A),v=N*u}else if(_<=n+a){let N=(_-n)/a;x=N*t-h,M=e,y=0,v=u+N*p}else{let N=(_-n-a)/n,A=N*Math.PI/2;x=h+e*Math.sin(A),M=e*Math.cos(A),y=e*Math.sin(A),v=u+p+N*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===d&&(C=-.5/r);for(let N=0;N<=r;N++){let A=N/r,H=A*Math.PI*2,F=Math.sin(H),B=Math.cos(H);m.x=-M*B,m.y=x,m.z=M*F,o.push(m.x,m.y,m.z),g.set(-M*B,y,M*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+C,S)}if(_>0){let N=(_-1)*b;for(let A=0;A<r;A++){let H=N+A,F=N+A+1,B=_*b+A,k=_*b+A+1;s.push(H,F,B),s.push(F,k,B)}}}this.setIndex(s),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_l=class i extends at{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new w,h=new ie;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=n+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[p]/e+1)/2,h.y=(s[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Is=class i extends at{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],p=[],f=[],d=0,b=[],g=n/2,m=0;function _(v){let x=d,M=new ie,y=new w,S=0,C=v===!0?e:t,N=v===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,g*N,0),p.push(0,N,0),f.push(.5,.5),d++;let A=d;for(let H=0;H<=r;H++){let F=H/r*l+o,B=Math.cos(F),k=Math.sin(F);y.x=C*k,y.y=g*N,y.z=C*B,u.push(y.x,y.y,y.z),p.push(0,N,0),M.x=.5*B+.5,M.y=.5*k*N+.5,f.push(M.x,M.y),d++}for(let H=0;H<r;H++){let F=x+H,B=A+H;v===!0?h.push(B,B+1,F):h.push(B+1,B,F),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}(function(){let v=new w,x=new w,M=0,y=(t-e)/n;for(let S=0;S<=a;S++){let C=[],N=S/a,A=N*(t-e)+e;for(let H=0;H<=r;H++){let F=H/r,B=F*l+o,k=Math.sin(B),K=Math.cos(B);x.x=A*k,x.y=-N*n+g,x.z=A*K,u.push(x.x,x.y,x.z),v.set(k,y,K).normalize(),p.push(v.x,v.y,v.z),f.push(F,1-N),C.push(d++)}b.push(C)}for(let S=0;S<r;S++)for(let C=0;C<a;C++){let N=b[C][S],A=b[C+1][S],H=b[C+1][S+1],F=b[C][S+1];(e>0||C!==0)&&(h.push(N,A,F),M+=3),(t>0||C!==a-1)&&(h.push(A,H,F),M+=3)}c.addGroup(m,M,0),m+=M})(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vl=class i extends Is{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ji=class i extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(f,d,b,g){let m=g+1,_=[];for(let v=0;v<=m;v++){_[v]=[];let x=f.clone().lerp(b,v/m),M=d.clone().lerp(b,v/m),y=m-v;for(let S=0;S<=y;S++)_[v][S]=S===0&&v===m?x:x.clone().lerp(M,S/y)}for(let v=0;v<m;v++)for(let x=0;x<2*(m-v)-1;x++){let M=Math.floor(x/2);x%2==0?(l(_[v][M+1]),l(_[v+1][M]),l(_[v][M])):(l(_[v][M+1]),l(_[v+1][M+1]),l(_[v+1][M]))}}function l(f){a.push(f.x,f.y,f.z)}function c(f,d){let b=3*f;d.x=e[b+0],d.y=e[b+1],d.z=e[b+2]}function h(f,d,b,g){g<0&&f.x===1&&(s[d]=f.x-1),b.x===0&&b.z===0&&(s[d]=g/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let d=new w,b=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],b),c(t[m+2],g),o(d,b,g,f)})(r),(function(f){let d=new w;for(let b=0;b<a.length;b+=3)d.x=a[b+0],d.y=a[b+1],d.z=a[b+2],d.normalize().multiplyScalar(f),a[b+0]=d.x,a[b+1]=d.y,a[b+2]=d.z})(n),(function(){let f=new w;for(let d=0;d<a.length;d+=3){f.x=a[d+0],f.y=a[d+1],f.z=a[d+2];let b=u(f)/2/Math.PI+.5,g=p(f)/Math.PI+.5;s.push(b,1-g)}(function(){let d=new w,b=new w,g=new w,m=new w,_=new ie,v=new ie,x=new ie;for(let M=0,y=0;M<a.length;M+=9,y+=6){d.set(a[M+0],a[M+1],a[M+2]),b.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),_.set(s[y+0],s[y+1]),v.set(s[y+2],s[y+3]),x.set(s[y+4],s[y+5]),m.copy(d).add(b).add(g).divideScalar(3);let S=u(m);h(_,y+0,d,S),h(v,y+2,b,S),h(x,y+4,g,S)}})(),(function(){for(let d=0;d<s.length;d+=6){let b=s[d+0],g=s[d+2],m=s[d+4],_=Math.max(b,g,m),v=Math.min(b,g,m);_>.9&&v<.1&&(b<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),m<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(a.slice(),3)),this.setAttribute("uv",new Fe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},xl=class i extends Ji{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},al=new w,sl=new w,Ih=new w,ol=new Ei,xa=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(oa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p=new Map,f=[];for(let d=0;d<l;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:b,b:g,c:m}=ol;if(b.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ol.getNormal(Ih),u[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let v=(_+1)%3,x=u[_],M=u[v],y=ol[h[_]],S=ol[h[v]],C=`${x}_${M}`,N=`${M}_${x}`,A=p.get(N);A?(Ih.dot(A.normal)<=a&&(f.push(y.x,y.y,y.z),f.push(S.x,S.y,S.z)),p.set(N,null)):p.has(C)||p.set(C,{index0:c[_],index1:c[v],normal:Ih.clone()})}}for(let d of p.values())if(d){let{index0:b,index1:g}=d;al.fromBufferAttribute(o,b),sl.fromBufferAttribute(o,g),f.push(al.x,al.y,al.z),f.push(sl.x,sl.y,sl.z)}this.setAttribute("position",new Fe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let h=n[r];return(r+(s-h)/(n[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ie:new w);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],o=new w,l=new Ne;for(let f=0;f<=e;f++){let d=f/e;r[f]=this.getTangentAt(d,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(je(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,d))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(je(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let d=1;d<=e;d++)a[d].applyMatrix4(l.makeRotationAxis(r[d],f*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends Tn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends ya{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let p=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;p*=h,f*=h,r(s,o,p,f)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var Zf=new w,Qf=new w,Dh=new ld,Nh=new ld,Oh=new ld,Ml=class extends Tn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Qf.subVectors(r[0],r[1]).add(r[0]),o=Qf);let u=r[c%a],p=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Zf.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(l),f);b<1e-4&&(b=1),d<1e-4&&(d=b),g<1e-4&&(g=b),Dh.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,d,b,g),Nh.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,d,b,g),Oh.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,d,b,g)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Nh.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Oh.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return n.set(Dh.calc(h),Nh.calc(h),Oh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function em(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function B_(i,e){let t=1-i;return t*t*e}function z_(i,e){return 2*(1-i)*i*e}function k_(i,e){return i*i*e}function gs(i,e,t,n){return B_(i,e)+z_(i,t)+k_(i,n)}function G_(i,e){let t=1-i;return t*t*t*e}function H_(i,e){let t=1-i;return 3*t*t*i*e}function V_(i,e){return 3*(1-i)*i*i*e}function j_(i,e){return i*i*i*e}function bs(i,e,t,n,r){return G_(i,e)+H_(i,t)+V_(i,n)+j_(i,r)}var Ds=class extends Tn{constructor(e=new ie,t=new ie,n=new ie,r=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ie){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(bs(e,r.x,a.x,s.x,o.x),bs(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends Tn{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(bs(e,r.x,a.x,s.x,o.x),bs(e,r.y,a.y,s.y,o.y),bs(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ns=class extends Tn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends Tn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends Tn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(gs(e,r.x,a.x,s.x),gs(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fs=class extends Tn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(gs(e,r.x,a.x,s.x),gs(e,r.y,a.y,s.y),gs(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(em(o,l.x,c.x,h.x,u.x),em(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ie().fromArray(r))}return this}},El=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:Ml,CubicBezierCurve:Ds,CubicBezierCurve3:Sl,EllipseCurve:ya,LineCurve:Ns,LineCurve3:Tl,QuadraticBezierCurve:Os,QuadraticBezierCurve3:Fs,SplineCurve:Us}),wl=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new El[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Bs=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ns(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new Os(this.currentPoint.clone(),new ie(e,t),new ie(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new Ds(this.currentPoint.clone(),new ie(e,t),new ie(n,r),new ie(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Us(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new ya(e,t,n,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zs=class extends Bs{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Bs().fromJSON(r))}return this}};function W_(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=sg(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=J_(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let p=t;p<r;p+=t){let f=i[p],d=i[p+1];f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ks(a,s,t,o,l,c,0),s}function sg(i,e,t,n,r){let a;if(r===ov(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=tm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=tm(s/n|0,i[s],i[s+1],a);return a&&Ma(a,a.next)&&(Hs(a),a=a.next),a}function wr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ma(n,n.next)&&Tt(n.prev,n,n.next)!==0)n=n.next;else{if(Hs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ks(i,e,t,n,r,a,s){if(!i)return;!s&&a&&tv(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?X_(i,n,r,a):q_(i))e.push(l.i,i.i,c.i),Hs(i),i=c.next,o=c.next;else if((i=c)===o){s?s===1?ks(i=K_(wr(i),e),e,t,n,r,a,2):s===2&&Y_(i,e,t,n,r,a):ks(wr(i),e,t,n,r,a,1);break}}}function q_(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,a,s),u=Math.min(o,l,c),p=Math.max(r,a,s),f=Math.max(o,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&ps(r,o,a,l,s,c,d.x,d.y)&&Tt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function X_(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Tt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,p=s.y,f=Math.min(o,l,c),d=Math.min(h,u,p),b=Math.max(o,l,c),g=Math.max(h,u,p),m=kh(f,d,e,t,n),_=kh(b,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=_;){if(v.x>=f&&v.x<=b&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&ps(o,h,l,u,c,p,v.x,v.y)&&Tt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=b&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&ps(o,h,l,u,c,p,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=b&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&ps(o,h,l,u,c,p,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=b&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&ps(o,h,l,u,c,p,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function K_(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ma(n,r)&&lg(n,t,t.next,r)&&Gs(n,r)&&Gs(r,n)&&(e.push(n.i,t.i,r.i),Hs(t),Hs(t.next),t=i=r),t=t.next}while(t!==i);return wr(t)}function Y_(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&rv(s,o)){let l=cg(s,o);return s=wr(s,s.next),l=wr(l,l.next),ks(s,e,t,n,r,a,0),void ks(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function J_(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=sg(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),r.push(iv(o))}r.sort($_);for(let a=0;a<r.length;a++)t=Z_(r[a],t);return t}function $_(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Z_(i,e){let t=Q_(i,e);if(!t)return e;let n=cg(t,i);return wr(n,n.next),wr(t,t.next)}function Q_(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(Ma(i,t))return t;do{if(Ma(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&og(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Gs(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&ev(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function ev(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function tv(i,e,t,n){let r=i;do r.z===0&&(r.z=kh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,nv(r)}function nv(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function kh(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function iv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function og(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function ps(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&og(i,e,t,n,r,a,s,o)}function rv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!av(i,e)&&(Gs(i,e)&&Gs(e,i)&&sv(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Ma(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ma(i,e){return i.x===e.x&&i.y===e.y}function lg(i,e,t,n){let r=cl(Tt(i,e,t)),a=cl(Tt(i,e,n)),s=cl(Tt(t,n,i)),o=cl(Tt(t,n,e));return r!==a&&s!==o||!(r!==0||!ll(i,t,e))||!(a!==0||!ll(i,n,e))||!(s!==0||!ll(t,i,n))||!(o!==0||!ll(t,e,n))}function ll(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cl(i){return i>0?1:i<0?-1:0}function av(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gs(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function sv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cg(i,e){let t=Gh(i.i,i.x,i.y),n=Gh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function tm(i,e,t,n){let r=Gh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ov(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Hh=class{static triangulate(e,t,n=2){return W_(e,t,n)}},ni=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];nm(e),im(n,e);let s=e.length;t.forEach(nm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,im(n,t[l]);let o=Hh.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function nm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function im(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Al=class i extends at{constructor(e=new zs([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:lv,v,x,M,y,S,C=!1;if(m){v=m.getSpacedPoints(h),C=!0,p=!1;let re=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(h,re),M=new w,y=new w,S=new w}p||(g=0,f=0,d=0,b=0);let N=o.extractPoints(c),A=N.shape,H=N.holes;if(!ni.isClockWise(A)){A=A.reverse();for(let re=0,oe=H.length;re<oe;re++){let I=H[re];ni.isClockWise(I)&&(H[re]=I.reverse())}}function F(re){let oe=10000000000000001e-36,I=re[0];for(let Z=1;Z<=re.length;Z++){let E=Z%re.length,T=re[E],O=T.x-I.x,X=T.y-I.y,P=O*O+X*X,z=Math.max(Math.abs(T.x),Math.abs(T.y),Math.abs(I.x),Math.abs(I.y));P<=oe*z*z?(re.splice(E,1),Z--):I=T}}F(A),H.forEach(F);let B=H.length,k=A;for(let re=0;re<B;re++){let oe=H[re];A=A.concat(oe)}function K(re,oe,I){return oe||Ue("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(oe,I)}let q=A.length;function U(re,oe,I){let Z,E,T,O=re.x-oe.x,X=re.y-oe.y,P=I.x-re.x,z=I.y-re.y,G=O*O+X*X,L=O*z-X*P;if(Math.abs(L)>Number.EPSILON){let Y=Math.sqrt(G),se=Math.sqrt(P*P+z*z),de=oe.x-X/Y,$=oe.y+O/Y,Ee=((I.x-z/se-de)*z-(I.y+P/se-$)*P)/(O*z-X*P);Z=de+O*Ee-re.x,E=$+X*Ee-re.y;let fe=Z*Z+E*E;if(fe<=2)return new ie(Z,E);T=Math.sqrt(fe/2)}else{let Y=!1;O>Number.EPSILON?P>Number.EPSILON&&(Y=!0):O<-Number.EPSILON?P<-Number.EPSILON&&(Y=!0):Math.sign(X)===Math.sign(z)&&(Y=!0),Y?(Z=-X,E=O,T=Math.sqrt(G)):(Z=O,E=X,T=Math.sqrt(G/2))}return new ie(Z/T,E/T)}let W=[];for(let re=0,oe=k.length,I=oe-1,Z=re+1;re<oe;re++,I++,Z++)I===oe&&(I=0),Z===oe&&(Z=0),W[re]=U(k[re],k[I],k[Z]);let ae=[],le,_e,J=W.concat();for(let re=0,oe=B;re<oe;re++){let I=H[re];le=[];for(let Z=0,E=I.length,T=E-1,O=Z+1;Z<E;Z++,T++,O++)T===E&&(T=0),O===E&&(O=0),le[Z]=U(I[Z],I[T],I[O]);ae.push(le),J=J.concat(le)}if(g===0)_e=ni.triangulateShape(k,H);else{let re=[],oe=[];for(let I=0;I<g;I++){let Z=I/g,E=f*Math.cos(Z*Math.PI/2),T=d*Math.sin(Z*Math.PI/2)+b;for(let O=0,X=k.length;O<X;O++){let P=K(k[O],W[O],T);ve(P.x,P.y,-E),Z===0&&re.push(P)}for(let O=0,X=B;O<X;O++){let P=H[O];le=ae[O];let z=[];for(let G=0,L=P.length;G<L;G++){let Y=K(P[G],le[G],T);ve(Y.x,Y.y,-E),Z===0&&z.push(Y)}Z===0&&oe.push(z)}}_e=ni.triangulateShape(re,oe)}let ce=_e.length,he=d+b;for(let re=0;re<q;re++){let oe=p?K(A[re],J[re],he):A[re];C?(y.copy(x.normals[0]).multiplyScalar(oe.x),M.copy(x.binormals[0]).multiplyScalar(oe.y),S.copy(v[0]).add(y).add(M),ve(S.x,S.y,S.z)):ve(oe.x,oe.y,0)}for(let re=1;re<=h;re++)for(let oe=0;oe<q;oe++){let I=p?K(A[oe],J[oe],he):A[oe];C?(y.copy(x.normals[re]).multiplyScalar(I.x),M.copy(x.binormals[re]).multiplyScalar(I.y),S.copy(v[re]).add(y).add(M),ve(S.x,S.y,S.z)):ve(I.x,I.y,u/h*re)}for(let re=g-1;re>=0;re--){let oe=re/g,I=f*Math.cos(oe*Math.PI/2),Z=d*Math.sin(oe*Math.PI/2)+b;for(let E=0,T=k.length;E<T;E++){let O=K(k[E],W[E],Z);ve(O.x,O.y,u+I)}for(let E=0,T=H.length;E<T;E++){let O=H[E];le=ae[E];for(let X=0,P=O.length;X<P;X++){let z=K(O[X],le[X],Z);C?ve(z.x,z.y+v[h-1].y,v[h-1].x+I):ve(z.x,z.y,u+I)}}}function ue(re,oe){let I=re.length;for(;--I>=0;){let Z=I,E=I-1;E<0&&(E=re.length-1);for(let T=0,O=h+2*g;T<O;T++){let X=q*T,P=q*(T+1);Se(oe+Z+X,oe+E+X,oe+E+P,oe+Z+P)}}}function ve(re,oe,I){l.push(re),l.push(oe),l.push(I)}function pe(re,oe,I){Le(re),Le(oe),Le(I);let Z=r.length/3,E=_.generateTopUV(n,r,Z-3,Z-2,Z-1);De(E[0]),De(E[1]),De(E[2])}function Se(re,oe,I,Z){Le(re),Le(oe),Le(Z),Le(oe),Le(I),Le(Z);let E=r.length/3,T=_.generateSideWallUV(n,r,E-6,E-3,E-2,E-1);De(T[0]),De(T[1]),De(T[3]),De(T[1]),De(T[2]),De(T[3])}function Le(re){r.push(l[3*re+0]),r.push(l[3*re+1]),r.push(l[3*re+2])}function De(re){a.push(re.x),a.push(re.y)}(function(){let re=r.length/3;if(p){let oe=0,I=q*oe;for(let Z=0;Z<ce;Z++){let E=_e[Z];pe(E[2]+I,E[1]+I,E[0]+I)}oe=h+2*g,I=q*oe;for(let Z=0;Z<ce;Z++){let E=_e[Z];pe(E[0]+I,E[1]+I,E[2]+I)}}else{for(let oe=0;oe<ce;oe++){let I=_e[oe];pe(I[2],I[1],I[0])}for(let oe=0;oe<ce;oe++){let I=_e[oe];pe(I[0]+q*h,I[1]+q*h,I[2]+q*h)}}n.addGroup(re,r.length/3-re,0)})(),(function(){let re=r.length/3,oe=0;ue(k,oe),oe+=k.length;for(let I=0,Z=H.length;I<Z;I++){let E=H[I];ue(E,oe),oe+=E.length}n.addGroup(re,r.length/3-re,1)})()}this.setAttribute("position",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return cv(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new El[r.type]().fromJSON(r)),new i(n,e.options)}},lv={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new ie(a,s),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],p=e[3*r],f=e[3*r+1],d=e[3*r+2],b=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ie(s,1-l),new ie(c,1-u),new ie(p,1-d),new ie(b,1-m)]:[new ie(o,1-l),new ie(h,1-u),new ie(f,1-d),new ie(g,1-m)]}};function cv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Rl=class i extends Ji{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Cl=class i extends at{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=je(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new w,p=new ie,f=new w,d=new w,b=new w,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=1*m,f.y=-g,f.z=0*m,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=1*m,f.y=-g,f.z=0*m,d.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(d)}for(let _=0;_<=t;_++){let v=n+_*h*r,x=Math.sin(v),M=Math.cos(v);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*x,u.y=e[y].y,u.z=e[y].x*M,s.push(u.x,u.y,u.z),p.x=_/t,p.y=y/(e.length-1),o.push(p.x,p.y);let S=l[3*y+0]*x,C=l[3*y+1],N=l[3*y+0]*M;c.push(S,C,N)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let x=v+_*e.length,M=x,y=x+e.length,S=x+e.length+1,C=x+1;a.push(M,y,C),a.push(S,C,y)}this.setIndex(a),this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Pl=class i extends Ji{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$i=class i extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,p=t/l,f=[],d=[],b=[],g=[];for(let m=0;m<h;m++){let _=m*p-s;for(let v=0;v<c;v++){let x=v*u-a;d.push(x,-_,0),b.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,x=_+c*(m+1),M=_+1+c*(m+1),y=_+1+c*m;f.push(v,x,y),f.push(x,M,y)}this.setIndex(f),this.setAttribute("position",new Fe(d,3)),this.setAttribute("normal",new Fe(b,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ll=class i extends at{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,p=(t-e)/(r=Math.max(1,r)),f=new w,d=new ie;for(let b=0;b<=r;b++){for(let g=0;g<=n;g++){let m=a+g/n*s;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(f.x/t+1)/2,d.y=(f.y/t+1)/2,h.push(d.x,d.y)}u+=p}for(let b=0;b<r;b++){let g=b*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,x=_+n+1,M=_+n+2,y=_+1;o.push(v,x,y),o.push(x,M,y)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Il=class i extends at{constructor(e=new zs([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,p=h.extractPoints(t),f=p.shape,d=p.holes;ni.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=d.length;g<m;g++){let _=d[g];ni.isClockWise(_)===!0&&(d[g]=_.reverse())}let b=ni.triangulateShape(f,d);for(let g=0,m=d.length;g<m;g++){let _=d[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let g=0,m=b.length;g<m;g++){let _=b[g],v=_[0]+u,x=_[1]+u,M=_[2]+u;n.push(v,x,M),l+=3}}this.setIndex(n),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return hv(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function hv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Sa=class i extends at{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new w,p=new w,f=[],d=[],b=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,x=s+v*o,M=e*Math.cos(x),y=Math.sqrt(e*e-M*M),S=0;m===0&&s===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){let N=C/t,A=r+N*a;u.x=-y*Math.cos(A),u.y=M,u.z=y*Math.sin(A),d.push(u.x,u.y,u.z),p.copy(u).normalize(),b.push(p.x,p.y,p.z),g.push(N+S,1-v),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=h[m][_+1],x=h[m][_],M=h[m+1][_],y=h[m+1][_+1];(m!==0||s>0)&&f.push(v,x,y),(m!==n-1||l<Math.PI)&&f.push(x,M,y)}this.setIndex(f),this.setAttribute("position",new Fe(d,3)),this.setAttribute("normal",new Fe(b,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Dl=class i extends Ji{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Nl=class i extends at{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],p=new w,f=new w,d=new w;for(let b=0;b<=n;b++){let g=s+b/n*o;for(let m=0;m<=r;m++){let _=m/r*a;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),p.x=e*Math.cos(_),p.y=e*Math.sin(_),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(m/r),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=r;g++){let m=(r+1)*b+g-1,_=(r+1)*(b-1)+g-1,v=(r+1)*(b-1)+g,x=(r+1)*b+g;l.push(m,_,x),l.push(_,v,x)}this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ol=class i extends at{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new w,p=new w,f=new w,d=new w,b=new w,g=new w,m=new w;for(let v=0;v<=n;++v){let x=v/n*a*Math.PI*2;_(x,a,s,e,f),_(x+.01,a,s,e,d),g.subVectors(d,f),m.addVectors(d,f),b.crossVectors(g,m),m.crossVectors(b,g),b.normalize(),m.normalize();for(let M=0;M<=r;++M){let y=M/r*Math.PI*2,S=-t*Math.cos(y),C=t*Math.sin(y);u.x=f.x+(S*m.x+C*b.x),u.y=f.y+(S*m.y+C*b.y),u.z=f.z+(S*m.z+C*b.z),l.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),h.push(v/n),h.push(M/r)}}for(let v=1;v<=n;v++)for(let x=1;x<=r;x++){let M=(r+1)*(v-1)+(x-1),y=(r+1)*v+(x-1),S=(r+1)*v+x,C=(r+1)*(v-1)+x;o.push(M,y,C),o.push(y,S,C)}function _(v,x,M,y,S){let C=Math.cos(v),N=Math.sin(v),A=M/x*v,H=Math.cos(A);S.x=y*(2+H)*.5*C,S.y=y*(2+H)*N*.5,S.z=y*Math.sin(A)*.5}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Fl=class i extends at{constructor(e=new Fs(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new w,l=new w,c=new ie,h=new w,u=[],p=[],f=[],d=[];function b(g){h=e.getPointAt(g/t,h);let m=s.normals[g],_=s.binormals[g];for(let v=0;v<=r;v++){let x=v/r*Math.PI*2,M=Math.sin(x),y=-Math.cos(x);l.x=y*m.x+M*_.x,l.y=y*m.y+M*_.y,l.z=y*m.z+M*_.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)b(g);b(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let _=(r+1)*(g-1)+(m-1),v=(r+1)*g+(m-1),x=(r+1)*g+m,M=(r+1)*(g-1)+m;d.push(_,v,M),d.push(v,x,M)}})()})(),this.setIndex(d),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new El[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ul=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let f=p,d=p+u.count;f<d;f+=3)for(let b=0;b<3;b++){let g=o.getX(f+b),m=o.getX(f+(b+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),rm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),rm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function rm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var uw=Object.freeze({__proto__:null,BoxGeometry:Er,CapsuleGeometry:bl,CircleGeometry:_l,ConeGeometry:vl,CylinderGeometry:Is,DodecahedronGeometry:xl,EdgesGeometry:xa,ExtrudeGeometry:Al,IcosahedronGeometry:Rl,LatheGeometry:Cl,OctahedronGeometry:Pl,PlaneGeometry:$i,PolyhedronGeometry:Ji,RingGeometry:Ll,ShapeGeometry:Il,SphereGeometry:Sa,TetrahedronGeometry:Dl,TorusGeometry:Nl,TorusKnotGeometry:Ol,TubeGeometry:Fl,WireframeGeometry:Ul});function Nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(am(r))r.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(am(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Nr(i[t]);for(let r in n)e[r]=n[r]}return e}function am(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var hg={clone:Nr,merge:rn},dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=uv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bl=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ar=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends Ar{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zl=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function fs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function fv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function sm(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function mv(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var ai=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends ai{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-n;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*n-t;break;case 2402:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-t)/(r-t),b=d*d,g=b*d,m=-p*g+2*p*b-p*d,_=(1+p)*g+(-1.5-2*p)*b+(-.5+p)*d+1,v=(-1-f)*g+(1.5+f)*b+.5*d,x=f*g-f*b;for(let M=0;M!==o;++M)a[M]=m*s[h+M]+_*s[c+M]+v*s[l+M]+x*s[u+M];return a}},Hl=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let p=0;p!==o;++p)a[p]=s[c+p]*u+s[l+p]*h;return a}},Vl=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jl=class extends ai{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(r-t),b=1-d;for(let g=0;g!==o;++g)a[g]=s[c+g]*b+s[l+g]*d;return a}let p=2*o,f=e-1;for(let d=0;d!==o;++d){let b=s[c+d],g=s[l+d],m=f*p+2*d,_=u[m],v=u[m+1],x=e*p+2*d,M=h[x],y=h[x+1],S=bv(n,t,_,M,r);a[d]=ug(S,b,v,y,g)}return a}};function ug(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function gv(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function bv(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=ug(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=gv(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var dn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),fs(e.settings)&&(n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fs(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fs(this.settings)&&(lm(this.settings.inTangents,e),lm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&e_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let f=0;f!==n;++f){let d=t[h+f];if(d!==t[u+f]||d!==t[p+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,u=s*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function om(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="",dn.prototype.TimeBufferType=Float32Array,dn.prototype.ValueBufferType=Float32Array,dn.prototype.DefaultInterpolation=2301;var wi=class extends dn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool",wi.prototype.ValueBufferType=Array,wi.prototype.DefaultInterpolation=2300,wi.prototype.InterpolantFactoryMethodLinear=void 0,wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Vs.prototype.ValueTypeName="color";var Di=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Di.prototype.ValueTypeName="number";var Wl=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Lt.slerpFlat(a,0,s,c-o,s,c,l);return a}},si=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};si.prototype.ValueTypeName="quaternion",si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends dn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string",Ai.prototype.ValueBufferType=Array,Ai.prototype.DefaultInterpolation=2300,Ai.prototype.InterpolantFactoryMethodLinear=void 0,Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Ni.prototype.ValueTypeName="vector";var Ta=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(vv(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(dn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=fv(l);l=sm(l,1,h),c=sm(c,1,h),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Di(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],p=r[u];p||(r[u]=p=[]),p.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _v(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Di;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return Vs;case"quaternion":return si;case"bool":case"boolean":return wi;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_v(i.type);if(i.times===void 0){let n=[],r=[];mv(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),fs(i.settings)&&(t.settings={inTangents:Ki(i.settings.inTangents,Float32Array),outTangents:Ki(i.settings.outTangents,Float32Array)}),t}var ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ql=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dg=new ql,oi=class{constructor(e){this.manager=e!==void 0?e:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},Vh=class extends Error{constructor(e,t){super(e),this.response=t}},Ea=class extends oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=ii.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Ti[e]!==void 0)return void Ti[e].push({onLoad:t,onProgress:n,onError:r});Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ti[e],u=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=p?parseInt(p):0,d=f!==0,b=0,g=new ReadableStream({start(m){(function _(){u.read().then(({done:v,value:x})=>{if(v)m.close();else{b+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:b,total:f});for(let y=0,S=h.length;y<S;y++){let C=h[y];C.onProgress&&C.onProgress(M)}m.enqueue(x),_()}},v=>{m.error(v)})})()}});return new Response(g)}throw new Vh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(f=>p.decode(f))}}}).then(c=>{ii.add(`file:${e}`,c);let h=Ti[e];delete Ti[e];for(let u=0,p=h.length;u<p;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ti[e];for(let u=0,p=h.length;u<p;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sa=new WeakMap,Xl=class extends oi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ii.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=sa.get(s);u===void 0&&(u=[],sa.set(s,u)),u.push({onLoad:t,onError:r})}return s}let o=ca("img");function l(){h(),t&&t(this);let u=sa.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}sa.delete(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),ii.remove(`image:${e}`);let p=sa.get(this)||[];for(let f=0;f<p.length;f++){let d=p[f];d.onError&&d.onError(u)}sa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ii.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var js=class extends oi{constructor(e){super(e)}load(e,t,n,r){let a=new Bt,s=new Xl(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},wa=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Fh=new Ne,hm=new w,um=new w,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(um),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hl=new w,ul=new Lt,ti=new w,Ra=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hl,ul,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hl,ul,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new w,dm=new ie,pm=new ie,At=class extends Ra{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Mr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*oa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Mr*Math.atan(Math.tan(.5*oa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,dm,pm),t.subVectors(pm,dm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*oa*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jh=class extends Aa{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Mr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ws=class extends wa{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wh=class extends Aa{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends wa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rr=class extends Ra{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qh=class extends Aa{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Uh=new WeakMap,Ks=class extends oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ii.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{Uh.has(s)===!0?(r&&r(Uh.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return ii.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Uh.set(l,c),ii.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});ii.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dw=new Ne,pw=new Ne,fw=new Ne;var Ca=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new At(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new At(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new At(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new At(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new At(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new At(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Kl=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mw=new w,gw=new Lt,bw=new w,_w=new w,vw=new w;var xw=new w,yw=new Lt,Mw=new w,Sw=new w;var xv=new RegExp("[\\[\\]\\.:\\/]","g"),hd="[^\\[\\]\\.:\\/]",yv="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",hd),Sv=/(WCOD+)?/.source.replace("WCOD",yv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),wv=new RegExp("^"+Mv+Sv+Tv+Ev+"$"),Av=["material","materials","bones","map"],Xh=class{constructor(e,t,n){let r=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(e){let t=wv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Av.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ie("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void Ue("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Xh,pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tw=new Float32Array(1);var fm=new Ne,li=class{constructor(e,t,n=0,r=1/0){this.ray=new ri(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fm),this}intersectObject(e,t=!0,n=[]){return Kh(e,this,n,t),n.sort(mm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Kh(e[r],this,n,t);return n.sort(mm),n}};function mm(i,e){return i.distance-e.distance}function Kh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)Kh(a[s],e,t,!0)}}var Pa=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var gd=class gd{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};gd.prototype.isMatrix2=!0;var Yh=gd,Ew=new ie;var ww=new w,Aw=new w,Rw=new w,Cw=new w,Pw=new w,Lw=new w,Iw=new w;var Dw=new w;var Nw=new w,Ow=new Ne,Fw=new Ne;var Uw=new w,Bw=new Pe,zw=new Pe;var kw=new w,Gw=new w,Hw=new w;var Vw=new w,jw=new Ra;var Ww=new ut;var qw=new w;var Ys=class extends Wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ud(i,e,t,n){let r=Rv(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rv(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Dg(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Iv(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(s,h),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],f=c[u];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let f=c[u];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nv=`#ifdef USE_ALPHAHASH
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
#endif`,Ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gv=`#ifdef USE_BATCHING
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
#endif`,Hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qv=`#ifdef USE_IRIDESCENCE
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
#endif`,Xv=`#ifdef USE_BUMPMAP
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nx=`#define PI 3.141592653589793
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
} // validated`,ix=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Px=`uniform sampler2D dfgLUT;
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
}`,Lx=`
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ty=`#ifdef USE_NORMALMAP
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
#endif`,ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,xy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dy=`uniform sampler2D t2D;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`uniform float backgroundBlurriness;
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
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
}`,zy=`#if DEPTH_PACKING == 3200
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
}`,ky=`#define DISTANCE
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
}`,Gy=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Ky=`#define LAMBERT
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
}`,Yy=`#define LAMBERT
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
}`,Jy=`#define MATCAP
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
}`,$y=`#define MATCAP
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
}`,Zy=`#define NORMAL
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
}`,Qy=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
}`,r1=`#define TOON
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
}`,a1=`#define TOON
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
}`,s1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,h1=`uniform float rotation;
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
}`,u1=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Dv,alphahash_pars_fragment:Nv,alphamap_fragment:Ov,alphamap_pars_fragment:Fv,alphatest_fragment:Uv,alphatest_pars_fragment:Bv,aomap_fragment:zv,aomap_pars_fragment:kv,batching_pars_vertex:Gv,batching_vertex:Hv,begin_vertex:Vv,beginnormal_vertex:jv,bsdfs:Wv,iridescence_fragment:qv,bumpmap_pars_fragment:Xv,clipping_planes_fragment:Kv,clipping_planes_pars_fragment:Yv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:$v,color_fragment:Zv,color_pars_fragment:Qv,color_pars_vertex:ex,color_vertex:tx,common:nx,defaultnormal_vertex:ix,displacementmap_pars_vertex:rx,displacementmap_vertex:ax,emissivemap_fragment:sx,emissivemap_pars_fragment:ox,colorspace_fragment:lx,colorspace_pars_fragment:cx,envmap_fragment:hx,envmap_common_pars_fragment:ux,envmap_pars_fragment:dx,envmap_pars_vertex:px,envmap_physical_pars_fragment:Tx,envmap_vertex:fx,fog_vertex:mx,fog_pars_vertex:gx,fog_fragment:bx,fog_pars_fragment:_x,gradientmap_pars_fragment:vx,lightmap_pars_fragment:xx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:Mx,lights_pars_begin:Sx,lights_toon_fragment:Ex,lights_toon_pars_fragment:wx,lights_phong_fragment:Ax,lights_phong_pars_fragment:Rx,lights_physical_fragment:Cx,lights_physical_pars_fragment:Px,lights_fragment_begin:Lx,lights_fragment_maps:Ix,lights_fragment_end:Dx,lightprobes_pars_fragment:Nx,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:Fx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Bx,map_fragment:zx,map_pars_fragment:kx,map_particle_fragment:Gx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:jx,morphinstance_vertex:Wx,morphcolor_vertex:qx,morphnormal_vertex:Xx,morphtarget_pars_vertex:Kx,morphtarget_vertex:Yx,normal_fragment_begin:Jx,normal_fragment_maps:$x,normal_pars_fragment:Zx,normal_pars_vertex:Qx,normal_vertex:ey,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ny,clearcoat_normal_fragment_maps:iy,clearcoat_pars_fragment:ry,iridescence_pars_fragment:ay,opaque_fragment:sy,packing:oy,premultiplied_alpha_fragment:ly,project_vertex:cy,dithering_fragment:hy,dithering_pars_fragment:uy,roughnessmap_fragment:dy,roughnessmap_pars_fragment:py,shadowmap_pars_fragment:fy,shadowmap_pars_vertex:my,shadowmap_vertex:gy,shadowmask_pars_fragment:by,skinbase_vertex:_y,skinning_pars_vertex:vy,skinning_vertex:xy,skinnormal_vertex:yy,specularmap_fragment:My,specularmap_pars_fragment:Sy,tonemapping_fragment:Ty,tonemapping_pars_fragment:Ey,transmission_fragment:wy,transmission_pars_fragment:Ay,uv_pars_fragment:Ry,uv_pars_vertex:Cy,uv_vertex:Py,worldpos_vertex:Ly,background_vert:Iy,background_frag:Dy,backgroundCube_vert:Ny,backgroundCube_frag:Oy,cube_vert:Fy,cube_frag:Uy,depth_vert:By,depth_frag:zy,distance_vert:ky,distance_frag:Gy,equirect_vert:Hy,equirect_frag:Vy,linedashed_vert:jy,linedashed_frag:Wy,meshbasic_vert:qy,meshbasic_frag:Xy,meshlambert_vert:Ky,meshlambert_frag:Yy,meshmatcap_vert:Jy,meshmatcap_frag:$y,meshnormal_vert:Zy,meshnormal_frag:Qy,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:r1,meshtoon_frag:a1,points_vert:s1,points_frag:o1,shadow_vert:l1,shadow_frag:c1,sprite_vert:h1,sprite_frag:u1},xe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},di={basic:{uniforms:rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:rn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:rn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:rn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:rn([xe.points,xe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:rn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:rn([xe.common,xe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:rn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:rn([xe.sprite,xe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:rn([xe.common,xe.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:rn([xe.lights,xe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};di.physical={uniforms:rn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var cc={r:0,b:0,g:0},d1=new Ne,Ng=new Be;function p1(i,e,t,n,r,a){let s=new Pe(0),o,l,c=r===!0?0:1,h=null,u=0,p=null;function f(b){let g=b.isScene===!0?b.background:null;if(g&&g.isTexture){let m=b.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(b,g){b.getRGB(cc,cd(i)),t.buffers.color.setClear(cc.r,cc.g,cc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(b,g=1){s.set(b),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(s,c)},render:function(b){let g=!1,m=f(b);m===null?d(s,c):m&&m.isColor&&(d(m,1),g=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(b,g){let m=f(g);m&&m.isCubeTexture?(l===void 0&&(l=new Rt(new Er(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Nr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,v,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ng),l.material.toneMapped=Ke.getTransfer(m.colorSpace)!==ft,h===m&&u===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Rt(new $i(2,2),new $t({name:"BackgroundMaterial",uniforms:Nr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=Ke.getTransfer(m.colorSpace)!==ft,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function f1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let _=[],v=[],x=[];for(let M=0;M<t;M++)_[M]=0,v[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:v,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=a.newAttributes;for(let _=0,v=m.length;_<v;_++)m[_]=0}function u(m){p(m,0)}function p(m,_){let v=a.newAttributes,x=a.enabledAttributes,M=a.attributeDivisors;v[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),M[m]!==_&&(i.vertexAttribDivisor(m,_),M[m]=_)}function f(){let m=a.newAttributes,_=a.enabledAttributes;for(let v=0,x=_.length;v<x;v++)_[v]!==m[v]&&(i.disableVertexAttribArray(v),_[v]=0)}function d(m,_,v,x,M,y,S){S===!0?i.vertexAttribIPointer(m,_,v,M,y):i.vertexAttribPointer(m,_,v,x,M,y)}function b(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,_,v,x,M){let y=!1,S=(function(C,N,A,H){let F=H.wireframe===!0,B=n[N.id];B===void 0&&(B={},n[N.id]=B);let k=C.isInstancedMesh===!0?C.id:0,K=B[k];K===void 0&&(K={},B[k]=K);let q=K[A.id];q===void 0&&(q={},K[A.id]=q);let U=q[F];return U===void 0&&(U=c(i.createVertexArray()),q[F]=U),U})(m,x,v,_);a!==S&&(a=S,o(a.object)),y=(function(C,N,A,H){let F=a.attributes,B=N.attributes,k=0,K=A.getAttributes();for(let q in K)if(K[q].location>=0){let U=F[q],W=B[q];if(W===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),U===void 0||U.attribute!==W||W&&U.data!==W.data)return!0;k++}return a.attributesNum!==k||a.index!==H})(m,x,v,M),y&&(function(C,N,A,H){let F={},B=N.attributes,k=0,K=A.getAttributes();for(let q in K)if(K[q].location>=0){let U=B[q];U===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(U=C.instanceColor));let W={};W.attribute=U,U&&U.data&&(W.data=U.data),F[q]=W,k++}a.attributes=F,a.attributesNum=k,a.index=H})(m,x,v,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(y||s)&&(s=!1,(function(C,N,A,H){h();let F=H.attributes,B=A.getAttributes(),k=N.defaultAttributeValues;for(let K in B){let q=B[K];if(q.location>=0){let U=F[K];if(U===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(U=C.instanceColor)),U!==void 0){let W=U.normalized,ae=U.itemSize,le=e.get(U);if(le===void 0)continue;let _e=le.buffer,J=le.type,ce=le.bytesPerElement,he=J===i.INT||J===i.UNSIGNED_INT||U.gpuType===pu;if(U.isInterleavedBufferAttribute){let ue=U.data,ve=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,pe=U.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)p(q.location+Se,ue.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Se=0;Se<q.locationSize;Se++)u(q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Se=0;Se<q.locationSize;Se++)d(q.location+Se,ae/q.locationSize,J,W,ve*ce,(pe+ae/q.locationSize*Se)*ce,he)}else{if(U.isInstancedBufferAttribute){for(let ue=0;ue<q.locationSize;ue++)p(q.location+ue,U.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ue=0;ue<q.locationSize;ue++)u(q.location+ue);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let ue=0;ue<q.locationSize;ue++)d(q.location+ue,ae/q.locationSize,J,W,ae*ce,ae/q.locationSize*ue*ce,he)}}else if(k!==void 0){let W=k[K];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(q.location,W);break;case 3:i.vertexAttrib3fv(q.location,W);break;case 4:i.vertexAttrib4fv(q.location,W);break;default:i.vertexAttrib1fv(q.location,W)}}}}f()})(m,_,v,x),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:b,resetDefaultState:g,dispose:function(){b();for(let m in n){let _=n[m];for(let v in _){let x=_[v];for(let M in x){let y=x[M];for(let S in y)l(y[S].object),delete y[S];delete x[M]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let v in _){let x=_[v];for(let M in x){let y=x[M];for(let S in y)l(y[S].object),delete y[S];delete x[M]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let v=n[_],x=m.isInstancedMesh===!0?m.id:0,M=v[x];if(M!==void 0){for(let y in M){let S=M[y];for(let C in S)l(S[C].object),delete S[C];delete M[y]}delete v[x],Object.keys(v).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let v=n[_];for(let x in v){let M=v[x];if(M[m.id]===void 0)continue;let y=M[m.id];for(let S in y)l(y[S].object),delete y[S];delete M[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function m1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,n,1)}}function g1(i,e,t,n){let r;function a(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Ie("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(h){return h===Ui||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Kn&&h!==Fi&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function b1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new Mn,o=new Be,l={value:null,needsUpdate:!1};function c(h,u,p,f){let d=h!==null?h.length:0,b=null;if(d!==0){if(b=l.value,f!==!0||b===null){let g=p+4*d,m=u.matrixWorldInverse;o.getNormalMatrix(m),(b===null||b.length<g)&&(b=new Float32Array(g));for(let _=0,v=p;_!==d;++_,v+=4)s.copy(h[_]).applyMatrix4(m,o),s.normal.toArray(b,v),b[v+3]=s.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,b}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,p){let f=h.clippingPlanes,d=h.clipIntersection,b=h.clipShadows,g=i.get(h);if(!r||f===null||f.length===0||a&&!b)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,_=4*m,v=g.clippingState||null;l.value=v,v=c(f,u,_,p);for(let x=0;x!==_;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}Ng.set(-1,0,0,0,1,0,0,0,1);var ro=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Er(5,5,5),a=new $t({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Cr});a.uniforms.tEquirect.value=t;let s=new Rt(r,a),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=nn),new Ca(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var _1=new w,v1=new Pe,uc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new Rt(new Er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=_1}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(v1));let g=new Ca(n,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,ad(e))}_fromTexture(e,t){e.mapping===Qs||e.mapping===Da?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pg(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qs||e.mapping===Da?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=y1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function pg(i,e,t){return new ro(i,{minFilter:Xn,generateMipmaps:e,type:hi,colorSpace:mn,depthBuffer:t})}function ao(i,e,t){return new $t({name:i,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:Xt,blending:Cr,depthTest:!1,depthWrite:!1})}function x1(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function y1(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function M1(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function fg(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mg(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(o,l){return l===$l?o.mapping=Qs:l===Zl&&(o.mapping=Da),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===$l||h===Zl,p=h===Qs||h===Da;if(u||p){let f=t.get(c),d=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new uc(i)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{let b=c.image;return u&&b&&b.height>0||p&&b&&(function(g){let m=0,_=6;for(let v=0;v<_;v++)g[v]!==void 0&&m++;return m===_})(b)?(n===null&&(n=new uc(i)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",s),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===$l||h===Zl){if(e.has(c))return r(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new ro(u.height);return p.fromEquirectangularTexture(i,c),e.set(c,p),c.addEventListener("dispose",a),r(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function T1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&yr("WebGLRenderer: "+n+" extension not supported."),r}}}function E1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(h=>delete r[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete r[h.id],s.unregister(h);let u=a.get(h);u&&(e.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,p=h.attributes.position,f=0;if(p===void 0)return;let d=u!==null?u.array.length:p.array.length/3-1,b=new(p.count>=65535?Ms:ys)(6*Math.ceil(d/3),1),g=b.array;if(u!==null){let _=u.array;f=u.version;for(let v=0,x=0;v<d;v+=3){let M=_[v+0],y=_[v+1],S=_[v+2];g[x++]=M,g[x++]=y,g[x++]=y,g[x++]=S,g[x++]=S,g[x++]=M}}else{f=p.version;for(let _=0,v=0;_<d;_+=3){let x=_+0,M=_+1,y=_+2;g[v++]=x,g[v++]=M,g[v++]=M,g[v++]=y,g[v++]=y,g[v++]=x}}b.version=f;let m=a.get(h);m&&e.remove(m),a.set(h,b)}return{get:function(h,u){return r[u.id]!==void 0||(u.addEventListener("dispose",o),r[u.id]=new WeakRef(u),s.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=a.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return a.get(h)},dispose:function(){for(let h in r){let u=r[h].deref();u!==void 0&&l(u)}}}}function w1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){i.drawElements(n,o,r,s*a),t.update(o,n,1)},this.renderInstances=function(s,o,l){l!==0&&(i.drawElementsInstanced(n,o,r,s*a,l),t.update(o,n,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,s,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,n,1)}}function A1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:Ue("WebGLInfo: Unknown draw mode:",n)}}}}function R1(i,e,t){let n=new WeakMap,r=new ht;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let p=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,b=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],_=0;p===!0&&(_=1),f===!0&&(_=2),d===!0&&(_=3);let v=s.attributes.position.count*_,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*x*4*h),y=new vs(M,v,x,h);y.type=Fi,y.needsUpdate=!0;let S=4*_;for(let C=0;C<h;C++){let N=b[C],A=g[C],H=m[C],F=v*x*4*C;for(let B=0;B<N.count;B++){let k=B*S;p===!0&&(r.fromBufferAttribute(N,B),M[F+k+0]=r.x,M[F+k+1]=r.y,M[F+k+2]=r.z,M[F+k+3]=0),f===!0&&(r.fromBufferAttribute(A,B),M[F+k+4]=r.x,M[F+k+5]=r.y,M[F+k+6]=r.z,M[F+k+7]=0),d===!0&&(r.fromBufferAttribute(H,B),M[F+k+8]=r.x,M[F+k+9]=r.y,M[F+k+10]=r.z,M[F+k+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:y,size:new ie(v,x)},n.set(s,u),s.addEventListener("dispose",function C(){y.dispose(),n.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let d=0;d<l.length;d++)p+=l[d];let f=s.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function C1(i,e,t,n,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=e.get(o,c);if(a.get(h)!==l&&(e.update(h),a.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;a.get(u)!==l&&(u.update(),a.set(u,l))}return h},dispose:function(){a=new WeakMap}}}var P1={[su]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[cu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function L1(i,e,t,n,r,a){let s=new Sn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new at;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Rt(h,u),f=new Rr(-1,1,1,-1,0,1),d,b=null,g=null,m=!1,_=null,v=[],x=!1;this.setSize=function(M,y){s.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let S=0;S<v.length;S++){let C=v[S];C.setSize&&C.setSize(M,y)}},this.setEffects=function(M){v=M,x=v.length>0&&v[0].isRenderPass===!0;let y=s.width,S=s.height;v.length>0&&o===null&&(o=new Sn(y,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(y,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&v.some(N=>N.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ii(y,S),a===!0&&(c.format=nr,c.type=Lr)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let N=0;N<v.length;N++){let A=v[N];A.setSize&&A.setSize(y,S),C&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===ci&&v.length===0)return!1;if(_=y,y!==null){let S=y.width,C=y.height;s.width===S&&s.height===C||this.setSize(S,C)}return x===!1&&M.setRenderTarget(s),d=M.toneMapping,M.toneMapping=ci,!0},this.hasRenderPass=function(){return x},this.end=function(M,y){M.toneMapping=d,m=!0;let S=s,C=o;for(let N=0;N<v.length;N++){let A=v[N];A.enabled!==!1&&(A.render(M,C,S,y),A.needsSwap!==!1&&(S=C,C=C===o?l:o))}if(b!==M.outputColorSpace||g!==M.toneMapping){b=M.outputColorSpace,g=M.toneMapping,u.defines={},Ke.getTransfer(b)===ft&&(u.defines.SRGB_TRANSFER="");let N=P1[g];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(_),M.render(p,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Og=new Bt,Fg=new Ii(1,1),Ug=new Ps(1),Bg=new vs,zg=new fl,kg=new Cs,gg=[],bg=[],_g=new Float32Array(16),vg=new Float32Array(9),xg=new Float32Array(4);function ka(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=gg[r];if(a===void 0&&(a=new Float32Array(r),gg[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pc(i,e){let t=bg[e];t===void 0&&(t=new Int32Array(e),bg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;xg.set(n),i.uniformMatrix2fv(this.addr,!1,xg),kt(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;vg.set(n),i.uniformMatrix3fv(this.addr,!1,vg),kt(t,n)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;_g.set(n),i.uniformMatrix4fv(this.addr,!1,_g),kt(t,n)}}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function fc(i){return i.version===0&&(i.compareFunction=td,i.needsUpdate=!0),i}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?fc(Fg):Og,t.setTexture2D(e||a,r)}function K1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||zg,r)}function Y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?fc(Ug):kg,t.setTextureCube(e||a,r)}function J1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Bg,r)}function $1(i){switch(i){case 5126:return I1;case 35664:return D1;case 35665:return N1;case 35666:return O1;case 35674:return F1;case 35675:return U1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return k1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return j1;case 36295:return W1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return J1}}function Z1(i,e){i.uniform1fv(this.addr,e)}function Q1(i,e){let t=ka(e,this.size,2);i.uniform2fv(this.addr,t)}function eM(i,e){let t=ka(e,this.size,3);i.uniform3fv(this.addr,t)}function tM(i,e){let t=ka(e,this.size,4);i.uniform4fv(this.addr,t)}function nM(i,e){let t=ka(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iM(i,e){let t=ka(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rM(i,e){let t=ka(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function aM(i,e){i.uniform1iv(this.addr,e)}function sM(i,e){i.uniform2iv(this.addr,e)}function oM(i,e){i.uniform3iv(this.addr,e)}function lM(i,e){i.uniform4iv(this.addr,e)}function cM(i,e){i.uniform1uiv(this.addr,e)}function hM(i,e){i.uniform2uiv(this.addr,e)}function uM(i,e){i.uniform3uiv(this.addr,e)}function dM(i,e){i.uniform4uiv(this.addr,e)}function pM(i,e,t){let n=this.cache,r=e.length,a=pc(t,r),s;zt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?fc(Fg):Og;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function fM(i,e,t){let n=this.cache,r=e.length,a=pc(t,r);zt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||zg,a[s])}function mM(i,e,t){let n=this.cache,r=e.length,a=pc(t,r),s;zt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?fc(Ug):kg;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function gM(i,e,t){let n=this.cache,r=e.length,a=pc(t,r);zt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Bg,a[s])}function bM(i){switch(i){case 5126:return Z1;case 35664:return Q1;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return rM;case 5124:case 35670:return aM;case 35667:case 35671:return sM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}var vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}},xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bM(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;function yg(i,e){i.seq.push(e),i.map[e.id]=e}function _M(i,e,t){let n=i.name,r=n.length;for(bd.lastIndex=0;;){let a=bd.exec(n),s=bd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){yg(t,c===void 0?new vd(o,i,e):new xd(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new yd(o),yg(t,h)),t=h}}}var za=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s);_M(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Mg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vM=0;function xM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var Sg=new Be;function yM(i){Ke._getMatrix(Sg,Ke.workingColorSpace,i);let e=`mat3( ${Sg.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Zu:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xM(i.getShaderSource(e),s)}return r}function MM(i,e){let t=yM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SM={[su]:"Linear",[ou]:"Reinhard",[lu]:"Cineon",[cu]:"ACESFilmic",[uu]:"AgX",[du]:"Neutral",[hu]:"Custom"};function TM(i,e){let t=SM[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new w;function EM(){return Ke.getLuminanceCoefficients(hc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${hc.x.toFixed(4)}, ${hc.y.toFixed(4)}, ${hc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function AM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function io(i){return i!==""}function Eg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(CM,PM)}function PM(i,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Md(t)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ag(i){return i.replace(LM,IM)}function IM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Rg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var DM={[Js]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function NM(i){return DM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var OM={[Da]:"ENVMAP_MODE_REFRACTION"};function FM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":OM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UM={[zm]:"ENVMAP_BLENDING_MULTIPLY",[km]:"ENVMAP_BLENDING_MIX",[Gm]:"ENVMAP_BLENDING_ADD"};function BM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":UM[i.combine]||"ENVMAP_BLENDING_NONE"}function zM(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=NM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=FM(t),u=BM(t),p=wM(t),f=AM(a),d=r.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(io).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(io).join(`
`),g.length>0&&(g+=`
`)):(b=[Rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),g=[Rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ci?TM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,MM("linearToOutputTexel",t.outputColorSpace),EM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),s=Md(s),s=Eg(s,t),s=wg(s,t),o=Md(o),o=Eg(o,t),o=wg(o,t),s=Ag(s),o=Ag(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+b+s,v=m+g+o,x=Mg(r,r.VERTEX_SHADER,_),M=Mg(r,r.FRAGMENT_SHADER,v);function y(A){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(d)||"",F=r.getShaderInfoLog(x)||"",B=r.getShaderInfoLog(M)||"",k=H.trim(),K=F.trim(),q=B.trim(),U=!0,W=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,M);else{let ae=Tg(r,x,"vertex"),le=Tg(r,M,"fragment");Ue("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+ae+`
`+le)}else k!==""?Ie("WebGLProgram: Program Info Log:",k):K!==""&&q!==""||(W=!1);W&&(A.diagnostics={runnable:U,programLog:k,vertexShader:{log:K,prefix:b},fragmentShader:{log:q,prefix:g}})}r.deleteShader(x),r.deleteShader(M),S=new za(r,d),C=RM(r,d)}let S,C;r.attachShader(d,x),r.attachShader(d,M),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return S===void 0&&y(this),S},this.getAttributes=function(){return C===void 0&&y(this),C};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(d,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=M,this}var kM=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Td(e),t.set(e,n)),n}},Td=class{constructor(e){this.id=kM++,this.code=e,this.usedTimes=0}};function GM(i){return i===Ir||i===ac||i===sc}function HM(i,e,t,n,r,a){let s=new da,o=new Sd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,b,g,m,_,v){let x=m.fog,M=_.geometry,y=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,C=e.get(d.envMap||y,S),N=p[d.type],A=n.precision;d.precision!==null&&(A=n.getMaxPrecision(d.precision),A!==d.precision&&Ie("WebGLProgram.getParameters:",d.precision,"not supported, using",A,"instead."));let H=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,F=H!==void 0?H.length:0,B,k,K,q,U=0;if(M.morphAttributes.position!==void 0&&(U=1),M.morphAttributes.normal!==void 0&&(U=2),M.morphAttributes.color!==void 0&&(U=3),N){let vt=di[N];B=vt.vertexShader,k=vt.fragmentShader}else{B=d.vertexShader,k=d.fragmentShader;let vt=o.getVertexShaderStage(d),jt=o.getFragmentShaderStage(d);o.update(d,vt,jt),K=vt.id,q=jt.id}let W=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),le=_.isInstancedMesh===!0,_e=_.isBatchedMesh===!0,J=!!d.map,ce=!!d.matcap,he=!!C,ue=he&&C.isPMREMTexture===!0,ve=!!d.aoMap,pe=!!d.lightMap,Se=!!d.bumpMap&&d.wireframe===!1,Le=!!d.normalMap,De=!!d.displacementMap,re=!!d.emissiveMap,oe=!!d.metalnessMap,I=!!d.roughnessMap,Z=d.anisotropy>0,E=d.clearcoat>0,T=d.diffuseRoughness>0,O=d.dispersion>0,X=d.retroreflectivity>0,P=d.iridescence>0,z=d.sheen>0,G=d.transmission>0,L=Z&&!!d.anisotropyMap,Y=E&&!!d.clearcoatMap,se=E&&!!d.clearcoatNormalMap,de=E&&!!d.clearcoatRoughnessMap,$=T&&!!d.diffuseRoughnessMap,Ee=P&&!!d.iridescenceMap,fe=P&&!!d.iridescenceThicknessMap,ge=z&&!!d.sheenColorMap,We=z&&!!d.sheenRoughnessMap,Je=!!d.specularMap,me=!!d.specularColorMap,Re=!!d.specularIntensityMap,ze=G&&!!d.transmissionMap,bt=G&&!!d.thicknessMap,Qe=!!d.gradientMap,it=!!d.alphaMap,ot=d.alphaTest>0,ye=!!d.alphaHash,He=!!d.extensions,ke=ci;d.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(ke=i.toneMapping));let Ut=ue?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Pt={shaderID:N,shaderType:d.type,shaderName:d.name,vertexShader:B,fragmentShader:k,defines:d.defines,customVertexShaderID:K,customFragmentShaderID:q,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:A,batching:_e,batchingColor:_e&&_._colorsTexture!==null,instancing:le,instancingColor:le&&_.instanceColor!==null,instancingMorph:le&&_.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:J,matcap:ce,envMap:he,envMapMode:he&&C.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ut.length-1:null,envMapSize:ue?Ut[0].width:null,aoMap:ve,lightMap:pe,bumpMap:Se,normalMap:Le,displacementMap:De,emissiveMap:re,normalMapObjectSpace:Le&&d.normalMapType===Ym,normalMapTangentSpace:Le&&d.normalMapType===$u,packedNormalMap:Le&&d.normalMapType===$u&&GM(d.normalMap.format),metalnessMap:oe,roughnessMap:I,anisotropy:Z,anisotropyMap:L,clearcoat:E,clearcoatMap:Y,clearcoatNormalMap:se,clearcoatRoughnessMap:de,diffuseRoughness:T,diffuseRoughnessMap:$,dispersion:O,retroreflection:X,iridescence:P,iridescenceMap:Ee,iridescenceThicknessMap:fe,sheen:z,sheenColorMap:ge,sheenRoughnessMap:We,specularMap:Je,specularColorMap:me,specularIntensityMap:Re,transmission:G,transmissionMap:ze,thicknessMap:bt,gradientMap:Qe,opaque:d.transparent===!1&&d.blending===$s&&d.alphaToCoverage===!1,alphaMap:it,alphaTest:ot,alphaHash:ye,combine:d.combine,mapUv:J&&f(d.map.channel),aoMapUv:ve&&f(d.aoMap.channel),lightMapUv:pe&&f(d.lightMap.channel),bumpMapUv:Se&&f(d.bumpMap.channel),normalMapUv:Le&&f(d.normalMap.channel),displacementMapUv:De&&f(d.displacementMap.channel),emissiveMapUv:re&&f(d.emissiveMap.channel),metalnessMapUv:oe&&f(d.metalnessMap.channel),roughnessMapUv:I&&f(d.roughnessMap.channel),anisotropyMapUv:L&&f(d.anisotropyMap.channel),clearcoatMapUv:Y&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:se&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:We&&f(d.sheenRoughnessMap.channel),specularMapUv:Je&&f(d.specularMap.channel),specularColorMapUv:me&&f(d.specularColorMap.channel),specularIntensityMapUv:Re&&f(d.specularIntensityMap.channel),transmissionMapUv:ze&&f(d.transmissionMap.channel),thicknessMapUv:bt&&f(d.thicknessMap.channel),alphaMapUv:it&&f(d.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Le||Z),vertexNormals:!!M.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!M.attributes.uv&&(J||it),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||M.attributes.normal===void 0&&Le===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:U,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:v.filter(vt=>vt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:J&&d.map.isVideoTexture===!0&&Ke.getTransfer(d.map.colorSpace)===ft,decodeVideoTextureEmissive:re&&d.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(d.emissiveMap.colorSpace)===ft,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===tn,flipSided:d.side===Xt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:He&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&d.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt},getProgramCacheKey:function(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)b.push(g),b.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(b,d),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(b,d),b.push(i.outputColorSpace)),b.push(d.customProgramCacheKey),b.join()},getUniforms:function(d){let b=p[d.type],g;if(b){let m=di[b];g=hg.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,b){let g=h.get(b);return g!==void 0?++g.usedTimes:(g=new zM(i,b,d,r),c.push(g),h.set(b,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function VM(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function jM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pg(){let i=[],e=0,t=[],n=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,h,u,p){let f=i[e];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:p},i[e]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=a(o),f.groupOrder=h,f.renderOrder=o.renderOrder,f.z=u,f.group=p),e++,f}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,p,f){f.reversedDepth===!0&&(u=-u);let d=s(o,l,c,h,u,p);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(o,l,c,h,u,p){let f=s(o,l,c,h,u,p);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):t.unshift(f)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||jM),n.length>1&&n.sort(l||Cg),r.length>1&&r.sort(l||Cg)}}}function WM(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Pg,i.set(e,[r])):t>=n.length?(r=new Pg,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function qM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Pe};break;case"SpotLight":t={position:new w,direction:new w,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function XM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var KM=0;function YM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function JM(i){let e=new qM,t=XM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let r=new w,a=new Ne,s=new Ne;return{setup:function(o){let l=0,c=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let u=0,p=0,f=0,d=0,b=0,g=0,m=0,_=0,v=0,x=0,M=0,y=0,S=0,C=0;o.sort(YM);for(let A=0,H=o.length;A<H;A++){let F=o[A],B=F.color,k=F.intensity,K=F.distance,q=null;if(F.shadow&&F.shadow.map&&(q=F.shadow.map.texture.format===Ir?F.shadow.map.texture:F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)l+=B.r*k,c+=B.g*k,h+=B.b*k;else if(F.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(F.sh.coefficients[U],k);C++}else if(F.isSunLight){let U=e.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,ae=t.get(F);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=ae,n.sunShadowMap[p]=q;let le=W.getViewportCount();for(let _e=0;_e<le;_e++)n.sunShadowMatrix[f+_e]=W.getMatrix(_e),n.sunShadowCascade[f+_e]=W._cascadeData[_e];f+=le,p++}n.sun[u]=U,u++}else if(F.isDirectionalLight){let U=e.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,ae=t.get(F);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,n.directionalShadow[d]=ae,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=F.shadow.matrix,v++}n.directional[d]=U,d++}else if(F.isSpotLight){let U=e.get(F);U.position.setFromMatrixPosition(F.matrixWorld),U.color.copy(B).multiplyScalar(k),U.distance=K,U.coneCos=Math.cos(F.angle),U.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),U.decay=F.decay,n.spot[g]=U;let W=F.shadow;if(F.map&&(n.spotLightMap[y]=F.map,y++,W.updateMatrices(F),F.castShadow&&S++),n.spotLightMatrix[g]=W.matrix,F.castShadow){let ae=t.get(F);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,n.spotShadow[g]=ae,n.spotShadowMap[g]=q,M++}g++}else if(F.isRectAreaLight){let U=e.get(F);U.color.copy(B).multiplyScalar(k),U.halfWidth.set(.5*F.width,0,0),U.halfHeight.set(0,.5*F.height,0),n.rectArea[m]=U,m++}else if(F.isPointLight){let U=e.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),U.distance=F.distance,U.decay=F.decay,F.castShadow){let W=F.shadow,ae=t.get(F);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,ae.shadowCameraNear=W.camera.near,ae.shadowCameraFar=W.camera.far,n.pointShadow[b]=ae,n.pointShadowMap[b]=q,n.pointShadowMatrix[b]=F.shadow.matrix,x++}n.point[b]=U,b++}else if(F.isHemisphereLight){let U=e.get(F);U.skyColor.copy(F.color).multiplyScalar(k),U.groundColor.copy(F.groundColor).multiplyScalar(k),n.hemi[_]=U,_++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let N=n.hash;N.sunLength===u&&N.directionalLength===d&&N.pointLength===b&&N.spotLength===g&&N.rectAreaLength===m&&N.hemiLength===_&&N.numSunShadows===p&&N.numDirectionalShadows===v&&N.numPointShadows===x&&N.numSpotShadows===M&&N.numSpotMaps===y&&N.numLightProbes===C||(n.sun.length=u,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=b,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,N.sunLength=u,N.directionalLength=d,N.pointLength=b,N.spotLength=g,N.rectAreaLength=m,N.hemiLength=_,N.numSunShadows=p,N.numDirectionalShadows=v,N.numPointShadows=x,N.numSpotShadows=M,N.numSpotMaps=y,N.numLightProbes=C,n.version=KM++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,f=0,d=0,b=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let _=o[g];if(_.isSunLight){let v=n.sun[c];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(b),c++}else if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(b),h++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(b),p++}else if(_.isRectAreaLight){let v=n.rectArea[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),s.identity(),a.copy(_.matrixWorld),a.premultiply(b),s.extractRotation(a),v.halfWidth.set(.5*_.width,0,0),v.halfHeight.set(0,.5*_.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),f++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),u++}else if(_.isHemisphereLight){let v=n.hemi[d];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(b),d++}}},state:n}}function Lg(i){let e=new JM(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function $M(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Lg(i),e.set(t,[a])):n>=r.length?(a=new Lg(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
}`,eS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],tS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Ig=new Ne,no=new w,_d=new w;function nS(i,e,t){let n=new Li,r=new ie,a=new ie,s=new ht,o=new zl,l=new kl,c={},h=t.maxTextureSize,u={[er]:Xt,[Xt]:er,[tn]:tn},p=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:ZM,fragmentShader:QM}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new at;d.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Rt(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let m=this.type;function _(y,S){let C=e.update(b);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Sn(r.x,r.y,{format:Ir,type:hi}):y.mapPass.width===y.map.width&&y.mapPass.height===y.map.height||y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(S,null,C,p,b,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(S,null,C,f,b,null)}function v(y,S,C,N){let A=null,H=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(H!==void 0)A=H;else if(A=C.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let F=A.uuid,B=S.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let K=k[B];K===void 0&&(K=A.clone(),k[B]=K,S.addEventListener("dispose",M)),A=K}return A.visible=S.visible,A.wireframe=S.wireframe,A.side=N===La?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,C.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(i.properties.get(A).light=C),A}function x(y,S,C,N,A,H){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&H===La)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);let B=e.update(y),k=y.material;if(Array.isArray(k)){let K=B.groups;for(let q=0,U=K.length;q<U;q++){let W=K[q],ae=k[W.materialIndex];if(ae&&ae.visible){let le=v(y,ae,N,H);y.onBeforeShadow(i,y,S,C,B,le,W),i.renderBufferDirect(C,null,B,le,y,W),y.onAfterShadow(i,y,S,C,B,le,W)}}}else if(k.visible){let K=v(y,k,N,H);y.onBeforeShadow(i,y,S,C,B,K,null),i.renderBufferDirect(C,null,B,K,y,null),y.onAfterShadow(i,y,S,C,B,K,null)}}let F=y.children;for(let B=0,k=F.length;B<k;B++)x(F[B],S,C,N,A,H)}function M(y){y.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],N=y.target.uuid;N in C&&(C[N].dispose(),delete C[N])}}this.render=function(y,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===_m&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let N=i.getRenderTarget(),A=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Cr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=m!==this.type;B&&S.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(K=>K.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,K=y.length;k<K;k++){let q=y[k],U=q.shadow;if(U===void 0){Ie("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let W=U.getFrameExtents();r.multiply(W),a.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/W.x),r.x=a.x*W.x,U.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/W.y),r.y=a.y*W.y,U.mapSize.y=a.y));let ae=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=ae,U.map===null||B===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===La){if(q.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Sn(r.x,r.y,{format:Ir,type:hi,minFilter:nn,magFilter:nn,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new Ii(r.x,r.y,Fi),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=Ua,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=qn,U.map.depthTexture.magFilter=qn}else q.isPointLight?(U.map=new ro(r.x),U.map.depthTexture=new Ps(r.x,tr)):(U.map=new Sn(r.x,r.y),U.map.depthTexture=new Ii(r.x,r.y,tr)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=Ua,this.type===Js?(U.map.depthTexture.compareFunction=ae?ed:Qu,U.map.depthTexture.minFilter=nn,U.map.depthTexture.magFilter=nn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=qn,U.map.depthTexture.magFilter=qn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let le=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,C);let _e=4294967294&U.camera.layers.mask?U.camera.layers:C.layers;for(let J=0;J<le;J++){let ce=U.getCamera(J);if(q.isPointLight){let he=U.camera,ue=U.matrix,ve=q.distance||he.far;ve!==he.far&&(he.far=ve,he.updateProjectionMatrix()),no.setFromMatrixPosition(q.matrixWorld),he.position.copy(no),_d.copy(he.position),_d.add(eS[J]),he.up.copy(tS[J]),he.lookAt(_d),he.updateMatrixWorld(),ue.makeTranslation(-no.x,-no.y,-no.z),Ig.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ig,he.coordinateSystem,he.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let he=U.getViewport(J);s.set(a.x*he.x,a.y*he.y,a.x*he.z,a.y*he.w),F.viewport(s)}n=U.getFrustum(J),x(S,C,ce,q,_e,this.type)}U.isPointLightShadow!==!0&&this.type===La&&_(U,C),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,A,H)}}function iS(i,e){let t=new function(){let I=!1,Z=new ht,E=null,T=new ht(0,0,0,0);return{setMask:function(O){E===O||I||(i.colorMask(O,O,O,O),E=O)},setLocked:function(O){I=O},setClear:function(O,X,P,z,G){G===!0&&(O*=z,X*=z,P*=z),Z.set(O,X,P,z),T.equals(Z)===!1&&(i.clearColor(O,X,P,z),T.copy(Z))},reset:function(){I=!1,E=null,T.set(-1,0,0,0)}}},n=new function(){let I=!1,Z=!1,E=null,T=null,O=null;return{setReversed:function(X){if(Z!==X){let P=e.get("EXT_clip_control");X?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT),Z=X;let z=O;O=null,this.setClear(z)}},getReversed:function(){return Z},setTest:function(X){X?ue(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(X){E===X||I||(i.depthMask(X),E=X)},setFunc:function(X){if(Z&&(X=rg[X]),T!==X){switch(X){case Qh:i.depthFunc(i.NEVER);break;case eu:i.depthFunc(i.ALWAYS);break;case tu:i.depthFunc(i.LESS);break;case Jl:i.depthFunc(i.LEQUAL);break;case nu:i.depthFunc(i.EQUAL);break;case iu:i.depthFunc(i.GEQUAL);break;case ru:i.depthFunc(i.GREATER);break;case au:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}T=X}},setLocked:function(X){I=X},setClear:function(X){O!==X&&(O=X,Z&&(X=1-X),i.clearDepth(X))},reset:function(){I=!1,E=null,T=null,O=null,Z=!1}}},r=new function(){let I=!1,Z=null,E=null,T=null,O=null,X=null,P=null,z=null,G=null;return{setTest:function(L){I||(L?ue(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(L){Z===L||I||(i.stencilMask(L),Z=L)},setFunc:function(L,Y,se){E===L&&T===Y&&O===se||(i.stencilFunc(L,Y,se),E=L,T=Y,O=se)},setOp:function(L,Y,se){X===L&&P===Y&&z===se||(i.stencilOp(L,Y,se),X=L,P=Y,z=se)},setLocked:function(L){I=L},setClear:function(L){G!==L&&(i.clearStencil(L),G=L)},reset:function(){I=!1,Z=null,E=null,T=null,O=null,X=null,P=null,z=null,G=null}}},a={},s=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],p=null,f=!1,d=null,b=null,g=null,m=null,_=null,v=null,x=null,M=new Pe(0,0,0),y=0,S=!1,C=null,N=null,A=null,H=null,F=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=K>=2);let U=null,W={},ae=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),_e=new ht().fromArray(ae),J=new ht().fromArray(le);function ce(I,Z,E,T){let O=new Uint8Array(4),X=i.createTexture();i.bindTexture(I,X),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let P=0;P<E;P++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,T,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(Z+P,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return X}let he={};function ue(I){o[I]!==!0&&(i.enable(I),o[I]=!0)}function ve(I){o[I]!==!1&&(i.disable(I),o[I]=!1)}he[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ue(i.DEPTH_TEST),n.setFunc(Jl),De(!1),re(Jh),ue(i.CULL_FACE),Le(Cr);let pe={[Ia]:i.FUNC_ADD,[xm]:i.FUNC_SUBTRACT,[ym]:i.FUNC_REVERSE_SUBTRACT};pe[Mm]=i.MIN,pe[Sm]=i.MAX;let Se={[Tm]:i.ZERO,[Em]:i.ONE,[wm]:i.SRC_COLOR,[Rm]:i.SRC_ALPHA,[Nm]:i.SRC_ALPHA_SATURATE,[Im]:i.DST_COLOR,[Pm]:i.DST_ALPHA,[Am]:i.ONE_MINUS_SRC_COLOR,[Cm]:i.ONE_MINUS_SRC_ALPHA,[Dm]:i.ONE_MINUS_DST_COLOR,[Lm]:i.ONE_MINUS_DST_ALPHA,[Om]:i.CONSTANT_COLOR,[Fm]:i.ONE_MINUS_CONSTANT_COLOR,[Um]:i.CONSTANT_ALPHA,[Bm]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(I,Z,E,T,O,X,P,z,G,L){if(I!==Cr){if(f===!1&&(ue(i.BLEND),f=!0),I===vm)O=O||Z,X=X||E,P=P||T,Z===b&&O===_||(i.blendEquationSeparate(pe[Z],pe[O]),b=Z,_=O),E===g&&T===m&&X===v&&P===x||(i.blendFuncSeparate(Se[E],Se[T],Se[X],Se[P]),g=E,m=T,v=X,x=P),z.equals(M)!==!1&&G===y||(i.blendColor(z.r,z.g,z.b,G),M.copy(z),y=G),d=I,S=!1;else if(I!==d||L!==S){if(b===Ia&&_===Ia||(i.blendEquation(i.FUNC_ADD),b=Ia,_=Ia),L)switch(I){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.ONE,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",I)}else switch(I){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $h:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",I)}g=null,m=null,v=null,x=null,M.set(0,0,0),y=0,d=I,S=L}}else f===!0&&(ve(i.BLEND),f=!1)}function De(I){C!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),C=I)}function re(I){I!==gm?(ue(i.CULL_FACE),I!==N&&(I===Jh?i.cullFace(i.BACK):I===bm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),N=I}function oe(I,Z,E){I?(ue(i.POLYGON_OFFSET_FILL),H===Z&&F===E||(H=Z,F=E,n.getReversed()&&(Z=-Z,E=-E),i.polygonOffset(Z,E))):ve(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ue,disable:ve,bindFramebuffer:function(I,Z){return c[I]!==Z&&(i.bindFramebuffer(I,Z),c[I]=Z,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Z),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Z),!0)},drawBuffers:function(I,Z){let E=u,T=!1;if(I){E=h.get(Z),E===void 0&&(E=[],h.set(Z,E));let O=I.textures;if(E.length!==O.length||E[0]!==i.COLOR_ATTACHMENT0){for(let X=0,P=O.length;X<P;X++)E[X]=i.COLOR_ATTACHMENT0+X;E.length=O.length,T=!0}}else E[0]!==i.BACK&&(E[0]=i.BACK,T=!0);T&&i.drawBuffers(E)},useProgram:function(I){return p!==I&&(i.useProgram(I),p=I,!0)},setBlending:Le,setMaterial:function(I,Z){I.side===tn?ve(i.CULL_FACE):ue(i.CULL_FACE);let E=I.side===Xt;Z&&(E=!E),De(E),I.blending===$s&&I.transparent===!1?Le(Cr):Le(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let T=I.stencilWrite;r.setTest(T),T&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:De,setCullFace:re,setLineWidth:function(I){I!==A&&(k&&i.lineWidth(I),A=I)},setPolygonOffset:oe,setScissorTest:function(I){I?ue(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+B-1),U!==I&&(i.activeTexture(I),U=I)},bindTexture:function(I,Z,E){E===void 0&&(E=U===null?i.TEXTURE0+B-1:U);let T=W[E];T===void 0&&(T={type:void 0,texture:void 0},W[E]=T),T.type===I&&T.texture===Z||(U!==E&&(i.activeTexture(E),U=E),i.bindTexture(I,Z||he[I]),T.type=I,T.texture=Z)},unbindTexture:function(){let I=W[U];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}},pixelStorei:function(I,Z){l[I]!==Z&&(i.pixelStorei(I,Z),l[I]=Z)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,Z){let E=s.get(Z);E===void 0&&(E=new WeakMap,s.set(Z,E));let T=E.get(I);T===void 0&&(T=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,T,T),E.set(I,T))},uniformBlockBinding:function(I,Z,E){let T=s.get(Z).get(I);a[T]!==E&&(i.bindBufferBase(i.UNIFORM_BUFFER,T,E),a[T]=E)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){Ue("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){Ue("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ue("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ue("WebGLState:",I)}},scissor:function(I){_e.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),_e.copy(I))},viewport:function(I){J.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),J.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},U=null,W={},c={},a={},h=new WeakMap,u=[],p=null,f=!1,d=null,b=null,g=null,m=null,_=null,v=null,x=null,M=new Pe(0,0,0),y=0,S=!1,C=null,N=null,A=null,H=null,F=null,_e.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function rS(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,b=new FinalizationRegistry(E=>d.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,T){return g?new OffscreenCanvas(E,T):ca("canvas")}function _(E,T,O){let X=1,P=Z(E);if((P.width>O||P.height>O)&&(X=O/Math.max(P.width,P.height)),X<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let z=Math.floor(X*P.width),G=Math.floor(X*P.height);p===void 0&&(p=m(z,G));let L=T?m(z,G):p;return L.width=z,L.height=G,L.getContext("2d").drawImage(E,0,0,z,G),Ie("WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+z+"x"+G+")."),L}return"data"in E&&Ie("WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),E}return E}function v(E){return E.generateMipmaps}function x(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,T,O,X,P,z=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let G;X&&(G=e.get("EXT_texture_norm16"),G||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let L=T;if(T===i.RED&&(O===i.FLOAT&&(L=i.R32F),O===i.HALF_FLOAT&&(L=i.R16F),O===i.UNSIGNED_BYTE&&(L=i.R8),O===i.UNSIGNED_SHORT&&G&&(L=G.R16_EXT),O===i.SHORT&&G&&(L=G.R16_SNORM_EXT)),T===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(L=i.R8UI),O===i.UNSIGNED_SHORT&&(L=i.R16UI),O===i.UNSIGNED_INT&&(L=i.R32UI),O===i.BYTE&&(L=i.R8I),O===i.SHORT&&(L=i.R16I),O===i.INT&&(L=i.R32I)),T===i.RG&&(O===i.FLOAT&&(L=i.RG32F),O===i.HALF_FLOAT&&(L=i.RG16F),O===i.UNSIGNED_BYTE&&(L=i.RG8),O===i.UNSIGNED_SHORT&&G&&(L=G.RG16_EXT),O===i.SHORT&&G&&(L=G.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(L=i.RG8UI),O===i.UNSIGNED_SHORT&&(L=i.RG16UI),O===i.UNSIGNED_INT&&(L=i.RG32UI),O===i.BYTE&&(L=i.RG8I),O===i.SHORT&&(L=i.RG16I),O===i.INT&&(L=i.RG32I)),T===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(L=i.RGB8UI),O===i.UNSIGNED_SHORT&&(L=i.RGB16UI),O===i.UNSIGNED_INT&&(L=i.RGB32UI),O===i.BYTE&&(L=i.RGB8I),O===i.SHORT&&(L=i.RGB16I),O===i.INT&&(L=i.RGB32I)),T===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),O===i.UNSIGNED_INT&&(L=i.RGBA32UI),O===i.BYTE&&(L=i.RGBA8I),O===i.SHORT&&(L=i.RGBA16I),O===i.INT&&(L=i.RGBA32I)),T===i.RGB&&(O===i.UNSIGNED_SHORT&&G&&(L=G.RGB16_EXT),O===i.SHORT&&G&&(L=G.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),T===i.RGBA){let Y=z?Zu:Ke.getTransfer(P);O===i.FLOAT&&(L=i.RGBA32F),O===i.HALF_FLOAT&&(L=i.RGBA16F),O===i.UNSIGNED_BYTE&&(L=Y===ft?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&G&&(L=G.RGBA16_EXT),O===i.SHORT&&G&&(L=G.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return L!==i.R16F&&L!==i.R32F&&L!==i.RG16F&&L!==i.RG32F&&L!==i.RGBA16F&&L!==i.RGBA32F||e.get("EXT_color_buffer_float"),L}function S(E,T){let O;return E?T===null||T===tr||T===Lr?O=i.DEPTH24_STENCIL8:T===Fi?O=i.DEPTH32F_STENCIL8:T===eo&&(O=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===tr||T===Lr?O=i.DEPTH_COMPONENT24:T===Fi?O=i.DEPTH_COMPONENT32F:T===eo&&(O=i.DEPTH_COMPONENT16),O}function C(E,T){return v(E)===!0||E.isFramebufferTexture&&E.minFilter!==qn&&E.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function N(E){let T=new WeakRef(E);n.get(E).__ref=T,d.add(T),b.register(E,T,T)}function A(E){let T=n.get(E).__ref;T!==void 0&&(d.delete(T),b.unregister(T))}function H(E){B(E.target)}function F(E){k(E.target)}function B(E){E.removeEventListener("dispose",H),A(E),(function(T){let O=n.get(T);if(O.__webglInit===void 0)return;let X=T.source,P=f.get(X);if(P){let z=P[O.__cacheKey];z.usedTimes--,z.usedTimes===0&&K(T),Object.keys(P).length===0&&f.delete(X)}n.remove(T)})(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function k(E){E.removeEventListener("dispose",F),A(E),(function(T){let O=n.get(T);O.__depthDisposeCallback&&O.__depthDisposeCallback();let X=T.depthTexture;if(X&&X.renderTarget===T&&B(X),T.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(O.__webglFramebuffer[z]))for(let G=0;G<O.__webglFramebuffer[z].length;G++)i.deleteFramebuffer(O.__webglFramebuffer[z][G]);else i.deleteFramebuffer(O.__webglFramebuffer[z]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[z])}else{if(Array.isArray(O.__webglFramebuffer))for(let z=0;z<O.__webglFramebuffer.length;z++)i.deleteFramebuffer(O.__webglFramebuffer[z]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let z=0;z<O.__webglColorRenderbuffer.length;z++)O.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[z]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let P=T.textures;for(let z=0,G=P.length;z<G;z++){let L=n.get(P[z]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),s.memory.textures--),n.remove(P[z])}n.remove(T)})(E)}function K(E){let T=n.get(E);i.deleteTexture(T.__webglTexture);let O=E.source;delete f.get(O)[T.__cacheKey],s.memory.textures--}let q=0;function U(E,T){let O=n.get(E);if(E.isVideoTexture&&(function(X){let P=s.render.frame;h.get(X)!==P&&(h.set(X,P),X.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let X=E.image;if(X===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else{if(X.complete!==!1)return void ue(O,E,T);Ie("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+T)}function W(E,T){let O=n.get(E);E.version>0&&O.__version!==E.version?(function(X,P,z){if(P.image.length!==6)return;let G=ce(X,P),L=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+z);let Y=n.get(L);if(L.version!==Y.__version||G===!0){t.activeTexture(i.TEXTURE0+z);let se=Ke.getPrimaries(Ke.workingColorSpace),de=P.colorSpace===Dr?null:Ke.getPrimaries(P.colorSpace),$=P.colorSpace===Dr||se===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Ee=P.isCompressedTexture||P.image[0].isCompressedTexture,fe=P.image[0]&&P.image[0].isDataTexture,ge=[];for(let ye=0;ye<6;ye++)ge[ye]=Ee||fe?fe?P.image[ye].image:P.image[ye]:_(P.image[ye],!0,r.maxCubemapSize),ge[ye]=I(P,ge[ye]);let We=ge[0],Je=a.convert(P.format,P.colorSpace),me=a.convert(P.type),Re=y(P.internalFormat,Je,me,P.normalized,P.colorSpace),ze=P.isVideoTexture!==!0,bt=Y.__version===void 0||G===!0,Qe=L.dataReady,it,ot=C(P,We);if(J(i.TEXTURE_CUBE_MAP,P),P.isDepthTexture){if(Re=S(P.format===nr,P.type),bt)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,We.width,We.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Re,We.width,We.height,0,Je,me,null)}else if(Ee){ze&&bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Re,We.width,We.height);for(let ye=0;ye<6;ye++){it=ge[ye].mipmaps;for(let He=0;He<it.length;He++){let ke=it[He];P.format!==Ui?Je!==null?ze?Qe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,0,0,ke.width,ke.height,Je,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,Re,ke.width,ke.height,0,ke.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,0,0,ke.width,ke.height,Je,me,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He,Re,ke.width,ke.height,0,Je,me,ke.data)}}}else{if(it=P.mipmaps,ze&&bt){it.length>0&&ot++;let ye=Z(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Re,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(fe){ze?Qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ge[ye].width,ge[ye].height,Je,me,ge[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Re,ge[ye].width,ge[ye].height,0,Je,me,ge[ye].data);for(let He=0;He<it.length;He++){let ke=it[He].image[ye].image;ze?Qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,0,0,ke.width,ke.height,Je,me,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,Re,ke.width,ke.height,0,Je,me,ke.data)}}else{ze?Qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Je,me,ge[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Re,Je,me,ge[ye]);for(let He=0;He<it.length;He++){let ke=it[He];ze?Qe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,0,0,Je,me,ke.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,He+1,Re,Je,me,ke.image[ye])}}}v(P)&&P.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Y.__version=L.version,P.onUpdate&&P.onUpdate(P)}X.__version=P.version})(O,E,T):t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+T)}let ae={[Na]:i.REPEAT,[Oa]:i.CLAMP_TO_EDGE,[Ql]:i.MIRRORED_REPEAT},le={[qn]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},_e={[Jm]:i.NEVER,[td]:i.ALWAYS,[$m]:i.LESS,[Qu]:i.LEQUAL,[Zm]:i.EQUAL,[ed]:i.GEQUAL,[Qm]:i.GREATER,[eg]:i.NOTEQUAL};function J(E,T){if(T.type!==Fi||e.has("OES_texture_float_linear")!==!1||T.magFilter!==nn&&T.magFilter!==Fa&&T.magFilter!==Pr&&T.magFilter!==Xn&&T.minFilter!==nn&&T.minFilter!==Fa&&T.minFilter!==Pr&&T.minFilter!==Xn||Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ae[T.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ae[T.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,ae[T.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,le[T.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,_e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qn||T.minFilter!==Pr&&T.minFilter!==Xn||T.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(E,T){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",H),N(T));let X=T.source,P=f.get(X);P===void 0&&(P={},f.set(X,P));let z=(function(G){let L=[];return L.push(G.wrapS),L.push(G.wrapT),L.push(G.wrapR||0),L.push(G.magFilter),L.push(G.minFilter),L.push(G.anisotropy),L.push(G.internalFormat),L.push(G.format),L.push(G.type),L.push(G.generateMipmaps),L.push(G.mipmapsAutoUpdate),L.push(G.premultiplyAlpha),L.push(G.flipY),L.push(G.unpackAlignment),L.push(G.colorSpace),L.join()})(T);if(z!==E.__cacheKey){P[z]===void 0&&(P[z]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,O=!0),P[z].usedTimes++;let G=P[E.__cacheKey];G!==void 0&&(P[E.__cacheKey].usedTimes--,G.usedTimes===0&&K(T)),E.__cacheKey=z,E.__webglTexture=P[z].texture}return O}function he(E,T,O){return Math.floor(Math.floor(E/O)/T)}function ue(E,T,O){let X=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=i.TEXTURE_3D);let P=ce(E,T),z=T.source;t.bindTexture(X,E.__webglTexture,i.TEXTURE0+O);let G=n.get(z);if(z.version!==G.__version||P===!0){if(t.activeTexture(i.TEXTURE0+O),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let me=Ke.getPrimaries(Ke.workingColorSpace),Re=T.colorSpace===Dr?null:Ke.getPrimaries(T.colorSpace),ze=T.colorSpace===Dr||me===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let L=_(T.image,!1,r.maxTextureSize);L=I(T,L);let Y=a.convert(T.format,T.colorSpace),se=a.convert(T.type),de,$=y(T.internalFormat,Y,se,T.normalized,T.colorSpace,T.isVideoTexture);J(X,T);let Ee=T.mipmaps,fe=T.isVideoTexture!==!0,ge=G.__version===void 0||P===!0,We=z.dataReady,Je=C(T,L);if(T.isDepthTexture)$=S(T.format===nr,T.type),ge&&(fe?t.texStorage2D(i.TEXTURE_2D,1,$,L.width,L.height):t.texImage2D(i.TEXTURE_2D,0,$,L.width,L.height,0,Y,se,null));else if(T.isDataTexture)if(Ee.length>0){fe&&ge&&t.texStorage2D(i.TEXTURE_2D,Je,$,Ee[0].width,Ee[0].height);for(let me=0,Re=Ee.length;me<Re;me++)de=Ee[me],fe?We&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,de.width,de.height,Y,se,de.data):t.texImage2D(i.TEXTURE_2D,me,$,de.width,de.height,0,Y,se,de.data);T.generateMipmaps=!1}else fe?(ge&&t.texStorage2D(i.TEXTURE_2D,Je,$,L.width,L.height),We&&(function(me,Re,ze,bt){let Qe=me.updateRanges;if(Qe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re.width,Re.height,ze,bt,Re.data);else{Qe.sort((ke,Ut)=>ke.start-Ut.start);let it=0;for(let ke=1;ke<Qe.length;ke++){let Ut=Qe[it],Pt=Qe[ke],vt=Ut.start+Ut.count,jt=he(Pt.start,Re.width,4),Un=he(Ut.start,Re.width,4);Pt.start<=vt+1&&jt===Un&&he(Pt.start+Pt.count-1,Re.width,4)===jt?Ut.count=Math.max(Ut.count,Pt.start+Pt.count-Ut.start):(++it,Qe[it]=Pt)}Qe.length=it+1;let ot=t.getParameter(i.UNPACK_ROW_LENGTH),ye=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Re.width);for(let ke=0,Ut=Qe.length;ke<Ut;ke++){let Pt=Qe[ke],vt=Math.floor(Pt.start/4),jt=Math.ceil(Pt.count/4),Un=vt%Re.width,V=Math.floor(vt/Re.width),No=jt;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Un),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Un,V,No,1,ze,bt,Re.data)}me.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ot),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}})(T,L,Y,se)):t.texImage2D(i.TEXTURE_2D,0,$,L.width,L.height,0,Y,se,L.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,$,Ee[0].width,Ee[0].height,L.depth);for(let me=0,Re=Ee.length;me<Re;me++)if(de=Ee[me],T.format!==Ui)if(Y!==null)if(fe){if(We)if(T.layerUpdates.size>0){let ze=ud(de.width,de.height,T.format,T.type);for(let bt of T.layerUpdates){let Qe=de.data.subarray(bt*ze/de.data.BYTES_PER_ELEMENT,(bt+1)*ze/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,bt,de.width,de.height,1,Y,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,de.width,de.height,L.depth,Y,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,$,de.width,de.height,L.depth,0,de.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,de.width,de.height,L.depth,Y,se,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,$,de.width,de.height,L.depth,0,Y,se,de.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{fe&&ge&&t.texStorage2D(i.TEXTURE_2D,Je,$,Ee[0].width,Ee[0].height);for(let me=0,Re=Ee.length;me<Re;me++)de=Ee[me],T.format!==Ui?Y!==null?fe?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,de.width,de.height,Y,de.data):t.compressedTexImage2D(i.TEXTURE_2D,me,$,de.width,de.height,0,de.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?We&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,de.width,de.height,Y,se,de.data):t.texImage2D(i.TEXTURE_2D,me,$,de.width,de.height,0,Y,se,de.data)}else if(T.isDataArrayTexture)if(fe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,$,L.width,L.height,L.depth),We)if(T.layerUpdates.size>0){let me=ud(L.width,L.height,T.format,T.type);for(let Re of T.layerUpdates){let ze=L.data.subarray(Re*me/L.data.BYTES_PER_ELEMENT,(Re+1)*me/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Re,L.width,L.height,1,Y,se,ze)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,Y,se,L.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,L.width,L.height,L.depth,0,Y,se,L.data);else if(T.isData3DTexture)fe?(ge&&t.texStorage3D(i.TEXTURE_3D,Je,$,L.width,L.height,L.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,Y,se,L.data)):t.texImage3D(i.TEXTURE_3D,0,$,L.width,L.height,L.depth,0,Y,se,L.data);else if(T.isFramebufferTexture){if(ge)if(fe)t.texStorage2D(i.TEXTURE_2D,Je,$,L.width,L.height);else{let me=L.width,Re=L.height;for(let ze=0;ze<Je;ze++)t.texImage2D(i.TEXTURE_2D,ze,$,me,Re,0,Y,se,null),me>>=1,Re>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),L.parentNode!==me)return me.appendChild(L),u.add(T),me.onpaint=Re=>{let ze=Re.changedElements;for(let bt of u)ze.includes(bt.image)&&(bt.needsUpdate=!0)},void me.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,L);else{let ze=i.RGBA,bt=i.RGBA,Qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ze,bt,Qe,L)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(fe&&ge){let me=Z(Ee[0]);t.texStorage2D(i.TEXTURE_2D,Je,$,me.width,me.height)}for(let me=0,Re=Ee.length;me<Re;me++)de=Ee[me],fe?We&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Y,se,de):t.texImage2D(i.TEXTURE_2D,me,$,Y,se,de);T.generateMipmaps=!1}else if(fe){if(ge){let me=Z(L);t.texStorage2D(i.TEXTURE_2D,Je,$,me.width,me.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,se,L)}else t.texImage2D(i.TEXTURE_2D,0,$,Y,se,L);v(T)&&T.mipmapsAutoUpdate===!0&&x(X),G.__version=z.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function ve(E,T,O,X,P,z){let G=a.convert(O.format,O.colorSpace),L=a.convert(O.type),Y=y(O.internalFormat,G,L,O.normalized,O.colorSpace),se=n.get(T),de=n.get(O);if(de.__renderTarget=T,!se.__hasExternalTextures){let $=Math.max(1,T.width>>z),Ee=Math.max(1,T.height>>z);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?t.texImage3D(P,z,Y,$,Ee,T.depth,0,G,L,null):t.texImage2D(P,z,Y,$,Ee,0,G,L,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,P,de.__webglTexture,0,re(T)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,P,de.__webglTexture,z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(E,T,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),T.depthBuffer){let X=T.depthTexture,P=X&&X.isDepthTexture?X.type:null,z=S(T.stencilBuffer,P),G=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(T),z,T.width,T.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(T),z,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,E)}else{let X=T.textures;for(let P=0;P<X.length;P++){let z=X[P],G=a.convert(z.format,z.colorSpace),L=a.convert(z.type),Y=y(z.internalFormat,G,L,z.normalized,z.colorSpace);oe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(T),Y,T.width,T.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(T),Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(E,T,O){let X=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let P=n.get(T.depthTexture);P.__renderTarget=T;let z=X?T.depthTexture.image[0]:T.depthTexture.image;P.__webglTexture&&z.width===T.width&&z.height===T.height||(z.width=T.width,z.height=T.height,T.depthTexture.needsUpdate=!0),X?W(T.depthTexture,0):U(T.depthTexture,0);let G=P.__webglTexture,L=re(T),Y=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,se=T.depthTexture.format===nr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ua)oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Y,G,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,se,Y,G,0);else{if(T.depthTexture.format!==nr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Y,G,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,se,Y,G,0)}}function Le(E){let T=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){let P=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",P)};X.addEventListener("dispose",P),T.__depthDisposeCallback=P}T.__boundDepthTexture=X}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(O)for(let X=0;X<6;X++)Se(T.__webglFramebuffer[X],E,X);else E.texture.mipmaps.length>0?Se(T.__webglFramebuffer[0],E,0):Se(T.__webglFramebuffer,E,0);else if(O){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=i.createRenderbuffer(),pe(T.__webglDepthbuffer[X],E,!1);else{let P=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=T.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,z)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pe(T.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,P)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let De=[];function re(E){return Math.min(r.maxSamples,E.samples)}function oe(E){let T=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function I(E,T){let O=E.colorSpace,X=E.format,P=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==mn&&O!==Dr&&(Ke.getTransfer(O)===ft?X===Ui&&P===Kn||Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",O)),T}function Z(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=q;return E>=r.maxTextures&&Ie("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,E},this.resetTextureUnits=function(){q=0},this.getTextureUnits=function(){return q},this.setTextureUnits=function(E){q=E},this.setTexture2D=U,this.setTexture2DArray=function(E,T){let O=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version?ue(O,E,T):(E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+T))},this.setTexture3D=function(E,T){let O=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version?ue(O,E,T):t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+T)},this.setTextureCube=W,this.rebindTextures=function(E,T,O){let X=n.get(E);T!==void 0&&ve(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Le(E)},this.setupRenderTarget=function(E){let T=E.texture,O=n.get(E),X=n.get(T);E.addEventListener("dispose",F),N(E);let P=E.textures,z=E.isWebGLCubeRenderTarget===!0,G=P.length>1;if(G||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=T.version,s.memory.textures++),z){O.__webglFramebuffer=[];for(let L=0;L<6;L++)if(T.mipmaps.length>0){O.__webglFramebuffer[L]=[];for(let Y=0;Y<T.mipmaps.length;Y++)O.__webglFramebuffer[L][Y]=i.createFramebuffer()}else O.__webglFramebuffer[L]=i.createFramebuffer()}else{if(T.mipmaps.length>0){O.__webglFramebuffer=[];for(let L=0;L<T.mipmaps.length;L++)O.__webglFramebuffer[L]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(G)for(let L=0,Y=P.length;L<Y;L++){let se=n.get(P[L]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),s.memory.textures++)}if(E.samples>0&&oe(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let L=0;L<P.length;L++){let Y=P[L];O.__webglColorRenderbuffer[L]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[L]);let se=a.convert(Y.format,Y.colorSpace),de=a.convert(Y.type),$=y(Y.internalFormat,se,de,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),Ee=re(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,$,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,O.__webglColorRenderbuffer[L])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),J(i.TEXTURE_CUBE_MAP,T);for(let L=0;L<6;L++)if(T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)ve(O.__webglFramebuffer[L][Y],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,Y);else ve(O.__webglFramebuffer[L],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);v(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(G){for(let L=0,Y=P.length;L<Y;L++){let se=P[L],de=n.get(se),$=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,de.__webglTexture),J($,se),ve(O.__webglFramebuffer,E,se,i.COLOR_ATTACHMENT0+L,$,0),v(se)&&x($)}t.unbindTexture()}else{let L=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,X.__webglTexture),J(L,T),T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)ve(O.__webglFramebuffer[Y],E,T,i.COLOR_ATTACHMENT0,L,Y);else ve(O.__webglFramebuffer,E,T,i.COLOR_ATTACHMENT0,L,0);v(T)?x(L):T.mipmaps.length>0&&i.texParameteri(L,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Le(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let O=0,X=T.length;O<X;O++){let P=T[O];if(v(P)&&P.mipmapsAutoUpdate===!0){let z=M(E),G=n.get(P).__webglTexture;t.bindTexture(z,G),x(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(oe(E)===!1){let T=E.textures,O=E.width,X=E.height,P=i.COLOR_BUFFER_BIT,z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=n.get(E),L=T.length>1;if(L)for(let Y=0;Y<T.length;Y++)t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let Y=0;Y<T.length;Y++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),L){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let se=n.get(T[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,O,X,0,0,O,X,P,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+Y),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&De.push(z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),L)for(let Y=0;Y<T.length;Y++){t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let se=n.get(T[Y]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let T=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=oe,this.dispose=function(){for(let E of d){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):B(T))}d.clear(),u.clear()}}function aS(i,e){return{convert:function(t,n=Dr){let r,a=Ke.getTransfer(n);if(t===Kn)return i.UNSIGNED_BYTE;if(t===fu)return i.UNSIGNED_SHORT_4_4_4_4;if(t===mu)return i.UNSIGNED_SHORT_5_5_5_1;if(t===jm)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Wm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Hm)return i.BYTE;if(t===Vm)return i.SHORT;if(t===eo)return i.UNSIGNED_SHORT;if(t===pu)return i.INT;if(t===tr)return i.UNSIGNED_INT;if(t===Fi)return i.FLOAT;if(t===hi)return i.HALF_FLOAT;if(t===qm)return i.ALPHA;if(t===Xm)return i.RGB;if(t===Ui)return i.RGBA;if(t===Ua)return i.DEPTH_COMPONENT;if(t===nr)return i.DEPTH_STENCIL;if(t===Km)return i.RED;if(t===gu)return i.RED_INTEGER;if(t===Ir)return i.RG;if(t===bu)return i.RG_INTEGER;if(t===_u)return i.RGBA_INTEGER;if(t===tc||t===nc||t===ic||t===rc)if(a===ft){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===vu||t===xu||t===yu||t===Mu){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===xu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Su||t===Tu||t===Eu||t===wu||t===Au||t===ac||t===Ru){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Su||t===Tu)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Eu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===wu)return r.COMPRESSED_R11_EAC;if(t===Au)return r.COMPRESSED_SIGNED_R11_EAC;if(t===ac)return r.COMPRESSED_RG11_EAC;if(t===Ru)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===Cu||t===Pu||t===Lu||t===Iu||t===Du||t===Nu||t===Ou||t===Fu||t===Uu||t===Bu||t===zu||t===ku||t===Gu||t===Hu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Cu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Pu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Lu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Iu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Du)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Nu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ou)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Fu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Uu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Bu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===zu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ku)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Gu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Hu)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Vu||t===ju||t===Wu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Vu)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ju)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===qu||t===Xu||t===sc||t===Ku){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===qu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Lr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var sS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oS=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ls(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:sS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends Wn{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,b=typeof XRWebGLBinding<"u",g=new Ed,m={},_=t.getContextAttributes(),v=null,x=null,M=[],y=[],S=new ie,C=null,N=null,A=new At;A.viewport=new ht;let H=new At;H.viewport=new ht;let F=[A,H],B=new Kl,k=null,K=null;function q(J){let ce=y.indexOf(J.inputSource);if(ce===-1)return;let he=M[ce];he!==void 0&&(he.update(J.inputSource,J.frame,c||s),he.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",W);for(let J=0;J<M.length;J++){let ce=y[J];ce!==null&&(y[J]=null,M[J].disconnect(ce))}k=null,K=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(v),f=null,p=null,u=null,r=null,x=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}function W(J){for(let ce=0;ce<J.removed.length;ce++){let he=J.removed[ce],ue=y.indexOf(he);ue>=0&&(y[ue]=null,M[ue].disconnect(he))}for(let ce=0;ce<J.added.length;ce++){let he=J.added[ce],ue=y.indexOf(he);if(ue===-1){for(let pe=0;pe<M.length;pe++){if(pe>=y.length){y.push(he),ue=pe;break}if(y[pe]===null){y[pe]=he,ue=pe;break}}if(ue===-1)break}let ve=M[ue];ve&&ve.connect(he)}}function ae(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=M[J];return ce===void 0&&(ce=new pa,M[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=M[J];return ce===void 0&&(ce=new pa,M[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=M[J];return ce===void 0&&(ce=new pa,M[J]=ce),ce.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",U),r.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,he=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?nr:Ua,he=_.stencil?Lr:tr);let ve={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};u=this.getBinding(),p=u.createProjectionLayer(ve),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Sn(p.textureWidth,p.textureHeight,{format:Ui,type:Kn,depthTexture:new Ii(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Ui,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(J){if(r===null)return;let ce=J.near,he=J.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(he=g.depthFar)),B.near=H.near=A.near=ce,B.far=H.far=A.far=he,k===B.near&&K===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),k=B.near,K=B.far),B.layers.mask=6|J.layers.mask,A.layers.mask=-5&B.layers.mask,H.layers.mask=-3&B.layers.mask;let ue=J.parent,ve=B.cameras;ae(B,ue);for(let pe=0;pe<ve.length;pe++)ae(ve[pe],ue);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),(function(pe,Se,Le){Le===null?pe.matrix.copy(Se.matrixWorld):(pe.matrix.copy(Le.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Se.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Se.projectionMatrix),pe.projectionMatrixInverse.copy(Se.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=2*Mr*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)})(J,B,ue)},this.getCamera=function(){return B},this.getFoveation=function(){if(p!==null||f!==null)return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(J){return m[J]};let le=null,_e=new Dg;_e.setAnimationLoop(function(J,ce){if(h=ce.getViewerPose(c||s),d=ce,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ue=!1;he.length!==B.cameras.length&&(B.cameras.length=0,ue=!0);for(let pe=0;pe<he.length;pe++){let Se=he[pe],Le=null;if(f!==null)Le=f.getViewport(Se);else{let re=u.getViewSubImage(p,Se);Le=re.viewport,pe===0&&(e.setRenderTargetTextures(x,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(x))}let De=F[pe];De===void 0&&(De=new At,De.layers.enable(pe),De.viewport=new ht,F[pe]=De),De.matrix.fromArray(Se.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Se.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Le.x,Le.y,Le.width,Le.height),pe===0&&(B.matrix.copy(De.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ue===!0&&B.cameras.push(De)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let pe=u.getDepthInformation(he[0]);pe&&pe.isValid&&pe.texture&&g.init(pe,r.renderState)}if(ve&&ve.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let pe=0;pe<he.length;pe++){let Se=he[pe].camera;if(Se){let Le=m[Se];Le||(Le=new Ls,m[Se]=Le);let De=u.getCameraImage(Se);Le.sourceTexture=De}}}}for(let he=0;he<M.length;he++){let ue=y[he],ve=M[he];ue!==null&&ve!==void 0&&ve.update(ue,ce,c||s)}le&&le(J,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),d=null}),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}},lS=new Ne,Gg=new Be;function cS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Xt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Xt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(lS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Gg),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,cd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function hS(i,e,t,n){let r={},a={};function s(u,p,f,d){if((function(b,g,m,_){let v=b.value,x=g+"_"+m;if(Array.isArray(v)){_[x]===void 0&&(_[x]=[]);let M=_[x],y=!1;for(let S=0;S<v.length;S++)l(v[S],M,S)===!0&&(y=!0);return y}return l(v,_,x)})(u,p,f,d)===!0){let b=u.__offset,g=u.value;if(Array.isArray(g)){let m=0;for(let _=0;_<g.length;_++){let v=g[_],x=c(v,!0);o(v,u.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,u.__data)}}function o(u,p,f){typeof u=="number"||typeof u=="boolean"?p[f]=u:u.isMatrix3?(p[f]=u.elements[0],p[f+1]=u.elements[1],p[f+2]=u.elements[2],p[f+3]=0,p[f+4]=u.elements[3],p[f+5]=u.elements[4],p[f+6]=u.elements[5],p[f+7]=0,p[f+8]=u.elements[6],p[f+9]=u.elements[7],p[f+10]=u.elements[8],p[f+11]=0):ArrayBuffer.isView(u)?p.set(u.subarray(0,p.length-f),f):u.toArray(p,f)}function l(u,p,f){if(p[f]===void 0)return typeof u=="number"||typeof u=="boolean"?p[f]=u:ArrayBuffer.isView(u)?p[f]=u.slice():p[f]=u.clone(),!0;{let d=p[f];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return p[f]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,p){let f={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(f.boundary=4,f.storage=4):u.isVector2?(f.boundary=8,f.storage=8):u.isVector3||u.isColor?(f.boundary=16,f.storage=12):u.isVector4?(f.boundary=16,f.storage=16):u.isMatrix3?(f.boundary=16,f.storage=48):u.isMatrix4?(f.boundary=16,f.storage=64):u.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(f.boundary=16,f.storage=u.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",u),p===!0&&(f.boundary=16,f.storage=16*Math.ceil(f.storage/16)),f}function h(u){let p=u.target;p.removeEventListener("dispose",h),i.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(u,p){let f=p.program;n.uniformBlockBinding(u,f,r[u.id])},update:function(u,p){let f=r[u.id];f===void 0&&((function(g){let m=g.uniforms,_=0,v=16;for(let M=0,y=m.length;M<y;M++){let S=Array.isArray(m[M])?m[M]:[m[M]];for(let C=0,N=S.length;C<N;C++){let A=S[C],H=Array.isArray(A.value)?A.value:[A.value],F=Array.isArray(m[M])||Array.isArray(A.value),B=_;for(let K=0,q=H.length;K<q;K++){let U=c(H[K],F),W=_%v,ae=W%U.boundary,le=W+ae;_+=ae,le!==0&&v-le<U.storage&&(_+=v-le),K===0&&(B=_),_+=U.storage}let k=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new k((_-B)/Float32Array.BYTES_PER_ELEMENT),A.__offset=B}}let x=_%v;x>0&&(_+=v-x),g.__size=_,g.__cache={}})(u),f=(function(g){let m=i.createBuffer(),_=g.__size,v=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,_,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(u),r[u.id]=f,u.addEventListener("dispose",h));let d=p.program;n.updateUBOMapping(u,d);let b=e.render.frame;a[u.id]!==b&&((function(g){let m=r[g.id],_=g.uniforms,v=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,M=_.length;x<M;x++){let y=_[x];if(Array.isArray(y))for(let S=0,C=y.length;S<C;S++)s(y[S],x,S,v);else s(y,x,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),a[u.id]=b)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);r={},a={}}}}Gg.set(-1,0,0,0,1,0,0,0,1);var uS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function dS(){return ui===null&&(ui=new ba(uS,16,16,Ir,hi),ui.name="DFG_LUT",ui.minFilter=nn,ui.magFilter=nn,ui.wrapS=Oa,ui.wrapT=Oa,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var dc=class{constructor(e={}){let{canvas:t=tg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Kn}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=s;let b=f,g=new Set([_u,bu,gu]),m=new Set([Kn,tr,eo,Lr,fu,mu]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,y=null,S=[],C=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,H=!1,F=null,B=null,k=null,K=null;this._outputColorSpace=fn;let q=0,U=0,W=null,ae=-1,le=null,_e=new ht,J=new ht,ce=null,he=new Pe(0),ue=0,ve=t.width,pe=t.height,Se=1,Le=null,De=null,re=new ht(0,0,ve,pe),oe=new ht(0,0,ve,pe),I=!1,Z=new Li,E=new ws,T=!1,O=!1,X=new Ne,P=new w,z=new ht,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function Y(){return W===null?Se:1}let se,de,$,Ee,fe,ge,We,Je,me,Re,ze,bt,Qe,it,ot,ye,He,ke,Ut,Pt,vt,jt,Un,V=n;function No(R,j){return t.getContext(R,j)}try{let R={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qc,!1),t.addEventListener("webglcontextrestored",eh,!1),t.addEventListener("webglcontextcreationerror",th,!1),V===null){let j="webgl2";if(V=No(j,R),V===null)throw No(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zc()}catch(R){throw t.removeEventListener("webglcontextlost",Qc,!1),t.removeEventListener("webglcontextrestored",eh,!1),t.removeEventListener("webglcontextcreationerror",th,!1),Ue("WebGLRenderer: "+R.message),R}function Zc(){se=new T1(V),se.init(),vt=new aS(V,se),de=new g1(V,se,e,vt),$=new iS(V,se),de.reversedDepthBuffer&&p&&$.buffers.depth.setReversed(!0),B=V.createFramebuffer(),k=V.createFramebuffer(),K=V.createFramebuffer(),Ee=new A1(V),fe=new VM,ge=new rS(V,se,$,fe,de,vt,Ee),We=new S1(A),Je=new Iv(V),jt=new f1(V,Je),me=new E1(V,Je,Ee,jt),Re=new C1(V,me,Je,jt,Ee),ke=new R1(V,de,ge),ot=new b1(fe),ze=new HM(A,We,se,de,jt,ot),bt=new cS(A,fe),Qe=new WM,it=new $M(se),He=new p1(A,We,$,Re,d,l),ye=new nS(A,Re,de),Un=new hS(V,Ee,de,$),Ut=new m1(V,se,Ee),Pt=new w1(V,se,Ee),Ee.programs=ze.programs,A.capabilities=de,A.extensions=se,A.properties=fe,A.renderLists=Qe,A.shadowMap=ye,A.state=$,A.info=Ee}b!==Kn&&(N=new L1(b,t.width,t.height,o,r,a));let Dt=new wd(A,V);function Qc(R){R.preventDefault(),_s("WebGLRenderer: Context Lost."),H=!0}function eh(){_s("WebGLRenderer: Context Restored."),H=!1;let R=Ee.autoReset,j=ye.enabled,Q=ye.autoUpdate,ne=ye.needsUpdate,te=ye.type;Zc(),Ee.autoReset=R,ye.enabled=j,ye.autoUpdate=Q,ye.needsUpdate=ne,ye.type=te}function th(R){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function sf(R){let j=R.target;j.removeEventListener("dispose",sf),(function(Q){(function(ne){let te=fe.get(ne).programs;te!==void 0&&(te.forEach(function(be){ze.releaseProgram(be)}),ne.isShaderMaterial&&ze.releaseShaderCache(ne))})(Q),fe.remove(Q)})(j)}function of(R,j,Q,ne){F!==null&&R.isNodeMaterial&&F.setObject(ne,R),T===!0&&ot.setState(R,Q,!1),R.transparent===!0&&R.side===tn&&R.forceSinglePass===!1?(R.side=Xt,R.needsUpdate=!0,Qa(R,j,ne),R.side=er,R.needsUpdate=!0,Qa(R,j,ne),R.side=tn):Qa(R,j,ne)}this.xr=Dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(R){R!==void 0&&(Se=R,this.setSize(ve,pe,!1))},this.getSize=function(R){return R.set(ve,pe)},this.setSize=function(R,j,Q=!0){Dt.isPresenting?Ie("WebGLRenderer: Can't change size while VR device is presenting."):(ve=R,pe=j,t.width=Math.floor(R*Se),t.height=Math.floor(j*Se),Q===!0&&(t.style.width=R+"px",t.style.height=j+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,R,j))},this.getDrawingBufferSize=function(R){return R.set(ve*Se,pe*Se).floor()},this.setDrawingBufferSize=function(R,j,Q){ve=R,pe=j,Se=Q,t.width=Math.floor(R*Q),t.height=Math.floor(j*Q),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(b!==Kn){if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(R||[])}else Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(R){return R.copy(_e)},this.getViewport=function(R){return R.copy(re)},this.setViewport=function(R,j,Q,ne){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,j,Q,ne),$.viewport(_e.copy(re).multiplyScalar(Y()).round())},this.getScissor=function(R){return R.copy(oe)},this.setScissor=function(R,j,Q,ne){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,j,Q,ne),$.scissor(J.copy(oe).multiplyScalar(Y()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(R){$.setScissorTest(I=R)},this.setOpaqueSort=function(R){Le=R},this.setTransparentSort=function(R){De=R},this.getClearColor=function(R){return R.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,Q=!0){let ne=0;if(R){let te=!1;if(W!==null){let be=W.texture.format;te=g.has(be)}if(te){let be=W.texture.type,Me=m.has(be),Te=He.getClearColor(),Ae=He.getClearAlpha(),Oe=Te.r,et=Te.g,rt=Te.b;Me?(_[0]=Oe,_[1]=et,_[2]=rt,_[3]=Ae,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=Oe,v[1]=et,v[2]=rt,v[3]=Ae,V.clearBufferiv(V.COLOR,0,v))}else ne|=V.COLOR_BUFFER_BIT}j&&(ne|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(ne|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&V.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Qc,!1),t.removeEventListener("webglcontextrestored",eh,!1),t.removeEventListener("webglcontextcreationerror",th,!1),He.dispose(),Qe.dispose(),it.dispose(),ge.dispose(),fe.dispose(),We.dispose(),Re.dispose(),me.dispose(),jt.dispose(),Un.dispose(),ze.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",lf),Dt.removeEventListener("sessionend",cf),mr.stop()},this.renderBufferDirect=function(R,j,Q,ne,te,be){j===null&&(j=G);let Me=te.isMesh&&te.matrixWorld.determinantAffine()<0,Te=(function(Ze,xt,Kt,Ge,Ve){xt.isScene!==!0&&(xt=G),ge.resetTextureUnits();let Bn=xt.fog,rh=Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial||Ge.isMeshPhongMaterial?xt.environment:null,es=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ke.workingColorSpace,ts=Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial&&!Ge.envMap||Ge.isMeshPhongMaterial&&!Ge.envMap,ei=We.get(Ge.envMap||rh,ts),Xr=Ge.vertexColors===!0&&!!Kt.attributes.color&&Kt.attributes.color.itemSize===4,bi=!!Kt.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),ah=!!Kt.morphAttributes.position,Kr=!!Kt.morphAttributes.normal,$b=!!Kt.morphAttributes.color,sh=ci;Ge.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(sh=A.toneMapping));let bf=Kt.morphAttributes.position||Kt.morphAttributes.normal||Kt.morphAttributes.color,Zb=bf!==void 0?bf.length:0,qe=fe.get(Ge),_i=y.state.lights;if(T===!0&&(O===!0||Ze!==le)){let gt=Ze===le&&Ge.id===ae;ot.setState(Ge,Ze,gt)}let zn=!1,oh=!1;Ge.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==_i.state.version||Ve.isBatchedMesh&&qe.batching===!1?zn=!0:Ve.isBatchedMesh||qe.batching!==!0?Ve.isBatchedMesh&&qe.batchingColor===!0&&Ve._colorsTexture===null||Ve.isBatchedMesh&&qe.batchingColor===!1&&Ve._colorsTexture!==null||Ve.isInstancedMesh&&qe.instancing===!1?zn=!0:Ve.isInstancedMesh||qe.instancing!==!0?Ve.isSkinnedMesh&&qe.skinning===!1?zn=!0:Ve.isSkinnedMesh||qe.skinning!==!0?Ve.isInstancedMesh&&qe.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&qe.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&qe.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&qe.instancingMorph===!1&&Ve.morphTexture!==null||qe.envMap!==ei||Ge.fog===!0&&qe.fog!==Bn?zn=!0:qe.numClippingPlanes===void 0||qe.numClippingPlanes===ot.numPlanes&&qe.numIntersection===ot.numIntersection?qe.vertexAlphas!==Xr||qe.vertexTangents!==bi||qe.morphTargets!==ah||qe.morphNormals!==Kr||qe.morphColors!==$b||qe.morphTargetsCount!==Zb||qe.numLightProbeGrids!==pf(y.state.lightProbeGridArray)?zn=!0:qe.outputColorSpace===es&&qe.toneMapping===sh||(oh=!0):zn=!0:zn=!0:zn=!0:zn=!0:(zn=!0,qe.__version=Ge.version);let Hi=qe.currentProgram;zn!==!0&&oh!==!0||(Hi=oh===!0?(function(gt,Pn,kn,is,vf){let gr=fe.get(gt),xf=gr.currentProgram.id+","+is+","+vf,rs=gr.programVariants.get(xf);return rs===void 0?(rs=Qa(gt,Pn,kn),gr.programVariants.set(xf,rs)):(gr.currentProgram=rs,gr.uniformsList=null,gr.outputColorSpace=is,gr.toneMapping=vf),rs})(Ge,xt,Ve,es,sh):Qa(Ge,xt,Ve),F&&Ge.isNodeMaterial&&F.onUpdateProgram(Ge,Hi,qe));let _f=!1,ns=!1,lh=!1,yt=Hi.getUniforms(),Rn=qe.uniforms;if($.useProgram(Hi.program)&&(_f=!0,ns=!0,lh=!0),Ge.id!==ae&&(ae=Ge.id,ns=!0),_f||le!==Ze){$.buffers.depth.getReversed()&&Ze.reversedDepth!==!0&&(Ze._reversedDepth=!0,Ze.updateProjectionMatrix()),yt.setValue(V,"projectionMatrix",Ze.projectionMatrix),yt.setValue(V,"viewMatrix",Ze.matrixWorldInverse);let gt=yt.map.cameraPosition;gt!==void 0&&gt.setValue(V,P.setFromMatrixPosition(Ze.matrixWorld)),de.logarithmicDepthBuffer&&yt.setValue(V,"logDepthBufFC",2/(Math.log(Ze.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&yt.setValue(V,"isOrthographic",Ze.isOrthographicCamera===!0),le!==Ze&&(le=Ze,ns=!0,lh=!0)}if(qe.needsLights&&(_i.state.sunShadowMap.length>0&&yt.setValue(V,"sunShadowMap",_i.state.sunShadowMap,ge),_i.state.directionalShadowMap.length>0&&yt.setValue(V,"directionalShadowMap",_i.state.directionalShadowMap,ge),_i.state.spotShadowMap.length>0&&yt.setValue(V,"spotShadowMap",_i.state.spotShadowMap,ge),_i.state.pointShadowMap.length>0&&yt.setValue(V,"pointShadowMap",_i.state.pointShadowMap,ge)),Ve.isSkinnedMesh){yt.setOptional(V,Ve,"bindMatrix"),yt.setOptional(V,Ve,"bindMatrixInverse");let gt=Ve.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),yt.setValue(V,"boneTexture",gt.boneTexture,ge))}Ve.isBatchedMesh&&(yt.setOptional(V,Ve,"batchingTexture"),yt.setValue(V,"batchingTexture",Ve._matricesTexture,ge),yt.setOptional(V,Ve,"batchingIdTexture"),yt.setValue(V,"batchingIdTexture",Ve._indirectTexture,ge),yt.setOptional(V,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&yt.setValue(V,"batchingColorTexture",Ve._colorsTexture,ge));let ch=Kt.morphAttributes;if(ch.position===void 0&&ch.normal===void 0&&ch.color===void 0||ke.update(Ve,Kt,Hi),(ns||qe.receiveShadow!==Ve.receiveShadow)&&(qe.receiveShadow=Ve.receiveShadow,yt.setValue(V,"receiveShadow",Ve.receiveShadow)),(Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial||Ge.isMeshPhongMaterial)&&Ge.envMap===null&&xt.environment!==null&&(Rn.envMapIntensity.value=xt.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=dS()),ns){if(yt.setValue(V,"toneMappingExposure",A.toneMappingExposure),qe.needsLights&&(vn=lh,(Cn=Rn).ambientLightColor.needsUpdate=vn,Cn.lightProbe.needsUpdate=vn,Cn.sunLights.needsUpdate=vn,Cn.sunLightShadows.needsUpdate=vn,Cn.directionalLights.needsUpdate=vn,Cn.directionalLightShadows.needsUpdate=vn,Cn.pointLights.needsUpdate=vn,Cn.pointLightShadows.needsUpdate=vn,Cn.spotLights.needsUpdate=vn,Cn.spotLightShadows.needsUpdate=vn,Cn.rectAreaLights.needsUpdate=vn,Cn.hemisphereLights.needsUpdate=vn),Bn&&Ge.fog===!0&&bt.refreshFogUniforms(Rn,Bn),bt.refreshMaterialUniforms(Rn,Ge,Se,pe,y.state.transmissionRenderTarget[Ze.id]),qe.needsLights&&qe.numLightProbeGrids>0){let gt=x,Pn=0;for(let kn of y.state.lightProbeGridArray)kn.texture!==null&&(gt.textures[Pn]=kn.texture,gt.min[Pn]=kn.boundingBox.min,gt.max[Pn]=kn.boundingBox.max,gt.resolution[Pn]=kn.resolution,Pn++);for(let kn in gt)gt[kn].length=Pn;Rn.probesSH.value=gt.textures,Rn.probesMin.value=gt.min,Rn.probesMax.value=gt.max,Rn.probesResolution.value=gt.resolution}za.upload(V,ff(qe),Rn,ge)}var Cn,vn;if(Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&(za.upload(V,ff(qe),Rn,ge),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&yt.setValue(V,"center",Ve.center),yt.setValue(V,"modelViewMatrix",Ve.modelViewMatrix),yt.setValue(V,"normalMatrix",Ve.normalMatrix),yt.setValue(V,"modelMatrix",Ve.matrixWorld),Ge.uniformsGroups!==void 0){let gt=Ge.uniformsGroups;for(let Pn=0,kn=gt.length;Pn<kn;Pn++){let is=gt[Pn];Un.update(is,Hi),Un.bind(is,Hi)}}return Hi})(R,j,Q,ne,te);$.setMaterial(ne,Me);let Ae=Q.index,Oe=1;if(ne.wireframe===!0){if(Ae=me.getWireframeAttribute(Q),Ae===void 0)return;Oe=2}let et=Q.drawRange,rt=Q.attributes.position,Ce=et.start*Oe,$e=(et.start+et.count)*Oe;be!==null&&(Ce=Math.max(Ce,be.start*Oe),$e=Math.min($e,(be.start+be.count)*Oe)),Ae!==null?(Ce=Math.max(Ce,0),$e=Math.min($e,Ae.count)):rt!=null&&(Ce=Math.max(Ce,0),$e=Math.min($e,rt.count));let Wt=$e-Ce;if(Wt<0||Wt===1/0)return;let Mt;jt.setup(te,ne,Te,Q,Ae);let St=Ut;if(Ae!==null&&(Mt=Je.get(Ae),St=Pt,St.setIndex(Mt)),te.isMesh)ne.wireframe===!0?($.setLineWidth(ne.wireframeLinewidth*Y()),St.setMode(V.LINES)):St.setMode(V.TRIANGLES);else if(te.isLine){let Ze=ne.linewidth;Ze===void 0&&(Ze=1),$.setLineWidth(Ze*Y()),te.isLineSegments?St.setMode(V.LINES):te.isLineLoop?St.setMode(V.LINE_LOOP):St.setMode(V.LINE_STRIP)}else te.isPoints?St.setMode(V.POINTS):te.isSprite&&St.setMode(V.TRIANGLES);if(te.isBatchedMesh)if(se.get("WEBGL_multi_draw"))St.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ze=te._multiDrawStarts,xt=te._multiDrawCounts,Kt=te._multiDrawCount,Ge=Ae?Je.get(Ae).bytesPerElement:1,Ve=fe.get(ne).currentProgram.getUniforms();for(let Bn=0;Bn<Kt;Bn++)Ve.setValue(V,"_gl_DrawID",Bn),St.render(Ze[Bn]/Ge,xt[Bn])}else if(te.isInstancedMesh)St.renderInstances(Ce,Wt,te.count);else if(Q.isInstancedBufferGeometry){let Ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,xt=Math.min(Q.instanceCount,Ze);St.renderInstances(Ce,Wt,xt)}else St.render(Ce,Wt)},this.compile=function(R,j,Q=null){Q===null&&(Q=R),F!==null&&F.renderStart(R,j,Q),y=it.get(Q),y.init(j),C.push(y),Q.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),R!==Q&&R.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),O=this.localClippingEnabled,T=ot.init(this.clippingPlanes,O),T===!0&&ot.setGlobalState(this.clippingPlanes,j),F!==null&&ye.render(y.state.shadowsArray,Q,j);let ne=new Set;return R.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let be=te.material;if(be)if(Array.isArray(be))for(let Me=0;Me<be.length;Me++){let Te=be[Me];of(Te,Q,j,te),ne.add(Te)}else of(be,Q,j,te),ne.add(be)}),y=C.pop(),F!==null&&F.renderEnd(),ne},this.compileAsync=function(R,j,Q=null){let ne=this.compile(R,j,Q);return new Promise(te=>{function be(){ne.forEach(function(Me){let Te=fe.get(Me).currentProgram;(Te===void 0||Te.isReady())&&ne.delete(Me)}),ne.size!==0?setTimeout(be,10):te(R)}se.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let nh=null;function lf(){mr.stop()}function cf(){mr.start()}let mr=new Dg;function ih(R,j,Q,ne){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let be=j.isArrayCamera?E:Z;if(!R.frustumCulled||R.intersectsFrustum(be)){ne&&z.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let Me=Re.update(R),Te=R.material;Te.visible&&M.push(R,Me,Te,Q,z.z,null,j)}}else if(R.isMesh||R.isLine||R.isPoints){let be=j.isArrayCamera?E:Z;if(!R.frustumCulled||R.intersectsFrustum(be)){let Me=Re.update(R),Te=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),z.copy(R.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),z.copy(Me.boundingSphere.center)),z.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(Te)){let Ae=Me.groups;for(let Oe=0,et=Ae.length;Oe<et;Oe++){let rt=Ae[Oe],Ce=Te[rt.materialIndex];Ce&&Ce.visible&&M.push(R,Me,Ce,Q,z.z,rt,j)}}else Te.visible&&M.push(R,Me,Te,Q,z.z,null,j)}}}let te=R.children;for(let be=0,Me=te.length;be<Me;be++)ih(te[be],j,Q,ne)}function hf(R,j,Q,ne){let{opaque:te,transmissive:be,transparent:Me}=R;y.setupLightsView(Q),T===!0&&ot.setGlobalState(A.clippingPlanes,Q),ne&&$.viewport(_e.copy(ne)),te.length>0&&Oo(te,j,Q),be.length>0&&Oo(be,j,Q),Me.length>0&&Oo(Me,j,Q),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function uf(R,j,Q,ne){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ne.id]===void 0){let rt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ne.id]=new Sn(1,1,{generateMipmaps:!0,type:rt?hi:Kn,minFilter:Xn,samples:Math.max(4,de.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let te=y.state.transmissionRenderTarget[ne.id],be=ne.viewport||_e;te.setSize(be.z*A.transmissionResolutionScale,be.w*A.transmissionResolutionScale);let Me=A.getRenderTarget(),Te=A.getActiveCubeFace(),Ae=A.getActiveMipmapLevel();A.setRenderTarget(te),A.getClearColor(he),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),L&&He.render(Q);let Oe=A.toneMapping;A.toneMapping=ci;let et=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),y.setupLightsView(ne),T===!0&&ot.setGlobalState(A.clippingPlanes,ne),Oo(R,Q,ne),ge.updateMultisampleRenderTarget(te),ge.updateRenderTargetMipmap(te),se.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Ce=0,$e=j.length;Ce<$e;Ce++){let Wt=j[Ce],{object:Mt,geometry:St,material:Ze,group:xt}=Wt;if(Ze.side===tn&&Mt.layers.test(ne.layers)){let Kt=Ze.side;Ze.side=Xt,Ze.needsUpdate=!0,df(Mt,Q,ne,St,Ze,xt),Ze.side=Kt,Ze.needsUpdate=!0,rt=!0}}rt===!0&&(ge.updateMultisampleRenderTarget(te),ge.updateRenderTargetMipmap(te))}A.setRenderTarget(Me,Te,Ae),A.setClearColor(he,ue),et!==void 0&&(ne.viewport=et),A.toneMapping=Oe}function Oo(R,j,Q){let ne=j.isScene===!0?j.overrideMaterial:null;for(let te=0,be=R.length;te<be;te++){let Me=R[te],{object:Te,geometry:Ae,group:Oe}=Me,et=Me.material;et.allowOverride===!0&&ne!==null&&(et=ne),Te.layers.test(Q.layers)&&df(Te,j,Q,Ae,et,Oe)}}function df(R,j,Q,ne,te,be){F!==null&&te.isNodeMaterial&&F.setObject(R,te),R.onBeforeRender(A,j,Q,ne,te,be),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(A,j,Q,ne,R,be),te.transparent===!0&&te.side===tn&&te.forceSinglePass===!1?(te.side=Xt,te.needsUpdate=!0,A.renderBufferDirect(Q,j,ne,te,R,be),te.side=er,te.needsUpdate=!0,A.renderBufferDirect(Q,j,ne,te,R,be),te.side=tn):A.renderBufferDirect(Q,j,ne,te,R,be),R.onAfterRender(A,j,Q,ne,te,be)}function pf(R){let j=0;for(let Q of R)Q.texture!==null&&j++;return j}function Qa(R,j,Q){j.isScene!==!0&&(j=G);let ne=fe.get(R),te=y.state.lights,be=y.state.shadowsArray,Me=te.state.version,Te=ze.getParameters(R,te.state,be,j,Q,y.state.lightProbeGridArray),Ae=ze.getProgramCacheKey(Te),Oe=ne.programs;ne.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?j.environment:null,ne.fog=j.fog;let et=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ne.envMap=We.get(R.envMap||ne.environment,et),ne.envMapRotation=ne.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Oe===void 0&&(R.addEventListener("dispose",sf),Oe=new Map,ne.programs=Oe,ne.programVariants=new Map);let rt=Oe.get(Ae);if(rt!==void 0){if(ne.currentProgram===rt&&ne.lightsStateVersion===Me)return mf(R,Te),rt}else Te.uniforms=ze.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,Q,Te),R.onBeforeCompile(Te,A),rt=ze.acquireProgram(Te,Ae),Oe.set(Ae,rt),ne.uniforms=Te.uniforms;let Ce=ne.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ce.clippingPlanes=ot.uniform),mf(R,Te),ne.needsLights=(function($e){return $e.isMeshLambertMaterial||$e.isMeshToonMaterial||$e.isMeshPhongMaterial||$e.isMeshStandardMaterial||$e.isShadowMaterial||$e.isShaderMaterial&&$e.lights===!0})(R),ne.lightsStateVersion=Me,ne.needsLights&&(Ce.ambientLightColor.value=te.state.ambient,Ce.lightProbe.value=te.state.probe,Ce.sunLights.value=te.state.sun,Ce.sunLightShadows.value=te.state.sunShadow,Ce.directionalLights.value=te.state.directional,Ce.directionalLightShadows.value=te.state.directionalShadow,Ce.spotLights.value=te.state.spot,Ce.spotLightShadows.value=te.state.spotShadow,Ce.rectAreaLights.value=te.state.rectArea,Ce.ltc_1.value=te.state.rectAreaLTC1,Ce.ltc_2.value=te.state.rectAreaLTC2,Ce.pointLights.value=te.state.point,Ce.pointLightShadows.value=te.state.pointShadow,Ce.hemisphereLights.value=te.state.hemi,Ce.sunShadowMatrix.value=te.state.sunShadowMatrix,Ce.sunShadowCascade.value=te.state.sunShadowCascade,Ce.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ce.spotLightMatrix.value=te.state.spotLightMatrix,Ce.spotLightMap.value=te.state.spotLightMap,Ce.pointShadowMatrix.value=te.state.pointShadowMatrix),ne.numLightProbeGrids=pf(y.state.lightProbeGridArray),ne.currentProgram=rt,ne.uniformsList=null,rt}function ff(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=za.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function mf(R,j){let Q=fe.get(R);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.batchingColor=j.batchingColor,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.instancingMorph=j.instancingMorph,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}function gf(R){let j=fe.get(R);return j.__readFormat===R.format&&j.__readType===R.type||(j.__readFormat=R.format,j.__readType=R.type,j.__formatReadable=de.textureFormatReadable(R.format),j.__typeReadable=de.textureTypeReadable(R.type)),j}mr.setAnimationLoop(function(R){nh&&nh(R)}),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(R){nh=R,Dt.setAnimationLoop(R),R===null?mr.stop():mr.start()},Dt.addEventListener("sessionstart",lf),Dt.addEventListener("sessionend",cf),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0)return void Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(H===!0)return;F!==null&&F.renderStart(R,j);let Q=Dt.enabled===!0&&Dt.isPresenting===!0,ne=N!==null&&(W===null||Q)&&N.begin(A,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Dt.enabled!==!0||Dt.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(j),j=Dt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,j,W),y=it.get(R,C.length),y.init(j),y.state.textureUnits=ge.getTextureUnits(),C.push(y),X.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?E.setFromArrayCamera(j):Z.setFromProjectionMatrix(X,id,j.reversedDepth),O=this.localClippingEnabled,T=ot.init(this.clippingPlanes,O),M=Qe.get(R,S.length),M.init(),S.push(M),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let be=A.xr.getDepthSensingMesh();be!==null&&ih(be,j,-1/0,A.sortObjects)}ih(R,j,0,A.sortObjects),M.finish(),F!==null&&F.updateLights(y.state.lightsArray),A.sortObjects===!0&&M.sort(Le,De),L=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,L&&He.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),T===!0&&ot.beginShadows();let te=y.state.shadowsArray;if(ye.render(te,R,j),T===!0&&ot.endShadows(),(ne&&N.hasRenderPass())===!1){let be=M.opaque,Me=M.transmissive;if(y.setupLights(),j.isArrayCamera){let Te=j.cameras;if(Me.length>0)for(let Ae=0,Oe=Te.length;Ae<Oe;Ae++)uf(be,Me,R,Te[Ae]);L&&He.render(R);for(let Ae=0,Oe=Te.length;Ae<Oe;Ae++){let et=Te[Ae];hf(M,R,et,et.viewport)}}else Me.length>0&&uf(be,Me,R,j),L&&He.render(R),hf(M,R,j)}W!==null&&U===0&&(ge.updateMultisampleRenderTarget(W),ge.updateRenderTargetMipmap(W)),ne&&N.end(A),R.isScene===!0&&R.onAfterRender(A,R,j),jt.resetDefaultState(),ae=-1,le=null,C.pop(),C.length>0?(y=C[C.length-1],ge.setTextureUnits(y.state.textureUnits),T===!0&&ot.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,S.pop(),M=S.length>0?S[S.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,j,Q){let ne=fe.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),fe.get(R.texture).__webglTexture=j,fe.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:Q,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){let Q=fe.get(R);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,Q=0){W=R,q=j,U=Q;let ne=null,te=!1,be=!1;if(R){let Me=fe.get(R);if(Me.__useDefaultFramebuffer!==void 0)return $.bindFramebuffer(V.FRAMEBUFFER,Me.__webglFramebuffer),_e.copy(R.viewport),J.copy(R.scissor),ce=R.scissorTest,$.viewport(_e),$.scissor(J),$.setScissorTest(ce),void(ae=-1);if(Me.__webglFramebuffer===void 0)ge.setupRenderTarget(R);else if(Me.__hasExternalTextures)ge.rebindTextures(R,fe.get(R.texture).__webglTexture,fe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Oe=R.depthTexture;if(Me.__boundDepthTexture!==Oe){if(Oe!==null&&fe.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(be=!0);let Ae=fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(ne=Array.isArray(Ae[j])?Ae[j][Q]:Ae[j],te=!0):ne=R.samples>0&&ge.useMultisampledRTT(R)===!1?fe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[Q]:Ae,_e.copy(R.viewport),J.copy(R.scissor),ce=R.scissorTest}else _e.copy(re).multiplyScalar(Se).floor(),J.copy(oe).multiplyScalar(Se).floor(),ce=I;if(Q!==0&&(ne=B),$.bindFramebuffer(V.FRAMEBUFFER,ne)&&$.drawBuffers(R,ne),$.viewport(_e),$.scissor(J),$.setScissorTest(ce),te){let Me=fe.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me.__webglTexture,Q)}else if(be){let Me=j;for(let Te=0;Te<R.textures.length;Te++){let Ae=fe.get(R.textures[Te]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Te,Ae.__webglTexture,Q,Me)}}else if(R!==null&&Q!==0){let Me=fe.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Me.__webglTexture,Q)}ae=-1},this.readRenderTargetPixels=function(R,j,Q,ne,te,be,Me,Te=0){if(!R||!R.isWebGLRenderTarget)return void Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){$.bindFramebuffer(V.FRAMEBUFFER,Ae);try{let Oe=R.textures[Te],et=Oe.format,rt=Oe.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let Ce=gf(Oe);if(Ce.__formatReadable===!1)return void Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)return void Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=R.width-ne&&Q>=0&&Q<=R.height-te&&V.readPixels(j,Q,ne,te,vt.convert(et),vt.convert(rt),be)}finally{let Oe=W!==null?fe.get(W).__webglFramebuffer:null;$.bindFramebuffer(V.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(R,j,Q,ne,te,be,Me,Te=0){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){if(j>=0&&j<=R.width-ne&&Q>=0&&Q<=R.height-te){$.bindFramebuffer(V.FRAMEBUFFER,Ae);let Oe=R.textures[Te],et=Oe.format,rt=Oe.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let Ce=gf(Oe);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,$e),V.bufferData(V.PIXEL_PACK_BUFFER,be.byteLength,V.STREAM_READ),V.readPixels(j,Q,ne,te,vt.convert(et),vt.convert(rt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Wt=W!==null?fe.get(W).__webglFramebuffer:null;$.bindFramebuffer(V.FRAMEBUFFER,Wt);let Mt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ig(V,Mt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,$e),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,be),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer($e),V.deleteSync(Mt),be}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,Q=0){let ne=Math.pow(2,-Q),te=Math.floor(R.image.width*ne),be=Math.floor(R.image.height*ne),Me=j!==null?j.x:0,Te=j!==null?j.y:0;ge.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Me,Te,te,be),$.unbindTexture()},this.copyTextureToTexture=function(R,j,Q=null,ne=null,te=0,be=0){let Me,Te,Ae,Oe,et,rt,Ce,$e,Wt,Mt=R.isCompressedTexture?R.mipmaps[be]:R.image;if(Q!==null)Me=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,Ae=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,et=Q.min.y,rt=Q.isBox3?Q.min.z:0;else{let ei=Math.pow(2,-te);Me=Math.floor(Mt.width*ei),Te=Math.floor(Mt.height*ei),Ae=R.isDataArrayTexture?Mt.depth:R.isData3DTexture?Math.floor(Mt.depth*ei):1,Oe=0,et=0,rt=0}ne!==null?(Ce=ne.x,$e=ne.y,Wt=ne.z):(Ce=0,$e=0,Wt=0);let St=vt.convert(j.format),Ze=vt.convert(j.type),xt;j.isData3DTexture?(ge.setTexture3D(j,0),xt=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(ge.setTexture2DArray(j,0),xt=V.TEXTURE_2D_ARRAY):(ge.setTexture2D(j,0),xt=V.TEXTURE_2D),$.activeTexture(V.TEXTURE0),$.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),$.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),$.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);let Kt=$.getParameter(V.UNPACK_ROW_LENGTH),Ge=$.getParameter(V.UNPACK_IMAGE_HEIGHT),Ve=$.getParameter(V.UNPACK_SKIP_PIXELS),Bn=$.getParameter(V.UNPACK_SKIP_ROWS),rh=$.getParameter(V.UNPACK_SKIP_IMAGES);$.pixelStorei(V.UNPACK_ROW_LENGTH,Mt.width),$.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt.height),$.pixelStorei(V.UNPACK_SKIP_PIXELS,Oe),$.pixelStorei(V.UNPACK_SKIP_ROWS,et),$.pixelStorei(V.UNPACK_SKIP_IMAGES,rt);let es=R.isDataArrayTexture||R.isData3DTexture,ts=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){let ei=fe.get(R),Xr=fe.get(j),bi=fe.get(ei.__renderTarget),ah=fe.get(Xr.__renderTarget);$.bindFramebuffer(V.READ_FRAMEBUFFER,bi.__webglFramebuffer),$.bindFramebuffer(V.DRAW_FRAMEBUFFER,ah.__webglFramebuffer);for(let Kr=0;Kr<Ae;Kr++)es&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,fe.get(R).__webglTexture,te,rt+Kr),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,fe.get(j).__webglTexture,be,Wt+Kr)),V.blitFramebuffer(Oe,et,Oe+Me,et+Te,Ce,$e,Ce+Me,$e+Te,V.DEPTH_BUFFER_BIT,V.NEAREST);$.bindFramebuffer(V.READ_FRAMEBUFFER,null),$.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(te!==0||R.isRenderTargetTexture||fe.has(R)){let ei=fe.get(R),Xr=fe.get(j);$.bindFramebuffer(V.READ_FRAMEBUFFER,k),$.bindFramebuffer(V.DRAW_FRAMEBUFFER,K);for(let bi=0;bi<Ae;bi++)es?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ei.__webglTexture,te,rt+bi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ei.__webglTexture,te),ts?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xr.__webglTexture,be,Wt+bi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Xr.__webglTexture,be),te!==0?V.blitFramebuffer(Oe,et,Oe+Me,et+Te,Ce,$e,Ce+Me,$e+Te,V.COLOR_BUFFER_BIT,V.NEAREST):ts?V.copyTexSubImage3D(xt,be,Ce,$e,Wt+bi,Oe,et,Me,Te):V.copyTexSubImage2D(xt,be,Ce,$e,Oe,et,Me,Te);$.bindFramebuffer(V.READ_FRAMEBUFFER,null),$.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ts?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(xt,be,Ce,$e,Wt,Me,Te,Ae,St,Ze,Mt.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(xt,be,Ce,$e,Wt,Me,Te,Ae,St,Mt.data):V.texSubImage3D(xt,be,Ce,$e,Wt,Me,Te,Ae,St,Ze,Mt):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,be,Ce,$e,Me,Te,St,Ze,Mt.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,be,Ce,$e,Mt.width,Mt.height,St,Mt.data):V.texSubImage2D(V.TEXTURE_2D,be,Ce,$e,Me,Te,St,Ze,Mt);$.pixelStorei(V.UNPACK_ROW_LENGTH,Kt),$.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ge),$.pixelStorei(V.UNPACK_SKIP_PIXELS,Ve),$.pixelStorei(V.UNPACK_SKIP_ROWS,Bn),$.pixelStorei(V.UNPACK_SKIP_IMAGES,rh),be===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&V.generateMipmap(xt),$.unbindTexture()},this.initRenderTarget=function(R){fe.get(R).__webglFramebuffer===void 0&&ge.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ge.setTextureCube(R,0):R.isData3DTexture?ge.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ge.setTexture2DArray(R,0):ge.setTexture2D(R,0),$.unbindTexture()},this.resetState=function(){q=0,U=0,W=null,$.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return id}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function Ad(i,e){if(e===Ju)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ba||e===to){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Ba)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Hg(i){let e=new Map,t=new Map,n=i.clone();return Vg(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Vg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vg(i.children[n],e.children[n],t)}var mc=class extends oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new gc(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new gc(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kd(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Oi.extractUrlBase(e);s=Oi.resolveURL(c,this.path)}else s=Oi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Ea(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Kg){try{s[Ye.KHR_BINARY_GLTF]=new Yd(e)}catch(u){r&&r(u);return}a=JSON.parse(s[Ye.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new np(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],p=a.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:s[u]=new Id;break;case Ye.KHR_DRACO_MESH_COMPRESSION:s[u]=new Jd(a,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:s[u]=new $d;break;case Ye.KHR_MESH_QUANTIZATION:s[u]=new Zd;break;default:p.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function pS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ld=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new Pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],mn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qs(h),c.distance=u;break;case"spot":c=new Ws(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Id=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,n){let r=[];e.color=new Pe(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],mn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,fn))}return Promise.all(r)}},Dd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Nd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ud=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Bd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,fn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},zd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},kd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(a[0],a[1],a[2],mn),Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(a[0],a[1],a[2],mn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,fn)),Promise.all(r)}},Vd=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Wd=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},qd=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},Xd=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},gc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,p=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,p,r.mode,r.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(f),h,u,p,r.mode,r.filter),f})})}else return null}},Kd=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==In.TRIANGLES&&c.mode!==In.TRIANGLE_STRIP&&c.mode!==In.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],p=c[0].count,f=[];for(let d of u){let b=new Ne,g=new w,m=new Lt,_=new w(1,1,1),v=new Es(d.geometry,d.material,p);for(let M=0;M<p;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&_.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,b.compose(g,m,_));let x=null;for(let M in l)if(M==="_COLOR_0"){let y=l[M];v.instanceColor=new Pi(y.array,y.itemSize,y.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let S=v.geometry;x=new at,x.name=S.name;for(let C in S.attributes)x.setAttribute(C,S.attributes[C]);for(let C in S.morphAttributes)x.morphAttributes[C]=S.morphAttributes[C];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let C of S.groups)x.addGroup(C.start,C.count,C.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),v.geometry=x}let y=l[M];x.setAttribute(M,new Pi(y.array,y.itemSize,y.normalized))}Et.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Kg="glTF",so=12,jg={JSON:1313821514,BIN:5130562},Yd=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,so),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-so,a=new DataView(e,so),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===jg.JSON){let c=new Uint8Array(e,so+s,o);this.content=n.decode(c)}else if(l===jg.BIN){let c=so+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=ep[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=ep[h]||h.toLowerCase();if(s[h]!==void 0){let p=n.accessors[e.attributes[h]],f=Ha[p.componentType];c[u]=f.name,l[u]=p.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,p){r.decodeDracoFile(h,function(f){for(let d in f.attributes){let b=f.attributes[d],g=l[d];g!==void 0&&(b.normalized=g)}u(f)},o,c,mn,p)})})}},$d=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Zd=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},bc=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(n-t)/h,p=u*u,f=p*u,d=e*c,b=d-c,g=-2*f+3*p,m=f-p,_=1-g,v=m-p+u;for(let x=0;x!==o;x++){let M=s[b+x+o],y=s[b+x+l]*h,S=s[d+x+o],C=s[d+x]*h;a[x]=_*M+v*y+g*S+m*C}return a}},fS=new Lt,Qd=class extends bc{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return fS.fromArray(a).normalize().toArray(a),a}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wg={9728:qn,9729:nn,9984:ec,9985:Fa,9986:Pr,9987:Xn},qg={33071:Oa,33648:Ql,10497:Na},Rd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ep={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mS={CUBICSPLINE:void 0,LINEAR:oc,STEP:Yu},Cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ar({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:er})),i.DefaultMaterial}function Or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let p=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;s.push(p)}if(r){let p=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(p)}if(a){let p=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(p)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],p=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),a&&(i.morphAttributes.color=p),i.morphTargetsRelative=!0,i})}function _S(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vS(i){let e,t=i.extensions&&i.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pd(t.attributes):e=i.indices+":"+Pd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Pd(i.targets[n]);return e}function Pd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function tp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yS=new Ne,np=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new js(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ks(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ea(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return Or(a,o,r),pi(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(Oi.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=Rd[r.type],o=Ha[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new dt(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=Rd[r.type],c=Ha[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,p=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,b,g;if(f&&f!==u){let m=Math.floor(p/f),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(_);v||(b=new c(o,m*f,r.count*f/h),v=new fa(b,f/h),t.cache.add(_,v)),g=new ma(v,l,p%f/h,d)}else o===null?b=new c(r.count*l):b=new c(o,p,r.count*l),g=new dt(b,l,d);if(r.sparse!==void 0){let m=Rd.SCALAR,_=Ha[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new _(s[1],v,r.sparse.count*m),y=new c(s[2],x,r.sparse.count*l);o!==null&&(g=new dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,C=M.length;S<C;S++){let N=M[S];if(g.setX(N,y[S*l]),l>=2&&g.setY(N,y[S*l+1]),l>=3&&g.setZ(N,y[S*l+2]),l>=4&&g.setW(N,y[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let p=(a.samplers||{})[s.sampler]||{};return h.magFilter=Wg[p.magFilter]||nn,h.minFilter=Wg[p.minFilter]||Xn,h.wrapS=qg[p.wrapS]||Na,h.wrapT=qg[p.wrapT]||Na,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qn&&h.minFilter!==nn,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(p=>p.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)h=n.getDependency("bufferView",s.bufferView).then(function(p){return new Promise(function(f,d){t.parse(p,f,d)})});else{if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(p){c=!0;let f=new Blob([p],{type:s.mimeType});return l=o.createObjectURL(f),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(p){return new Promise(function(f,d){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Bt(g);m.needsUpdate=!0,f(m)}),t.load(Oi.resolveURL(p,a.path),b,void 0,d)})})}let u=h.then(function(p){return c===!0&&o.revokeObjectURL(l),pi(p,s),p.userData.mimeType=s.mimeType||xS(s.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),p});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _a,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Yi,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ar}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let u=r[Ye.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let p=u.baseColorFactor;o.color.setRGB(p[0],p[1],p[2],mn),o.opacity=p[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,fn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=tn);let h=a.alphaMode||Cd.OPAQUE;if(h===Cd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Cd.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Jt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ie(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==Jt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Jt){let u=a.emissiveFactor;o.emissive=new Pe().setRGB(u[0],u[1],u[2],mn)}return a.emissiveTexture!==void 0&&s!==Jt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,fn)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),pi(u,a),t.associations.set(u,{materials:e}),a.extensions&&Or(r,u,a),u})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Xg(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=vS(c),u=r[h];if(u)s.push(u.promise);else{let p;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?p=a(c):p=Xg(new at,c,t),c.mode===In.TRIANGLE_STRIP?p=p.then(f=>Ad(f,to)):c.mode===In.TRIANGLE_FAN&&(p=p.then(f=>Ad(f,Ba))),r[h]={primitive:c,promise:p},s.push(p)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?gS(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,d=h.length;f<d;f++){let b=h[f],g=s[f],m,_=c[f];if(g.mode===In.TRIANGLES||g.mode===In.TRIANGLE_STRIP||g.mode===In.TRIANGLE_FAN||g.mode===void 0){let v=a.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");v&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&x?new Ss(b,_):new Rt(b,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===In.LINES)m=new Tr(b,_);else if(g.mode===In.LINE_STRIP)m=new Sr(b,_);else if(g.mode===In.LINE_LOOP)m=new As(b,_);else if(g.mode===In.POINTS)m=new Rs(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&_S(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),pi(m,a),g.extensions&&Or(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,d=u.length;f<d;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return a.extensions&&Or(r,u[0],a),u[0];let p=new jn;a.extensions&&Or(r,p,a),t.associations.set(p,{meshes:e});for(let f=0,d=u.length;f<d;f++)p.add(u[f]);return p})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Jn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Rr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let p=new Ne;a!==null&&p.fromArray(a.array,c*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ts(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,p=r.channels.length;u<p;u++){let f=r.channels[u],d=r.samplers[f.sampler],b=f.target,g=b.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,_=r.parameters!==void 0?r.parameters[d.output]:d.output;b.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(d),h.push(b))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let p=u[0],f=u[1],d=u[2],b=u[3],g=u[4],m=[];for(let v=0,x=p.length;v<x;v++){let M=p[v],y=f[v],S=d[v],C=b[v],N=g[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let A=n._createAnimationTracks(M,y,S,C,N);if(A)for(let H=0;H<A.length;H++)m.push(A[H])}let _=new Ta(a,void 0,m);return pi(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],p=c[2];p!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(p,yS)});for(let f=0,d=u.length;f<d;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,d=u[0];h.pivot=new w().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],d.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new ga:c.length>1?h=new jn:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,p=c.length;u<p;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),pi(h,a),a.extensions&&Or(n,h,a),a.matrix!==void 0){let u=new Ne;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new jn;n.name&&(a.name=r.createUniqueName(n.name)),pi(a,n),n.extensions&&Or(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let p=l[h];p.parent!==null?a.add(Hg(p)):a.add(p)}let c=h=>{let u=new Map;for(let[p,f]of r.associations)(p instanceof pn||p instanceof Bt)&&u.set(p,f);return h.traverse(p=>{let f=r.associations.get(p);f!=null&&u.set(p,f)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ir[a.path]===ir.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ir[a.path]){case ir.weights:h=Di;break;case ir.rotation:h=si;break;case ir.translation:case ir.scale:h=Ni;break;default:n.itemSize===1?h=Di:h=Ni;break}let u=r.interpolation!==void 0?mS[r.interpolation]:oc,p=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let b=new h(l[f]+"."+ir[a.path],t.array,p,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),s.push(b)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=tp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof si?Qd:bc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MS(i,e,t){let n=e.attributes,r=new ut;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let h=tp(Ha[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new w,l=new w;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let p=t.json.accessors[u.POSITION],f=p.min,d=p.max;if(f!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(d[2]))),p.normalized){let b=tp(Ha[p.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new Yt;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function Xg(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=ep[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return Ke.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),pi(i,e),MS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?bS(i,e.targets,t):i})}var Yg={type:"change"},rp={type:"start"},$g={type:"end"},_c=new ri,Jg=new Mn,SS=Math.cos(70*Jn.DEG2RAD),Gt=new w,gn=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ip=1e-6,vc=class extends Ys{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Lt,this._lastTargetPosition=new w,this._quat=new Lt().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pa,this._sphericalDelta=new Pa,this._scale=1,this._panOffset=new w,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new w,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ES.bind(this),this._onPointerDown=TS.bind(this),this._onPointerUp=wS.bind(this),this._onContextMenu=DS.bind(this),this._onMouseWheel=CS.bind(this),this._onKeyDown=PS.bind(this),this._onTouchStart=LS.bind(this),this._onTouchMove=IS.bind(this),this._onMouseDown=AS.bind(this),this._onMouseMove=RS.bind(this),this._interceptControlDown=NS.bind(this),this._interceptControlUp=OS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=st.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yg),this.update(),this.state=st.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Gt.copy(t).sub(this.target),Gt.applyQuaternion(this._quat),this._spherical.setFromVector3(Gt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),r<-Math.PI?r+=gn:r>Math.PI&&(r-=gn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Gt.setFromSpherical(this._spherical),Gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Gt.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(_c.origin.copy(this.object.position),_c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_c.direction))<SS?this.object.lookAt(this.target):(Jg.setFromNormalAndCoplanarPoint(this.object.up,this.target),_c.intersectPlane(Jg,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ip||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ip||this._lastTargetPosition.distanceToSquared(this.target)>ip?(this.dispatchEvent(Yg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?gn/60*this.autoRotateSpeed*e:gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Gt.setFromMatrixColumn(t,0),Gt.multiplyScalar(-e),this._panOffset.add(Gt)}_panUp(e,t){this.screenSpacePanning===!0?Gt.setFromMatrixColumn(t,1):(Gt.setFromMatrixColumn(t,0),Gt.crossVectors(this.object.up,Gt)),Gt.multiplyScalar(e),this._panOffset.add(Gt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Gt.copy(r).sub(this.target);let a=Gt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,o=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function TS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ES(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($g),this.state=st.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function AS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=st.DOLLY;break;case Zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}break;case Zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(rp)}function RS(i){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function CS(i){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(i.preventDefault(),this.dispatchEvent(rp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($g))}function PS(i){this.enabled!==!1&&this._handleKeyDown(i)}function LS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1){this.state=st.NONE;break}this._handleTouchStartRotate(i),this.state=st.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1){this.state=st.NONE;break}this._handleTouchStartPan(i),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=st.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(rp)}function IS(i){switch(this._trackPointer(i),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=st.NONE}}function DS(i){this.enabled!==!1&&i.preventDefault()}function NS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function OS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);_[v]=x>96?x-97:x>64?x-39:x+4}for(var M=0,v=0;v<m.length;++v)_[M++]=_[v]<60?n[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,M)}function l(m,_,v,x,M,y,S){var C=m.exports.sbrk,N=x+3&-4,A=C(N*M),H=C(y.length),F=new Uint8Array(m.exports.memory.buffer);F.set(y,H);var B=_(A,x,M,H,y.length);if(B==0&&S&&S(A,N,M),v.set(F.subarray(A,A+x*M)),C(A-C(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],p=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(v){var x=v.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function d(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(v),M=u.length;M<m;++M)u[M]=f(x);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function b(m,_,v,x,M){for(var y=u[0],S=1;S<u.length;++S)u[S].pending<y.pending&&(y=u[S]);return new Promise(function(C,N){var A=new Uint8Array(v),H=++p;y.pending+=m,y.requests[H]={resolve:C,reject:N},y.object.postMessage({id:H,count:m,size:_,source:A,mode:x,filter:M},[A.buffer])})}function g(m){var _=m.data;self.ready.then(function(v){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);l(v,v.exports[_.mode],x,_.count,_.size,_.source,v.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:_.id,count:_.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,_,v,x,M){l(a,a.exports.meshopt_decodeVertexBuffer,m,_,v,x,a.exports[c[M]])},decodeIndexBuffer:function(m,_,v,x){l(a,a.exports.meshopt_decodeIndexBuffer,m,_,v,x)},decodeIndexSequence:function(m,_,v,x){l(a,a.exports.meshopt_decodeIndexSequence,m,_,v,x)},decodeGltfBuffer:function(m,_,v,x,M,y){l(a,a.exports[h[M]],m,_,v,x,a.exports[c[y]])},decodeGltfBufferAsync:function(m,_,v,x,M){return u.length>0?b(m,_,v,h[x],c[M]):s.then(function(){var y=new Uint8Array(m*_);return l(a,a.exports[h[x]],y,m,_,v,a.exports[c[M]]),y})}}})();var t0=`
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
}`,n0=`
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
}`,i0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,r0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`,FS=`
attribute vec3 aColor; attribute float aGrosor; attribute float aRadio;
uniform float uMinRadio;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * aGrosor;
  gl_Position = aRadio < uMinRadio ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,US=`
varying vec3 vColor;
void main() { gl_FragColor = vec4(vColor, 1.0);
  #include <colorspace_fragment>
}`,BS=`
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
}`,zS=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,kS={value:0},Fr={value:new w},lo={value:0},ap=new Map,a0=new Pe("#fff3c4"),xc=new Pe("#c9c2ae"),GS={led:null};function HS(i){let e=new Pe("#"+i),t={};return e.getHSL(t,fn),new Pe().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,fn)}var oo=!1;function s0(i=!0){oo=!!i}var VS={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function o0(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(ap.has(i.name))return ap.get(i.name);let r;if(t==="flama"||t==="luz")r=new $t({vertexShader:BS,fragmentShader:zS,transparent:!0,depthWrite:!1,blending:Zs,side:tn,uniforms:{uColor:{value:new Pe("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:kS,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new Jt({color:"#"+n}),t==="led"&&(GS.led=r,r.color.copy(xc));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new $t({vertexShader:t0,fragmentShader:n0,uniforms:{uColor:{value:new Pe("#"+n)},uSol:Fr,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:lo,...oo?{uPapel:{value:t==="toon"?VS[n]??.2:0}}:{}},...oo?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:tn})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,ap.set(i.name,r),r}function co(i,e,t=null){let n=new Rt(i.geometry,t||new $t({vertexShader:i0,fragmentShader:r0,side:Xt,uniforms:{uGrosor:{value:e},uColor:{value:HS(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}var jS=new Set(["toon","metal","coral"]),Qg=new Map;function e0(i){let e=Qg.get(i);return e||(e=new Jt({visible:!1,side:i.side}),e.name=i.name,e.userData=i.userData,Qg.set(i,e)),e}function l0(i,{cuerpoDe:e=()=>null,sinJuntar:t=()=>!1}={}){i.updateMatrixWorld(!0);let n=new Map;i.traverse(d=>{if(!d.isMesh||d.isSkinnedMesh||d.userData.cvContorno||d.userData.cvJunta||d.morphTargetInfluences?.length)return;let b=d.geometry,g=d.material,m=g?.userData?.tipo;if(!b?.attributes?.position||!b.attributes.normal||Array.isArray(g))return;let _=jS.has(m)&&g.isShaderMaterial&&g.uniforms.uOpacidad?.value===1&&!g.transparent?"toon":m==="plano"&&g.isMeshBasicMaterial&&!g.map&&!g.transparent?"plano":null;if(!_||t(d))return;let v=e(d)||i;for(let M=d;M&&M!==v;M=M.parent)if(!M.visible||M.userData?.cv_detalle||/_detalle/.test(M.name))return;let x=n.get(v);x||n.set(v,x={toon:[],plano:[]}),x[_].push(d)});let r=new Ne,a=new Ne,s=new Be,o=new w,l=new w,c=(d,b)=>{let g=0,m=0;for(let N of b){let A=N.geometry;g+=A.attributes.position.count,m+=A.index?A.index.count:A.attributes.position.count}let _=new Float32Array(g*3),v=new Float32Array(g*3),x=g>65535?new Uint32Array(m):new Uint16Array(m),M=[];r.copy(d.matrixWorld).invert();let y=0,S=0;for(let N of b){let A=N.geometry,H=A.attributes.position,F=A.attributes.normal,B=H.count,k=A.index,K=k?k.count:B;a.multiplyMatrices(r,N.matrixWorld),s.getNormalMatrix(a);let q=a.determinant()<0;for(let U=0;U<B;U++)o.fromBufferAttribute(H,U).applyMatrix4(a),_[(y+U)*3]=o.x,_[(y+U)*3+1]=o.y,_[(y+U)*3+2]=o.z,o.fromBufferAttribute(F,U).applyMatrix3(s).normalize(),v[(y+U)*3]=o.x,v[(y+U)*3+1]=o.y,v[(y+U)*3+2]=o.z;for(let U=0;U+2<K;U+=3){let W=k?k.getX(U):U,ae=k?k.getX(U+1):U+1,le=k?k.getX(U+2):U+2;x[S+U]=y+W,x[S+U+1]=y+(q?le:ae),x[S+U+2]=y+(q?ae:le)}M.push({o:N,a:y,n:B}),y+=B,S+=K}let C=new at;return C.setAttribute("position",new dt(_,3)),C.setAttribute("normal",new dt(v,3)),C.setIndex(new dt(x,1)),C.computeBoundingSphere(),C.computeBoundingBox(),{geo:C,tramos:M,nv:g}},h=(d,b,g,m)=>{let _=new Rt(b,g);return _.name=m,_.userData.cvJunta=!0,_.raycast=()=>{},d.add(_),_},u=0,p=0,f=performance.now();for(let[d,b]of n){let g=b.toon.map(_=>[_,_.children.find(v=>v.userData.cvContorno)]).filter(([,_])=>_),m=b.toon.length>1&&g.length===b.toon.length?c(d,b.toon):null;if(g.length>1){let _=m||c(d,g.map(([A])=>A)),{tramos:v,nv:x}=_,M=_.geo;m&&(M=new at,M.setAttribute("position",m.geo.attributes.position),M.setAttribute("normal",m.geo.attributes.normal),M.setIndex(m.geo.index),M.boundingSphere=m.geo.boundingSphere.clone(),M.boundingBox=m.geo.boundingBox.clone());let y=new Float32Array(x*3),S=new Float32Array(x),C=new Float32Array(x);v.forEach(({o:A,a:H,n:F},B)=>{let k=g[B][1],K=k.material.uniforms.uColor.value,q=k.material.uniforms.uGrosor.value;A.geometry.boundingSphere||A.geometry.computeBoundingSphere(),A.getWorldScale(l);let U=A.geometry.boundingSphere.radius*Math.max(l.x,l.y,l.z);for(let W=H;W<H+F;W++)y[W*3]=K.r,y[W*3+1]=K.g,y[W*3+2]=K.b,S[W]=q,C[W]=U;A.remove(k),k.material.dispose()}),M.setAttribute("aColor",new dt(y,3)),M.setAttribute("aGrosor",new dt(S,1)),M.setAttribute("aRadio",new dt(C,1));let N=h(d,M,new $t({vertexShader:FS,fragmentShader:US,side:Xt,uniforms:{uMinRadio:{value:0}}}),"cv_junta_contorno");N.userData.cvContornoJunto=!0,u+=g.length,p+=1}if(b.toon.length>1){let{geo:_,tramos:v,nv:x}=m||c(d,b.toon),M=new Float32Array(x*3),y=new Uint8Array(x*4),S=new Uint8Array(x*4),C=N=>Math.max(0,Math.min(255,Math.round(N*255)));for(let{o:N,a:A,n:H}of v){let F=N.material.uniforms,B=F.uColor.value,k=F.uSombra.value,K=[C(k.x),C(k.y),C(k.z),F.uMetal.value>.5?255:0],q=[C(F.uLuz.value/2),C(F.uGris.value),C(F.uPapel?.value??0),0];for(let U=A;U<A+H;U++)M[U*3]=B.r,M[U*3+1]=B.g,M[U*3+2]=B.b,y.set(K,U*4),S.set(q,U*4)}_.setAttribute("aColor",new dt(M,3)),_.setAttribute("aSombra",new dt(y,4,!0)),_.setAttribute("aPar",new dt(S,4,!0)),h(d,_,new $t({vertexShader:t0,fragmentShader:n0,side:tn,defines:{JUNTO:1,...oo?{GRANO:1}:{}},uniforms:{uSol:Fr,uOpacidad:{value:1},uAtenuar:lo,uElegida:{value:0},...oo?{uPapel:{value:1}}:{}}}),"cv_junta");for(let N of b.toon)N.material=e0(N.material);u+=b.toon.length,p+=1}if(b.plano.length>1){let{geo:_,tramos:v,nv:x}=c(d,b.plano),M=new Float32Array(x*3);for(let{o:y,a:S,n:C}of v){let N=y.material.color;for(let A=S;A<S+C;A++)M[A*3]=N.r,M[A*3+1]=N.g,M[A*3+2]=N.b}_.setAttribute("color",new dt(M,3)),h(d,_,new Jt({vertexColors:!0,side:b.plano[0].material.side}),"cv_junta_plano");for(let y of b.plano)y.material=e0(y.material);u+=b.plano.length,p+=1}}for(let d=i;d;d=d.parent)d.userData&&delete d.userData.cvDetalles;return{antes:u,despues:p,ms:Math.round(performance.now()-f)}}function yc(i="#a8323e"){return new $t({vertexShader:i0,fragmentShader:r0,side:Xt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Pe(i)}}})}var we=null,Dn=null,po=null,dp=null,ho=null,hn=!1,f0=!1,m0="codice-volumen",zr=(()=>{try{let i=parseFloat(localStorage.getItem(m0));return i>=0&&i<=1?i:.6}catch{return .6}})();var g0=i=>i*i*1.1;function WS(i){zr=Math.min(1,Math.max(0,i));try{localStorage.setItem(m0,String(zr))}catch{}po&&po.gain.setTargetAtTime(g0(zr),we.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(zr*100)&&(e.value=Math.round(zr*100))}var b0=()=>hn;function _0(){if(!we){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;we=new i,Dn=we.createGain(),Dn.gain.value=0;let e=we.createBiquadFilter(),t=we.createBiquadFilter(),n=we.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,po=we.createGain(),po.gain.value=g0(zr),Dn.connect(e).connect(t).connect(n).connect(po).connect(we.destination);let r=we.sampleRate,a=we.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;dp=a}hn=!hn,hn&&(we.resume?.(),tT()),Dn.gain.setTargetAtTime(hn?1:0,we.currentTime,.015),A0();for(let i of Object.keys(pp))E0(i);return hn}var v0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),qS=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],ja={},pp={},mo={},XS=.2;function KS(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,XS/n):1}var x0={},uo={};function YS(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let p=0;p<r;p++){let f=0;for(let d=p*n;d<(p+1)*n;d++)f+=e[d]*e[d];a[p]=Math.sqrt(f/n),s=Math.max(s,a[p])}let o=s*.02,l=18,c=[],h=-1,u=0;for(let p=0;p<=r;p++)if(p<r&&a[p]>o)h<0&&(h=p),u=0;else if(h>=0&&(++u>=l||p===r)){let d=p-u+1;(d-h)*.005>=.012&&c.push([Math.max(0,h-1)*.005,(d-h+3)*.005]),h=-1,u=0}return c.length>1?c:null}function JS(i){let e=x0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(uo[i]??-1)&&uo[i]!==void 0&&t++,uo[i]=t%e.length,e[uo[i]]}var $S=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),ZS="codice-sonidos-elegidos",y0={},QS=i=>i.includes("/")?new URL(i+".mp3",$S):new URL(i+".mp3",v0),Sc=i=>y0[i]||go[i]?.archivo;function eT(){let i={};try{i=JSON.parse(localStorage.getItem(ZS)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",v0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{y0={...e.elecciones||{},...i}})}var lp=!1,M0=null;function cp(i){return!i||ja[i]||sp[i]?sp[i]:sp[i]=fetch(QS(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>we.decodeAudioData(e,t,n))).then(e=>{ja[i]=e,mo[i]=KS(e);let t=YS(e);t&&(x0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(pp))E0(n)}).catch(()=>{})}var sp={};function tT(){if(!(lp||!we)){lp=!0;for(let i of qS)cp(i);(M0=eT()).then(()=>{for(let i of Object.keys(go))cp(Sc(i))})}}var go={};function S0(i,e){for(let[t,n]of Object.entries(e))go[`${i}/${t}`]={gan:.7,cada:70,varia:.06,...n},lp&&we&&(M0||Promise.resolve()).then(()=>cp(Sc(`${i}/${t}`)))}var c0=1;function bo(i,e=1){let t=go[i];if(!t)return;if(t.continuo){T0(i,e);return}if(!cn(i,t.cada))return;Zt(i);let n=Math.min(1,Math.max(0,e)),r=1-t.varia/2+Math.random()*t.varia;t.varia&&Math.abs(r-c0)<t.varia*.15&&(r+=(r<1?1:-1)*t.varia*.3),c0=r,!fi(Sc(i),{gan:t.gan*(.45+.55*n)*(t.varia?.88+Math.random()*.24:1),tono:r,toma:!0})&&t.respaldo&&u0[t.respaldo]&&(hp[t.respaldo]=-1e9,u0[t.respaldo](n))}var fo={},op={},Mc=0;function nT(i){if(op[i])return op[i];let e=ja[i];if(!e||e.duration<.6)return null;let t=e.sampleRate,n=e.getChannelData(0),r=Math.round(t*.06),a=n.length-2*r,s=Math.min(Math.round(t*.25),a>>2),o=a-s,l=we.createBuffer(1,o,t),c=l.getChannelData(0);for(let h=0;h<o;h++)c[h]=n[r+h];for(let h=0;h<s;h++){let u=h/s;c[h]=n[r+h]*Math.sin(u*Math.PI/2)+n[r+o+h]*Math.cos(u*Math.PI/2)}return op[i]=l}function T0(i,e=.5){let t=go[i];if(!t||!hn||!we||we.state==="closed")return;let n=Math.min(1,Math.max(0,e)),r=we.currentTime,a=fo[i];if(!a){let s=Sc(i),o=nT(s),l=we.createBufferSource(),c=we.createGain();if(l.loop=!0,o)l.buffer=o,l.connect(c),a={f:l,g:c,real:!0,k:mo[s]||1};else{let h=we.createBiquadFilter();l.buffer=dp,h.type="bandpass",h.frequency.value=t.tono||900,h.Q.value=1.1,l.connect(h).connect(c),a={f:l,g:c,real:!1,k:.35}}c.gain.setValueAtTime(1e-4,r),c.connect(Dn),l.start(r,Math.random()*(a.real?l.buffer.duration*.9:.5)),fo[i]=a,Zt("roce:"+i)}a.t=performance.now(),a.v=n,a.g.gain.setTargetAtTime(t.gan*a.k*(.12+.88*Math.pow(n,.7)),r,.04),a.f.playbackRate.setTargetAtTime(.78+.5*n,r,.06),Mc||(Mc=setInterval(iT,50))}function iT(){let i=performance.now();for(let[e,t]of Object.entries(fo)){let n=i-t.t;if(n>110&&!t.baja?(t.baja=!0,t.g.gain.setTargetAtTime(1e-4,we.currentTime,.05)):n<=110&&(t.baja=!1),n>600||!hn){try{t.f.stop()}catch{}t.g.disconnect(),delete fo[e]}}Object.keys(fo).length||(clearInterval(Mc),Mc=0)}var h0={};function Tc(i,e,t){let n=performance.now(),r=Math.min(.12,Math.max(.008,(n-(h0[i]??n-16))/1e3));h0[i]=n,e&&T0(i,Math.abs(e)/r/t)}function fi(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=ja[i];if(!o)return!1;if(rr>=w0)return!0;e*=mo[i]||1;let l=we.currentTime+a,c=we.createBufferSource(),h=we.createGain();c.buffer=o,c.playbackRate.value=t,rr++,c.onended=()=>{rr--};let u=s?JS(i):null;if(u){let p=u[1]/t;return h.gain.setValueAtTime(e,l),h.gain.setValueAtTime(e,l+Math.max(0,p-.012)),h.gain.linearRampToValueAtTime(1e-4,l+p),c.connect(h).connect(Dn),c.start(l,u[0],u[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${uo[i]}`),!0}return r?(h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(e,l+.04),h.gain.setValueAtTime(e,l+r-.08),h.gain.linearRampToValueAtTime(1e-4,l+r)):h.gain.value=e,c.connect(h).connect(Dn),r?c.start(l,n,r+.02):c.start(l,n),!0}function E0(i){let e=pp[i];if(!e||!we)return;let t=hn&&e.on&&ja[i];if(t&&!e.nodo){let n=we.createBufferSource(),r=we.createGain(),a=ja[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,we.currentTime),r.gain.setTargetAtTime(e.vol*.6*(mo[i]||1),we.currentTime,.12),n.connect(r).connect(Dn),n.start(0,.15),e.nodo={f:n,g:r},Zt("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(mo[i]||1),we.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,we.currentTime,.08),n.stop(we.currentTime+.5)}}function Zt(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var w0=8,hp={},rr=0;function rT(i,e){let t=performance.now();return t-(hp[i]??-1e9)<e?!1:(hp[i]=t,!0)}function an(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=we.createBufferSource(),o=we.createBiquadFilter(),l=we.createGain();s.buffer=dp,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(o).connect(l).connect(Dn),rr++,s.onended=()=>{rr--},s.start(i,Math.random()*.5,n+.02)}function Ur(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=we.createOscillator(),s=we.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(Dn),rr++,a.onended=()=>{rr--},a.start(i),a.stop(i+t+.02)}var cn=(i,e=90)=>hn&&we&&we.state!=="closed"&&rr<w0&&rT(i,e),u0={revolver(){if(!cn("revolver",150)||(Zt("revolver"),fi("clic",{gan:.8,tono:.8})))return;let i=we.currentTime;an(i,{f:2600,q:5,dur:.025,gan:.55}),Ur(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),an(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!cn("trinquete",45)||(Zt("trinquete"),fi("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=we.currentTime;an(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!cn("interruptor",90)||(Zt("interruptor"),fi("interruptor",{gan:.8})))return;let i=we.currentTime;an(i,{f:1800,q:2,dur:.02,gan:.5}),Ur(i,{f:180,dur:.05,gan:.25}),an(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!cn("pinza",120)||(Zt("pinza"),fi("clic",{gan:.6,tono:1.15})))return;let i=we.currentTime;an(i,{f:3e3,q:4,dur:.02,gan:.5}),Ur(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),an(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!cn("vidrio",200)||(Zt("vidrio"),fi("vidrio",{gan:.6})))return;let i=we.currentTime;an(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])Ur(i+.003,{f:e,dur:n,gan:t});an(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!cn("crujido",500))return;Zt("crujido");let i=we.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;an(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}Ur(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!cn("pesa",90)||(Zt("pesa"),fi("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=we.currentTime;an(i,{f:1500,q:4,dur:.018,gan:.45}),Ur(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!cn("tope",120))return;Zt("tope");let e=we.currentTime;an(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),Ur(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!cn("gota",70))return;Zt("gota");let e=we.currentTime,t=we.createOscillator(),n=we.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(Dn),t.start(e),t.stop(e+.09)},verter(i=.5){if(!cn("verter",100)||(Zt("verter"),fi("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=we.currentTime,t=Math.min(1,i);an(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!cn("hervor",250))return;Zt("hervor");let i=we.currentTime;for(let e=0;e<3;e++)an(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(cn("servir",1200)&&(Zt("servir"),!fi("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)an(we.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!cn("vertido",400))return;Zt("vertido");let i=we.currentTime;an(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function fp(i){f0=i,A0()}function A0(){if(!we)return;let i=hn&&f0;if(i&&!ho){let e=we.createOscillator(),t=we.createOscillator(),n=we.createBiquadFilter(),r=we.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,we.currentTime),r.gain.linearRampToValueAtTime(.012,we.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(Dn),e.start(),t.start(),ho={o:e,o2:t,g:r},Zt("zumbido")}else if(!i&&ho){let e=ho,t=we.currentTime;ho=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function Ec(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var Va=!1,d0=0;function Br(i){Va=i,clearTimeout(d0),i&&(d0=setTimeout(()=>Br(!1),6e3)),up()}function up(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=hn&&Va&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function p0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(zr*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{WS(+n.value/100),Br(!0)}),n.addEventListener("change",()=>{cn("prueba-volumen",250)&&fi("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(hn&&!Va){a.stopImmediatePropagation(),a.preventDefault(),Br(!0);return}if(hn&&Va){Br(!1);return}setTimeout(()=>Br(hn),0)},!0),addEventListener("pointerdown",a=>{Va&&!e.contains(a.target)&&!i.contains(a.target)&&Br(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&Va&&Br(!1)}),new MutationObserver(up).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",up)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",p0):p0());var R0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},aT=new Set(["y","o","no"]),C0="A-Za-z_áéíóúñÁÉÍÓÚÑ",mp=`\\w${C0.slice(7)}`,sT=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${mp}])|(?![${mp}.]))|([${C0}\\d][${mp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function oT(i){let e=[],t=sT,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(aT.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function gp(i){if(typeof i!="string")return null;let e=oT(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=o();for(;a("p","o");){t++;let m=o(),_=g;g=v=>_(v)||m(v)}return g}function o(){let g=l();for(;a("p","y");){t++;let m=l(),_=g;g=v=>_(v)&&m(v)}return g}function l(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],_=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(_)m={n:+_[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let v=null;return x=>{let M=x.__t??globalThis.performance.now();return g(x)?(v??(v=M),M-v>=m.n*1e3):(v=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return h()}function h(){let g=p(),m=r();if(a("id","entre")){t++;let _=p();if(!a("p","y"))throw 0;t++;let v=p();return x=>{let M=g(x);return M>=_(x)-1e-9&&M<=v(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let _=p(),v=m.op,x=u();if(x&&(v==="=="||v==="!="))return v==="=="?y=>Math.abs(g(y)-_(y))<=x(y)+1e-9:y=>Math.abs(g(y)-_(y))>x(y)+1e-9;if(x)throw 0;let M=(y,S)=>typeof y=="number"&&typeof S=="number"?Math.abs(y-S)<1e-9:y===S;return{"==":y=>M(g(y),_(y)),"!=":y=>!M(g(y),_(y)),"<":y=>g(y)<_(y)-1e-9,">":y=>g(y)>_(y)+1e-9,"<=":y=>g(y)<=_(y)+1e-9,">=":y=>g(y)>=_(y)-1e-9}[v]}return g}function u(){if(a("op","±"))return t++,p();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=p();if(!a("op",")"))throw 0;return t++,g}return null}function p(){let g=f();for(;a("op","+")||a("op","-");){let m=e[t++].op,_=f(),v=g;g=m==="+"?x=>v(x)+_(x):x=>v(x)-_(x)}return g}function f(){let g=d();for(;a("op","*")||a("op","/");){let m=e[t++].op,_=d(),v=g;g=m==="*"?x=>v(x)*_(x):x=>v(x)/_(x)}return g}function d(){if(a("op","-")){t++;let g=d();return m=>-g(m)}return b()}function b(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&R0[g.id]){let _=R0[g.id];t++;let v=[];if(!a("op",")"))for(v.push(s());a("op",",");)t++,v.push(s());if(!a("op",")"))throw 0;return t++,x=>_(...v.map(M=>M(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:_=>m in _?_[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var bp=["secundaria","prepa","examen"],lT=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function L0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return uT(await t.json(),e)}function P0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var cT=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function hT(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return bp.includes(i)?i:"secundaria"}function uT(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=hT()}={}){let a=lT.filter(S=>!(S in i)),s=[],o=bp.indexOf(r),l=S=>bp.indexOf(S.nivel||"secundaria")<=o,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),h=(i.derivadas||[]).map(S=>{let C=t[S.id]||gp(S.formula);return!C&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,C]});function u(S){let C={...S};for(let[N,A]of h)A&&(C[N]=A(C));return C}let p=(S,C,N,A)=>{if(N)return N;let H=gp(C);if(!H)return s.push(`${A} ${S}: ${C}`),null;let F=B=>!!H(u(B));return F.durante=H.durante,F},f=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),d=(S,C,N)=>{let A=S.id||`${N}${C+1}`,H=p(A,S.se_cumple,e[A],"paso"),F=(S.textos||[]).map((q,U)=>({f:p(`${A}.textos${U+1}`,q.si,null,"texto"),texto:q.texto})).filter(q=>q.f),B=S.pide_respuesta,k=typeof B=="object"&&B?B:{},K=B?{variable:k.variable||"respuesta",unidad:k.unidad??cT(S.se_cumple),etiqueta:k.etiqueta||S.titulo||P0(S.texto),opciones:k.opciones||S.opciones||null,boton:k.boton||null}:null;return{id:A,titulo:S.titulo||P0(S.texto),corto:S.corto,apunta:S.apunta||null,texto:F.length?q=>F.find(U=>U.f(q))?.texto??S.texto:S.texto,control:S.control||(S.apunta?f[S.apunta]||S.apunta:null),hecho:H||(()=>!1),manual:!H,cadaCuadro:!!H?.durante,pide:K}},b=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:p(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(l).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((C,N)=>{let A=typeof C=="string",H=A?C:C.texto,F=!A&&C.se_cumple?p(`${S.id}.${N+1}`,C.se_cumple,null,"reto"):null;return{...A?{}:C,texto:H,f:F,manual:!F}})})),m=(i.guia||[]).map((S,C)=>d(S,C,"paso")),_={antes:(i.cuidado?.antes||[]).map((S,C)=>d(S,C,"antes")),despues:(i.cuidado?.despues||[]).map((S,C)=>d(S,C,"despues")),seguridad:i.cuidado?.seguridad||[]},v=Object.fromEntries([..._.antes,...m,..._.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])v[S]||a.push(`orden_guiame: ${S}`);let{nota:M,...y}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:u,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(C=>[C,S.nodo]))),controles:i.controles||[],controlDe:f,pasos:m,cuidado:_,guiame:x?x.filter(S=>v[S]).map(S=>v[S]):m,arranqueGuia:y,errores:b,resumenErrores:b.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(l).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Nn=i=>document.getElementById(i),vp=()=>innerWidth<600,ar=i=>!!i&&!i.hidden&&i.getClientRects().length>0,_o={guia:0,conocer:0,avisos:0},wc=()=>{let i=Nn("pasos");return ar(i)&&!i.classList.contains("minimizada")},Ac=()=>ar(Nn("conocer-banda"))||Nn("b-conocer")?.getAttribute("aria-pressed")==="true";function I0(){let i=Nn("pasos");!vp()||!wc()||!Nn("pasos-pastilla")||(i.classList.add("minimizada"),_o.guia++)}function dT(){if(!vp()||!Ac())return;let i=Nn("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),_o.conocer++):ar(Nn("ficha"))&&(Nn("ficha").hidden=!0,_o.conocer++)}var pT="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function _p(i){if(!vp()||!ar(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(pT)].filter(o=>!i.contains(o)&&!o.closest(".aviso")&&ar(o)&&!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0&&o.right>n.left&&o.left<n.right),a=o=>r.some(l=>l.bottom>o-4&&l.top<o+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let o=8;o<=t.height;o+=8)for(let l of[n.top+o,n.top-o])if(!(l<t.top+4||l>s||a(l))){i.style.top=`${Math.round(l-t.top)}px`,_o.avisos++;return}}var D0=!1;function fT(){if(D0||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;D0=!0,window.__paneles=_o,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=Nn("pasos"),t=Nn("conocer-banda"),n=Nn("ficha"),r={guia:wc(),conocer:Ac(),ficha:ar(n)},a=()=>{let l={guia:wc(),conocer:Ac(),ficha:ar(n)};l.guia&&!r.guia?dT():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&I0(),r={guia:wc(),conocer:Ac(),ficha:ar(n)}},s=new MutationObserver(a);for(let l of[e,t,n,Nn("b-conocer")])l&&s.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let o=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>_p(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),_p(l))};document.querySelectorAll(".aviso").forEach(o),new MutationObserver(l=>{for(let c of l)for(let h of c.addedNodes)h.nodeType===1&&(h.matches?.(".aviso")&&o(h),h.querySelectorAll?.(".aviso").forEach(o))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(_p)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}fT();var mT=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function N0(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},o=d=>t.includes(d.id),l=[...i].sort((d,b)=>o(b)-o(d)||d.x-b.x||d.y-b.y),c=d=>[d.y+n,d.y-n-d.h,d.y+n+d.h+2,d.y-n-2*d.h-2].map(b=>({x:d.x-d.w/2,y:b})),h=d=>(a||c)(d).map((b,g)=>{let m=Math.min(Math.max(b.x,s.x0),Math.max(s.x0,s.x1-d.w));return{x:m,y:b.y,lugar:g,x0:m,y0:b.y,x1:m+d.w,y1:b.y+d.h}}),u=[],p={},f=!1;for(let d of l){let b=h(d),g=b.filter(_=>_.y0>=s.y0&&_.y1<=s.y1),m=(g.length?g:b).find(_=>u.every(v=>!mT(_,v,r)));if(m)u.push(m),p[d.id]={x:m.x,y:m.y,lugar:m.lugar};else if(o(d)){let _=g[0]||b[0];u.push(_),p[d.id]={x:_.x,y:_.y,lugar:_.lugar},f=!0}else p[d.id]=null,f=!0}if(f)for(let d of i)o(d)||(p[d.id]=null);return p}var O0=!1;function gT({cada:i=120}={}){if(O0||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;O0=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let o=document.getElementById("rotulos");if(!o||o.hidden||!o.getClientRects().length)return;let l=o.getBoundingClientRect(),c=[],h=new Map,u=0;for(let d of o.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let b=d.getBoundingClientRect();if(!b.width||!b.height)continue;let g=d.__kx||0,m=d.__ky||0,_="r"+u++;c.push({id:_,x:b.left-g+b.width/2,y:b.top-m,w:b.width,h:b.height}),h.set(_,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let p=[];for(let d of c)h.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&p.push(d.id);if(t&&s-t.t<4e3){let d=null,b=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<b&&(b=m,d=g.id)}d&&!p.includes(d)&&p.push(d)}let f=N0(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:p,margen:2,lugares:d=>[0,1,2,3].map(b=>({x:d.x-d.w/2,y:d.y+b*(d.h+3)}))});for(let d of c){let b=h.get(d.id),g=f[d.id];if(b.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(d.x-d.w/2)),_=Math.round(g.y-d.y);(m||_)&&r.corridos++,(m!==(b.__kx||0)||_!==(b.__ky||0))&&(b.__kx=m,b.__ky=_,b.style.translate=m||_?`${m}px ${_}px`:"")}}requestAnimationFrame(a)}gT();var mi=i=>document.getElementById(i),F0=(i,e,t)=>Math.min(t,Math.max(e,i));function U0(i){mi("ficha-titulo").textContent=i[0],mi("ficha-sirve").textContent=i[1],mi("ficha-uso").textContent=i[2],mi("ficha-error").textContent=i[3],mi("ficha").hidden=!1}function B0({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:h=.0015}){let u=yc(),p=new Yi({color:u.uniforms.uColor.value}),f=null,d={nombre:null,t:0,i:0,f:.4};function b(x){if(f?.nombre===x)return;g();let M=i[x];if(!M)return;let y=[];M.traverse(A=>{A.isMesh&&A.material.userData?.tipo&&e(A)===x&&y.push(A)});let S=[],C=new Map;for(let A of y){if(A.material.userData.tipo==="vidrio"){let H=new Tr(new xa(A.geometry,30),p);H.renderOrder=3,A.add(H),S.push(H)}else{let H=co(A,h,u);H.renderOrder=3,S.push(H)}if(A.material.isShaderMaterial){if(!C.has(A.material)){let H=A.material.clone();H.uniforms.uSol=Fr,H.uniforms.uAtenuar={value:0},C.set(A.material,H)}A.userData.materialOriginal=A.material,A.material=C.get(A.material)}}let N=[];M.traverse(A=>{A.userData?.cvJunta&&A.material.uniforms?.uElegida&&e(A)===x&&(A.material.uniforms.uElegida.value=1,N.push(A))}),f={nombre:x,base:y,extras:S,juntas:N},mi("etiqueta").textContent=o(x),c()}function g(){if(f){for(let x of f.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of f.juntas)x.material.uniforms.uElegida.value=0;for(let x of f.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);f=null,mi("etiqueta").hidden=!0,mi("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,M){let y=1/0,S=1/0,C=-1/0,N=-1/0;for(let A=0;A<8;A++){let H=new w(A&1?x.max.x:x.min.x,A&2?x.max.y:x.min.y,A&4?x.max.z:x.min.z).project(n),F=(H.x+1)/2*M.width,B=(1-H.y)/2*M.height;y=Math.min(y,F),C=Math.max(C,F),S=Math.min(S,B),N=Math.max(N,B)}return{x0:y,y0:S,x1:C,y1:N}}function _(){let x=new ut;for(let M of f.base)x.expandByObject(M);return x}function v(){let x=mi("etiqueta"),M=mi("etiqueta-linea");if(!f||!l()){x.hidden=!0,M.toggleAttribute("hidden",!0);return}let y=_(),S=y.getCenter(new w).project(n),{r:C,arriba:N,abajo:A}=s(),H=a.getBoundingClientRect(),F=(S.x+1)/2*C.width,B=(1-S.y)/2*C.height;if(S.z>1||F<0||F>C.width||B<0||B>C.height){x.hidden=!0,M.toggleAttribute("hidden",!0);return}x.hidden=!1,M.toggleAttribute("hidden",!1);let k=x.offsetWidth,K=x.offsetHeight,q=8,U=26,W=m(y,C),ae=(De,re)=>De+d.f*(re-De),le=[{lx:W.x1+U+k/2,ly:B,aire:C.width-q-(W.x1+U+k),dx:ae(F,W.x1),dy:B},{lx:W.x0-U-k/2,ly:B,aire:W.x0-U-k-q,dx:ae(F,W.x0),dy:B},{lx:F,ly:W.y0-U-K/2,aire:W.y0-U-K-N,dx:F,dy:ae(B,W.y0)},{lx:F,ly:W.y1+U+K/2,aire:A-(W.y1+U+K),dx:F,dy:ae(B,W.y1)}],_e=De=>[F0(De.lx,k/2+q,C.width-k/2-q),F0(De.ly,N+K/2,Math.max(N+K/2,A-K/2))],J=performance.now();if(d.nombre!==f.nombre||J-d.t>250){let De=P=>{let[z,G]=_e(P);return[-.4,0,.4].every(L=>!t({clientX:C.left+z+L*k,clientY:C.top+G}))},re=(P,z)=>z.aire>P.aire?z:P,oe=le.map((P,z)=>({q:P,i:z})).filter(P=>P.q.aire>=0),I=oe.filter(P=>De(P.q)),Z=P=>P.find(z=>z.i<2)||(P.length?P.reduce((z,G)=>re(z.q,G.q)===G.q?G:z):null),E=Z(I)||Z(oe);d.i=E?E.i:le.indexOf(re(re(le[0],le[1]),re(le[2],le[3])));let T=le[d.i],O=d.i===0?W.x1:d.i===1?W.x0:F,X=d.i<2?B:d.i===2?W.y0:W.y1;d.f=[.4,.6,.2,0,.8].find(P=>t({clientX:C.left+F+P*(O-F),clientY:C.top+B+P*(X-B)})===f.nombre)??.4,d.nombre=f.nombre,d.t=J,le[d.i]={...T,dx:F+d.f*(O-F),dy:B+d.f*(X-B)}}let ce=le[d.i],[he,ue]=_e(ce);x.dataset.lado=String(le.indexOf(ce));let ve=C.left-H.left,pe=C.top-H.top;x.style.left=`${ve+he}px`,x.style.top=`${pe+ue}px`;let Se=M.querySelector("line"),Le=M.querySelector("circle");Se.setAttribute("x1",he),Se.setAttribute("y1",ue),Se.setAttribute("x2",ce.dx),Se.setAttribute("y2",ce.dy),Le.setAttribute("cx",ce.dx),Le.setAttribute("cy",ce.dy)}return{seleccionar:b,quitar:g,colocar:v,caja:_,rectPantalla:m,material:u,actual:()=>f}}function bT(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function Rc(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=u=>{n.textContent=u||"",n.hidden=!u},a=u=>{let p=e(u);return typeof p=="string"?r(p):p!==!1&&(r(""),t.reset()),p};if(i.opciones?.length){let u=document.createElement("div");u.className="kit-respuesta-ops",u.setAttribute("role","group"),u.setAttribute("aria-label",i.etiqueta);for(let p of i.opciones){let f=document.createElement("button");f.type="button",f.className="boton",f.textContent=String(p),f.dataset.valor=String(p),f.addEventListener("click",()=>a(p)),u.append(f)}return t.append(u,n),t.addEventListener("submit",p=>p.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=i.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(o,l,c);let h=document.createElement("button");return h.type="submit",h.className="boton principal",h.textContent=i.boton||"Responder",t.append(s,h,n),t.addEventListener("submit",u=>{u.preventDefault();let p=bT(l.value);if(!Number.isFinite(p)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(p)}),t}var sr=i=>document.getElementById(i),z0=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function k0({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(f){l.activa=f,l.paso=0,l.marcados=0,l.usado={};let d=sr("paso-acciones");d&&(d.dataset.paso=""),f&&o&&o({...s||{}})}function h(f){if(!l.activa)return;for(;l.paso<i.length&&i[l.paso].hecho(f);)l.paso++;let d=Math.min(l.paso+1,i.length),b=l.paso>=i.length;sr("paso-num").textContent=b?"¡Listo!":`Paso ${d} de ${i.length}`,b&&n?.(),sr("paso-texto").textContent=b?t:z0(i[l.paso],f);let g=b?null:i[l.paso],m=g?.acciones,_=sr("paso-acciones");if(_.dataset.paso!==String(b?-1:l.paso)){_.dataset.paso=String(b?-1:l.paso);let v=(m||[]).map(([x,M])=>{let y=document.createElement("button");return y.type="button",y.className="boton",y.textContent=x,y.addEventListener("click",M),y});g?.pide&&a&&v.push(Rc(g.pide,x=>a(g.pide.variable,x,g))),_.replaceChildren(...v),_.hidden=!v.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),sr("pasos-barra-txt").textContent=`${d}/${i.length}`,sr("pasos-relleno").style.width=`${Math.min(l.paso,i.length)/i.length*100}%`,sr("pasos-pastilla").textContent=b?"¡Listo!":`Paso ${d} · ${i[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((v,x)=>{v.dataset.estado=x<l.paso?"hecho":x===l.paso?"actual":"",v.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<l.paso?" (hecho)":""}`)})}function u(f){let d=i[l.paso];return d?{paso:d,n:l.paso+1,de:i.length,texto:z0(d,f),control:typeof d.control=="function"?d.control(f):d.control,sentido:d.sentido?.(f)??0,cadaCuadro:!!d.cadaCuadro}:null}function p(f=sr("pasos-lista")){f.replaceChildren(...i.map((d,b)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(b),g}))}return{G:l,reiniciar:c,evaluar:h,actual:u,llenarLista:p,pasos:i}}var Cc=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function G0(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function H0(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([o,l])=>[l,String(i.errores[o]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":Cc(a)]]}function V0(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}var $n=i=>document.getElementById(i);function On(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function j0({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:h=null}){let u={i:0,aciertos:0},p={activo:!1,t0:0,reloj:0,i:0},f=t?.length?t:e?[e]:[],d=()=>f[p.i],b=new Proxy({},{get:(B,k)=>d()?.[k]});function g(B=!0,k="preguntas"){$n("prueba").hidden=!B,B&&(k==="preguntas"&&(u.i=0,u.aciertos=0,m()),$n("prueba-cerrar").focus())}function m(){let[B,k,K,q]=i[u.i],U=$n("prueba-cuerpo"),W=document.createElement("p");W.className="prueba-num",W.textContent=`Pregunta ${u.i+1} de ${i.length}`;let ae=document.createElement("p");ae.className="prueba-pregunta",ae.textContent=B,ae.id="prueba-q";let le=document.createElement("div");le.className="prueba-ops",le.setAttribute("role","group"),le.setAttribute("aria-labelledby","prueba-q");let _e=document.createElement("p");_e.className="prueba-explica",_e.hidden=!0;let J=document.createElement("div");J.className="prueba-botones";let ce=k.map((he,ue)=>ue);if(c)for(let he=ce.length-1;he>0;he--){let ue=Math.floor(Math.random()*(he+1));[ce[he],ce[ue]]=[ce[ue],ce[he]]}ce.forEach(he=>{let ue=k[he],ve=document.createElement("button");ve.type="button",ve.className="prueba-op",ve.textContent=ue,ve.dataset.k=String(he),ve.addEventListener("click",()=>{let pe=he===K;pe&&u.aciertos++,n?.pregunta(pe),le.querySelectorAll("button").forEach(Le=>{Le.disabled=!0,+Le.dataset.k===K&&(Le.dataset.estado="bien")}),pe||(ve.dataset.estado="mal"),_e.textContent=(pe?"¡Correcto! ":`No: es «${k[K]}». `)+q,_e.hidden=!1;let Se=u.i===i.length-1;J.replaceChildren(On(Se?"Ver resultado":"Siguiente",()=>{Se?_():(u.i++,m())},!0)),J.querySelector("button").focus()}),le.appendChild(ve)}),J.append(On("Saltar al reto",v)),u.i===0&&r&&J.append(On("Resumen de la sesión",()=>{g(!1),r(!0)})),U.replaceChildren(W,ae,le,_e,J)}function _(){n?.examen(u.aciertos,i.length);let B=document.createElement("p");B.className="prueba-resultado",B.textContent=`${u.aciertos} de ${i.length} bien`;let k=document.createElement("p");k.className="prueba-explica",k.textContent=u.aciertos===i.length?a:s;let K=document.createElement("div");K.className="prueba-botones",K.append(On("Reto práctico",v,!0),On("Repetir preguntas",()=>g(!0))),$n("prueba-cuerpo").replaceChildren(B,k,K)}function v(){let B=document.createElement("p");B.className="prueba-pregunta",B.textContent=b.titulo;let k=document.createElement("p");k.className="prueba-explica",k.textContent=b.texto;let K=document.createElement("div");K.className="prueba-botones",K.append(On(b.boton,A,!0));let q=[B,k,K];if(f.length>1){let U=document.createElement("p");U.className="prueba-num",U.textContent=`Reto ${p.i+1} de ${f.length}`,q.unshift(U),K.append(On("Otro reto",()=>{N(p.i+1),v()}))}$n("prueba-cuerpo").replaceChildren(...q)}let x=null,M=null,y=document.documentElement;function S(){M?.disconnect(),M=null,x?.remove(),x=null,y.style.removeProperty("--reto-alto")}function C(){S();let B=d(),k=B?.pide;if(!h||!k)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let K=document.createElement("p");K.className="paso-texto",K.textContent=B.datos?.texto||B.texto;let q=document.createElement("div");q.className="kit-reto-respuesta",q.append(Rc({etiqueta:k.etiqueta,unidad:k.unidad,opciones:k.opciones,boton:k.boton||"Listo"},W=>h.alResponder(k.variable,W,B))),x.append(K,q),(h.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let U=()=>{x&&y.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};U(),typeof ResizeObserver=="function"&&(M=new ResizeObserver(U),M.observe(x))}function N(B){return!p.activo&&f.length&&(p.i=(B%f.length+f.length)%f.length),d()}function A(){g(!1),l&&d().arranque&&l({...d().arranque}),d().empezar?.(d()),Object.assign(p,{activo:!0,t0:performance.now()}),$n("reto-reloj").hidden=!1,clearInterval(p.reloj),p.reloj=setInterval(()=>{let B=b.limite-(performance.now()-p.t0);$n("reto-reloj").textContent=`Reto · ${Cc(Math.max(0,B))}`,$n("reto-reloj").classList.toggle("poco",B<2e4),B<=0&&F(!1,b.fueraDeTiempo,"tiempo")},250),C(),d().alEmpezar?.(d())}function H(B,{final:k=!1}={}){if(!p.activo)return null;let K=(d().condiciones||[]).find(q=>q.f&&!q.f(B));return K?k?(F(!1,`Faltó: ${K.texto.charAt(0).toLowerCase()}${K.texto.slice(1)}.`,"condicion"),!1):null:(F(!0),!0)}function F(B,k="",K=B?"logrado":"tiempo"){if(!p.activo)return;let q=performance.now()-p.t0;p.activo=!1,clearInterval(p.reloj),$n("reto-reloj").hidden=!0,S();let U=d();n?.reto({ok:B,ms:Math.round(q),motivo:K,...U.id?{reto:U.id}:{}});let W=document.createElement("p");W.className="prueba-resultado",W.textContent=B?`¡Lo lograste en ${Cc(q)}!`:"Esta vez no";let ae=document.createElement("p");ae.className="prueba-explica",ae.textContent=B?typeof U.bien=="function"?U.bien(q):U.bien:k;let le=document.createElement("div");le.className="prueba-botones",B&&f.length>1?le.append(On("Siguiente reto",()=>{N(p.i+1),v()},!0),On("Repetir reto",A)):le.append(On("Repetir reto",A,!0)),le.append(On("Cerrar",()=>g(!1))),n&&r&&le.append(On("Resumen de la sesión",()=>{g(!1),r(!0)})),$n("prueba-cuerpo").replaceChildren(W,ae,le),$n("prueba").hidden=!1,le.querySelector("button").focus(),B&&o(30)}return{abrir:g,mostrarReto:v,empezarReto:A,terminarReto:F,revisar:H,irReto:N,actual:d,retos:f,reto:p,estado:u,campo:()=>x}}var _T=(i,e,t)=>Math.min(t,Math.max(e,i));function W0(i,e,t){let n=(o,l,c)=>{let h=o*Math.PI/180,u=f=>(50+f*Math.sin(h)).toFixed(2),p=f=>(50-f*Math.cos(h)).toFixed(2);return`<line x1="${u(l)}" y1="${p(l)}" x2="${u(c)}" y2="${p(c)}"/>`},r="",a="";if(e.continua)for(let o=0;o<24;o++)r+=n(o*15,42.5,o%6?45.5:48);else for(let o=0;o<=10;o++)r+=n(-135+27*o,42.5,o%5?45.5:48.5);for(let o=0;o<20;o++)a+=n(o*18,31,35.5);let s=document.createElement("div");return s.className="perilla",s.dataset.control=e.id,s.tabIndex=0,s.setAttribute("role","slider"),s.setAttribute("aria-label",e.aria),s.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="aro" cx="50" cy="50" r="48"/><g class="marca">${r}</g>
      <g class="giro"><circle class="cuerpo" cx="50" cy="50" r="38"/><g class="moleteado">${a}</g><line class="indice" x1="50" y1="16" x2="50" y2="28"/></g>
      <circle class="centro" cx="50" cy="50" r="7"/></svg><span class="perilla-nombre">${e.nombre}</span><span class="perilla-valor"></span>`,i.appendChild(s),vT(s,e.id,t),s}function vT(i,e,t){let n=null,r=()=>{n=null,i.classList.remove("activa")};i.addEventListener("pointerdown",a=>{if(n||!t.activo())return;a.preventDefault();let s=i.querySelector("svg").getBoundingClientRect(),o=s.left+s.width/2,l=s.top+s.height/2,c=performance.now();n={id:a.pointerId,cx:o,cy:l,x0:a.clientX,y0:a.clientY,uy:a.clientY,a:Math.atan2(a.clientY-l,a.clientX-o),t:c,tu:c,v:0,circulo:!1,movio:!1},t.empezar?.(e,"mano"),i.classList.add("activa");try{i.setPointerCapture(a.pointerId)}catch{}}),i.addEventListener("pointermove",a=>{if(!n||a.pointerId!==n.id||!t.activo())return;let s=performance.now(),o=Math.max(1,s-n.tu),l=Math.atan2(a.clientY-n.cy,a.clientX-n.cx);if(!n.movio&&Math.hypot(a.clientX-n.x0,a.clientY-n.y0)>6){n.movio=!0;let c=n.x0-n.cx,h=n.y0-n.cy,u=Math.hypot(c,h),p=a.clientX-n.x0,f=a.clientY-n.y0;n.circulo=u>20&&Math.abs(-h*p+c*f)>1.2*Math.abs(c*p+h*f)}if(n.movio){let c;if(n.circulo){let h=l-n.a;h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),c=h*45}else c=n.uy-a.clientY;t.mover(e,c),n.v=n.v*.6+c/o*.4}n.a=l,n.uy=a.clientY,n.tu=s}),i.addEventListener("pointerup",a=>{if(!n||a.pointerId!==n.id)return;let s=n;if(r(),!s.movio){t.tocar&&performance.now()-s.t<700&&t.tocar(e);return}performance.now()-s.tu<80&&Math.abs(s.v)>.05&&t.soltar?.(e,s.v)}),i.addEventListener("pointercancel",a=>{n&&a.pointerId===n.id&&r()}),i.addEventListener("lostpointercapture",a=>{n&&a.pointerId===n.id&&setTimeout(()=>{n&&n.id===a.pointerId&&r()},0)}),i.addEventListener("wheel",a=>{t.activo()&&(a.preventDefault(),t.empezar?.(e,"rueda"),t.mover(e,_T(-a.deltaY*(a.deltaMode===1?8:.25),-40,40)))},{passive:!1}),i.addEventListener("keydown",a=>{let s={ArrowUp:6,ArrowRight:6,ArrowDown:-6,ArrowLeft:-6}[a.key];s?(a.preventDefault(),t.empezar?.(e,"tecla"),t.mover(e,s)):t.tocar&&(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t.tocar(e))})}function Pc(i,e,t,n){i.querySelector(".giro").setAttribute("transform",`rotate(${e.toFixed(1)} 50 50)`),i.querySelector(".perilla-valor").textContent=t,i.setAttribute("aria-valuetext",n)}var xT=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],yT=["#vistas",".barra","#pasos","#b-sonido"],MT=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],q0=["#pasos"];function X0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:h=!1,cambio:u=()=>{}}){let p={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function f(){let P=t.getBoundingClientRect();if(!P.width||!P.height)return null;let z=de=>{let $=document.querySelector(de);if(!$||$.hidden||$.closest("[hidden]"))return null;let Ee=$.getBoundingClientRect(),fe=P.left+P.width*.3,ge=P.right-P.width*.3;return Ee.width&&Ee.height&&Ee.right>fe&&Ee.left<ge&&Ee.bottom>P.top&&Ee.top<P.bottom?Ee:null},G=P.top+P.height*.5,L=de=>(de.top+de.bottom)/2,Y=de=>{let $=0,Ee=P.height;for(let fe of yT){let ge=q0.includes(fe);if(ge&&!de)continue;let We=z(fe);We&&(ge?L(We)<G:We.top-P.top<P.height*.5)&&($=Math.max($,We.bottom-P.top+6))}for(let fe of MT){let ge=q0.includes(fe);if(ge&&!de)continue;let We=z(fe);We&&(ge?L(We)>=G:We.bottom-P.top>P.height*.5)&&(Ee=Math.min(Ee,We.top-P.top-6))}return{a:$,b:Ee}},se=Y(!0);return se.b-se.a<P.height*.3&&(se=Y(!1)),se.b-se.a<P.height*.3?{a:0,b:P.height}:se}function d(){let P=t.clientWidth,z=t.clientHeight;if(!(!P||!z)){if(p.a<=.5&&Math.abs(p.b-z)<=.5)i.clearViewOffset(),i.aspect=P/z,p.puesto=!1;else{let G=Math.max(1,p.b-p.a);i.aspect=P/G,i.setViewOffset(P,G,0,-p.a,P,z),p.puesto=!0}p.aspecto=i.aspect,i.updateProjectionMatrix(),u()}}function b(P){if(P-p.t>160){p.t=P;let Y=f();Y&&(p.b||(p.a=Y.a,p.b=Y.b),p.ta=Y.a,p.tb=Y.b)}let z=(Y,se)=>Math.abs(Y-se)<.5,G=z(p.a,p.ta)?p.ta:p.a+(p.ta-p.a)*.22,L=z(p.b,p.tb)?p.tb:p.b+(p.tb-p.b)*.22;(G!==p.a||L!==p.b||Math.abs(i.aspect-p.aspecto)>1e-6)&&(p.a=G,p.b=L,d())}function g(){p.a=0,p.b=0,p.t=-1e9,p.puesto&&(i.clearViewOffset(),p.puesto=!1)}let m=new li,_=new w,v=new w,x=new ut,M={rescates:0,dobles:0,encuadres:0},y=!1,S=0,C=0,N=-1e9,A=null;e.zoomToCursor=!0,t.addEventListener("pointerdown",P=>{e.enablePan=P.pointerType==="mouse"},{capture:!0});let H=new w(1e9,0,0);function F(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function B(P,z,G){v.subVectors(z,P);let L=v.length();return m.set(P,v.divideScalar(L)),m.near=0,m.far=L,m.intersectObjects(G,!1).length}function k(P=n(),z=i.position){if(!P.length)return!1;for(let G of xT)if(_.copy(z).addScaledVector(G,4),B(_,z,P)<=B(z,_,P))return!1;return!0}function K(P=n()){return P.length?(i.getWorldDirection(v),m.set(i.position,v),m.near=0,m.far=c,m.intersectObjects(P,!1).length>0):!1}function q(){let P=n(),z=new ut,G=new w,L=new li,Y={dentro:null,pegada:null};for(let se of P){if(z.setFromObject(se),z.isEmpty())continue;let de=z.max.x-z.min.x>.03&&z.max.z-z.min.z>.03;z.getCenter(G),L.set(G.clone().setY(z.max.y+.05),new w(0,-1,0));let $=L.intersectObject(se,!1)[0];L.set(G.clone().setY(z.min.y-.05),new w(0,1,0));let Ee=L.intersectObject(se,!1)[0];if($){if(!Y.pegada&&de&&(Y.pegada={p:[$.point.x+5e-4,$.point.y+.012,$.point.z],t:[$.point.x,$.point.y-.2,$.point.z]}),!Y.dentro&&Ee&&$.point.y-Ee.point.y>.004){let fe=$.point.clone().lerp(Ee.point,.5);k(P,fe)&&(Y.dentro={p:fe.toArray(),t:[fe.x+.1,fe.y-.08,fe.z+.08]})}if(Y.dentro&&Y.pegada)break}}return Y}let U=(P,z)=>!!o({clientX:P,clientY:z}),W=()=>i.position.distanceTo(e.target);function ae(P){if(h&&b(P),A){Se(P);return}if(P-N>2e3){N=P,x.makeEmpty();for(let G of n())x.expandByObject(G);x.isEmpty()||x.expandByScalar(x.getSize(_).length()*.1)}if(x.isEmpty()||e.target.clamp(x.min,x.max),y||!s()||P-S<220||(S=P,H.distanceToSquared(i.position)<1e-10&&!C))return;H.copy(i.position);let z=n();k(z)||K(z)?++C>=2&&(C=0,M.rescates++,a()):C=0}e.addEventListener("start",()=>{y=!0,A=null}),e.addEventListener("end",()=>{y=!1,H.set(1e9,0,0)});let le=new Set,_e=null,J=null;t.addEventListener("pointerdown",P=>{le.add(P.pointerId),_e=le.size===1?{x:P.clientX,y:P.clientY,t:performance.now(),id:P.pointerId}:null,le.size>1&&(J=null)});let ce=P=>{le.delete(P.pointerId),_e?.id===P.pointerId&&(_e=null)};t.addEventListener("pointercancel",ce),t.addEventListener("pointerup",P=>{let z=_e;ce(P);let G=performance.now();if(!z||z.id!==P.pointerId||G-z.t>300||Math.hypot(P.clientX-z.x,P.clientY-z.y)>10){J=null;return}let L=P.pointerType==="mouse";if(J&&G-J.t<380&&Math.hypot(P.clientX-J.x,P.clientY-J.y)<36){J=null;let Y=L?pe(P.clientX,P.clientY):null;(Y||o(P))&&setTimeout(()=>{s()!==!1&&(Y?Le(Y):(M.dobles++,a()))},0);return}J=L||o(P)?{x:P.clientX,y:P.clientY,t:G}:null});let he=new ut,ue=P=>he.setFromObject(P).isEmpty()?0:he.getSize(_).length();function ve(P){he.makeEmpty();for(let L of n())he.expandByObject(L);let z=he.isEmpty()?0:he.getSize(_).length(),G=P;for(;G.parent&&!G.parent.isScene;)G=G.parent;if(z&&ue(G)>z*.6)for(G=P;G.parent&&!G.parent.isScene&&ue(G.parent)<z*.3;)G=G.parent;return G}function pe(P,z){let G=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ie((P-G.left)/G.width*2-1,-(z-G.top)/G.height*2+1),i);let L=m.intersectObjects(n(),!1)[0];return L?ve(L.object):null}function Se(P){let z=A;z.inicio==null&&(z.inicio=P);let G=z.dur?Math.min(1,(P-z.inicio)/z.dur):1,L=1-Math.pow(1-G,3);i.position.lerpVectors(z.p0,z.p,L),e.target.lerpVectors(z.t0,z.t,L),i.lookAt(e.target),G>=1&&(A=null,xp(e)),u()}function Le(P){let z=O({objetos:[P],margen:.8});if(!z)return;let G=Math.max(z.d,e.minDistance*1.02),L=i.position.clone().sub(e.target).normalize();M.encuadres++,De({p:z.t.clone().addScaledVector(L,G),t:z.t})}function De(P,z=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),A={p0:i.position.clone(),t0:e.target.clone(),p:P.p.clone(),t:P.t.clone(),inicio:null,dur:z},u()}function re(P){let z=t.getBoundingClientRect(),G=1/0,L=1/0,Y=-1/0,se=-1/0;i.updateMatrixWorld();for(let de of T([P])){I.copy(de).project(i);let $=z.left+(I.x+1)/2*z.width,Ee=z.top+(1-I.y)/2*z.height;G=Math.min(G,$),Y=Math.max(Y,$),L=Math.min(L,Ee),se=Math.max(se,Ee)}return[G,L,Y,se]}let oe=new At,I=new w,Z=new ut;function E(P=[]){let z=t.getBoundingClientRect(),G=f()||{a:0,b:z.height};for(let L of P)for(let Y of document.querySelectorAll(L)){if(Y.hidden||Y.closest("[hidden]"))continue;let se=Y.getBoundingClientRect();!se.width||!se.height||se.bottom<=z.top||se.top>=z.bottom||((se.top+se.bottom)/2<z.top+z.height/2?G.a=Math.max(G.a,se.bottom-z.top+6):G.b=Math.min(G.b,se.top-z.top-6))}return G.b-G.a<z.height*.3?{a:0,b:z.height}:G}let T=P=>{let z=[];for(let G of P)if(G&&(Z.setFromObject(G),!Z.isEmpty()))for(let L=0;L<8;L++)z.push(new w(L&1?Z.max.x:Z.min.x,L&2?Z.max.y:Z.min.y,L&4?Z.max.z:Z.min.z));return z};function O({objetos:P=n(),dir:z=null,margen:G=.92,evitar:L=[]}={}){let Y=T(P);if(!Y.length)return null;let se=new ut().setFromPoints(Y),de=se.getCenter(new w),$=z?new w(...z).normalize():i.position.clone().sub(e.target).normalize(),Ee=t.clientWidth,fe=t.clientHeight,ge=E(L),We=Math.max(1,ge.b-ge.a);oe.fov=i.fov,oe.aspect=Ee/We,oe.near=.005,oe.far=50,oe.updateProjectionMatrix();let Je=Qe=>{let it=He=>(oe.position.copy(Qe).addScaledVector($,He),oe.lookAt(Qe),oe.updateMatrixWorld(),Y.every(ke=>(I.copy(ke).project(oe),I.z<1&&Math.abs(I.x)<=G&&Math.abs(I.y)<=G))),ot=.02,ye=20;for(let He=0;He<36;He++){let ke=(ot+ye)/2;it(ke)?ye=ke:ot=ke}return it(ye),ye},me=de.clone(),Re=Je(me);for(let Qe=0;Qe<4;Qe++){let it=1/0,ot=-1/0,ye=1/0,He=-1/0;for(let Un of Y)I.copy(Un).project(oe),it=Math.min(it,I.x),ot=Math.max(ot,I.x),ye=Math.min(ye,I.y),He=Math.max(He,I.y);let ke=(it+ot)/2,Ut=(ye+He)/2;if(Math.abs(ke)<.01&&Math.abs(Ut)<.01)break;let Pt=2*Math.tan(Jn.degToRad(oe.fov)/2)*Re,vt=new w().setFromMatrixColumn(oe.matrixWorld,0),jt=new w().setFromMatrixColumn(oe.matrixWorld,1);me.addScaledVector(vt,ke*Pt*oe.aspect/2).addScaledVector(jt,Ut*Pt/2),Re=Je(me)}let ze=h?f()||{a:0,b:fe}:{a:0,b:fe},bt=Math.max(1,ze.b-ze.a);if(Math.abs(ge.a-ze.a)>.5||Math.abs(ge.b-ze.b)>.5){Re=Re*bt/We;let Qe=new w().setFromMatrixColumn(oe.matrixWorld,1),it=2*Math.tan(Jn.degToRad(i.fov)/2)*Re;me.addScaledVector(Qe,((ge.a+ge.b)/2-(ze.a+ze.b)/2)/bt*it)}return Re*1.02>e.maxDistance&&(e.maxDistance=Re*1.05),{p:me.clone().addScaledVector($,Re),t:me,d:Re}}function X({objetos:P=n(),evitar:z=[],holgura:G=2}={}){let L=t.getBoundingClientRect(),Y=E(z),se=[];i.updateMatrixWorld();for(let de of P)if(de)for(let $ of T([de])){I.copy($).project(i);let Ee=(I.x+1)/2*L.width,fe=(1-I.y)/2*L.height;if(I.z>1||Ee<-G||Ee>L.width+G||fe<Y.a-G||fe>Y.b+G){se.push(de.name||"(sin nombre)");break}}return se}return F(),Object.assign(M,{limites:F,revisar:ae,sinMarco:g,dentro:k,pegada:K,posesDePrueba:q,libreEn:U,distancia:W,marco:()=>({a:p.a,b:p.b}),medirMarco:f,verTodo:O,cortadas:X,mallas:n,objetoDe:ve,objetoEn:pe,pantallaDe:re,ir:De,viajando:()=>!!A})}function xp(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var Bi=new At;function yp(i,e,t,n=.9){let r=new ut;for(let p of e)p&&r.expandByObject(p);if(r.isEmpty())return null;let a=r.getCenter(new w),s=new w(...t).normalize(),o=[];for(let p=0;p<8;p++)o.push(new w(p&1?r.max.x:r.min.x,p&2?r.max.y:r.min.y,p&4?r.max.z:r.min.z));Bi.fov=i.fov,Bi.aspect=i.aspect,Bi.near=.005,Bi.far=20,Bi.updateProjectionMatrix();let l=new w,c=p=>(Bi.position.copy(a).addScaledVector(s,p),Bi.lookAt(a),Bi.updateMatrixWorld(),o.every(f=>(l.copy(f).project(Bi),l.z<1&&Math.abs(l.x)<=n&&Math.abs(l.y)<=n))),h=.02,u=5;for(let p=0;p<32;p++){let f=(h+u)/2;c(f)?u=f:h=f}return{p:a.clone().addScaledVector(s,u),t:a,d:u}}function K0(i){let e=new Set,t=!1;i.addEventListener("pointerdown",r=>{t||(r.isPrimary&&e.clear(),e.add(r.pointerId))},!0);let n=r=>e.delete(r.pointerId);return addEventListener("pointerup",n,!0),addEventListener("pointercancel",n,!0),{reenviando:()=>t,otros:r=>[...e].some(a=>a!==r.pointerId),pasarAOrbita({id:r,x:a,y:s},o="touch"){t=!0;try{i.dispatchEvent(new PointerEvent("pointerdown",{pointerId:r,pointerType:o,isPrimary:!0,clientX:a,clientY:s,button:0,buttons:1,bubbles:!0,cancelable:!0}))}catch{}finally{t=!1}}}}function Y0(i,e){return Object.fromEntries(e.map(t=>[t,i[t]]))}var Sp=40,h2=new li,u2=new ie,or=new w,d2=new ut,p2=new Yt;var Mp=new w,J0=new w;function $0(i,e,t){if(i.updateMatrixWorld(),or.copy(t).applyMatrix4(i.matrixWorldInverse).z>=0)return 0;let n=e.getBoundingClientRect();return J0.setFromMatrixColumn(i.matrixWorld,0).normalize().multiplyScalar(.01),or.copy(t).project(i),Mp.copy(t).add(J0).project(i),Math.hypot((Mp.x-or.x)/2*n.width,(Mp.y-or.y)/2*n.height)/.01}function Z0(i,e,t){let n=e.getBoundingClientRect();return or.copy(t).project(i),or.z>1?null:{x:n.left+(or.x+1)/2*n.width,y:n.top+(1-or.y)/2*n.height}}function Q0(i,e=null){if(!i.length)return null;let t=n=>e!=null&&(Array.isArray(e)?e.includes(n.id):n.id===e)?0:1;return[...i].sort((n,r)=>{if(t(n)!==t(r))return t(n)-t(r);if(!!n.directo!=!!r.directo)return n.directo?-1:1;if(n.directo){let a=n.tamPx||0,s=r.tamPx||0;return Math.abs(a-s)>.15*Math.max(a,s)?a-s:(n.dist??0)-(r.dist??0)}return(n.distPx??0)-(r.distPx??0)})[0]}var eb=new Set,tb=window.__avisosError||(window.__avisosError=[]),Tp="",zi=null,Wa=null,ST=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,TT=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function Ht(i,e=""){let t=TT(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),eb.has(n)||(eb.add(n),console.error(`[${Tp||"kit"}] ${e}`,i),ST.test(t))?!1:(tb.push(n),ib(),!0)}function nb(i=""){if(Tp=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&Ht(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}Ht(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>Ht(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>Ht("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function ib(){if(!document.body){addEventListener("DOMContentLoaded",ib,{once:!0});return}if(!zi){document.getElementById("aviso-error")?.remove(),zi=document.createElement("div"),zi.id="aviso-error",zi.setAttribute("role","alert"),zi.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",Wa=document.createElement("div"),Wa.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{zi.hidden=!0}),zi.append(e,Wa,t),document.body.append(zi)}Wa.textContent="";for(let e of tb.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,Wa.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${Tp||"instrumento"} · ${ET()}`,Wa.append(i),zi.hidden=!1}function ET(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var rb=1.25,Ep=160,Lc=i=>i>=.5?1.25:rb;function ab({holgura:i=1.25,cuadros:e=160}={}){rb=Math.max(1,i),Ep=Math.max(8,e|0)}var qa=new Map,wp=0;function wT(i,e){let t=qa.get(i);if(!t&&(t={img:new Image,listo:!1,uso:0},t.img.decoding="async",t.img.onload=()=>{t.listo=!0,e?.()},t.img.onerror=()=>{t.falla=!0,Ht(`no cargó un cuadro de la foto (${i.split("/").slice(-3,-2)[0]||"mosaico"})`,"carga")},t.img.src=i,qa.set(i,t),qa.size>Ep)){let n=[...qa.entries()].sort((r,a)=>r[1].uso-a[1].uso).slice(0,qa.size-Ep);for(let[r,a]of n)a.uso<wp&&(a.img.onerror=null,a.img.src="",qa.delete(r))}return t.uso=wp,t}function sb(i,e){let t={dir:i,listo:!1,info:null,vista:null,w:0,h:0},n=i.split("/").pop();return fetch(`${i}/info.json`).then(r=>{if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.json()}).then(r=>{t.info=r,t.w=r.w,t.h=r.h;let a=new Image;a.decoding="async",a.onload=()=>{t.vista=a,t.listo=!0,e?.()},a.onerror=()=>{t.falla=!0,Ht(`no cargó la foto (${n})`,"carga")},a.src=`${i}/vista.webp`}).catch(r=>{t.falla=!0,Ht(`no cargó la foto (${n}): ${r?.message||r}`,"carga")}),t.nivel=r=>{let{niveles:a}=t.info;for(let s=a.length-1;s>=0;s--)if(r*2**a[s].n<=Lc(r))return a[s];return a[0]||null},t.dibujar=(r,{z:a,ox:s,oy:o,W:l,H:c,fx:h=1,fy:u=1,nitidez:p=1,sinVista:f=!1})=>{if(!t.listo)return!1;wp++;let d=a*p,b=2**t.info.vista.n;if(r.save(),r.translate(s,o),r.scale(h,u),f||r.drawImage(t.vista,0,0,t.vista.width*b*a,t.vista.height*b*a),d*b<=Lc(d))return r.restore(),!0;let g=t.nivel(d);if(!g)return r.restore(),!0;let m=2**g.n,_=t.info.tam,v=[(0-s)/(h*a),(l-s)/(h*a)],x=[(0-o)/(u*a),(c-o)/(u*a)],M=Math.max(0,Math.min(...v)),y=Math.min(t.w,Math.max(...v)),S=Math.max(0,Math.min(...x)),C=Math.min(t.h,Math.max(...x));if(y<=M||C<=S)return r.restore(),!0;let N=Math.floor(M/m/_),A=Math.min(g.cols-1,Math.floor(y/m/_)),H=Math.floor(S/m/_),F=Math.min(g.filas-1,Math.floor(C/m/_));for(let B=N;B<=A;B++)for(let k=H;k<=F;k++){let K=wT(`${i}/${g.n}/${B}-${k}.webp`,e);if(!K.listo)continue;let q=B*_*m*a,U=k*_*m*a;r.drawImage(K.img,q,U,K.img.naturalWidth*m*a+.5,K.img.naturalHeight*m*a+.5)}return r.restore(),!0},t}var Ic=["ligera","media","alta"],Dc={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},AT=1e3/24,RT=1e3/12,CT=45,PT=250,LT=3e3;function IT(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var DT=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,NT=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function OT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function FT({gl:i,nav:e=globalThis.navigator||{}}={}){let t=IT(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return DT.test(t)?(s="ligera",o=`dibujo por software (${t})`):n&&n<=2?(s="ligera",o=`memoria de ${n} GB`):NT.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:n??null,nucleos:r}}function ob({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=Ic.includes(n)?n:null,a=FT({gl:i?.getContext?.()||OT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return Dc[s.nivel]},dpr(d=globalThis.devicePixelRatio||1){return Math.min(d,Dc[s.nivel].dpr)},dprCampo(d=globalThis.devicePixelRatio||1){return Math.min(d,Dc[s.nivel].dprCampo)},poner:u,bajar:p,cuadro:f,cps:0},o=0,l=[],c=0;function h(d=!1){let b=Dc[s.nivel];if(ab({holgura:b.holgura,cuadros:b.cuadros}),!d)try{e?.(b,s)}catch(g){console.warn("calidad:",g)}}function u(d,b=""){return!Ic.includes(d)||d===s.nivel?!1:(s.nivel=d,s.historia.push({nivel:d,razon:b,t:Math.round(performance.now())}),h(),!0)}function p(d="cuadros lentos"){let b=Ic.indexOf(s.nivel);return b>0?u(Ic[b-1],d):!1}function f(d=performance.now()){let b=d-o;if(o=d,!(b>0)||b>PT||(l.push(b),l.length<CT))return;let g=[...l].sort((_,v)=>_-v),m=g[g.length>>1];s.cps=Math.round(1e3/m),l=[],!(s.forzada||d-c<LT)&&(m>RT&&s.nivel!=="ligera"?(c=d,u("ligera",`${s.cps} cuadros por segundo`)):m>AT&&(c=d,p(`${s.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=s,s}function lb(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let h=e/Math.max(l,c),u=document.createElement("canvas");u.width=Math.max(1,Math.round(l*h)),u.height=Math.max(1,Math.round(c*h)),u.getContext("2d").drawImage(o,0,0,u.width,u.height),s.image=u,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Ap(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);n.visible!==o&&(n.visible=o),o||t++}),t}function cb(i,e,t){var r,a;if(!i||!e)return;if(!i.userData.cvDetalles||i.userData.cvDetallesN!==i.children.length){let s=[];i.traverse(o=>{(o.userData?.cv_detalle||/_detalle/.test(o.name))&&s.push(o)}),i.userData.cvDetalles=s,i.userData.cvDetallesN=i.children.length}let n=e.position;for(let s of i.userData.cvDetalles)(r=s.userData).cvVisible??(r.cvVisible=s.visible),s.visible=s.userData.cvVisible&&(t===1/0||s.getWorldPosition((a=s.userData).cvPos||(a.cvPos=s.position.clone())).distanceTo(n)<t)}function hb({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],o=null,l=null,c=0;function h(b){l=null,cancelAnimationFrame(c),delete n.dataset.viaja,o=b&&b.length?b:null,o||(n.hidden=!0)}function u(b){let g=typeof b=="function"?b():b;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function p(b,{hacia:g=null,ciclo:m=1700}={}){if(o=null,cancelAnimationFrame(c),l=b?{que:b,hacia:g,ciclo:m,t0:performance.now()}:null,!l){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let _=()=>{l&&(f(),c=requestAnimationFrame(_))};_()}function f(b=performance.now()){let g=u(l.que),m=l.hacia?u(l.hacia):null;if(!g){n.hidden=!0;return}let _=g.x,v=g.y-6;if(m){let y=(b-l.t0)%l.ciclo/l.ciclo,S=Math.min(1,Math.max(0,(y-.15)/.6)),C=S*S*(3-2*S);_=g.x+(m.x-g.x)*C,v=g.y-6+(m.y-g.y)*C}let x=(n.parentElement||i).getBoundingClientRect(),M=22;_=Math.min(x.right-M,Math.max(x.left+M,_)),v=Math.min(x.bottom-4,Math.max(x.top+50,v)),n.hidden=!1,n.style.left=`${_-x.left}px`,n.style.top=`${v-x.top}px`,n.style.setProperty("--giro","0deg")}function d(){if(l){f();return}if(!o||!e||!t){n.hidden=!0;return}a.length=0;for(let A of o)A.traverse(H=>{var k;let F=H.geometry;if(!F?.attributes?.position)return;F.boundingBox||F.computeBoundingBox();let B=F.boundingBox;if(!B.isEmpty()){H.updateWorldMatrix(!0,!1);for(let K=0;K<8;K++){let q=s[k=a.length]||(s[k]=new w);a.push(q.set(K&1?B.max.x:B.min.x,K&2?B.max.y:B.min.y,K&4?B.max.z:B.min.z).applyMatrix4(H.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let b=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!b.width||!b.height){n.hidden=!0;return}let m=1/0,_=-1/0,v=1/0,x=-1/0,M=0;for(let A of a){if(r.copy(A).project(e),r.z>1){M++;continue}let H=(r.x+1)/2*b.width,F=(1-r.y)/2*b.height;m=Math.min(m,H),_=Math.max(_,H),v=Math.min(v,F),x=Math.max(x,F)}if(M===a.length){n.hidden=!0;return}let y=(m+_)/2,S=Math.max(v-10,(v+x)/2-24),C=0,N=30;if(y<N||y>b.width-N||S<N+26||S>b.height-N){let A=b.width/2,H=b.height/2,F=Math.min(b.width-N,Math.max(N,y)),B=Math.min(b.height-N,Math.max(N+26,S));(F!==y||B!==S+0)&&(C=Math.atan2(S-H,y-A)*180/Math.PI-90),y=F,S=B}n.hidden=!1,n.style.left=`${b.left-g.left+y}px`,n.style.top=`${b.top-g.top+S}px`,n.style.setProperty("--giro",`${C}deg`)}return{apuntar:h,apuntar2D:p,colocar:d,el:n,en2D:()=>!!l}}function Oc(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Ct=Math.PI*2,Nc=(()=>{let i=Oc(11),e=[{o:[.28,-1.15],a:[-.55,-1.05,-1.35],l:[1.05,1,.95]},{o:[.3,-.55],a:[.15,.55,.75],l:[1.15,1.1,1]},{o:[.28,0],a:[.75,1.15,1.35],l:[1.35,1.35,1.2]}],t=Array.from({length:70},()=>{let n=i()<.6,r=i()*Ct,a=Math.sqrt(i());return n?[Math.cos(r)*.85*a,2.1+Math.sin(r)*1.1*a,r]:[Math.cos(r)*.55*a,-2.25+Math.sin(r)*.55*a,r]});return{patas:e,pelos:t}})();function ub(i,e,t,n){let[r,a]=[e.o[0]*t,e.o[1]];return i.beginPath(),i.moveTo(r,a),e.a.forEach((s,o)=>{r+=Math.cos(s)*e.l[o]*t,a+=Math.sin(s)*e.l[o],i.lineTo(r,a)}),i.lineWidth=n,i.stroke(),[r,a]}function UT(i,e){i.beginPath(),i.moveTo(.22*e,-2.75),i.lineTo(.95*e,-3.35),i.quadraticCurveTo(1*e,-3.75,.7*e,-4.3),i.lineWidth=.11,i.stroke(),i.beginPath(),i.ellipse(.66*e,-4.36,.09,.16,.4*e,0,Ct),i.fill()}function BT(i,e,t){i.lineCap=i.lineJoin="round";let n=e==="trasluz";if(t===0){i.strokeStyle=i.fillStyle=n?"#000":"#4a3128";for(let a of[1,-1]){for(let s of Nc.patas)ub(i,s,a,.13);UT(i,a)}if(!n){i.strokeStyle="rgba(230,200,190,.35)";for(let a of[1,-1])for(let s of Nc.patas)ub(i,s,a,.035)}return}let r=(a,s,o,l,c,h)=>{if(i.beginPath(),a(),n){i.fillStyle="#000",i.fill();return}let u=i.createRadialGradient(l-h*.35,c-h*.4,h*.1,l,c,h*1.15);u.addColorStop(0,s),u.addColorStop(1,o),i.fillStyle=u,i.fill()};r(()=>i.ellipse(0,2.15,.92,1.18,0,0,Ct),"#6c6870","#1f1c22",0,2.15,1.1),r(()=>i.ellipse(0,.95,.3,.26,0,0,Ct),"#c0722a","#6a3510",0,.95,.3),r(()=>i.ellipse(0,.55,.22,.24,0,0,Ct),"#c0722a","#6a3510",0,.55,.25),r(()=>{i.moveTo(0,-1.55),i.bezierCurveTo(.5,-1.5,.48,-.75,.33,-.45),i.bezierCurveTo(.26,-.1,.32,.2,.18,.38),i.lineTo(-.18,.38),i.bezierCurveTo(-.32,.2,-.26,-.1,-.33,-.45),i.bezierCurveTo(-.48,-.75,-.5,-1.5,0,-1.55)},"#f7c04a","#c27a18",0,-.6,.9),r(()=>{i.moveTo(-.62,-1.75),i.quadraticCurveTo(-.72,-2.4,-.55,-2.85),i.lineTo(.55,-2.85),i.quadraticCurveTo(.72,-2.4,.62,-1.75),i.quadraticCurveTo(0,-1.55,-.62,-1.75)},"#f59a3a","#b0501a",0,-2.3,.75),i.strokeStyle=i.fillStyle=n?"#000":"#5a2a12";for(let a of[1,-1])i.beginPath(),i.moveTo(.42*a,-2.82),i.quadraticCurveTo(.45*a,-3.15,.08*a,-3.18),i.lineWidth=.12,i.stroke();if(n){i.strokeStyle="#000",i.lineWidth=.025;for(let[a,s,o]of Nc.pelos)i.beginPath(),i.moveTo(a,s),i.lineTo(a+Math.cos(o)*.22,s+Math.sin(o)*.22),i.stroke();return}i.fillStyle="#1b0d08";for(let a of[1,-1])i.beginPath(),i.ellipse(.6*a,-2.25,.11,.17,0,0,Ct),i.fill();i.fillStyle="rgba(255,255,255,.6)";for(let a of[1,-1])i.beginPath(),i.arc(.58*a,-2.31,.035,0,Ct),i.fill();i.strokeStyle="rgba(60,20,8,.55)",i.lineWidth=.02;for(let a=-5;a<=5;a++)i.beginPath(),i.moveTo(a*.1,-2.75),i.quadraticCurveTo(a*.12,-2.25,a*.09,-1.8),i.stroke();for(let a=-3;a<=3;a++)i.beginPath(),i.moveTo(a*.09,-1.45),i.lineTo(a*.07,-.5),i.stroke();i.strokeStyle="rgba(255,225,190,.55)",i.lineWidth=.022;for(let[a,s,o]of Nc.pelos)i.beginPath(),i.moveTo(a,s),i.lineTo(a+Math.cos(o)*.18,s+Math.sin(o)*.18),i.stroke();i.fillStyle="rgba(255,240,220,.5)",i.beginPath(),i.ellipse(-.3,1.75,.22,.4,-.3,0,Ct),i.fill()}var db=(()=>{let i=Oc(23),e=[],t=[];for(let n=-7;n<=7;n++){let r=n*1.6+i()*.4;e.push([[r,2],[r+1.4,-.5+i()*.4],[r+2.2,-3+i()]])}for(let n=0;n<260;n++){let r=(i()-.5)*26,a=-4.2+i()*10,s=-Math.PI/2+(i()-.5)*1.6,o=.5+i()*1.1;t.push([r,a,s,o])}return{venas:e,pelos:t}})(),mb=i=>-4.4+Math.sin(i*.9)*.35+Math.sin(i*2.3)*.12;function pb(i){i.beginPath(),i.moveTo(-14,14);for(let e=-14;e<=14;e+=.25)i.lineTo(e,mb(e));i.lineTo(14,14),i.closePath()}function zT(i,e,t){let n=e==="trasluz";if(t===0){if(pb(i),i.fillStyle=n?"#9fd45e":"#4a7f2a",i.fill(),i.save(),pb(i),i.clip(),!n){i.fillStyle="rgba(255,255,255,.05)";for(let r=0;r<400;r++){let a=r*37%280/10-14,s=r*53%190/10-4.5;i.beginPath(),i.arc(a,s,.15,0,Ct),i.fill()}}i.strokeStyle=n?"rgba(40,80,20,.75)":"rgba(170,210,110,.6)",i.lineWidth=.55,i.beginPath(),i.moveTo(-14,2.2),i.quadraticCurveTo(0,1.7,14,2.3),i.stroke(),i.lineWidth=.22;for(let r of db.venas)i.beginPath(),i.moveTo(...r[0]),i.quadraticCurveTo(...r[1],...r[2]),i.stroke();i.lineWidth=.06;for(let r=-14;r<14;r+=.9)for(let a=-4;a<9;a+=.9)i.beginPath(),i.moveTo(r,a),i.lineTo(r+.9,a+.15),i.lineTo(r+.75,a+.9),i.stroke();i.restore();return}i.lineCap="round";for(let[r,a,s,o]of db.pelos){let l=Math.max(a,mb(r)+.05);i.strokeStyle=n?"rgba(30,50,20,.8)":"rgba(236,242,224,.85)",i.lineWidth=.05,i.beginPath(),i.moveTo(r,l),i.quadraticCurveTo(r+Math.cos(s)*o*.5+.15,l+Math.sin(s)*o*.5,r+Math.cos(s)*o,l+Math.sin(s)*o),i.stroke()}}var kT=(()=>{let i=Oc(37),e=[],t=[[0,0,.4],[2.6,-1.2,1.9],[-2.4,.9,2.6],[1,2.5,1.1],[-1.2,-2.6,.2]];for(let[n,r,a]of t)e.push({x:n,y:r,a,l:1.9+i()*.2,w:1.25+i()*.12});for(;e.length<26;){let n=(i()-.5)*16,r=(i()-.5)*12;e.some(a=>Math.hypot(a.x-n,a.y-r)<2.3)||e.push({x:n,y:r,a:i()*Ct,l:1.85+i()*.3,w:1.2+i()*.15})}for(let n of e)n.manchas=Array.from({length:16},()=>[(i()-.5)*n.l,(i()-.5)*n.w,.08+i()*.28,.05+i()*.12,i()*Ct,i()<.45?"#2a211b":i()<.6?"#d9d2c4":"#5b5047"]);return e})();function GT(i,e){for(let t of kT){if(i.save(),i.translate(t.x,t.y),i.rotate(t.a),e==="trasluz"){i.beginPath(),i.ellipse(0,0,t.l/2,t.w/2,0,0,Ct),i.fillStyle="#000",i.fill(),i.restore();continue}i.beginPath(),i.ellipse(.12,.16,t.l/2,t.w/2,0,0,Ct),i.fillStyle="rgba(0,0,0,.25)",i.fill(),i.beginPath(),i.ellipse(0,0,t.l/2,t.w/2,0,0,Ct),i.fillStyle="#7c7066",i.fill(),i.save(),i.clip();for(let[r,a,s,o,l,c]of t.manchas)i.beginPath(),i.ellipse(r,a,s,o,l,0,Ct),i.fillStyle=c,i.fill();let n=i.createRadialGradient(-t.l*.18,-t.w*.2,.05,0,0,t.l/2);n.addColorStop(0,"rgba(255,255,255,.38)"),n.addColorStop(.5,"rgba(255,255,255,0)"),n.addColorStop(1,"rgba(0,0,0,.35)"),i.fillStyle=n,i.fillRect(-t.l,-t.w,t.l*2,t.w*2),i.restore(),i.beginPath(),i.ellipse(t.l/2-.12,0,.09,.14,0,0,Ct),i.fillStyle="#e8e0cf",i.fill(),i.restore()}}var Xa=(()=>{let i=Oc(53),e=[[0,0,1.25],[-6.2,5.4,1.1],[6.6,-5,1.15]],t=[],n=[];for(let[r,a,s]of e){let o=r===0?46:30;for(let l=0;l<o;l++){let c=i()*Ct,h=Math.sqrt(i())*s*.8,u=.9+i()*2.1;t.push({x:r+Math.cos(c)*h,y:a+Math.sin(c)*h,a:c+(i()-.5)*.9,l:u,w:.035+i()*.025,c:i()<.5?"#d8c27a":"#c9a95c"})}}for(let r=0;r<900;r++)n.push([(i()-.5)*26,(i()-.5)*22,.05+i()*.05]);return{areolas:e,glo:t,puntos:n,espina:{x:.2,y:-.1,a:-.62,l:9.2,w:.28}}})();function fb(i,e,t){let n=e.x+Math.cos(e.a)*e.l,r=e.y+Math.sin(e.a)*e.l;if(i.strokeStyle=e.c,i.lineWidth=e.w,i.beginPath(),i.moveTo(e.x,e.y),i.lineTo(n,r),i.stroke(),!!t){i.lineWidth=e.w*.45;for(let a=.45;a<.98;a+=.09){let s=e.x+Math.cos(e.a)*e.l*a,o=e.y+Math.sin(e.a)*e.l*a,l=a*100%2<1?1:-1,c=e.a+Math.PI-l*.5;i.beginPath(),i.moveTo(s,o),i.lineTo(s+Math.cos(c)*.07,o+Math.sin(c)*.07),i.stroke()}}}function HT(i,e,t){if(e==="trasluz"){if(t===0)i.fillStyle="#000",i.fillRect(-13,-11,26,22);else{i.strokeStyle="#000";for(let u of Xa.glo)fb(i,{...u,c:"#000"},!1)}return}if(i.lineCap="round",t===0){let u=i.createLinearGradient(-13,-11,13,11);u.addColorStop(0,"#7fa14e"),u.addColorStop(1,"#5d8338"),i.fillStyle=u,i.fillRect(-13,-11,26,22),i.fillStyle="rgba(225,235,200,.55)";for(let[p,f,d]of Xa.puntos)i.beginPath(),i.arc(p,f,d,0,Ct),i.fill();for(let[p,f,d]of Xa.areolas){let b=i.createRadialGradient(p,f,d*.8,p,f,d*2.2);b.addColorStop(0,"rgba(40,60,20,.35)"),b.addColorStop(1,"rgba(40,60,20,0)"),i.fillStyle=b,i.beginPath(),i.arc(p,f,d*2.2,0,Ct),i.fill()}return}for(let[u,p,f]of Xa.areolas){i.beginPath(),i.arc(u+.12,p+.14,f,0,Ct),i.fillStyle="rgba(0,0,0,.25)",i.fill();let d=i.createRadialGradient(u-f*.3,p-f*.3,.1,u,p,f);d.addColorStop(0,"#d9b98a"),d.addColorStop(1,"#9c7748"),i.beginPath(),i.arc(u,p,f,0,Ct),i.fillStyle=d,i.fill()}for(let u of Xa.glo)fb(i,u,!0);let a=Xa.espina,s=a.x+Math.cos(a.a)*a.l,o=a.y+Math.sin(a.a)*a.l,l=-Math.sin(a.a),c=Math.cos(a.a);i.beginPath(),i.moveTo(a.x+l*a.w+.25,a.y+c*a.w+.3),i.lineTo(s+.25,o+.3),i.lineTo(a.x-l*a.w+.25,a.y-c*a.w+.3),i.fillStyle="rgba(0,0,0,.2)",i.fill(),i.beginPath(),i.moveTo(a.x+l*a.w,a.y+c*a.w),i.lineTo(s,o),i.lineTo(a.x-l*a.w,a.y-c*a.w),i.closePath();let h=i.createLinearGradient(a.x+l*a.w,a.y+c*a.w,a.x-l*a.w,a.y-c*a.w);h.addColorStop(0,"#f4efe0"),h.addColorStop(1,"#b9b19a"),i.fillStyle=h,i.fill()}function vo(i,e,t){return(n,r)=>{let a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r==="trasluz"?"rgba(0,0,0,.85)":i),a.addColorStop(.7,r==="trasluz"?"rgba(0,0,0,.7)":i),a.addColorStop(1,"rgba(0,0,0,0)"),n.save(),n.scale(e,t),n.fillStyle=a,n.beginPath(),n.arc(0,0,1,0,Ct),n.fill(),n.restore()}}var sn={hormiga:{nombre:"Hormiga obrera",corto:"Hormiga",opaca:!0,alto:1.6,limite:4.5,capas:[.3,1.35],pintar:BT,ve:["Toda la hormiga: cabeza, tórax, cintura y gáster, con sus 6 patas y las antenas dobladas (acodadas).","La cabeza o el gáster: ojos compuestos, mandíbulas, pelos finos; las patas quedan fuera de foco."],luz:"arriba",placa:"blanca"},hoja:{nombre:"Hoja con pelos en estrella (envés)",corto:"Hoja",opaca:!1,alto:.6,limite:8,capas:[.12,.55],pintar:zT,ve:["Una nervadura de la hoja y, sobre ella, muchos pelitos claros.","Los pelos uno por uno: tienen forma de estrella, con varias puntas que salen del mismo lugar."],luz:"abajo",placa:"cristal"},chia:{nombre:"Semillas de chía",corto:"Chía",opaca:!0,alto:.9,limite:6,capas:[.85],pintar:GT,ve:["Varias semillas ovaladas, jaspeadas de café, gris y blanco.","Una semilla: el jaspeado y el puntito claro de un extremo (el hilo)."],luz:"arriba",placa:"blanca"},nopal:{nombre:"Penca de nopal (areolas)",corto:"Nopal",opaca:!0,alto:3.9,limite:7,capas:[3,3.9],pintar:HT,ve:["La piel verde de la penca con sus areolas: cojincitos cafés de donde salen las espinas amarillas.","Una areola de cerca: el cojín café afelpado y las espinas finas que salen hacia todos lados."],luz:"arriba",placa:"blanca"},abeja:{nombre:"Abeja de las calabazas",corto:"Abeja",opaca:!0,alto:4.2,limite:9,capas:[1.2,3.6],pintar:vo("#c9a04a",6.5,4),deFoto:!0,ve:["Parte de la abeja: es más grande que el campo; recórrela para ver cabeza, tórax peludo, alas y abdomen rayado.","Los pelos ramificados donde se pega el polen, los ojos compuestos o las venas de las alas."],luz:"arriba",placa:"blanca"},catarina:{nombre:"Catarina manchada",corto:"Catarina",opaca:!0,alto:2.8,limite:3,capas:[1.1,2.6],pintar:vo("#d8624a",2.2,2.8),deFoto:!0,ve:["La catarina entera: dos alas duras (élitros) rosadas con manchas negras que se juntan en una línea al centro.","Los puntitos hundidos de los élitros y su brillo; las orillas quedan fuera de foco porque es abombada."],luz:"arriba",placa:"blanca"},escarabajo:{nombre:"Escarabajo de dos manchas",corto:"Escarabajo",opaca:!0,alto:1.8,limite:3.5,capas:[.5,1.6],pintar:vo("#3f5f8f",3,1.6),deFoto:!0,ve:["El escarabajo entero: cuenta sus 6 patas y sus 2 antenas; los élitros son azules.","Los pelitos y puntos de los élitros, las uñas de las patas o los segmentos de una antena."],luz:"arriba",placa:"blanca"},pluma:{nombre:"Pluma de paloma",corto:"Pluma",opaca:!1,alto:.5,limite:6,capas:[.3],pintar:vo("#d9d9d4",6,4),deFoto:!0,ve:["El raquis (el eje) y, saliendo de él, las barbas, todas paralelas.","Las bárbulas: los pelitos que enganchan una barba con la otra, como un cierre."],luz:"arriba",placa:"negra"},musgo:{nombre:"Musgo y liquen",corto:"Musgo",opaca:!0,alto:5,limite:5,capas:[2.5],pintar:vo("#9fb04a",5,3),deFoto:!0,ve:["Dos seres vivos distintos: el musgo, de hojitas puntiagudas, y el liquen, que se ramifica como coral.","Las hojitas del musgo una por una, o las ramitas del liquen con su superficie harinosa."],luz:"arriba",placa:"negra"}};function Rp(i,e,t,n){let r=sn[e];e==="hormiga"||e==="hoja"||e==="nopal"?r.pintar(i,t,n):r.pintar(i,t)}var Lp="codice-lienzo-seguro",VT=4096,jT=()=>{try{return localStorage.getItem(Lp)==="1"}catch{return!1}},Pp=new URLSearchParams(location.search).get("seguro");if(Pp==="0")try{localStorage.removeItem(Lp)}catch{}var xo={activo:Pp==="1"||Pp!=="0"&&jT(),porVigia:!1};function bb(){xo.activo=!0,xo.porVigia=!0;try{localStorage.setItem(Lp,"1")}catch{}}function Fc(i,e=xo.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var gb=i=>Math.max(1,Math.min(VT,Math.round(i)));function lr(i,e=i){let t=document.createElement("canvas");return t.width=gb(i),t.height=gb(e),Fc(t,!0),t}function _b(i){i&&(i.width=0,i.height=0)}var Cp=null;function WT(i,e=.6){try{if(!i||!i.width||!i.height)return null;Cp||(Cp=lr(16,16));let t=Fc(Cp,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,o=255;for(let l=0;l<r.length;l+=4){let c=(r[l]+r[l+1]+r[l+2])/3;a+=c,c>s&&(s=c),c<o&&(o=c)}return{media:a/256,max:s,min:o}}catch{return null}}var qT=(i,e=14)=>!!i&&i.max<=e;function vb({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,o=0,l=!0,c={fallas:0,ultima:null},h=()=>{s=0;let p=!1;try{p=!!t()}catch{return}if(!p||!l)return;let f=e(),d=WT(f);if(c.ultima=d,!qT(d)||(c.fallas=++o,o>2))return;let b="";try{b=n?.()||""}catch{}Ht(`${i} quedó en negro${o>1?" también en modo seguro":""}${b?` (${b})`:""}`,o>1?"campo, 2.ª vez":"campo");try{r?.(o)}catch(g){Ht(g,"modo seguro")}},u=()=>{clearTimeout(s);try{l=!!t()}catch{l=!1}s=setTimeout(h,a)};return u.ahora=()=>{l=!0,h()},u.estado=c,u.debe=()=>{try{return!!t()}catch{return!1}},u}function xb({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,o=!1,l={revisiones:0,planas:0,ultima:null},c=(h=performance.now(),u=!1)=>{if(r||(r=h),o||!u&&(a>=3||h-r<[2e3,4e3,14e3][a]))return l;r=h;try{if(!t())return l;let p=e();if(!p||!p.width||p.getBoundingClientRect().width<2)return l;let f=p.getContext("webgl2")||p.getContext("webgl");if(!f||f.isContextLost())return l;let d=[255,255,255,255],b=[0,0,0,0],g=f.drawingBufferWidth,m=f.drawingBufferHeight,_=new Uint8Array(Math.max(g,m)*4),v=M=>{for(let y=0;y<M*4;y++){let S=y&3;_[y]<d[S]&&(d[S]=_[y]),_[y]>b[S]&&(b[S]=_[y])}};for(let M=0;M<12;M++)f.readPixels(0,Math.floor(m*(M+.5)/12),g,1,f.RGBA,f.UNSIGNED_BYTE,_),v(g),f.readPixels(Math.floor(g*(M+.5)/12),0,1,m,f.RGBA,f.UNSIGNED_BYTE,_),v(m);let x=b.every((M,y)=>M-d[y]<=4);if(a++,l.revisiones=a,l.ultima={plano:x,alfa:b[3]},!x)return s=0,l;if(l.planas++,++s>=2){o=!0;let M="";try{M=n?.()||""}catch{}Ht(`${i} quedó vacía${M?` (${M})`:""}`,"3D")}}catch{}return l};return c.estado=l,c}var Bc={hormiga:{mosaico:"fotos/mosaicos/hormiga",mm:9.9,cuerpo:{x:-.33,y:.04,rx:4,ry:1.4},baja:1.05},chia:{mosaico:"fotos/mosaicos/chia",mm:23,repetir:!0},hoja:{mosaico:"fotos/mosaicos/hoja",mm:4.93,repetir:!0},nopal:{mosaico:"fotos/mosaicos/nopal",mm:60,repetir:!0,inicio:{sx:7.3,sy:-.5}},abeja:{mosaico:"fotos/mosaicos/abeja",mm:20,cuerpo:{x:-.6,y:-.3,rx:6.6,ry:3.4},baja:2.4},catarina:{mosaico:"fotos/mosaicos/catarina",mm:5.5,cuerpo:{x:0,y:0,rx:1.5,ry:2},baja:1.5},escarabajo:{mosaico:"fotos/mosaicos/escarabajo",mm:6.8,cuerpo:{x:.1,y:.4,rx:2.7,ry:1},baja:1.1},pluma:{mosaico:"fotos/mosaicos/pluma",mm:12,repetir:!0},musgo:{mosaico:"fotos/mosaicos/musgo",mm:10}},XT=9,hr=new Map,yo=lr;function yb(i,e,t){let n={estado:"cargando",F:i},r=a=>{let s=a.naturalWidth,o=a.naturalHeight;n.pxmm=s/i.mm,n.pxmmTodo=n.m.w/i.mm,n.ancho=i.mm,n.alto=o/n.pxmm;let l;if(i.repetir){l=yo(2*s,2*o);let c=l.getContext("2d");for(let[h,u]of[[1,1],[-1,1],[1,-1],[-1,-1]])c.setTransform(h,0,0,u,h<0?2*s:0,u<0?2*o:0),c.drawImage(a,0,0)}else l=yo(s,o),l.getContext("2d").drawImage(a,0,0);n.niveles=[l],n.estado="lista",t?.()};return n.m=sb(e,()=>{n.estado==="cargando"?r(n.m.vista):t?.()}),n}function Ip(i,e){let t=Bc[i];if(!t)return null;let n=hr.get(i);if(n)return n.estado==="lista"?n:null;if(t.pila){n={estado:"cargando",F:t},hr.set(i,n);let r=()=>{if(n.estado==="cargando"&&n.pila.every(a=>a.estado==="lista")){let a=n.pila[0];Object.assign(n,{estado:"lista",m:a.m,pxmm:a.pxmm,pxmmTodo:a.pxmmTodo,ancho:a.ancho,alto:a.alto})}n.estado==="lista"&&e?.()};return n.pila=t.pila.map(a=>yb(t,a.mosaico,r)),null}return hr.set(i,yb(t,t.mosaico,e)),null}function Dp(i){let e=hr.get(i);return e?.estado==="lista"?{img:e.m.vista,ancho:e.ancho,alto:e.alto}:null}function KT(i,e){e=Math.max(0,Math.min(XT-1,e));for(let t=i.niveles.length;t<=e;t++){let n=i.niveles[t-1],r=yo(n.width*Math.SQRT1_2,n.height*Math.SQRT1_2),a=r.getContext("2d");a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(n,0,0,r.width,r.height),i.niveles.push(r)}return i.niveles[e]}function Mb(i,e){let t=hr.get(i);return!t||t.estado!=="lista"?null:t.F.repetir?{x:Math.max(t.ancho/2-e/2,t.ancho*.35),y:Math.max(t.alto/2-e/2,t.alto*.35)}:{x:t.ancho/2,y:t.alto/2}}function Uc(i,e,t,n,r,a,s){let o=n/e.pxmm,l=Math.min(1,o/(1+s/1.6)),c=Math.round(-2*Math.log2(l)),h=KT(e,c),u=h.width/e.niveles[0].width,p=o/u;i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="low";let f=t/2+r*n-e.ancho/2*n,d=t/2+a*n-e.alto/2*n;if(e.F.repetir){let x=h.width*p,M=h.height*p;for(let y=Math.floor(-f/x);f+y*x<t;y++)for(let S=Math.floor(-d/M);d+S*M<t;S++)i.drawImage(h,f+y*x,d+S*M,x+.5,M+.5)}else i.drawImage(h,f,d,h.width*p,h.height*p);let b=n/e.pxmmTodo,g=1/(1+s/1.6);if(b*g*2**e.m.info.vista.n<=Lc(b*g))return;let m=e.ancho*n,_=e.alto*n,v={z:b,W:t,H:t,nitidez:g,sinVista:!0};if(!e.F.repetir){e.m.dibujar(i,{...v,ox:f,oy:d});return}for(let x=Math.floor(-f/m);x<=Math.floor((t-f)/m);x++)for(let M=Math.floor(-d/_);M<=Math.floor((t-d)/_);M++){let y=x&1?-1:1,S=M&1?-1:1;e.m.dibujar(i,{...v,ox:f+(y<0?x+1:x)*m,oy:d+(S<0?M+1:M)*_,fx:y,fy:S})}}function Np(i,e){let t=hr.get(i);return t?.estado==="lista"?Math.max(1,Math.min(12,t.pxmmTodo/e)):1}var cr=yo(8,8),kr=yo(8,8);function YT(i,e,t,n,r,a,s,o){let l=e.F.pila,c=l.length,h=0;for(;h<c-2&&s>l[h+1].z;)h++;let u=l[h],p=l[Math.min(c-1,h+1)],f=p.z>u.z?Math.min(1,Math.max(0,(s-u.z)/(p.z-u.z))):0;if(f<.995&&Uc(i,e.pila[h],t,n,r,a,o(u.z)),f>.005){let d=kr.getContext("2d");d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,t,t),Uc(d,e.pila[h+1],t,n,r,a,o(p.z)),i.globalAlpha=f<.995?f:1,i.drawImage(kr,0,0),i.globalAlpha=1}}function zc(i,e,{D:t,esc:n,sx:r,sy:a,blur:s,luz:o,fondo:l,brillo:c=1,foco:h=0,borrosoZ:u=null}){let p=hr.get(e);if(!p||p.estado!=="lista")return!1;let f=p.F;cr.width!==t&&(cr.width=cr.height=t,kr.width=kr.height=t);let d=cr.getContext("2d");if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,t,t),p.pila&&u?YT(d,p,t,n,r,a,h,u):Uc(d,p.pila?p.pila[p.pila.length-1]:p,t,n,r,a,s(f.cuerpo?-f.baja:0)),f.cuerpo){let b=kr.getContext("2d");b.setTransform(1,0,0,1,0,0),b.globalCompositeOperation="source-over",b.clearRect(0,0,t,t),Uc(b,p,t,n,r,a,s(0)),b.globalCompositeOperation="destination-in";let g=t/2+(r+f.cuerpo.x)*n,m=t/2+(a+f.cuerpo.y)*n;b.setTransform(f.cuerpo.rx*n,0,0,f.cuerpo.ry*n,g,m);let _=b.createRadialGradient(0,0,.72,0,0,1);_.addColorStop(0,"#000"),_.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=_,b.beginPath(),b.arc(0,0,1,0,Math.PI*2),b.fill(),b.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="destination-out",d.drawImage(kr,0,0),d.globalCompositeOperation="source-over",d.drawImage(kr,0,0)}return i.save(),i.setTransform(1,0,0,1,0,0),o==="arriba"?(i.globalCompositeOperation="source-over",i.fillStyle=l,i.fillRect(0,0,t,t),i.drawImage(cr,0,0),c<1&&(i.fillStyle=`rgba(0,0,0,${1-c})`,i.fillRect(0,0,t,t))):o==="silueta"?(d.globalCompositeOperation="source-in",d.fillStyle="#050505",d.fillRect(0,0,t,t),i.fillStyle=l,i.fillRect(0,0,t,t),i.drawImage(cr,0,0)):(i.fillStyle=l,i.fillRect(0,0,t,t),i.globalCompositeOperation="multiply",i.drawImage(cr,0,0),i.globalCompositeOperation="screen",i.globalAlpha=.25,i.drawImage(cr,0,0)),i.restore(),!0}var kc=i=>hr.get(i)?.estado==="lista";S0("estereoscopio",{enfoque:{archivo:"cremallera",gan:.45,continuo:!0,tono:650},selector:{archivo:"selector-aumentos",gan:.8,cada:150,varia:0,respaldo:"revolver"},tubos:{archivo:"tubos",gan:.4,continuo:!0,tono:900},dioptrias:{archivo:"anillo-dioptrias",gan:.32,continuo:!0,tono:2e3},interruptor:{archivo:"boton-luz",gan:.8,cada:90,varia:0,respaldo:"interruptor"},placa:{archivo:"placa",gan:.6,cada:200,varia:0,respaldo:"vidrio"},pinzas:{archivo:"pinza-platina",gan:.6,cada:120,respaldo:"pinza"}});nb("estereoscopio");var JT=i=>import("./parte-55UPHPA7.js").then(e=>e.bienvenida(i)).catch(e=>Ht(e,"bienvenida")),ee=i=>document.getElementById(i),Qn=(i,e,t)=>Math.min(t,Math.max(e,i)),Sb=i=>i*i*(3-2*i),Vc=new URLSearchParams(location.search).get("captura"),$T=fetch("estereoscopio.glb").then(i=>{if(!i.ok)throw new Error("modelo");return i.arrayBuffer()}),ZT=L0("estereoscopio.json"),jc=55.4,Vp=18,Ob={2:2,4:.8},Vr=i=>20/i,D={aumento:2,altura:72,ipd:70,dioptria:2.5,luz_arriba:!1,luz_abajo:!1,placa:"blanca",muestra:"hormiga",lupa:1,ojo:"ninguno",ojo_alumno:60,sx:0,sy:0,mancha:!1,limpio:!1,funda:!1,modo:"normal",conocer:!1,selVis:0,placaGiro:0},QT={...D},It=null;function jp(){let i=sn[D.muestra],e=D.altura-jc,t=Ob[D.aumento],n=i.capas[i.capas.length-1],r=Math.abs(e-n)<=t/2,a={...D,enfocado_der:r,enfocado:r&&Math.abs(D.dioptria)<=.5,foco_mm:e};return It?It.derivar(a):a}var gi=ob({alCambiar:i=>{mt.setPixelRatio(Wp()),i.grano||ur.traverse(e=>{for(let t of[].concat(e.material||[]))t.uniforms?.uPapel&&(t.uniforms.uPapel.value=0)}),ur.children.length&&(Ap(ur,i.contornoMin),wo(),Xc=0,nt())}}),mt=new dc({antialias:gi.p.antialias,alpha:!0,preserveDrawingBuffer:Vc==="portada"});mt.setPixelRatio(gi.dpr());mt.setClearColor(0,0);function Wp(){return D.modo==="ocular"?Math.min(globalThis.devicePixelRatio||1,3):gi.dpr()}new URLSearchParams(location.search).get("grano")==="1"&&gi.p.grano&&s0();var ur=new xs,ct=new At(30,1,.005,10),eE=new w(-.5,.78,.55).normalize(),lt,jr=null,dr=null,bn=null,Co="completa",Eo=!1,ki=!0,nt=()=>{ki=!0},qp={completa:{t:[0,.125,.005],d:[.85,.55,1],tam:.155},enfoque:{t:[.03,.16,-.035],d:[1,.35,.45],tam:.08},oculares:{t:[0,.2,.07],d:[.35,.55,1],tam:.08},platina:{t:[0,.05,.02],d:[.25,1.1,1],tam:.08},luces:{t:[0,.035,.08],d:[.25,.45,1],tam:.11}},Tb={d:[.62,.5,1],margen:.9},tE=["estereo_perilla_der","estereo_perilla_izq","estereo_selector","estereo_tubo_der","estereo_tubo_izq","estereo_ocular_der","estereo_ocular_izq","estereo_anillo_dioptrias","estereo_interruptor_arriba","estereo_interruptor_abajo"];function nE(){return yp(ct,tE.map(i=>_t[i]),Tb.d,Tb.margen)||{p:new w(.35,.4,.6),t:new w(0,.13,0),d:.75}}var Fb={enfoque:{piezas:["estereo_perilla_der","estereo_selector"],d:[1,.35,.55],margen:.62},selector:{piezas:["estereo_selector","estereo_perilla_der","estereo_tubo_der","estereo_tubo_izq"],d:[.45,.4,1],margen:.7},tubos:{piezas:["estereo_tubo_der","estereo_tubo_izq","estereo_ocular_der","estereo_ocular_izq"],d:[.35,.6,1],margen:.7},dioptrias:{piezas:["estereo_anillo_dioptrias","estereo_ocular_izq","estereo_ocular_der"],d:[-.25,.55,1],margen:.62},interruptor_arriba:{piezas:["estereo_interruptor_arriba","estereo_interruptor_abajo","estereo_platina"],d:[.3,.5,1],margen:.72},interruptor_abajo:{piezas:["estereo_interruptor_arriba","estereo_interruptor_abajo","estereo_platina"],d:[.3,.5,1],margen:.72}},Op={placa:"platina",interruptor_arriba:"luces",interruptor_abajo:"luces",selector:"oculares",tubos:"oculares",enfoque:"enfoque",dioptrias:"oculares"};function iE(i){let e=Fb[i],t=e&&e.piezas.flatMap(n=>Object.values(pr).flatMap(r=>r.mallas.filter(a=>a.userData.nodo===n)));return t?.length&&yp(ct,t,e.d,e.margen)||null}Vc==="portada"&&Object.assign(qp.completa,{tam:.205,t:[0,.125,.01]});function Ub(i){let e=Jn.degToRad(ct.fov),t=2*Math.atan(Math.tan(e/2)*ct.aspect);return i/Math.sin(Math.min(e,t)/2)*(ct.aspect<1?.72:1.04)}function Bp(i){let e=qp[i],t=new w(...e.t);return{p:t.clone().addScaledVector(new w(...e.d).normalize(),Ub(e.tam)),t}}function Wc(i){ct.position.copy(i.p),lt&&(lt.target.copy(i.t),lt.update()),ct.lookAt(i.t)}function Xp(i,e){if(!e){Wc(i),bn=null;return}bn={t0:performance.now(),dur:e,p0:ct.position.clone(),p1:i.p,q0:lt.target.clone(),q1:i.t}}function Wr(i,e=!1){wo(),Eo=!1,Co=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),Xp(Bp(i),e?0:850)}function wo(){let i=mt.domElement.parentElement||ee("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;mt.setSize(e,t,!1),mt.domElement.style.width=`${e}px`,mt.domElement.style.height=`${t}px`,ct.aspect=e/t,ct.updateProjectionMatrix(),nt()}var _t={},Yc=[],zp=[],pr={},Ya={},Fn={estereo_perilla_der:"enfoque",estereo_perilla_izq:"enfoque",estereo_selector:"selector",estereo_tubo_der:"tubos",estereo_tubo_izq:"tubos",estereo_ocular_der:"tubos",estereo_ocular_izq:"tubos",estereo_anillo_dioptrias:"dioptrias",estereo_interruptor_arriba:"interruptor_arriba",estereo_interruptor_abajo:"interruptor_abajo",estereo_platina:"placa",estereo_pinza_der:"pinza",estereo_pinza_izq:"pinza"},rE=[["estereo_perilla_der",.024],["estereo_perilla_izq",.024],["estereo_interruptor_arriba",.014],["estereo_interruptor_abajo",.014],["estereo_selector",.036]],So={};function Kp(i){for(;i;){let e=It.alias[i.name]||i.name;if(It.fichas[e])return e;i=i.parent}return null}function Bb(i){for(;i;){if(Fn[i.name])return i.name;i=i.parent}return null}var wn=null,aE={estereo_base:.0011,estereo_columna:.0011,estereo_soporte:.0011,estereo_cabezal:.001,estereo_cabeza:.0011,estereo_tubo_izq:9e-4,estereo_tubo_der:9e-4};function sE(i){i.traverse(n=>{n.name.startsWith("estereo_")&&(_t[n.name]=n)});for(let n of new Set(Object.values(Fn)))pr[n]={material:yc(),mallas:[]};let e=[];i.traverse(n=>{n.isMesh&&e.push(n)});for(let n of e){let r=Kp(n),a=Bb(n),s=o0(n.material);if(s.userData.tipo==="led"){s=s.clone(),s.color.copy(xc),s.userData={tipo:"led",hex:"FFE9B0"};let l=n;for(;l&&!l.name.startsWith("estereo_luz_");)l=l.parent;l&&(Ya[l.name]=s)}n.material.name==="placa_blanca"&&(s=s.clone(),s.uniforms.uSol=Fr,s.uniforms.uAtenuar=lo,s.userData={...s.userData},Ya.placa=s),n.material=s,Yc.push(n);let o=n.material.userData.tipo;if(r&&(o==="toon"||o==="metal"||o==="coral")){co(n,aE[n.name]||8e-4);let l=a&&Fn[a];if(l){let c=co(n,.0016,pr[l].material);c.visible=!1,c.renderOrder=2,c.userData.nodo=a,pr[l].mallas.push(c)}}}let t=new Jt({visible:!1});for(let[n,r]of rE){let a=new Rt(new Sa(r,12,8),t);a.userData.nodo=n,a.userData.radio=r,_t[n].add(a),zp.push(a)}for(let n of["estereo_cabezal","estereo_perilla_der","estereo_perilla_izq","estereo_selector","estereo_tubo_der","estereo_tubo_izq","estereo_anillo_dioptrias","estereo_platina","estereo_pinza_der","estereo_pinza_izq","estereo_interruptor_arriba","estereo_interruptor_abajo"])So[n]={p:_t[n].position.clone(),q:_t[n].quaternion.clone()};if(new URLSearchParams(location.search).get("juntar")!=="0"){let n=l0(i,{sinJuntar:r=>r.material===Ya.placa,cuerpoDe:r=>{for(;r;r=r.parent)if(So[r.name]||It.fichas[It.alias[r.name]||r.name])return r;return null}});window.__juntas=n}wn=new Rt(new $i(1,1),new Jt({transparent:!0,depthWrite:!1})),wn.rotation.x=-Math.PI/2,wn.renderOrder=1,_t.estereo_platina.add(wn),wn.position.set(0,.0028,0),Yp()}var oE={hormiga:10,hoja:26,chia:18,nopal:20};function Yp(){if(!wn)return;let i=document.createElement("canvas");i.width=i.height=256;let e=sn[D.muestra].deFoto?Dp(D.muestra):null,t=i.getContext("2d"),n=oE[D.muestra]||(e?Math.max(e.ancho,e.alto):sn[D.muestra].limite*2);if(t.setTransform(256/n,0,0,256/n,128,128),D.muestra==="hoja"&&(t.beginPath(),t.arc(0,0,n/2,0,Math.PI*2),t.clip()),e)t.drawImage(e.img,-e.ancho/2,-e.alto/2,e.ancho,e.alto);else for(let r=0;r<sn[D.muestra].capas.length;r++)Rp(t,D.muestra,"refleja",r);sn[D.muestra].deFoto&&!e&&Ip(D.muestra,()=>{Dp(D.muestra)&&Yp()}),wn.material.map?.dispose(),wn.material.map=new va(i),wn.material.map.colorSpace=fn,wn.material.needsUpdate=!0,wn.scale.set(n/1e3,n/1e3,1),nt()}function lE(i){let e=0;for(let t=0;t<20;t++){let n=11+16.5*Math.cos(e)+67*Math.sin(e)-i/2,r=-16.5*Math.sin(e)+67*Math.cos(e);e-=n/r}return e}var cE=new w(0,Math.SQRT1_2,Math.SQRT1_2);function hE(){if(!_t.estereo_cabezal)return;_t.estereo_cabezal.position.y=So.estereo_cabezal.p.y+(D.altura-jc)/1e3;let i=-(D.altura/Vp)*Math.PI*2;_t.estereo_perilla_der.rotation.x=i,_t.estereo_perilla_izq.rotation.x=i,_t.estereo_selector.rotation.y=D.selVis;let e=lE(D.ipd);_t.estereo_tubo_der.rotation.y=e,_t.estereo_tubo_izq.rotation.y=-e,_t.estereo_anillo_dioptrias.quaternion.copy(So.estereo_anillo_dioptrias.q).multiply(new Lt().setFromAxisAngle(cE,D.dioptria/5*2.6)),_t.estereo_platina.rotation.x=D.placaGiro;for(let[t,n]of[["estereo_luz_arriba",D.luz_arriba],["estereo_luz_abajo",D.luz_abajo]])Ya[t]?.color.copy(n?a0:xc);Ya.placa&&Ya.placa.uniforms.uColor.value.set({blanca:"#f4f1e8",negra:"#26272c",cristal:D.luz_abajo?"#fff6dc":"#c9d3d6"}[D.placa]);for(let[t,n]of[["estereo_interruptor_arriba",D.luz_arriba],["estereo_interruptor_abajo",D.luz_abajo]])_t[t].position.z=So[t].p.z-(n?.0012:0);for(let t of["estereo_pinza_der","estereo_pinza_izq"])_t[t].rotation.z=D.pinzas?t.endsWith("der")?-.18:.18:0;wn&&wn.position.set(D.sx/1e3,.0028,D.sy/1e3)}var zb=4e3,Eb=0;function qr(i,e=zb){let t=D.modo==="ocular"?ee("o-aviso"):ee("aviso");D.modo==="ocular"?t.textContent=i:ee("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(Eb),Eb=setTimeout(Po,e)}function Po(){ee("aviso").hidden=!0,ee("o-aviso").hidden=!0}var wb=0;function Jp(i){let e=Qn(D.altura+i,30,80);if(e===D.altura)return;let t=Math.floor(e/Vp*24);t!==wb&&(wb=t,Ec(4)),Tc("estereoscopio/enfoque",e-D.altura,25),D.altura=e,Ft?.G.activa&&(Ft.G.usado.enfoque=!0),nt()}function $p(i){let e=D.ipd;D.ipd=Qn(D.ipd+i,55,75),Tc("estereoscopio/tubos",D.ipd-e,30),nt()}function Zp(i){let e=D.dioptria;D.dioptria=Qn(D.dioptria+i,-5,5),Tc("estereoscopio/dioptrias",D.dioptria-e,8),nt()}var Gr=null;function Lo(i=D.aumento===2?4:2){i!==D.aumento&&(D.aumento=i,D.lupa=1,Gr={t0:performance.now(),de:D.selVis,a:i===4?Math.PI:0},setTimeout(()=>{bo("estereoscopio/selector"),Ec(10)},260),nt())}function fr(i,e=!D["luz_"+i]){D["luz_"+i]!==e&&(D["luz_"+i]=e,bo("estereoscopio/interruptor"),fp(D.luz_arriba||D.luz_abajo),qc(),nt())}var Ab=["blanca","negra","cristal"],Hr=null;function Qp(i=Ab[(Ab.indexOf(D.placa)+1)%3]){Hr||i===D.placa||(Hr={t0:performance.now(),sig:i},nt())}function ef(i){sn[i]&&(D.muestra=i,D.lupa=1,D.sx=Bc[i]?.inicio?.sx||0,D.sy=Bc[i]?.inicio?.sy||0,Yp(),qc(),Yb(),nt())}var Rb="";function qc(){let i=sn[D.muestra],e="";D.luz_abajo&&!D.luz_arriba&&D.placa!=="cristal"?e="placa_opaca":D.luz_abajo&&!D.luz_arriba&&i.opaca&&(e="silueta"),e&&e!==Rb&&(Gi.error(e),qr(e==="silueta"?`Con la luz de abajo, ${i.corto.toLowerCase()==="chía"?"la chía":"la muestra"} no deja pasar luz: solo ves su sombra negra. Prende la luz de arriba.`:"La placa blanca o negra no deja pasar la luz de abajo: el campo queda oscuro. Usa la placa de cristal o la luz de arriba.")),Rb=e}function uE(){D.mancha=!1,D.limpio=!0,qr("Listo: oculares limpios con papel para lentes."),nt()}function dE(){D.mancha=!0,D.limpio=!1,Gi.error("mancha"),qr("¡Ups! El dedo deja grasa en la lente: todo se ve con una mancha borrosa. Límpiala con papel para lentes."),nt()}function pE(){if(!D.limpio){qr("Primero limpia los oculares con papel para lentes.");return}D.funda=!0,fr("arriba",!1),fr("abajo",!1),qr("Guardado con su funda: así no le cae polvo."),nt()}var Vt=ee("campo"),Ot=Fc(Vt,!0),Fp=lr(8),Mo=lr(8),kp=lr(8),Xc=0,kb=0,Up={blanca:"#efece3",negra:"#141418",cristal:"#5d6366"};function Gb(){let i=Vt.getBoundingClientRect(),e=gi.dprCampo(),t=Math.round((i.width||640)*e),n=Math.round((i.height||440)*e);(Vt.width!==t||Vt.height!==n)&&(Vt.width=t,Vt.height=n);let r=Math.round(Math.min(n*.92,t*.62));if(Xc!==r){Xc=r;for(let y of[Fp,Mo,kp])y.width=y.height=r}let a=jp(),s=sn[D.muestra],o=Ob[D.aumento];D.lupa=Qn(D.lupa,1,Np(D.muestra,r/Vr(D.aumento)));let l=r/Vr(D.aumento)*D.lupa;RE();let c=jb();D.sx=Qn(D.sx,-c.x,c.x),D.sy=Qn(D.sy,-c.y,c.y);let h=(y,S)=>Math.max(0,(Math.abs(a.foco_mm-y)-o/2)/o)*r*.012+S,u=Math.abs(D.dioptria)*r*.006,p=u<.6,f=D.ojo!=="der",d=D.ojo!=="izq",b=(y,S)=>{try{fE(y,s,l,C=>h(C,S),a)}catch(C){Ht(C,"pintar el campo")}};(f||d&&p)&&b(Mo,0),d&&!p&&b(Fp,u);let g=p?Mo:Fp;Ot.setTransform(1,0,0,1,0,0),Ot.fillStyle="#050506",Ot.fillRect(0,0,t,n);let m=D.ipd-D.ojo_alumno,_=a.un_circulo?0:Qn(m*r*.045,-r*.6,r*.6),v=t/2,x=n/2,M=D.ojo==="izq"?[[Mo,0]]:D.ojo==="der"?[[g,0]]:[[g,-_/2],[Mo,_/2]];Ot.globalCompositeOperation=M.length>1?"lighten":"source-over";try{for(let[y,S]of M)Ot.save(),Ot.beginPath(),Ot.arc(v+S,x,r/2,0,Math.PI*2),Ot.clip(),Ot.drawImage(y,v+S-r/2,x-r/2),Ot.restore()}catch(y){Ht(y,"armar el campo")}Ot.globalCompositeOperation="source-over";for(let[,y]of M){let S=Ot.createRadialGradient(v+y,x,r*.42,v+y,x,r*.5);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,"rgba(0,0,0,.55)"),Ot.fillStyle=S,Ot.beginPath(),Ot.arc(v+y,x,r/2,0,Math.PI*2),Ot.fill()}kb++,D.mancha&&(Ot.fillStyle="rgba(225,215,190,.22)",Ot.beginPath(),Ot.ellipse(v-r*.12,x+r*.08,r*.22,r*.16,.5,0,Math.PI*2),Ot.fill()),Vb(),ee("ocular-info").textContent=`${D.aumento*10} aumentos${D.lupa>1.05?` · foto acercada ${D.lupa.toFixed(1)} veces`:""} · campo de ${Vr(D.aumento)} mm · ${D.ojo==="ninguno"?"los dos ojos":`ojo ${D.ojo==="izq"?"izquierdo":"derecho"} tapado`}`}var Hb=xb({nombre:"la vista 3D del estereoscópico",lienzo:()=>mt.domElement,debeVerse:()=>ee("cargando").hidden}),Vb=vb({nombre:"el campo del estereoscópico",lienzo:()=>Vt,debeVerse:()=>D.modo==="ocular"&&!Vt.hidden&&Vt.getBoundingClientRect().width>0&&(D.luz_arriba?D.placa!=="negra":D.luz_abajo&&D.placa==="cristal"&&!sn[D.muestra].opaca),detalle:()=>`${D.muestra} ${D.aumento*10}×, ojo ${D.ojo}, luz ${D.luz_arriba?"arriba":""}${D.luz_abajo?"abajo":""}, placa ${D.placa}, foto ${kc(D.muestra)?"sí":"no"}${xo.activo?", seguro":""}`,alFallar:()=>{bb(),Zn.clear(),Xc=0,setTimeout(nt,60)}});function fE(i,e,t,n,r){let a=i.getContext("2d"),s=i.width;if(kc(D.muestra)){let l=e.capas[e.capas.length-1],c=D.luz_abajo&&D.placa==="cristal",h={D:s,esc:t,sx:D.sx,sy:D.sy,blur:u=>n(l+u),foco:r.foco_mm,borrosoZ:n};D.luz_arriba?zc(a,D.muestra,{...h,luz:"arriba",fondo:Up[D.placa]}):c?zc(a,D.muestra,{...h,luz:e.opaca?"silueta":"trasluz",fondo:"#fff4dc"}):zc(a,D.muestra,{...h,luz:"arriba",fondo:Up[D.placa],brillo:.1});return}Ip(D.muestra,nt),a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over";let o=.06;if(a.fillStyle=D.luz_arriba?Up[D.placa]:"#000",a.fillRect(0,0,s,s),D.luz_arriba||(a.fillStyle=`rgba(255,255,255,${o})`,a.fillRect(0,0,s,s)),e.capas.forEach((l,c)=>Cb(a,e,c,"refleja",t,n(l),D.luz_arriba?1:o*2)),D.luz_abajo&&D.placa==="cristal"){let l=kp.getContext("2d");l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.fillStyle="#fff4dc",l.fillRect(0,0,s,s),l.globalCompositeOperation="multiply",e.capas.forEach((c,h)=>Cb(l,e,h,"trasluz",t,n(c),1)),a.globalCompositeOperation="lighter",a.globalAlpha=D.luz_arriba?.55:1,a.drawImage(kp,0,0),a.globalAlpha=1,a.globalCompositeOperation="source-over"}}function jb(){return Mb(D.muestra,Vr(D.aumento))||{x:sn[D.muestra].limite,y:sn[D.muestra].limite}}var Zn=new Map;function mE(i,e,t,n,r){let a=`${i}|${e}|${t}|${Math.round(n*10)}|${r.toFixed(3)}`,s=Zn.get(a);if(s)return Zn.delete(a),Zn.set(a,s),s;let o=sn[i],l=2*o.limite+Vr(1)*1.1,c=n*r;l*c>2048&&(c=2048/l),s=lr(Math.max(8,Math.ceil(l*c))),s.e=c;let h=s.getContext("2d");h.setTransform(c,0,0,c,s.width/2,s.height/2),Rp(h,i,e,t),Zn.set(a,s);let u=()=>{let p=0;for(let f of Zn.values())p+=f.width*f.height;return p};for(;Zn.size>1&&(Zn.size>28||u()>24e6);){let p=Zn.keys().next().value;_b(Zn.get(p)),Zn.delete(p)}return s}function Cb(i,e,t,n,r,a,s){let o=i.canvas.width,l=a>.6?Math.pow(2,-Math.round(Math.log2(1+a/2.2)*3)/3):1,c=mE(D.muestra,n,t,r,l),h=c.e,u=o/r*h,p=c.width/2-D.sx*h-u/2,f=c.height/2-D.sy*h-u/2;i.save(),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="low",i.globalAlpha=n==="refleja"?Math.min(1,s):1,i.drawImage(c,p,f,u,u,0,0,o,o),i.restore()}var Ft=null,_n=null,$a=null,Gi=null,gE={placa:"o-placa"},un=null,To=0;function bE(){Gi=G0("estereoscopio-sesion-v1",It.resumenErrores.map(([t])=>t)),window.__sesion=Gi;let i=It.pasos.map(t=>({...t,acciones:t.id==="limpia"?[["Papel para lentes",uE],["Con el dedo",dE],["Ponerle la funda",pE]]:null,control:t.id==="apaga"?()=>D.luz_arriba||!D.luz_abajo?"interruptor_arriba":"interruptor_abajo":t.control}));Ft=k0({pasos:i,sesion:Gi,listo:"Usaste el estereoscópico como en el laboratorio y lo dejaste limpio, apagado y tapado.",alListo:()=>{To||(To=setTimeout(()=>{To=0,Ft.G.paso>=i.length&&Ao(!1)},zb))}}),Ft.llenarLista(),_n=B0({partes:_t,parteDe:Kp,parteEn:nf,camara:ct,lienzo:mt.domElement,escena:ee("escena"),zonaLibre:vE,titulo:t=>It.fichas[t][0],activo:()=>D.modo==="normal",cambio:nt,grosor:.0011});let e=It.retos[0];$a=j0({preguntas:It.preguntas,sesion:Gi,abrirResumen:Io,vibrar:Ec,perfecto:"¡Perfecto! Ahora demuéstralo con el estereoscópico.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico.",reto:{titulo:e.titulo,texto:e.texto,boton:`Empezar reto (${e.tiempo_s} s)`,limite:e.tiempo_s*1e3,fueraDeTiempo:"Se acabó el tiempo. Recuerda: luz de arriba para la chía, tubos a tu medida, enfoca a 20× y luego sube a 40×.",bien:"Chía a 40× con la luz de arriba, un solo círculo y enfocada con los dos ojos: se ve el jaspeado y el hilo.",empezar(){Ft.G.activa&&Ao(!1),Object.assign(D,{...QT,...e.arranque,modo:D.modo,conocer:!1}),D.selVis=D.aumento===4?Math.PI:0,fp(!1),ef(e.arranque.muestra)},alEmpezar(){qr("¡Reto! Enfoca la chía a 40× en menos de 90 segundos."),nt()}}})}function Io(i=!0){ee("resumen").hidden=!i,i&&(V0(ee("resumen-lista"),H0(Gi.datos(),It.resumenErrores,It.preguntas.length)),ee("resumen-ok").focus())}function Ao(i=!0){clearTimeout(To),To=0,Po(),Ft.reiniciar(i),ee("pasos").hidden=!i,ee("b-guia").setAttribute("aria-pressed",String(i)),i?(ee("ficha").hidden=!0,ee("pista").hidden=!0,_n.quitar()):ee("pista").hidden=!1,nt()}function _E(i){let e=Ft.actual(i);return e?{control:e.control,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}function tf(i){D.modo!=="normal"||!It.fichas[i]||(U0(It.fichas[i]),ee("pista").hidden=!0,_n.seleccionar(i))}function Do(i=!D.conocer){D.conocer=i,ee("b-conocer").setAttribute("aria-pressed",String(i)),ee("conocer-banda").hidden=!i,ee("pista").hidden=i||Ft.G.activa,i||(qb(!1),ee("ficha").hidden=!0,_n.quitar())}var An={activo:!1,i:0};function Jc(i){An.i=Qn(i,0,It.orden.length-1);let e=It.orden[An.i];tf(e),ee("rec-num").textContent=`${An.i+1} de ${It.orden.length}`,ee("rec-ant").disabled=An.i===0,ee("rec-sig").disabled=An.i===It.orden.length-1;let t=_n.caja(),n=t.getCenter(new w),r=t.getSize(new w).length();Eo=!1,Xp({p:n.clone().addScaledVector(new w(1,.8,1.1).normalize(),Math.max(Ub(Math.max(r*.55,.05))*1.4,.2)),t:n},900)}function Wb(){D.modo==="normal"&&(D.conocer||Do(!0),An.activo=!0,ee("conocer-banda").hidden=!0,ee("recorrido").hidden=!1,ee("escena").classList.add("enfoque"),Jc(0))}function qb(i=!0){An.activo&&(An.activo=!1,ee("recorrido").hidden=!0,ee("escena").classList.remove("enfoque"),ee("conocer-banda").hidden=!D.conocer,ee("ficha").hidden=!0,_n.quitar(),i&&Wr("completa"))}function vE(){let i=mt.domElement.getBoundingClientRect(),e=0;for(let r of[ee("vistas"),document.querySelector(".barra"),ee("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var Kc=new li,Pb=new ie;function Xb(i){let e=mt.domElement.getBoundingClientRect();Pb.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Kc.setFromCamera(Pb,ct)}function nf(i){Xb(i);let e=Kc.intersectObjects(Yc,!1)[0];return e?Kp(e.object):null}var xE=new ut;function Ka(i){Xb(i);let e=Kc.intersectObjects(Yc,!1)[0],t=e&&Bb(e.object);if(t&&Fn[t]==="tubos"&&_t.estereo_anillo_dioptrias&&xE.setFromObject(_t.estereo_anillo_dioptrias).expandByScalar(.006).containsPoint(e.point))return"estereo_anillo_dioptrias";let n=mt.domElement,r=[],a=new w,s=i.clientX,o=i.clientY,l=t&&Fn[t];l&&r.push({id:t,directo:!0,tamPx:0,dist:e.distance});let c=new Set(Kc.intersectObjects(zp,!1).map(u=>u.object));for(let u of zp){if(u.userData.nodo===t)continue;let p=Z0(ct,n,u.getWorldPosition(a));if(!p)continue;let f=Math.hypot(s-p.x,o-p.y);(c.has(u)||!l&&u.userData.radio*$0(ct,n,a)<Sp/2&&f<=Sp/2)&&r.push({id:u.userData.nodo,directo:!1,distPx:f})}let h=un?.control&&Ft?.G.activa?Object.keys(Fn).filter(u=>Fn[u]===un.control):null;return Q0(r,h)?.id??t??null}var tt=null,Hc=null,yE=["altura","ipd","dioptria"];function ME(i){let e=tt;tt=null,performance.now()-e.t<400&&(Object.assign(D,e.antes),e.giro&&Lo());try{i.releasePointerCapture(e.id)}catch{}lt.enabled=D.modo==="normal"||D.modo==="ocular",nt(),Hc.pasarAOrbita({id:e.id,x:e.x,y:e.y},e.tipo)}function SE(){let i=mt.domElement;Hc=K0(i),i.addEventListener("pointerdown",t=>{if(Hc.reenviando()||D.modo!=="normal"&&D.modo!=="ocular")return;if(tt&&!tt.conocer){ME(i);return}if(tt||Hc.otros(t))return;let n=Ka(t);if(!(D.modo==="ocular"&&!n)){if(D.conocer||!n){tt={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}tt={nodo:n,control:Fn[n],x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,id:t.pointerId,movio:!1,t:performance.now(),antes:Y0(D,yE),tipo:t.pointerType},lt.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}}},{capture:!0}),i.addEventListener("pointermove",t=>{if(!tt||tt.conocer||t.pointerId!==tt.id)return;let n=t.clientX-tt.x,r=t.clientY-tt.y;if(tt.x=t.clientX,tt.y=t.clientY,Math.hypot(t.clientX-tt.x0,t.clientY-tt.y0)>6&&(tt.movio=!0),!tt.movio)return;let a=tt.nodo.endsWith("izq")?-1:1;tt.control==="enfoque"?Jp(-r*.05):tt.control==="tubos"?$p(n*.05*a):tt.control==="dioptrias"?Zp(n*.02):tt.control==="selector"&&Math.abs(t.clientX-tt.x0)>40&&!tt.giro&&(tt.giro=!0,Lo())});let e=t=>{if(!tt||t.pointerId!==tt.id)return;let n=tt;if(tt=null,lt.enabled=D.modo==="normal"||D.modo==="ocular",!(Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)){if(n.conocer){let r=nf(t);r&&D.conocer&&tf(r);return}TE(n.control)}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{tt&&t.pointerId===tt.id&&(tt=null,lt.enabled=D.modo==="normal"||D.modo==="ocular")})}function TE(i){i==="selector"?Lo():i==="interruptor_arriba"?fr("arriba"):i==="interruptor_abajo"?fr("abajo"):i==="placa"?Qp():i==="pinza"?(D.pinzas=!D.pinzas,bo("estereoscopio/pinzas"),nt()):i==="tubos"&&D.modo==="normal"&&rf()}var EE=[{id:"enfoque",nombre:"Enfoque",aria:"Perillas de enfoque: gira para subir o bajar la cabeza",continua:!0},{id:"tubos",nombre:"Entre ojos",aria:"Distancia entre los oculares: gira para abrir o cerrar los tubos",continua:!1},{id:"dioptrias",nombre:"Dioptrías",aria:"Anillo de dioptrías del ocular izquierdo",continua:!1}],Ja={};function wE(){for(let i of EE)Ja[i.id]=W0(ee("consola"),i,{activo:()=>D.modo==="ocular",mover:(e,t)=>e==="enfoque"?Jp(t*.03):e==="tubos"?$p(t*.04):Zp(t*.02)})}function AE(){Pc(Ja.enfoque,-(D.altura/Vp)*360,`${(D.altura-jc).toFixed(1)} mm`,`Enfoca a ${(D.altura-jc).toFixed(1)} mm sobre la placa`),Pc(Ja.tubos,-135+270*(D.ipd-55)/20,`${D.ipd.toFixed(1)} mm`,`Oculares a ${D.ipd.toFixed(1)} mm entre sí`),Pc(Ja.dioptrias,D.dioptria/5*135,`${D.dioptria>0?"+":""}${D.dioptria.toFixed(2)}`,`Anillo de dioptrías en ${D.dioptria.toFixed(2)}`)}function Kb(){let i=Math.min(Vt.height*.92,Vt.width*.62);return Np(D.muestra,i/Vr(D.aumento))}function Gc(i){let e=Qn(i,1,Kb());Math.abs(e-D.lupa)>.001&&(D.lupa=e,nt())}function RE(){let i=ee("o-lupa");if(!i)return;let e=Kb(),t=e>1.05;i.hidden!==!t&&(i.hidden=!t),t&&(ee("o-lupa-txt").textContent=D.lupa>1.05?`Foto ×${D.lupa.toFixed(1)}`:"Foto",ee("o-lupa-menos").disabled=D.lupa<=1.001,ee("o-lupa-mas").disabled=D.lupa>=e-.001)}function CE(){let i=new Map,e=null;Vt.addEventListener("pointerdown",n=>{i.set(n.pointerId,{x:n.clientX,y:n.clientY});try{Vt.setPointerCapture(n.pointerId)}catch{}if(i.size===2){let[r,a]=[...i.values()];e={d:Math.hypot(r.x-a.x,r.y-a.y)||1,lupa:D.lupa}}}),Vt.addEventListener("pointermove",n=>{let r=i.get(n.pointerId);if(!r)return;if(e&&i.size>=2){r.x=n.clientX,r.y=n.clientY;let[c,h]=[...i.values()];Gc(e.lupa*Math.hypot(c.x-h.x,c.y-h.y)/e.d);return}let a=Vt.getBoundingClientRect(),s=Math.min(a.height*.92,a.width*.62),o=s/Vr(D.aumento)*D.lupa,l=jb();D.sx=Qn(D.sx+(n.clientX-r.x)/o,-l.x,l.x),D.sy=Qn(D.sy+(n.clientY-r.y)/o,-l.y,l.y),r.x=n.clientX,r.y=n.clientY,nt()});let t=n=>{i.delete(n.pointerId),i.size<2&&(e=null)};Vt.addEventListener("pointerup",t),Vt.addEventListener("pointercancel",t),Vt.addEventListener("wheel",n=>{n.preventDefault(),Gc(D.lupa*Math.exp(-n.deltaY*.0015))},{passive:!1}),ee("o-lupa-mas")?.addEventListener("click",()=>Gc(D.lupa*1.6)),ee("o-lupa-menos")?.addEventListener("click",()=>Gc(D.lupa/1.6<1.15?1:D.lupa/1.6))}var Gp=null;function Ro(i=!1,e=0){let t=nE(),n=!i&&un?.control?iE(un.control):null,r=n||t;Gp||(Gp={minDistance:lt.minDistance,maxDistance:lt.maxDistance,maxPolarAngle:lt.maxPolarAngle});let a=c=>Math.atan2(c.p.x-c.t.x,c.p.z-c.t.z),s=a(t),o=a(r);if(Object.assign(lt,{enabled:!0,minDistance:Math.min(t.d*.55,r.d*.9),maxDistance:t.d*1.15,minPolarAngle:.35,maxPolarAngle:1.45,minAzimuthAngle:Math.min(s-1.2,o-.3),maxAzimuthAngle:Math.max(s+1.2,o+.3)}),e){Xp(r,e);return}let l=lt.enableDamping;lt.enableDamping=!1,Wc(r),Wc(r),lt.enableDamping=l}function rf(){D.modo!=="ocular"&&(D.modo="ocular",Po(),D.conocer&&Do(!1),_n?.quitar(),ee("escena").hidden=!0,ee("ocular").hidden=!1,bn=null,jr.sinMarco(),ee("lienzo-o").appendChild(mt.domElement),ee("lienzo-o").parentElement.appendChild(dr.el),mt.setPixelRatio(Wp()),wo(),Ro(),nt())}function af(){D.modo==="ocular"&&(D.modo="normal",Po(),ee("ocular").hidden=!0,ee("escena").hidden=!1,ee("alternativos").open=!1,ee("lienzo").appendChild(mt.domElement),ee("escena").appendChild(dr.el),mt.setPixelRatio(Wp()),lt.enabled=!0,lt.minPolarAngle=0,lt.maxAzimuthAngle=1/0,lt.minAzimuthAngle=-1/0,Object.assign(lt,Gp),jr.limites(),Wr(Co,!0),nt())}function Za(i=!0){ee("cajon").hidden=!i,i&&(ee("cajon-lista").replaceChildren(...Object.entries(sn).map(([e,t])=>{let n=document.createElement("button");n.type="button",n.className="laminilla",n.dataset.muestra=e,n.setAttribute("aria-pressed",String(e===D.muestra));let r=document.createElement("strong");r.textContent=t.nombre;let a=document.createElement("span");return a.className="laminilla-ve",a.textContent=`20×: ${t.ve[0]} 40×: ${t.ve[1]} Luz: ${t.luz==="arriba"?"la de arriba":"la de abajo, con la placa de cristal"}.`,n.append(r,a),n.addEventListener("click",()=>{ef(e),Za(!1)}),n})),ee("cajon-cerrar").focus())}var En={lista:null,i:0};async function $c(i=!0){if(ee("foto-tarjeta").hidden=!i,!i)return;En.lista||(En.lista=await fetch("fotos/creditos.json").then(o=>o.json()).then(o=>o.fotos).catch(o=>(Ht(o,"créditos de las fotos"),{})));let e=Object.keys(En.lista).filter(o=>o.startsWith(D.muestra+"-")).sort((o,l)=>l.endsWith("-campo")-o.endsWith("-campo"));if(!e.length){ee("foto-pie").textContent="Todavía no hay foto real de esta muestra.",ee("foto-img").removeAttribute("src");return}let t=e[En.i%e.length],n=En.lista[t];ee("foto-img").src=n.mosaico?`fotos/${n.mosaico}/vista.webp`:`fotos/${t}.webp`,ee("foto-img").alt=n.titulo,ee("foto-pie").textContent=`${n.titulo} · ${n.aumento_pantalla}`,ee("foto-nota").hidden=!n.nota_pantalla,ee("foto-nota").textContent=n.nota_pantalla||"",ee("foto-otra").hidden=e.length<2,ee("foto-otra").textContent=`Otra foto (${En.i%e.length+1}/${e.length})`;let r=ee("foto-credito");r.replaceChildren();let a=document.createElement("a");a.href=n.fuente,a.target="_blank",a.rel="noopener",a.textContent=n.autor;let s=document.createElement("a");s.href=n.url_licencia,s.target="_blank",s.rel="noopener",s.textContent=n.licencia,r.append("Foto: ",a," · ",s,` · ${n.cambios}.`)}function PE(){if(!En.lista)return;let i=Object.entries(En.lista).filter(([t])=>t.startsWith(D.muestra+"-")),e=En.lista[D.muestra+"-campo"];ee("o-texturas").textContent=e?`Foto real: ${e.autor_corto} (${e.licencia}) · ver crédito`:i.length?"Ver foto real":""}function Yb(){let i=sn[D.muestra],e=D.luz_arriba&&D.luz_abajo?"las dos luces":D.luz_arriba?"luz de arriba":D.luz_abajo?"luz de abajo":"luces apagadas";ee("estado").textContent=`${D.aumento}× (${D.aumento*10} aumentos) · ${e}`,ee("b-luz").setAttribute("aria-pressed",String(D.luz_arriba)),ee("b-luz").textContent=D.luz_arriba?"Apagar luz de arriba":"Luz de arriba",ee("b-laminilla").textContent=`Muestra: ${i.corto}`,ee("o-laminilla-txt").textContent=i.corto,ee("o-revolver-2").textContent=D.aumento===2?"Cambiar a 4×":"Cambiar a 2×",ee("o-luz-arriba").setAttribute("aria-pressed",String(D.luz_arriba)),ee("o-luz-abajo").setAttribute("aria-pressed",String(D.luz_abajo)),ee("o-placa-txt").textContent={blanca:"Blanca",negra:"Negra",cristal:"Cristal"}[D.placa],ee("o-ojo-txt").textContent={ninguno:"Dos ojos",izq:"Tapado izq.",der:"Tapado der."}[D.ojo],PE(),Ja.enfoque&&AE()}var Lb=0;function LE(i){let e=Math.min(50,i-(Lb||i));if(Lb=i,jr&&(D.modo==="normal"||D.modo==="ocular")&&jr.revisar(i),bn){let a=Math.min(1,(i-bn.t0)/bn.dur),s=Sb(a);ct.position.lerpVectors(bn.p0,bn.p1,s);let o=new w().lerpVectors(bn.q0,bn.q1,s);lt.target.copy(o),ct.lookAt(o),a>=1&&(bn=null,xp(lt)),ki=!0}else(D.modo==="normal"||D.modo==="ocular")&&lt?.update()&&(ki=!0);if(Gr){let a=Math.min(1,(i-Gr.t0)/420);D.selVis=Gr.de+(Gr.a-Gr.de)*Sb(a),a>=1&&(Gr=null),ki=!0}if(Hr){let a=Math.min(1,(i-Hr.t0)/600);D.placaGiro=Math.sin(a*Math.PI)*.6,a>=.5&&D.placa!==Hr.sig&&(D.placa=Hr.sig,qc()),a>=1&&(Hr=null,D.placaGiro=0,bo("estereoscopio/placa")),ki=!0}if(!ki)return;ki=!1;let t=jp();qc(),Ft&&(Ft.evaluar(t),un=Ft.G.activa?_E(t):null,IE(),UE(t)),Yb(),hE();for(let[a,s]of Object.entries(pr)){let o=un?.control===a;for(let l of s.mallas)l.visible=o}let n=un?.control||(D.modo==="ocular"?OE(t):null);dr?.apuntar(n&&pr[n]&&!An.activo?NE(n):null);let r=D.modo==="ocular"&&un?gE[un.control]:null;document.querySelectorAll("#ocular .guiada").forEach(a=>a.classList.remove("guiada")),r&&(r.startsWith("perilla:")?Ja[r.slice(8)]:ee(r))?.classList.add("guiada"),ee("o-pista-guia").textContent=un?un.texto:FE(t),_n?.actual()&&(_n.material.uniforms.uGrosor.value=.0011+6e-4*(.5+.5*Math.sin(i/260))),lo.value=_n?.actual()&&D.modo==="normal"?1:0,D.modo==="ocular"&&Gb(),ct.updateMatrixWorld(),Fr.value.copy(eE).transformDirection(ct.matrixWorldInverse),gi.p.lejos!==1/0&&cb(ur,ct,gi.p.lejos),mt.render(ur,ct),gi.cuadro(i),Hb(i),dr?.colocar(),D.modo==="normal"&&(_n?.colocar(),_n?.actual()&&(ki=!0))}var Ib="";function IE(){let i=un?.control||"",e=un?`${D.modo}:${Ft.G.paso}:${i}`:"";e!==Ib&&(Ib=e,!(!i||An.activo)&&(D.modo==="ocular"?Fb[i]&&Ro(!1,700):D.modo==="normal"&&Op[i]&&Op[i]!==Co&&Wr(Op[i])))}var DE=new Set(["enfoque"]);function Hp(i){let e=Object.entries(Fn).filter(([r,a])=>a===i&&_t[r]).map(([r])=>r);if(!DE.has(i)||e.length<2)return e;let t=new w,n=r=>_t[r].getWorldPosition(t).distanceTo(ct.position);return[e.reduce((r,a)=>n(a)<n(r)?a:r)]}function NE(i){let e=new Set(Hp(i)),t=pr[i].mallas.filter(n=>e.has(n.userData.nodo));return t.length?t:pr[i].mallas}function OE(i){return!D.luz_arriba&&!D.luz_abajo?"interruptor_arriba":!i.un_circulo&&D.ojo==="ninguno"?"tubos":i.enfocado_der?!i.dioptria_bien&&D.ojo!=="izq"?"dioptrias":null:"enfoque"}function FE(i){return!D.luz_arriba&&!D.luz_abajo?"Todo oscuro: abajo, en el estereoscópico, toca el botón naranja «LUZ ARRIBA» al frente de la base (la luz de arriba es para lo que no deja pasar luz).":!i.un_circulo&&D.ojo==="ninguno"?"Ves dos círculos: abajo, junta o separa los tubos de los oculares con el dedo hasta que se vuelvan uno.":i.enfocado_der?!i.dioptria_bien&&D.ojo!=="izq"?"Un ojo se ve borroso: tápate el ojo derecho (con el botón del ojo, en la fila de arriba) y, abajo, gira con el dedo el anillo del ocular izquierdo.":`Enfocado a ${D.aumento*10}×. Arrastra la imagen para recorrer la muestra.`:"Se ve borroso: abajo, gira con el dedo la perilla negra a un lado de la columna hasta que se vea nítido."}function UE(i){$a?.reto.activo&&D.muestra==="chia"&&D.aumento===4&&D.luz_arriba&&i.un_circulo&&i.enfocado&&$a.terminarReto(!0)}var Db=!1;function Jb(){if(Db)return;Db=!0,ee("b-sonido").hidden=!1,ee("portada").hidden=!0,ee("escena").hidden=!1,ee("lienzo").appendChild(mt.domElement),wo();let i=()=>{if(wo(),D.modo==="ocular"){Ro();return}jr?.limites(),!Eo&&!bn&&Wc(Bp(Co))};new ResizeObserver(i).observe(ee("lienzo")),new ResizeObserver(i).observe(ee("lienzo-o")),new ResizeObserver(nt).observe(Vt),lt=new vc(ct,mt.domElement),Object.assign(lt,{enableDamping:!0,enablePan:!1,minDistance:.1,maxDistance:1.4,maxPolarAngle:1.5,rotateSpeed:.8}),lt.addEventListener("start",()=>{Eo=!0}),dr=hb({contenedor:ee("escena"),camara:ct,lienzo:mt.domElement}),jr=X0({camara:ct,controles:lt,lienzo:mt.domElement,mallas:()=>Yc,volver:()=>D.modo==="ocular"?Ro(!0):Wr("completa"),lejos:()=>Math.max(...Object.keys(qp).map(t=>{let n=Bp(t);return n.p.distanceTo(n.t)})),marco:!0,cambio:nt,activo:()=>(D.modo==="normal"||D.modo==="ocular")&&!bn&&!tt,libre:t=>!Ka(t)&&!(D.conocer&&nf(t))}),Wr("completa",!0),SE(),CE(),wE();let e=t=>{ee("cargando").textContent="No se pudo cargar el estereoscópico.",Nb(t)};Promise.all([$T,ZT]).then(([t,n])=>{It=n,window.__estereo.L=It,new mc().setMeshoptDecoder(Zg).parse(t,"",r=>{lb(r.scene,gi.p.texturas),ur.add(r.scene),sE(r.scene),Ap(ur,gi.p.contornoMin),bE(),ee("cargando").hidden=!0,nt(),document.dispatchEvent(new Event("estereo-listo")),JT({clave:"estereoscopio-bienvenida-v1",pieza:"una perilla, el selector o los tubos de los oculares"}),setTimeout(()=>fetch("fotos/creditos.json").then(a=>a.json()).then(a=>{En.lista=a.fotos,nt()}).catch(a=>Ht(a,"créditos de las fotos")),1200)},e)}).catch(e),mt.setAnimationLoop(t=>{try{LE(t)}catch(n){Nb(n),ki=!0}})}function Nb(i){Ht(i,"estereoscopio")}ee("empezar").addEventListener("click",Jb);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>Wr(i.dataset.vista)));ee("b-ocular").addEventListener("click",rf);ee("o-vertodo").addEventListener("click",()=>{Ro(!0),nt()});ee("o-volver").addEventListener("click",af);ee("b-luz").addEventListener("click",()=>fr("arriba"));ee("o-luz-arriba").addEventListener("click",()=>fr("arriba"));ee("o-luz-abajo").addEventListener("click",()=>fr("abajo"));ee("o-placa").addEventListener("click",()=>Qp());ee("o-revolver-2").addEventListener("click",()=>Lo());ee("o-ojo").addEventListener("click",()=>{D.ojo={ninguno:"izq",izq:"der",der:"ninguno"}[D.ojo],nt()});ee("o-laminilla").addEventListener("click",()=>Za());ee("b-laminilla").addEventListener("click",()=>Za());ee("cajon-cerrar").addEventListener("click",()=>Za(!1));ee("o-verfoto").addEventListener("click",()=>{En.i=0,$c()});ee("foto-otra").addEventListener("click",()=>{En.i++,$c()});ee("foto-cerrar").addEventListener("click",()=>$c(!1));ee("b-guia").addEventListener("click",()=>Ao(!Ft.G.activa));ee("pasos-cerrar").addEventListener("click",()=>Ao(!1));ee("pasos-barra").addEventListener("click",()=>{let i=!ee("pasos").classList.contains("desplegada");ee("pasos").classList.toggle("desplegada",i),ee("pasos-barra").setAttribute("aria-expanded",String(i))});ee("pasos-min").addEventListener("click",()=>ee("pasos").classList.add("minimizada"));ee("pasos-pastilla").addEventListener("click",()=>ee("pasos").classList.remove("minimizada"));ee("b-conocer").addEventListener("click",()=>Do());ee("b-usar").addEventListener("click",()=>Do(!1));ee("b-recorrido").addEventListener("click",Wb);ee("rec-ant").addEventListener("click",()=>Jc(An.i-1));ee("rec-sig").addEventListener("click",()=>Jc(An.i+1));ee("ficha-cerrar").addEventListener("click",()=>{An.activo?qb():(ee("ficha").hidden=!0,_n.quitar())});ee("b-prueba").addEventListener("click",()=>$a?.abrir(!0));ee("prueba-cerrar").addEventListener("click",()=>$a?.abrir(!1));ee("resumen-ok").addEventListener("click",()=>Io(!1));ee("resumen-cerrar").addEventListener("click",()=>Io(!1));ee("resumen-nueva").addEventListener("click",()=>{Gi.reiniciar(),Io(!0)});ee("aviso-cerrar").addEventListener("click",Po);ee("b-sonido").addEventListener("click",()=>{let i=_0();ee("b-sonido").dataset.activo=String(i),ee("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(ee("cajon").hidden?D.modo==="ocular"&&af():Za(!1))});window.__estereo={sonda3d:()=>(mt.render(ur,ct),Hb(performance.now(),!0).ultima),campoDebe:()=>Vb.debe(),pintadas:()=>kb,E:D,estado:jp,abrirOcular:rf,cerrarOcular:af,ponerMuestra:ef,cambiarAumento:Lo,luz:fr,cambiarPlaca:Qp,moverAltura:Jp,moverIpd:$p,moverDioptria:Zp,abrirGuia:Ao,abrirCajon:Za,abrirFoto:$c,modoConocer:Do,ficha:tf,abrirRecorrido:Wb,irA:Wr,irParte:Jc,abrirResumen:Io,aviso:qr,guia:()=>({activa:Ft?.G.activa,paso:Ft?.G.paso,control:un?.control||null}),irPaso(i){Ft.G.paso=i,Ft.G.marcados=i,nt()},prueba:()=>$a,sesion:()=>JSON.parse(JSON.stringify(Gi.datos())),seleccion:()=>_n?.actual()?.nombre||null,pantallaControl(i){let e=Hp(i)[0];if(!e||!_t[e])return null;let t=i;ct.updateMatrixWorld();let n=new ut().setFromObject(_t[e]),r=mt.domElement.getBoundingClientRect(),a=new w,s=(h,u,p)=>(a.set(h,u,p).project(ct),{x:r.left+(a.x+1)/2*r.width,y:r.top+(1-a.y)/2*r.height}),o=n.getCenter(new w),l=s(o.x,o.y,o.z),c=h=>Fn[Ka({clientX:h.x,clientY:h.y})]===t;if(c(l))return l;for(let h of[.5,.2,.8,0,1])for(let u of[.5,.2,.8,0,1])for(let p of[.5,0,1]){let f=s(n.min.x+(n.max.x-n.min.x)*h,n.min.y+(n.max.y-n.min.y)*u,n.min.z+(n.max.z-n.min.z)*p);if(c(f))return f}return l},aLaVista(i=un?.control){let e=i&&this.pantallaControl(i);if(!e)return null;let t=mt.domElement.getBoundingClientRect(),n=e.x>=t.left&&e.x<=t.right&&e.y>=t.top&&e.y<=t.bottom,r=Fn[Ka({clientX:e.x,clientY:e.y})]===i,a=document.elementFromPoint(e.x,e.y)===mt.domElement,s=1/0,o=-1/0,l=1/0,c=-1/0,h=new w;for(let d of Hp(i))_t[d].traverse(b=>{let g=b.geometry?.boundingBox||(b.geometry?.computeBoundingBox(),b.geometry?.boundingBox);if(!(!g||g.isEmpty()))for(let m=0;m<8;m++){h.set(m&1?g.max.x:g.min.x,m&2?g.max.y:g.min.y,m&4?g.max.z:g.min.z).applyMatrix4(b.matrixWorld).project(ct);let _=t.left+(h.x+1)/2*t.width,v=t.top+(1-h.y)/2*t.height;s=Math.min(s,_),o=Math.max(o,_),l=Math.min(l,v),c=Math.max(c,v)}});let u=dr?.el&&!dr.el.hidden?dr.el.getBoundingClientRect():null,p=u&&{x:u.left+u.width/2,y:u.bottom},f=p?p.x>=s-12&&p.x<=o+12&&p.y>=l-40&&p.y<=c:null;return{c:i,dentro:n,tocable:r,libre:a,flecha:f,punta:p&&[Math.round(p.x),Math.round(p.y)],pieza:[s,l,o,c].map(Math.round),x:Math.round(e.x),y:Math.round(e.y),modo:D.modo}},listo:()=>!!Ft,cambio:nt,sonido:b0,fotoLista:()=>kc(D.muestra),cam:()=>ct.position.toArray().map(i=>+i.toFixed(5)),camaraKit:()=>jr,ponerCam(i,e){ct.position.set(...i),e&&lt.target.set(...e),lt.update(),Eo=!0,nt()},objetivo:()=>lt.target.toArray(),viajando:()=>!!bn,vista:()=>Co,nodoEn:(i,e)=>Ka({clientX:i,clientY:e}),controlDeNodo:(i,e)=>Fn[Ka({clientX:i,clientY:e})]||null,pintarCampo:Gb};Vc&&Vc!=="frio"&&Jb();
