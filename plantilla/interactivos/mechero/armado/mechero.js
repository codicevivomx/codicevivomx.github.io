var rr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ar={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sf=0,Ph=1,Ef=2;var oo=1,Tf=2,Ha=3,sr=0,qt=1,ln=2,Or=0,lo=1,ui=2,Lh=3,Ih=4,wf=5;var Va=100,Af=101,Rf=102,Cf=103,Pf=104,Lf=200,If=201,Df=202,Nf=203,Of=204,Ff=205,Uf=206,Bf=207,kf=208,zf=209,Gf=210,Hf=211,Vf=212,jf=213,Wf=214,Dh=0,Nh=1,Oh=2,Jl=3,Fh=4,Uh=5,Bh=6,kh=7,qf=0,Xf=1,Kf=2,di=0,zh=1,Gh=2,Hh=3,Vh=4,jh=5,Wh=6,qh=7;var co=301,ja=302,$l=303,Zl=304,Wa=1e3,qa=1001,Ql=1002,Xn=1003,ec=1004;var Fr=1005;var Jt=1006,Xa=1007;var Kn=1008;var Yn=1009,Yf=1010,Jf=1011,ho=1012,Xh=1013,or=1014,zi=1015,pi=1016,Kh=1017,Yh=1018,Ur=1020,$f=35902,Zf=35899,Qf=1021,em=1022,Gi=1023,Ka=1026,lr=1027,tm=1028,Jh=1029,Br=1030,$h=1031;var Zh=1033,tc=33776,nc=33777,ic=33778,rc=33779,Qh=35840,eu=35841,tu=35842,nu=35843,iu=36196,ru=37492,au=37496,su=37488,ou=37489,ac=37490,lu=37491,cu=37808,hu=37809,uu=37810,du=37811,pu=37812,fu=37813,mu=37814,gu=37815,_u=37816,vu=37817,bu=37818,xu=37819,yu=37820,Mu=37821,Su=36492,Eu=36494,Tu=36495,wu=36283,Au=36284,sc=36285,Ru=36286;var Cu=2300,oc=2301;var Pu=0,uo=1,Ya=2;var Lu=0,nm=1,kr="",fn="srgb",mn="srgb-linear",Iu="linear",dt="srgb";var im=512,rm=513,am=514,Du=515,sm=516,om=517,Nu=518,Ou=519;var Fu="300 es",Uu=2e3;function z0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function G0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lm(){let i=ba("canvas");return i.style.display="block",i}var Tp={},xa=null;function Ps(...i){let e="THREE."+i.shift();xa?xa("log",e,...i):console.log(e,...i)}function cm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){let e="THREE."+(i=cm(i)).shift();if(xa)xa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){let e="THREE."+(i=cm(i)).shift();if(xa)xa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wr(...i){let e=i.join(" ");e in Tp||(Tp[e]=!0,Ie(...i))}function hm(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var um={[Dh]:0,[Oh]:6,[Fh]:4,[Jl]:5,[Nh]:1,[Bh]:2,[kh]:7,[Uh]:3},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wp=1234567,_a=Math.PI/180,Ar=180/Math.PI;function Jn(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Kt[255&i]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[255&e]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[63&t|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[255&n]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Bu(i,e){return(i%e+e)%e}function H0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function V0(i,e,t){return i!==e?(t-i)/(e-i):0}function As(i,e,t){return(1-t)*i+t*e}function j0(i,e,t,n){return As(i,e,1-Math.exp(-t*n))}function W0(i,e=1){return e-Math.abs(Bu(i,2*e)-e)}function q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function X0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function K0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Y0(i,e){return i+Math.random()*(e-i)}function J0(i){return i*(.5-Math.random())}function $0(i){i!==void 0&&(wp=i);let e=wp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Z0(i){return i*_a}function Q0(i){return i*Ar}function e_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function t_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function n_(i,e,t,n,r){let a=Math.cos,s=Math.sin,l=a(t/2),o=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),p=s((e-n)/2),d=a((n-e)/2),f=s((n-e)/2);switch(r){case"XYX":i.set(l*h,o*u,o*p,l*c);break;case"YZY":i.set(o*p,l*h,o*u,l*c);break;case"ZXZ":i.set(o*u,o*p,l*h,l*c);break;case"XZX":i.set(l*h,o*f,o*d,l*c);break;case"YXY":i.set(o*d,l*h,o*f,l*c);break;case"ZYZ":i.set(o*f,o*d,l*h,l*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zu(i,e){if(e.constructor===Float32Array)return i;let t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gu(i,e){if(e.constructor===Float32Array)return i;let t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Dn={DEG2RAD:_a,RAD2DEG:Ar,generateUUID:Jn,clamp:qe,euclideanModulo:Bu,mapLinear:H0,inverseLerp:V0,lerp:As,damp:j0,pingpong:W0,smoothstep:q0,smootherstep:X0,randInt:K0,randFloat:Y0,randFloatSpread:J0,seededRandom:$0,degToRad:Z0,radToDeg:Q0,isPowerOfTwo:e_,ceilPowerOfTwo:t_,floorPowerOfTwo:ku,setQuaternionFromProperEuler:n_,normalize:Gu,denormalize:zu},qu=class qu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qu.prototype.isVector2=!0;var se=qu,Ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,l){let o=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=a[s+0],d=a[s+1],f=a[s+2],_=a[s+3];if(u!==_||o!==p||c!==d||h!==f){let g=o*p+c*d+h*f+u*_;g<0&&(p=-p,d=-d,f=-f,_=-_,g=-g);let m=1-l;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);m=Math.sin(m*v)/b,o=o*m+p*(l=Math.sin(l*v)/b),c=c*m+d*l,h=h*m+f*l,u=u*m+_*l}else{o=o*m+p*l,c=c*m+d*l,h=h*m+f*l,u=u*m+_*l;let v=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=v,c*=v,h*=v,u*=v}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let l=n[r],o=n[r+1],c=n[r+2],h=n[r+3],u=a[s],p=a[s+1],d=a[s+2],f=a[s+3];return e[t]=l*f+h*u+o*d-c*p,e[t+1]=o*f+h*p+c*u-l*d,e[t+2]=c*f+h*d+l*p-o*u,e[t+3]=h*f-l*u-o*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(r/2),u=l(a/2),p=o(n/2),d=o(r/2),f=o(a/2);switch(s){case"XYZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"YZX":this._x=p*h*u+c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u-p*d*f;break;case"XZY":this._x=p*h*u-c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u+p*d*f;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],p=n+l+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-c)*d,this._z=(s-r)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-o)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(a-c)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(s-r)/d,this._x=(a+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+s*l+r*c-a*o,this._y=r*h+s*o+a*l-n*c,this._z=a*h+s*c+n*o-r*l,this._w=s*h-n*l-r*o-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,a=-a,s=-s,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xu=class Xu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,l=e.z,o=e.w,c=2*(s*r-l*n),h=2*(l*t-a*r),u=2*(a*n-s*t);return this.x=t+o*c+s*u-l*h,this.y=n+o*h+l*c-a*u,this.z=r+o*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,l=t.y,o=t.z;return this.x=r*o-a*l,this.y=a*s-n*o,this.z=n*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xu.prototype.isVector3=!0;var w=Xu,Vc=new w,Ap=new Ct,Ku=class Ku{constructor(e,t,n,r,a,s,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c)}set(e,t,n,r,a,s,l,o,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=t,h[4]=a,h[5]=o,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],f=n[8],_=r[0],g=r[3],m=r[6],v=r[1],b=r[4],x=r[7],y=r[2],M=r[5],S=r[8];return a[0]=s*_+l*v+o*y,a[3]=s*g+l*b+o*M,a[6]=s*m+l*x+o*S,a[1]=c*_+h*v+u*y,a[4]=c*g+h*b+u*M,a[7]=c*m+h*x+u*S,a[2]=p*_+d*v+f*y,a[5]=p*g+d*b+f*M,a[8]=p*m+d*x+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*s*h-t*l*c-n*a*h+n*l*o+r*a*c-r*s*o}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*s-l*c,p=l*o-h*a,d=c*a-s*o,f=t*u+n*p+r*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(r*c-h*n)*_,e[2]=(l*n-r*s)*_,e[3]=p*_,e[4]=(h*t-r*o)*_,e[5]=(r*a-l*t)*_,e[6]=d*_,e[7]=(n*o-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,l){let o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*s+c*l)+s+e,-r*c,r*o,-r*(-c*s+o*l)+l+t,0,0,1),this}scale(e,t){return wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ku.prototype.isMatrix3=!0;var Ge=Ku,jc=new Ge,Rp=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cp=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i_(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=va(r.r),r.g=va(r.g),r.b=va(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Rp,fromXYZ:Cp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[fn]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Rp,fromXYZ:Cp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var Je=i_();function Di(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function va(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var ta,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ta===void 0&&(ta=ba("canvas")),ta.width=e.width,ta.height=e.height;let r=ta.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Di(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Di(t[n]/255)):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r_=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(Wc(r[s].image)):a.push(Wc(r[s]))}else a=Wc(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var a_=0,qc=new w,Ft=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,l=1023,o=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Jn(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Ie(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null,Ft.DEFAULT_MAPPING=300,Ft.DEFAULT_ANISOTROPY=1;var Yu=class Yu{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,o=e.elements,c=o[0],h=o[4],u=o[8],p=o[1],d=o[5],f=o[9],_=o[2],g=o[6],m=o[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(f+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(d+1)/2,y=(m+1)/2,M=(h+p)/4,S=(u+_)/4,C=(f+g)/4;return b>x&&b>y?b<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(b),r=M/n,a=S/n):x>y?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=M/r,a=C/r):y<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),n=S/a,r=C/a),this.set(n,r,a,t),this}let v=Math.sqrt((g-f)*(g-f)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(u-_)/v,this.z=(p-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yu.prototype.isVector4=!0;var lt=Yu,fl=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Ft({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ls=class extends Ft{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Ft{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Yl=class Yl{constructor(e,t,n,r,a,s,l,o,c,h,u,p,d,f,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c,h,u,p,d,f,_,g)}set(e,t,n,r,a,s,l,o,c,h,u,p,d,f,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=f,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/na.setFromMatrixColumn(e,0).length(),a=1/na.setFromMatrixColumn(e,1).length(),s=1/na.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),l=Math.sin(n),o=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let p=s*h,d=s*u,f=l*h,_=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=d+f*c,t[5]=p-_*c,t[9]=-l*o,t[2]=_-p*c,t[6]=f+d*c,t[10]=s*o}else if(e.order==="YXZ"){let p=o*h,d=o*u,f=c*h,_=c*u;t[0]=p+_*l,t[4]=f*l-d,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-l,t[2]=d*l-f,t[6]=_+p*l,t[10]=s*o}else if(e.order==="ZXY"){let p=o*h,d=o*u,f=c*h,_=c*u;t[0]=p-_*l,t[4]=-s*u,t[8]=f+d*l,t[1]=d+f*l,t[5]=s*h,t[9]=_-p*l,t[2]=-s*c,t[6]=l,t[10]=s*o}else if(e.order==="ZYX"){let p=s*h,d=s*u,f=l*h,_=l*u;t[0]=o*h,t[4]=f*c-d,t[8]=p*c+_,t[1]=o*u,t[5]=_*c+p,t[9]=d*c-f,t[2]=-c,t[6]=l*o,t[10]=s*o}else if(e.order==="YZX"){let p=s*o,d=s*c,f=l*o,_=l*c;t[0]=o*h,t[4]=_-p*u,t[8]=f*u+d,t[1]=u,t[5]=s*h,t[9]=-l*h,t[2]=-c*h,t[6]=d*u+f,t[10]=p-_*u}else if(e.order==="XZY"){let p=s*o,d=s*c,f=l*o,_=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=p*u+_,t[5]=s*h,t[9]=d*u-f,t[2]=f*u-d,t[6]=l*h,t[10]=_*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s_,e,o_)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Yi.crossVectors(n,xn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Yi.crossVectors(n,xn)),Yi.normalize(),No.crossVectors(xn,Yi),r[0]=Yi.x,r[4]=No.x,r[8]=xn.x,r[1]=Yi.y,r[5]=No.y,r[9]=xn.y,r[2]=Yi.z,r[6]=No.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],f=n[2],_=n[6],g=n[10],m=n[14],v=n[3],b=n[7],x=n[11],y=n[15],M=r[0],S=r[4],C=r[8],I=r[12],R=r[1],z=r[5],D=r[9],O=r[13],G=r[2],q=r[6],W=r[10],F=r[14],j=r[3],ne=r[7],le=r[11],me=r[15];return a[0]=s*M+l*R+o*G+c*j,a[4]=s*S+l*z+o*q+c*ne,a[8]=s*C+l*D+o*W+c*le,a[12]=s*I+l*O+o*F+c*me,a[1]=h*M+u*R+p*G+d*j,a[5]=h*S+u*z+p*q+d*ne,a[9]=h*C+u*D+p*W+d*le,a[13]=h*I+u*O+p*F+d*me,a[2]=f*M+_*R+g*G+m*j,a[6]=f*S+_*z+g*q+m*ne,a[10]=f*C+_*D+g*W+m*le,a[14]=f*I+_*O+g*F+m*me,a[3]=v*M+b*R+x*G+y*j,a[7]=v*S+b*z+x*q+y*ne,a[11]=v*C+b*D+x*W+y*le,a[15]=v*I+b*O+x*F+y*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],f=e[3],_=e[7],g=e[11],m=e[15],v=o*d-c*p,b=l*d-c*u,x=l*p-o*u,y=s*d-c*h,M=s*p-o*h,S=s*u-l*h;return t*(_*v-g*b+m*x)-n*(f*v-g*y+m*M)+r*(f*b-_*y+m*S)-a*(f*x-_*M+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(s*h-l*c)-n*(a*h-l*o)+r*(a*c-s*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],f=e[12],_=e[13],g=e[14],m=e[15],v=t*l-n*s,b=t*o-r*s,x=t*c-a*s,y=n*o-r*l,M=n*c-a*l,S=r*c-a*o,C=h*_-u*f,I=h*g-p*f,R=h*m-d*f,z=u*g-p*_,D=u*m-d*_,O=p*m-d*g,G=v*O-b*D+x*z+y*R-M*I+S*C;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return e[0]=(l*O-o*D+c*z)*q,e[1]=(r*D-n*O-a*z)*q,e[2]=(_*S-g*M+m*y)*q,e[3]=(p*M-u*S-d*y)*q,e[4]=(o*R-s*O-c*I)*q,e[5]=(t*O-r*R+a*I)*q,e[6]=(g*x-f*S-m*b)*q,e[7]=(h*S-p*x+d*b)*q,e[8]=(s*D-l*R+c*C)*q,e[9]=(n*R-t*D-a*C)*q,e[10]=(f*M-_*x+m*v)*q,e[11]=(u*x-h*M-d*v)*q,e[12]=(l*I-s*z-o*C)*q,e[13]=(t*z-n*I+r*C)*q,e[14]=(_*b-f*y-g*v)*q,e[15]=(h*y-u*b+p*v)*q,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,l=e.y,o=e.z,c=a*s,h=a*l;return this.set(c*s+n,c*l-r*o,c*o+r*l,0,c*l+r*o,h*l+n,h*o-r*s,0,c*o-r*l,h*o+r*s,a*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,l=t._z,o=t._w,c=a+a,h=s+s,u=l+l,p=a*c,d=a*h,f=a*u,_=s*h,g=s*u,m=l*u,v=o*c,b=o*h,x=o*u,y=n.x,M=n.y,S=n.z;return r[0]=(1-(_+m))*y,r[1]=(d+x)*y,r[2]=(f-b)*y,r[3]=0,r[4]=(d-x)*M,r[5]=(1-(p+m))*M,r[6]=(g+v)*M,r[7]=0,r[8]=(f+b)*S,r[9]=(g-v)*S,r[10]=(1-(p+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=na.set(r[0],r[1],r[2]).length(),l=na.set(r[4],r[5],r[6]).length(),o=na.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Vn.copy(this);let c=1/s,h=1/l,u=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),n.x=s,n.y=l,n.z=o,this}makePerspective(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),f,_;if(o)f=a/(s-a),_=s*a/(s-a);else if(l===2e3)f=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);f=-s/(s-a),_=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),f,_;if(o)f=1/(s-a),_=s/(s-a);else if(l===2e3)f=-2/(s-a),_=-(s+a)/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);f=-1/(s-a),_=-a/(s-a)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Yl.prototype.isMatrix4=!0;var Fe=Yl,na=new w,Vn=new Fe,s_=new w(0,0,0),o_=new w(1,1,1),Yi=new w,No=new w,xn=new w,Pp=new Fe,Lp=new Ct,Ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],o=r[1],c=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lp.setFromEuler(this),this.setFromQuaternion(Lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},l_=0,Ip=new w,ia=new Ct,Ti=new Fe,Oo=new w,fs=new w,c_=new w,h_=new Ct,Dp=new w(1,0,0),Np=new w(0,1,0),Op=new w(0,0,1),Fp={type:"added"},u_={type:"removed"},ra={type:"childadded",child:null},Xc={type:"childremoved",child:null},xt=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Ln,n=new Ct,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ge}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(Dp,e)}rotateY(e){return this.rotateOnAxis(Np,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return Ip.copy(e).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dp,e)}translateY(e){return this.translateOnAxis(Np,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(fs,Oo,this.up):Ti.lookAt(Oo,fs,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),ia.setFromRotationMatrix(Ti),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fp),ra.child=e,this.dispatchEvent(ra),ra.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u_),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fp),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,c_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,h_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];a(e.shapes,u)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];r.animations.push(a(e.animations,o))}}if(t){let l=s(e.geometries),o=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),p=s(e.skeletons),d=s(e.animations),f=s(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=r,n;function s(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xt.DEFAULT_UP=new w(0,1,0),xt.DEFAULT_MATRIX_AUTO_UPDATE=!0,xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d_={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;c.inputState.pinching&&p>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=Bu(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Kc(s,a,e+1/3),this.g=Kc(s,a,e),this.b=Kc(s,a,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=dm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Je.workingToColorSpace(Yt.copy(this),e),65536*Math.round(qe(255*Yt.r,0,255))+256*Math.round(qe(255*Yt.g,0,255))+Math.round(qe(255*Yt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,r=Yt.g,a=Yt.b,s=Math.max(n,r,a),l=Math.min(n,r,a),o,c,h=(l+s)/2;if(l===s)o=0,c=0;else{let u=s-l;switch(c=h<=.5?u/(s+l):u/(2-s-l),s){case n:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-n)/u+2;break;case a:o=(n-r)/u+4}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e="srgb"){Je.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,r=Yt.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Fo);let n=As(Ji.h,Fo.h,t),r=As(Ji.s,Fo.s,t),a=As(Ji.l,Fo.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Le;Le.NAMES=dm;var Is=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new w,wi=new w,Yc=new w,Ai=new w,aa=new w,sa=new w,Up=new w,Jc=new w,$c=new w,Zc=new w,Qc=new lt,eh=new lt,th=new lt,ii=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jn.subVectors(e,t),r.cross(jn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){jn.subVectors(r,t),wi.subVectors(n,t),Yc.subVectors(e,t);let s=jn.dot(jn),l=jn.dot(wi),o=jn.dot(Yc),c=wi.dot(wi),h=wi.dot(Yc),u=s*c-l*l;if(u===0)return a.set(0,0,0),null;let p=1/u,d=(c*o-l*h)*p,f=(s*h-l*o)*p;return a.set(1-d-f,f,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ai)!==null&&Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,r,a,s,l,o){return this.getBarycoord(e,t,n,r,Ai)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Ai.x),o.addScaledVector(s,Ai.y),o.addScaledVector(l,Ai.z),o)}static getInterpolatedAttribute(e,t,n,r,a,s){return Qc.setScalar(0),eh.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,n),th.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Qc,a.x),s.addScaledVector(eh,a.y),s.addScaledVector(th,a.z),s}static isFrontFacing(e,t,n,r){return jn.subVectors(n,t),wi.subVectors(e,t),jn.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),.5*jn.cross(wi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,l;aa.subVectors(r,n),sa.subVectors(a,n),Jc.subVectors(e,n);let o=aa.dot(Jc),c=sa.dot(Jc);if(o<=0&&c<=0)return t.copy(n);$c.subVectors(e,r);let h=aa.dot($c),u=sa.dot($c);if(h>=0&&u<=h)return t.copy(r);let p=o*u-h*c;if(p<=0&&o>=0&&h<=0&&o-h>0)return s=o/(o-h),t.copy(n).addScaledVector(aa,s);Zc.subVectors(e,a);let d=aa.dot(Zc),f=sa.dot(Zc);if(f>=0&&d<=f)return t.copy(a);let _=d*c-o*f;if(_<=0&&c>=0&&f<=0)return l=c/(c-f),t.copy(n).addScaledVector(sa,l);let g=h*f-d*u;if(g<=0&&u-h>=0&&d-f>=0)return Up.subVectors(a,r),l=(u-h)/(u-h+(d-f)),t.copy(r).addScaledVector(Up,l);let m=1/(g+_+p);return s=_*m,l=p*m,t.copy(n).addScaledVector(aa,s).addScaledVector(sa,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,Wn):Wn.fromBufferAttribute(a,s),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),Bo.subVectors(this.max,ms),oa.subVectors(e.a,ms),la.subVectors(e.b,ms),ca.subVectors(e.c,ms),$i.subVectors(la,oa),Zi.subVectors(ca,la),Mr.subVectors(oa,ca);let t=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-Mr.z,Mr.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,Mr.z,0,-Mr.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-Mr.y,Mr.x,0];return!!nh(t,oa,la,ca,Bo)&&(t=[1,0,0,0,1,0,0,0,1],!!nh(t,oa,la,ca,Bo)&&(ko.crossVectors($i,Zi),t=[ko.x,ko.y,ko.z],nh(t,oa,la,ca,Bo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Wn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new w,new w,new w,new w,new w,new w,new w,new w],Wn=new w,Uo=new yt,oa=new w,la=new w,ca=new w,$i=new w,Zi=new w,Mr=new w,ms=new w,Bo=new w,ko=new w,Sr=new w;function nh(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Sr.fromArray(i,a);let l=r.x*Math.abs(Sr.x)+r.y*Math.abs(Sr.y)+r.z*Math.abs(Sr.z),o=e.dot(Sr),c=t.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var JS=p_();function p_(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[256|o]=32768,r[o]=24,r[256|o]=24):c<-14?(n[o]=1024>>-c-14,n[256|o]=1024>>-c-14|32768,r[o]=-c-1,r[256|o]=-c-1):c<=15?(n[o]=c+15<<10,n[256|o]=c+15<<10|32768,r[o]=13,r[256|o]=13):c<128?(n[o]=31744,n[256|o]=64512,r[o]=24,r[256|o]=24):(n[o]=31744,n[256|o]=64512,r[o]=13,r[256|o]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[o]=c|h}for(let o=1024;o<2048;++o)a[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var Nt=new w,zo=new se,f_=0,jt=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.array)}};var Ds=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Be=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},m_=new yt,gs=new w,ih=new w,rn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m_.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(gs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(ih)),this.expandByPoint(gs.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g_=0,Pn=new Fe,rh=new xt,ha=new w,yn=new yt,_s=new yt,Vt=new w,at=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(z0(e)?Ns:Ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ge().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];yn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];_s.setFromBufferAttribute(l),this.morphTargetsRelative?(Vt.addVectors(yn.min,_s.min),yn.expandByPoint(Vt),Vt.addVectors(yn.max,_s.max),yn.expandByPoint(Vt)):(yn.expandByPoint(_s.min),yn.expandByPoint(_s.max))}yn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Vt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Vt));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Vt.fromBufferAttribute(l,c),o&&(ha.fromBufferAttribute(e,c),Vt.add(ha)),r=Math.max(r,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let l=[],o=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new w,o[I]=new w;let h=new w,u=new w,p=new w,d=new se,f=new se,_=new se,g=new w,m=new w;function v(I,R,z){c[I]=c[R]=c[z]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,z),d.fromBufferAttribute(a,I),f.fromBufferAttribute(a,R),_.fromBufferAttribute(a,z),u.sub(h),p.sub(h),f.sub(d),_.sub(d);let D=1/(f.x*_.y-_.x*f.y);isFinite(D)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(D),m.copy(p).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(D),l[I].add(g),l[R].add(g),l[z].add(g),o[I].add(m),o[R].add(m),o[z].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,R=b.length;I<R;++I){let z=b[I],D=z.start;for(let O=D,G=D+z.count;O<G;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new w,y=new w,M=new w,S=new w;function C(I){M.fromBufferAttribute(r,I),S.copy(M);let R=l[I];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),y.crossVectors(S,R);let z=y.dot(o[I])<0?-1:1;s.setXYZW(I,x.x,x.y,x.z,z)}for(let I=0,R=n.count;I<R;++I)c[I]&&C(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new w,a=new w,s=new w,l=new w,o=new w,c=new w,h=new w,u=new w;if(e)for(let p=0,d=e.count;p<d;p+=3){let f=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),l.fromBufferAttribute(n,f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,p=new c.constructor(o.length*h),d=0,f=0;for(let _=0,g=o.length;_<g;_++){d=l.isInterleavedBufferAttribute?o[_]*l.data.stride+l.offset:o[_]*h;for(let m=0;m<h;m++)p[f++]=c[d++]}return new jt(p,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let o=e(r[l],n);t.setAttribute(l,o)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let h=0,u=c.length;h<u;h++){let p=e(c[h],n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let c=s[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let r={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[o]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Jn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var tn=new w,tr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?lc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ps("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ps("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.data.array)}},ah=new w,__=new w,v_=new Ge,nn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ah.subVectors(n,t).cross(__.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ah),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v_.getNormalMatrix(e),r=this.coplanarPoint(ah).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ua,b_=0,an=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Ie(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let o=a[l];delete o.metadata,s.push(o)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends an{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vs=new w,da=new w,pa=new w,fa=new se,bs=new se,pm=new Fe,Go=new w,xs=new w,Ho=new w,kp=new se,sh=new se,zp=new se,Ea=class extends xt{constructor(e=new Cr){if(super(),this.isSprite=!0,this.type="Sprite",ua===void 0){ua=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rr(t,5);ua.setIndex([0,1,2,0,2,3]),ua.setAttribute("position",new tr(n,3,0,!1)),ua.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=ua,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),da.setFromMatrixScale(this.matrixWorld),pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&da.multiplyScalar(-pa.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;Vo(Go.set(-.5,-.5,0),pa,s,da,r,a),Vo(xs.set(.5,-.5,0),pa,s,da,r,a),Vo(Ho.set(.5,.5,0),pa,s,da,r,a),kp.set(0,0),sh.set(1,0),zp.set(1,1);let l=e.ray.intersectTriangle(Go,xs,Ho,!1,vs);if(l===null&&(Vo(xs.set(-.5,.5,0),pa,s,da,r,a),sh.set(0,1),l=e.ray.intersectTriangle(Go,Ho,xs,!1,vs),l===null))return;let o=e.ray.origin.distanceTo(vs);o<e.near||o>e.far||t.push({distance:o,point:vs.clone(),uv:ii.getInterpolation(vs,Go,xs,Ho,kp,sh,zp,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Vo(i,e,t,n,r,a){fa.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(bs.x=a*fa.x-r*fa.y,bs.y=r*fa.x+a*fa.y):bs.copy(fa),i.copy(e),i.x+=bs.x,i.y+=bs.y,i.applyMatrix4(pm)}var $S=new w,ZS=new w;var Ci=new w,oh=new w,jo=new w,Wo=new w,si=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oh.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Wo.copy(this.origin).sub(oh);let a=.5*e.distanceTo(t),s=-this.direction.dot(jo),l=Wo.dot(this.direction),o=-Wo.dot(jo),c=Wo.lengthSq(),h=Math.abs(1-s*s),u,p,d,f;if(h>0)if(u=s*o-l,p=s*l-o,f=a*h,u>=0)if(p>=-f)if(p<=f){let _=1/h;u*=_,p*=_,d=u*(u+s*p+2*l)+p*(s*u+p+2*o)+c}else p=a,u=Math.max(0,-(s*p+l)),d=-u*u+p*(p+2*o)+c;else p=-a,u=Math.max(0,-(s*p+l)),d=-u*u+p*(p+2*o)+c;else p<=-f?(u=Math.max(0,-(-s*a+l)),p=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+p*(p+2*o)+c):p<=f?(u=0,p=Math.min(Math.max(-a,-o),a),d=p*(p+2*o)+c):(u=Math.max(0,-(s*a+l)),p=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+p*(p+2*o)+c);else p=s>0?-a:a,u=Math.max(0,-(s*p+l)),d=-u*u+p*(p+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oh).addScaledVector(jo,p),d}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=n-s,o=n+s;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(a=(e.min.y-p.y)*h,s=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(l=(e.min.z-p.z)*u,o=(e.max.z-p.z)*u):(l=(e.max.z-p.z)*u,o=(e.min.z-p.z)*u),n>o||l>r?null:((l>n||n!=n)&&(n=l),(o<r||r!=r)&&(r=o),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-s.x,p=e.y-s.y,d=e.z-s.z,f=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=n.x-s.x,v=n.y-s.y,b=n.z-s.z,x=Math.abs(o),y=Math.abs(c),M=Math.abs(h),S,C,I,R,z,D,O,G,q,W,F,j;if(x>=y&&x>=M?(I=o,D=u,q=f,j=m,o>=0?(S=c,C=h,R=p,z=d,O=_,G=g,W=v,F=b):(S=h,C=c,R=d,z=p,O=g,G=_,W=b,F=v)):y>=M?(I=c,D=p,q=_,j=v,c>=0?(S=h,C=o,R=d,z=u,O=g,G=f,W=b,F=m):(S=o,C=h,R=u,z=d,O=f,G=g,W=m,F=b)):(I=h,D=d,q=g,j=b,h>=0?(S=o,C=c,R=u,z=p,O=f,G=_,W=m,F=v):(S=c,C=o,R=p,z=u,O=_,G=f,W=v,F=m)),I===0)return null;let ne=S/I,le=C/I,me=R-ne*D,K=z-le*D,H=O-ne*q,Y=G-le*q,ie=W-ne*j,de=F-le*j,ce=ie*Y-de*H,fe=me*de-K*ie,Ee=H*K-Y*me;if(r){if(ce<0||fe<0||Ee<0)return null}else if((ce<0||fe<0||Ee<0)&&(ce>0||fe>0||Ee>0))return null;let ve=ce+fe+Ee;if(ve===0)return null;let Z=1/I*(ce*D+fe*q+Ee*j);return(ve>0?Z<0:Z>0)?null:this.at(Z/ve,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gp=new Fe,Er=new si,qo=new rn,Hp=new w,Xo=new w,Ko=new w,Yo=new w,lh=new w,Jo=new w,Vp=new w,$o=new w,tt=class extends xt{constructor(e=new at,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Jo.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let h=l[o],u=a[o];h!==0&&(lh.fromBufferAttribute(u,e),s?Jo.addScaledVector(lh,h):Jo.addScaledVector(lh.sub(t),h))}t.add(Jo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(a),Er.copy(e.ray).recast(e.near),qo.containsPoint(Er.origin)===!1&&(Er.intersectSphere(qo,Hp)===null||Er.origin.distanceToSquared(Hp)>(e.far-e.near)**2))return;Gp.copy(a).invert(),Er.copy(e.ray).applyMatrix4(Gp),n.boundingBox!==null&&Er.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Er)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,p=a.groups,d=a.drawRange;if(l!==null)if(Array.isArray(s))for(let f=0,_=p.length;f<_;f++){let g=p[f],m=s[g.materialIndex];for(let v=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));v<b;v+=3)r=Zo(this,m,e,n,c,h,u,l.getX(v),l.getX(v+1),l.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);f<_;f+=3)r=Zo(this,s,e,n,c,h,u,l.getX(f),l.getX(f+1),l.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(o!==void 0)if(Array.isArray(s))for(let f=0,_=p.length;f<_;f++){let g=p[f],m=s[g.materialIndex];for(let v=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));v<b;v+=3)r=Zo(this,m,e,n,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);f<_;f+=3)r=Zo(this,s,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function x_(i,e,t,n,r,a,s,l){let o;if(o=e.side===1?n.intersectTriangle(s,a,r,!0,l):n.intersectTriangle(r,a,s,e.side===0,l),o===null)return null;$o.copy(l),$o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:i}}function Zo(i,e,t,n,r,a,s,l,o,c){i.getVertexPosition(l,Xo),i.getVertexPosition(o,Ko),i.getVertexPosition(c,Yo);let h=x_(i,e,t,n,Xo,Ko,Yo,Vp);if(h){let u=new w;ii.getBarycoord(Vp,Xo,Ko,Yo,u),r&&(h.uv=ii.getInterpolatedAttribute(r,l,o,c,u,new se)),a&&(h.uv1=ii.getInterpolatedAttribute(a,l,o,c,u,new se)),s&&(h.normal=ii.getInterpolatedAttribute(s,l,o,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:l,b:o,c,normal:new w,materialIndex:0};ii.getNormal(Xo,Ko,Yo,p.normal),h.face=p,h.barycoord=u}return h}var ys=new lt,jp=new lt,Wp=new lt,y_=new lt,qp=new Fe,Qo=new w,ch=new rn,Xp=new Fe,hh=new si,Os=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ch.copy(this.boundingSphere),ch.applyMatrix4(r),e.ray.intersectsSphere(ch)!==!1&&(Xp.copy(r).invert(),hh.copy(e.ray).applyMatrix4(Xp),this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;jp.fromBufferAttribute(r.attributes.skinIndex,e),Wp.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ys.copy(t),t.set(0,0,0,0)):(ys.set(t.x,t.y,t.z,1),t.set(0,0,0)),ys.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Wp.getComponent(a);if(s!==0){let l=jp.getComponent(a);qp.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(y_.copy(ys).applyMatrix4(qp),s)}}return t.isVector4&&(t.w=ys.w),t.applyMatrix4(this.bindMatrixInverse)}},Ta=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wa=class extends Ft{constructor(e=null,t=1,n=1,r,a,s,l,o,c=1003,h=1003,u,p){super(null,s,l,o,c,h,r,a,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kp=new Fe,M_=new Fe,Fs=class i{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let l=e[a]?e[a].matrixWorld:M_;Kp.multiplyMatrices(l,t[a]),Kp.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wa(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Ie("Skeleton: No bone found with UUID:",a),s=new Ta),this.bones.push(s),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},Ni=class extends jt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new Fe,Yp=new Fe,el=[],Jp=new yt,S_=new Fe,Ms=new tt,Ss=new rn,Us=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,S_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ma),Jp.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(Jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ma),Ss.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ma),Yp.multiplyMatrices(n,ma),Ms.matrixWorld=Yp,Ms.raycast(e,el);for(let s=0,l=el.length;s<l;s++){let o=el[s];o.instanceId=a,o.object=this,t.push(o)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wa(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let l=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tr=new rn,E_=new se(.5,.5),tl=new w,Oi=class{constructor(e=new nn,t=new nn,n=new nn,r=new nn,a=new nn,s=new nn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],l=a[1],o=a[2],c=a[3],h=a[4],u=a[5],p=a[6],d=a[7],f=a[8],_=a[9],g=a[10],m=a[11],v=a[12],b=a[13],x=a[14],y=a[15];if(r[0].setComponents(c-s,d-h,m-f,y-v).normalize(),r[1].setComponents(c+s,d+h,m+f,y+v).normalize(),r[2].setComponents(c+l,d+u,m+_,y+b).normalize(),r[3].setComponents(c-l,d-u,m-_,y-b).normalize(),n)r[4].setComponents(o,p,g,x).normalize(),r[5].setComponents(c-o,d-p,m-g,y-x).normalize();else if(r[4].setComponents(c-o,d-p,m-g,y-x).normalize(),t===2e3)r[5].setComponents(c+o,d+p,m+g,y+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(o,p,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);let t=E_.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tl.x=r.normal.x>0?e.max.x:e.min.x,tl.y=r.normal.y>0?e.max.y:e.min.y,tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$p=new Fe,Bs=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];$p.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Oi),n[r].setFromProjectionMatrix($p,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Oi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let l=a[this.index];s.push(l),this.index++,l.start=e,l.count=t,l.z=n,l.index=r}reset(){this.list.length=0,this.index=0}},QS=new Fe,eE=new Le(1,1,1),tE=new Oi,nE=new Bs,iE=new yt,rE=new rn,aE=new w,sE=new w,oE=new w,lE=new w,cE=new vh,hE=new tt;var nr=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new w,_l=new w,Zp=new Fe,Es=new si,nl=new rn,uh=new w,Qp=new w,Pr=class extends xt{constructor(e=new at,t=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)gl.fromBufferAttribute(t,r-1),_l.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=gl.distanceTo(_l);e.setAttribute("lineDistance",new Be(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),nl.radius+=a,e.ray.intersectsSphere(nl)===!1)return;Zp.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Zp);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let f=p,_=d-1;f<_;f+=c){let g=h.getX(f),m=h.getX(f+1),v=il(this,e,Es,o,g,m,f);v&&t.push(v)}if(this.isLineLoop){let f=h.getX(d-1),_=h.getX(p),g=il(this,e,Es,o,f,_,d-1);g&&t.push(g)}}else{let p=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let f=p,_=d-1;f<_;f+=c){let g=il(this,e,Es,o,f,f+1,f);g&&t.push(g)}if(this.isLineLoop){let f=il(this,e,Es,o,d-1,p,d-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function il(i,e,t,n,r,a,s){let l=i.geometry.attributes.position;if(gl.fromBufferAttribute(l,r),_l.fromBufferAttribute(l,a),t.distanceSqToSegment(gl,_l,uh,Qp)>n)return;uh.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(uh);return o<e.near||o>e.far?void 0:{distance:o,point:Qp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ef=new w,tf=new w,Lr=class extends Pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)ef.fromBufferAttribute(t,r),tf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ef.distanceTo(tf);e.setAttribute("lineDistance",new Be(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ks=class extends Pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Aa=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nf=new Fe,bh=new si,rl=new rn,al=new w,zs=class extends xt{constructor(e=new at,t=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),rl.radius+=a,e.ray.intersectsSphere(rl)===!1)return;nf.copy(r).invert(),bh.copy(e.ray).applyMatrix4(nf);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);u<p;u++){let d=c.getX(u);al.fromBufferAttribute(h,d),rf(al,d,o,r,e,t,this)}else for(let u=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);u<p;u++)al.fromBufferAttribute(h,u),rf(al,u,o,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function rf(i,e,t,n,r,a,s){let l=bh.distanceSqToPoint(i);if(l<t){let o=new w;bh.closestPointToPoint(i,o),o.applyMatrix4(n);let c=r.ray.origin.distanceTo(o);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Gs=class extends Ft{constructor(e=[],t=301,n,r,a,s,l,o,c,h){super(e,t,n,r,a,s,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ra=class extends Ft{constructor(e,t,n,r,a,s,l,o,c){super(e,t,n,r,a,s,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Ft{constructor(e,t,n=1014,r,a,s,l=1003,o=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,s,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hs=class extends Fi{constructor(e,t=1014,n=301,r,a,s=1003,l=1003,o,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,r,a,s,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vs=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pn=class i extends at{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let o=[],c=[],h=[],u=[],p=0,d=0;function f(_,g,m,v,b,x,y,M,S,C,I){let R=x/S,z=y/C,D=x/2,O=y/2,G=M/2,q=S+1,W=C+1,F=0,j=0,ne=new w;for(let le=0;le<W;le++){let me=le*z-O;for(let K=0;K<q;K++){let H=K*R-D;ne[_]=H*v,ne[g]=me*b,ne[m]=G,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[g]=0,ne[m]=M>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(K/S),u.push(1-le/C),F+=1}}for(let le=0;le<C;le++)for(let me=0;me<S;me++){let K=p+me+q*le,H=p+me+q*(le+1),Y=p+(me+1)+q*(le+1),ie=p+(me+1)+q*le;o.push(K,H,ie),o.push(H,Y,ie),j+=6}l.addGroup(d,j,I),d+=j,p+=F}f("z","y","x",-1,-1,n,t,e,s,a,0),f("z","y","x",1,-1,n,t,-e,s,a,1),f("x","z","y",1,1,e,n,t,r,s,2),f("x","z","y",1,-1,e,n,-t,r,s,3),f("x","y","z",1,-1,e,t,n,r,a,4),f("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},vl=class i extends at{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],l=[],o=[],c=[],h=t/2,u=Math.PI/2*e,p=t,d=2*u+p,f=2*n+a,_=r+1,g=new w,m=new w;for(let v=0;v<=f;v++){let b=0,x=0,y=0,M=0;if(v<=n){let I=v/n,R=I*Math.PI/2;x=-h-e*Math.cos(R),y=e*Math.sin(R),M=-e*Math.cos(R),b=I*u}else if(v<=n+a){let I=(v-n)/a;x=I*t-h,y=e,M=0,b=u+I*p}else{let I=(v-n-a)/n,R=I*Math.PI/2;x=h+e*Math.sin(R),y=e*Math.cos(R),M=e*Math.sin(R),b=u+p+I*u}let S=Math.max(0,Math.min(1,b/d)),C=0;v===0?C=.5/r:v===f&&(C=-.5/r);for(let I=0;I<=r;I++){let R=I/r,z=R*Math.PI*2,D=Math.sin(z),O=Math.cos(z);m.x=-y*O,m.y=x,m.z=y*D,l.push(m.x,m.y,m.z),g.set(-y*O,M,y*D),g.normalize(),o.push(g.x,g.y,g.z),c.push(R+C,S)}if(v>0){let I=(v-1)*_;for(let R=0;R<r;R++){let z=I+R,D=I+R+1,O=v*_+R,G=v*_+R+1;s.push(z,D,O),s.push(D,G,O)}}}this.setIndex(s),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},bl=class i extends at{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],o=[],c=new w,h=new se;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=n+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),s.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(s[p]/e+1)/2,h.y=(s[p+1]/e+1)/2,o.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},In=class i extends at{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,l=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:o};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],p=[],d=[],f=0,_=[],g=n/2,m=0;function v(b){let x=f,y=new se,M=new w,S=0,C=b===!0?e:t,I=b===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,g*I,0),p.push(0,I,0),d.push(.5,.5),f++;let R=f;for(let z=0;z<=r;z++){let D=z/r*o+l,O=Math.cos(D),G=Math.sin(D);M.x=C*G,M.y=g*I,M.z=C*O,u.push(M.x,M.y,M.z),p.push(0,I,0),y.x=.5*O+.5,y.y=.5*G*I+.5,d.push(y.x,y.y),f++}for(let z=0;z<r;z++){let D=x+z,O=R+z;b===!0?h.push(O,O+1,D):h.push(O+1,O,D),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}(function(){let b=new w,x=new w,y=0,M=(t-e)/n;for(let S=0;S<=a;S++){let C=[],I=S/a,R=I*(t-e)+e;for(let z=0;z<=r;z++){let D=z/r,O=D*o+l,G=Math.sin(O),q=Math.cos(O);x.x=R*G,x.y=-I*n+g,x.z=R*q,u.push(x.x,x.y,x.z),b.set(G,M,q).normalize(),p.push(b.x,b.y,b.z),d.push(D,1-I),C.push(f++)}_.push(C)}for(let S=0;S<r;S++)for(let C=0;C<a;C++){let I=_[C][S],R=_[C+1][S],z=_[C+1][S+1],D=_[C][S+1];(e>0||C!==0)&&(h.push(I,R,D),y+=3),(t>0||C!==a-1)&&(h.push(R,z,D),y+=3)}c.addGroup(m,y,0),m+=y})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(p,3)),this.setAttribute("uv",new Be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xl=class i extends In{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,n,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ir=class i extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function l(d,f,_,g){let m=g+1,v=[];for(let b=0;b<=m;b++){v[b]=[];let x=d.clone().lerp(_,b/m),y=f.clone().lerp(_,b/m),M=m-b;for(let S=0;S<=M;S++)v[b][S]=S===0&&b===m?x:x.clone().lerp(y,S/M)}for(let b=0;b<m;b++)for(let x=0;x<2*(m-b)-1;x++){let y=Math.floor(x/2);x%2==0?(o(v[b][y+1]),o(v[b+1][y]),o(v[b][y])):(o(v[b][y+1]),o(v[b+1][y+1]),o(v[b+1][y]))}}function o(d){a.push(d.x,d.y,d.z)}function c(d,f){let _=3*d;f.x=e[_+0],f.y=e[_+1],f.z=e[_+2]}function h(d,f,_,g){g<0&&d.x===1&&(s[f]=d.x-1),_.x===0&&_.z===0&&(s[f]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}function p(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let f=new w,_=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],_),c(t[m+2],g),l(f,_,g,d)})(r),(function(d){let f=new w;for(let _=0;_<a.length;_+=3)f.x=a[_+0],f.y=a[_+1],f.z=a[_+2],f.normalize().multiplyScalar(d),a[_+0]=f.x,a[_+1]=f.y,a[_+2]=f.z})(n),(function(){let d=new w;for(let f=0;f<a.length;f+=3){d.x=a[f+0],d.y=a[f+1],d.z=a[f+2];let _=u(d)/2/Math.PI+.5,g=p(d)/Math.PI+.5;s.push(_,1-g)}(function(){let f=new w,_=new w,g=new w,m=new w,v=new se,b=new se,x=new se;for(let y=0,M=0;y<a.length;y+=9,M+=6){f.set(a[y+0],a[y+1],a[y+2]),_.set(a[y+3],a[y+4],a[y+5]),g.set(a[y+6],a[y+7],a[y+8]),v.set(s[M+0],s[M+1]),b.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),m.copy(f).add(_).add(g).divideScalar(3);let S=u(m);h(v,M+0,f,S),h(b,M+2,_,S),h(x,M+4,g,S)}})(),(function(){for(let f=0;f<s.length;f+=6){let _=s[f+0],g=s[f+2],m=s[f+4],v=Math.max(_,g,m),b=Math.min(_,g,m);v>.9&&b<.1&&(_<.2&&(s[f+0]+=1),g<.2&&(s[f+2]+=1),m<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(a.slice(),3)),this.setAttribute("uv",new Be(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},yl=class i extends ir{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sl=new w,ol=new w,dh=new w,ll=new ii,Ca=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(_a*t),s=e.getIndex(),l=e.getAttribute("position"),o=s?s.count:l.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p=new Map,d=[];for(let f=0;f<o;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:g,c:m}=ll;if(_.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),m.fromBufferAttribute(l,c[2]),ll.getNormal(dh),u[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let b=(v+1)%3,x=u[v],y=u[b],M=ll[h[v]],S=ll[h[b]],C=`${x}_${y}`,I=`${y}_${x}`,R=p.get(I);R?(dh.dot(R.normal)<=a&&(d.push(M.x,M.y,M.z),d.push(S.x,S.y,S.z)),p.set(I,null)):p.has(C)||p.set(C,{index0:c[v],index1:c[b],normal:dh.clone()})}}for(let f of p.values())if(f){let{index0:_,index1:g}=f;sl.fromBufferAttribute(l,_),ol.fromBufferAttribute(l,g),d.push(sl.x,sl.y,sl.z),d.push(ol.x,ol.y,ol.z)}this.setAttribute("position",new Be(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let l,o=0,c=a-1;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-s,l<0)o=r+1;else{if(!(l>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let h=n[r];return(r+(s-h)/(n[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),o=t||(s.isVector2?new se:new w);return o.copy(l).sub(s).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],l=new w,o=new Fe;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),l.crossVectors(r[d-1],r[d]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(qe(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(l,f))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(qe(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],d*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Pa=class extends Sn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new se){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=o-this.aX,d=c-this.aY;o=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ml=class extends Pa{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Hu(){let i=0,e=0,t=0,n=0;function r(a,s,l,o){i=a,e=l,t=-3*a+3*s-2*l-o,n=2*a-2*s+l+o}return{initCatmullRom:function(a,s,l,o,c){r(s,l,c*(l-a),c*(o-s))},initNonuniformCatmullRom:function(a,s,l,o,c,h,u){let p=(s-a)/c-(l-a)/(c+h)+(l-s)/h,d=(l-s)/h-(o-s)/(h+u)+(o-l)/u;p*=h,d*=h,r(s,l,p,d)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var af=new w,sf=new w,ph=new Hu,fh=new Hu,mh=new Hu,Sl=class extends Sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,o,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?l=r[(c-1)%a]:(sf.subVectors(r[0],r[1]).add(r[0]),l=sf);let u=r[c%a],p=r[(c+1)%a];if(this.closed||c+2<a?o=r[(c+2)%a]:(af.subVectors(r[a-1],r[a-2]).add(r[a-1]),o=af),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(o),d);_<1e-4&&(_=1),f<1e-4&&(f=_),g<1e-4&&(g=_),ph.initNonuniformCatmullRom(l.x,u.x,p.x,o.x,f,_,g),fh.initNonuniformCatmullRom(l.y,u.y,p.y,o.y,f,_,g),mh.initNonuniformCatmullRom(l.z,u.z,p.z,o.z,f,_,g)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(l.x,u.x,p.x,o.x,this.tension),fh.initCatmullRom(l.y,u.y,p.y,o.y,this.tension),mh.initCatmullRom(l.z,u.z,p.z,o.z,this.tension));return n.set(ph.calc(h),fh.calc(h),mh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function of(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),l=i*i;return(2*t-2*n+a+s)*(i*l)+(-3*t+3*n-2*a-s)*l+a*i+t}function T_(i,e){let t=1-i;return t*t*e}function w_(i,e){return 2*(1-i)*i*e}function A_(i,e){return i*i*e}function Rs(i,e,t,n){return T_(i,e)+w_(i,t)+A_(i,n)}function R_(i,e){let t=1-i;return t*t*t*e}function C_(i,e){let t=1-i;return 3*t*t*i*e}function P_(i,e){return 3*(1-i)*i*i*e}function L_(i,e){return i*i*i*e}function Cs(i,e,t,n,r){return R_(i,e)+C_(i,t)+P_(i,n)+L_(i,r)}var js=class extends Sn{constructor(e=new se,t=new se,n=new se,r=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new se){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(Cs(e,r.x,a.x,s.x,l.x),Cs(e,r.y,a.y,s.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends Sn{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(Cs(e,r.x,a.x,s.x,l.x),Cs(e,r.y,a.y,s.y,l.y),Cs(e,r.z,a.z,s.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ws=class extends Sn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends Sn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends Sn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Rs(e,r.x,a.x,s.x),Rs(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends Sn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Rs(e,r.x,a.x,s.x),Rs(e,r.y,a.y,s.y),Rs(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,o=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(of(l,o.x,c.x,h.x,u.x),of(l,o.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new se().fromArray(r))}return this}},wl=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:Sl,CubicBezierCurve:js,CubicBezierCurve3:El,EllipseCurve:Pa,LineCurve:Ws,LineCurve3:Tl,QuadraticBezierCurve:qs,QuadraticBezierCurve3:Xs,SplineCurve:Ks}),Al=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,l=this.curves[a],o=l.getLength(),c=o===0?0:1-s/o;return l.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new wl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ys=class extends Al{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ws(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new qs(this.currentPoint.clone(),new se(e,t),new se(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let l=new js(this.currentPoint.clone(),new se(e,t),new se(n,r),new se(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ks(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,l,o),this}absellipse(e,t,n,r,a,s,l,o){let c=new Pa(e,t,n,r,a,s,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Js=class extends Ys{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ys().fromJSON(r))}return this}};function I_(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=fm(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,o,c;if(n&&(a=U_(i,e,a,t)),i.length>80*t){l=i[0],o=i[1];let h=l,u=o;for(let p=t;p<r;p+=t){let d=i[p],f=i[p+1];d<l&&(l=d),f<o&&(o=f),d>h&&(h=d),f>u&&(u=f)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return $s(a,s,t,l,o,c,0),s}function fm(i,e,t,n,r){let a;if(r===K_(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=lf(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=lf(s/n|0,i[s],i[s+1],a);return a&&La(a,a.next)&&(Qs(a),a=a.next),a}function Ir(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!La(n,n.next)&&Tt(n.prev,n,n.next)!==0)n=n.next;else{if(Qs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function $s(i,e,t,n,r,a,s){if(!i)return;!s&&a&&H_(i,n,r,a);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(a?N_(i,n,r,a):D_(i))e.push(o.i,i.i,c.i),Qs(i),i=c.next,l=c.next;else if((i=c)===l){s?s===1?$s(i=O_(Ir(i),e),e,t,n,r,a,2):s===2&&F_(i,e,t,n,r,a):$s(Ir(i),e,t,n,r,a,1);break}}}function D_(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(r,a,s),u=Math.min(l,o,c),p=Math.max(r,a,s),d=Math.max(l,o,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=d&&Ts(r,l,a,o,s,c,f.x,f.y)&&Tt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function N_(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Tt(r,a,s)>=0)return!1;let l=r.x,o=a.x,c=s.x,h=r.y,u=a.y,p=s.y,d=Math.min(l,o,c),f=Math.min(h,u,p),_=Math.max(l,o,c),g=Math.max(h,u,p),m=xh(d,f,e,t,n),v=xh(_,g,e,t,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=m&&x&&x.z<=v;){if(b.x>=d&&b.x<=_&&b.y>=f&&b.y<=g&&b!==r&&b!==s&&Ts(l,h,o,u,c,p,b.x,b.y)&&Tt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=_&&x.y>=f&&x.y<=g&&x!==r&&x!==s&&Ts(l,h,o,u,c,p,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=_&&b.y>=f&&b.y<=g&&b!==r&&b!==s&&Ts(l,h,o,u,c,p,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=f&&x.y<=g&&x!==r&&x!==s&&Ts(l,h,o,u,c,p,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function O_(i,e){let t=i;do{let n=t.prev,r=t.next.next;!La(n,r)&&gm(n,t,t.next,r)&&Zs(n,r)&&Zs(r,n)&&(e.push(n.i,t.i,r.i),Qs(t),Qs(t.next),t=i=r),t=t.next}while(t!==i);return Ir(t)}function F_(i,e,t,n,r,a){let s=i;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&W_(s,l)){let o=_m(s,l);return s=Ir(s,s.next),o=Ir(o,o.next),$s(s,e,t,n,r,a,0),void $s(o,e,t,n,r,a,0)}l=l.next}s=s.next}while(s!==i)}function U_(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let l=fm(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);l===l.next&&(l.steiner=!0),r.push(j_(l))}r.sort(B_);for(let a=0;a<r.length;a++)t=k_(r[a],t);return t}function B_(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function k_(i,e){let t=z_(i,e);if(!t)return e;let n=_m(t,i);return Ir(n,n.next),Ir(t,t.next)}function z_(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(La(i,t))return t;do{if(La(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&mm(r<c?n:s,r,o,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Zs(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&G_(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function G_(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function H_(i,e,t,n){let r=i;do r.z===0&&(r.z=xh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,V_(r)}function V_(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,l=0;for(let c=0;c<t&&(l++,s=s.nextZ,s);c++);let o=t;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,l--):(n=s,s=s.nextZ,o--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function xh(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function j_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mm(i,e,t,n,r,a,s,l){return(r-s)*(e-l)>=(i-s)*(a-l)&&(i-s)*(n-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(n-l)}function Ts(i,e,t,n,r,a,s,l){return!(i===s&&e===l)&&mm(i,e,t,n,r,a,s,l)}function W_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!q_(i,e)&&(Zs(i,e)&&Zs(e,i)&&X_(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||La(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function La(i,e){return i.x===e.x&&i.y===e.y}function gm(i,e,t,n){let r=hl(Tt(i,e,t)),a=hl(Tt(i,e,n)),s=hl(Tt(t,n,i)),l=hl(Tt(t,n,e));return r!==a&&s!==l||!(r!==0||!cl(i,t,e))||!(a!==0||!cl(i,n,e))||!(s!==0||!cl(t,i,n))||!(l!==0||!cl(t,e,n))}function cl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function hl(i){return i>0?1:i<0?-1:0}function q_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zs(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function X_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _m(i,e){let t=yh(i.i,i.x,i.y),n=yh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function lf(i,e,t,n){let r=yh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K_(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Mh=class{static triangulate(e,t,n=2){return I_(e,t,n)}},ri=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];cf(e),hf(n,e);let s=e.length;t.forEach(cf);for(let o=0;o<t.length;o++)r.push(s),s+=t[o].length,hf(n,t[o]);let l=Mh.triangulate(n,r);for(let o=0;o<l.length;o+=3)a.push(l.slice(o,o+3));return a}};function cf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rl=class i extends at{constructor(e=new Js([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let l=0,o=e.length;l<o;l++)s(e[l]);function s(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Y_,b,x,y,M,S,C=!1;if(m){b=m.getSpacedPoints(h),C=!0,p=!1;let Z=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(h,Z),y=new w,M=new w,S=new w}p||(g=0,d=0,f=0,_=0);let I=l.extractPoints(c),R=I.shape,z=I.holes;if(!ri.isClockWise(R)){R=R.reverse();for(let Z=0,he=z.length;Z<he;Z++){let P=z[Z];ri.isClockWise(P)&&(z[Z]=P.reverse())}}function D(Z){let he=10000000000000001e-36,P=Z[0];for(let J=1;J<=Z.length;J++){let T=J%Z.length,E=Z[T],L=E.x-P.x,V=E.y-P.y,U=L*L+V*V,X=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(P.x),Math.abs(P.y));U<=he*X*X?(Z.splice(T,1),J--):P=E}}D(R),z.forEach(D);let O=z.length,G=R;for(let Z=0;Z<O;Z++){let he=z[Z];R=R.concat(he)}function q(Z,he,P){return he||ke("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(he,P)}let W=R.length;function F(Z,he,P){let J,T,E,L=Z.x-he.x,V=Z.y-he.y,U=P.x-Z.x,X=P.y-Z.y,te=L*L+V*V,N=L*X-V*U;if(Math.abs(N)>Number.EPSILON){let re=Math.sqrt(te),ge=Math.sqrt(U*U+X*X),ye=he.x-V/re,oe=he.y+L/re,He=((P.x-X/ge-ye)*X-(P.y+U/ge-oe)*U)/(L*X-V*U);J=ye+L*He-Z.x,T=oe+V*He-Z.y;let Se=J*J+T*T;if(Se<=2)return new se(J,T);E=Math.sqrt(Se/2)}else{let re=!1;L>Number.EPSILON?U>Number.EPSILON&&(re=!0):L<-Number.EPSILON?U<-Number.EPSILON&&(re=!0):Math.sign(V)===Math.sign(X)&&(re=!0),re?(J=-V,T=L,E=Math.sqrt(te)):(J=L,T=V,E=Math.sqrt(te/2))}return new se(J/E,T/E)}let j=[];for(let Z=0,he=G.length,P=he-1,J=Z+1;Z<he;Z++,P++,J++)P===he&&(P=0),J===he&&(J=0),j[Z]=F(G[Z],G[P],G[J]);let ne=[],le,me,K=j.concat();for(let Z=0,he=O;Z<he;Z++){let P=z[Z];le=[];for(let J=0,T=P.length,E=T-1,L=J+1;J<T;J++,E++,L++)E===T&&(E=0),L===T&&(L=0),le[J]=F(P[J],P[E],P[L]);ne.push(le),K=K.concat(le)}if(g===0)me=ri.triangulateShape(G,z);else{let Z=[],he=[];for(let P=0;P<g;P++){let J=P/g,T=d*Math.cos(J*Math.PI/2),E=f*Math.sin(J*Math.PI/2)+_;for(let L=0,V=G.length;L<V;L++){let U=q(G[L],j[L],E);de(U.x,U.y,-T),J===0&&Z.push(U)}for(let L=0,V=O;L<V;L++){let U=z[L];le=ne[L];let X=[];for(let te=0,N=U.length;te<N;te++){let re=q(U[te],le[te],E);de(re.x,re.y,-T),J===0&&X.push(re)}J===0&&he.push(X)}}me=ri.triangulateShape(Z,he)}let H=me.length,Y=f+_;for(let Z=0;Z<W;Z++){let he=p?q(R[Z],K[Z],Y):R[Z];C?(M.copy(x.normals[0]).multiplyScalar(he.x),y.copy(x.binormals[0]).multiplyScalar(he.y),S.copy(b[0]).add(M).add(y),de(S.x,S.y,S.z)):de(he.x,he.y,0)}for(let Z=1;Z<=h;Z++)for(let he=0;he<W;he++){let P=p?q(R[he],K[he],Y):R[he];C?(M.copy(x.normals[Z]).multiplyScalar(P.x),y.copy(x.binormals[Z]).multiplyScalar(P.y),S.copy(b[Z]).add(M).add(y),de(S.x,S.y,S.z)):de(P.x,P.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){let he=Z/g,P=d*Math.cos(he*Math.PI/2),J=f*Math.sin(he*Math.PI/2)+_;for(let T=0,E=G.length;T<E;T++){let L=q(G[T],j[T],J);de(L.x,L.y,u+P)}for(let T=0,E=z.length;T<E;T++){let L=z[T];le=ne[T];for(let V=0,U=L.length;V<U;V++){let X=q(L[V],le[V],J);C?de(X.x,X.y+b[h-1].y,b[h-1].x+P):de(X.x,X.y,u+P)}}}function ie(Z,he){let P=Z.length;for(;--P>=0;){let J=P,T=P-1;T<0&&(T=Z.length-1);for(let E=0,L=h+2*g;E<L;E++){let V=W*E,U=W*(E+1);fe(he+J+V,he+T+V,he+T+U,he+J+U)}}}function de(Z,he,P){o.push(Z),o.push(he),o.push(P)}function ce(Z,he,P){Ee(Z),Ee(he),Ee(P);let J=r.length/3,T=v.generateTopUV(n,r,J-3,J-2,J-1);ve(T[0]),ve(T[1]),ve(T[2])}function fe(Z,he,P,J){Ee(Z),Ee(he),Ee(J),Ee(he),Ee(P),Ee(J);let T=r.length/3,E=v.generateSideWallUV(n,r,T-6,T-3,T-2,T-1);ve(E[0]),ve(E[1]),ve(E[3]),ve(E[1]),ve(E[2]),ve(E[3])}function Ee(Z){r.push(o[3*Z+0]),r.push(o[3*Z+1]),r.push(o[3*Z+2])}function ve(Z){a.push(Z.x),a.push(Z.y)}(function(){let Z=r.length/3;if(p){let he=0,P=W*he;for(let J=0;J<H;J++){let T=me[J];ce(T[2]+P,T[1]+P,T[0]+P)}he=h+2*g,P=W*he;for(let J=0;J<H;J++){let T=me[J];ce(T[0]+P,T[1]+P,T[2]+P)}}else{for(let he=0;he<H;he++){let P=me[he];ce(P[2],P[1],P[0])}for(let he=0;he<H;he++){let P=me[he];ce(P[0]+W*h,P[1]+W*h,P[2]+W*h)}}n.addGroup(Z,r.length/3-Z,0)})(),(function(){let Z=r.length/3,he=0;ie(G,he),he+=G.length;for(let P=0,J=z.length;P<J;P++){let T=z[P];ie(T,he),he+=T.length}n.addGroup(Z,r.length/3-Z,1)})()}this.setAttribute("position",new Be(r,3)),this.setAttribute("uv",new Be(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return J_(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];n.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new wl[r.type]().fromJSON(r)),new i(n,e.options)}},Y_={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],l=e[3*n],o=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new se(a,s),new se(l,o),new se(c,h)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],l=e[3*t+1],o=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],p=e[3*r],d=e[3*r+1],f=e[3*r+2],_=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(l-h)<Math.abs(s-c)?[new se(s,1-o),new se(c,1-u),new se(p,1-f),new se(_,1-m)]:[new se(l,1-o),new se(h,1-u),new se(d,1-f),new se(g,1-m)]}};function J_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cl=class i extends ir{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Pl=class i extends at{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=qe(r,0,2*Math.PI);let a=[],s=[],l=[],o=[],c=[],h=1/t,u=new w,p=new se,d=new w,f=new w,_=new w,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=1*m,d.y=-g,d.z=0*m,_.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=1*m,d.y=-g,d.z=0*m,f.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),o.push(d.x,d.y,d.z),_.copy(f)}for(let v=0;v<=t;v++){let b=n+v*h*r,x=Math.sin(b),y=Math.cos(b);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*y,s.push(u.x,u.y,u.z),p.x=v/t,p.y=M/(e.length-1),l.push(p.x,p.y);let S=o[3*M+0]*x,C=o[3*M+1],I=o[3*M+0]*y;c.push(S,C,I)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let x=b+v*e.length,y=x,M=x+e.length,S=x+e.length+1,C=x+1;a.push(y,M,C),a.push(S,C,M)}this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(l,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ll=class i extends ir{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ia=class i extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(n),o=Math.floor(r),c=l+1,h=o+1,u=e/l,p=t/o,d=[],f=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*p-s;for(let b=0;b<c;b++){let x=b*u-a;f.push(x,-v,0),_.push(0,0,1),g.push(b/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let v=0;v<l;v++){let b=v+c*m,x=v+c*(m+1),y=v+1+c*(m+1),M=v+1+c*m;d.push(b,x,M),d.push(x,y,M)}this.setIndex(d),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Il=class i extends at{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let l=[],o=[],c=[],h=[],u=e,p=(t-e)/(r=Math.max(1,r)),d=new w,f=new se;for(let _=0;_<=r;_++){for(let g=0;g<=n;g++){let m=a+g/n*s;d.x=u*Math.cos(m),d.y=u*Math.sin(m),o.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,h.push(f.x,f.y)}u+=p}for(let _=0;_<r;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,b=v,x=v+n+1,y=v+n+2,M=v+1;l.push(b,x,M),l.push(x,y,M)}}this.setIndex(l),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Dl=class i extends at{constructor(e=new Js([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(l,o,h),l+=o,o=0;function c(h){let u=r.length/3,p=h.extractPoints(t),d=p.shape,f=p.holes;ri.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=f.length;g<m;g++){let v=f[g];ri.isClockWise(v)===!0&&(f[g]=v.reverse())}let _=ri.triangulateShape(d,f);for(let g=0,m=f.length;g<m;g++){let v=f[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],b=v[0]+u,x=v[1]+u,y=v[2]+u;n.push(b,x,y),o+=3}}this.setIndex(n),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return $_(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function $_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Da=class i extends at{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(s+l,Math.PI),c=0,h=[],u=new w,p=new w,d=[],f=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,x=s+b*l,y=e*Math.cos(x),M=Math.sqrt(e*e-y*y),S=0;m===0&&s===0?S=.5/t:m===n&&o===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){let I=C/t,R=r+I*a;u.x=-M*Math.cos(R),u.y=y,u.z=M*Math.sin(R),f.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),g.push(I+S,1-b),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let b=h[m][v+1],x=h[m][v],y=h[m+1][v],M=h[m+1][v+1];(m!==0||s>0)&&d.push(b,x,M),(m!==n-1||o<Math.PI)&&d.push(x,y,M)}this.setIndex(d),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Nl=class i extends ir{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Na=class i extends at{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,l=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],h=[],u=[],p=new w,d=new w,f=new w;for(let _=0;_<=n;_++){let g=s+_/n*l;for(let m=0;m<=r;m++){let v=m/r*a;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),f.subVectors(d,p).normalize(),h.push(f.x,f.y,f.z),u.push(m/r),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,v=(r+1)*(_-1)+g-1,b=(r+1)*(_-1)+g,x=(r+1)*_+g;o.push(m,v,x),o.push(v,b,x)}this.setIndex(o),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ol=class i extends at{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let l=[],o=[],c=[],h=[],u=new w,p=new w,d=new w,f=new w,_=new w,g=new w,m=new w;for(let b=0;b<=n;++b){let x=b/n*a*Math.PI*2;v(x,a,s,e,d),v(x+.01,a,s,e,f),g.subVectors(f,d),m.addVectors(f,d),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let y=0;y<=r;++y){let M=y/r*Math.PI*2,S=-t*Math.cos(M),C=t*Math.sin(M);u.x=d.x+(S*m.x+C*_.x),u.y=d.y+(S*m.y+C*_.y),u.z=d.z+(S*m.z+C*_.z),o.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(b/n),h.push(y/r)}}for(let b=1;b<=n;b++)for(let x=1;x<=r;x++){let y=(r+1)*(b-1)+(x-1),M=(r+1)*b+(x-1),S=(r+1)*b+x,C=(r+1)*(b-1)+x;l.push(y,M,C),l.push(M,S,C)}function v(b,x,y,M,S){let C=Math.cos(b),I=Math.sin(b),R=y/x*b,z=Math.cos(R);S.x=M*(2+z)*.5*C,S.y=M*(2+z)*I*.5,S.z=M*Math.sin(R)*.5}this.setIndex(l),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Fl=class i extends at{constructor(e=new Xs(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new w,o=new w,c=new se,h=new w,u=[],p=[],d=[],f=[];function _(g){h=e.getPointAt(g/t,h);let m=s.normals[g],v=s.binormals[g];for(let b=0;b<=r;b++){let x=b/r*Math.PI*2,y=Math.sin(x),M=-Math.cos(x);o.x=M*m.x+y*v.x,o.y=M*m.y+y*v.y,o.z=M*m.z+y*v.z,o.normalize(),p.push(o.x,o.y,o.z),l.x=h.x+n*o.x,l.y=h.y+n*o.y,l.z=h.z+n*o.z,u.push(l.x,l.y,l.z)}}(function(){for(let g=0;g<t;g++)_(g);_(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,d.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let v=(r+1)*(g-1)+(m-1),b=(r+1)*g+(m-1),x=(r+1)*g+m,y=(r+1)*(g-1)+m;f.push(v,b,y),f.push(b,x,y)}})()})(),this.setIndex(f),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(p,3)),this.setAttribute("uv",new Be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ul=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,l=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:l.count,materialIndex:0}]);for(let c=0,h=o.length;c<h;++c){let u=o[c],p=u.start;for(let d=p,f=p+u.count;d<f;d+=3)for(let _=0;_<3;_++){let g=l.getX(d+_),m=l.getX(d+(_+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),uf(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,o=s.count/3;l<o;l++)for(let c=0;c<3;c++){let h=3*l+c,u=3*l+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),uf(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function uf(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var uE=Object.freeze({__proto__:null,BoxGeometry:pn,CapsuleGeometry:vl,CircleGeometry:bl,ConeGeometry:xl,CylinderGeometry:In,DodecahedronGeometry:yl,EdgesGeometry:Ca,ExtrudeGeometry:Rl,IcosahedronGeometry:Cl,LatheGeometry:Pl,OctahedronGeometry:Ll,PlaneGeometry:Ia,PolyhedronGeometry:ir,RingGeometry:Il,ShapeGeometry:Dl,SphereGeometry:Da,TetrahedronGeometry:Nl,TorusGeometry:Na,TorusKnotGeometry:Ol,TubeGeometry:Fl,WireframeGeometry:Ul});function zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(df(r))r.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(df(r[0])){let a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=zr(i[t]);for(let r in n)e[r]=n[r]}return e}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var vm={clone:zr,merge:$t},Q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q_,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=Z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(r.value);break;case"v2":this.uniforms[n].value=new se().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bl=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends Dr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var kl=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function er(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function ws(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function tv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function pf(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let l=t[a]*e;for(let o=0;o!==e;++o)r[s++]=i[l+o]}return r}function nv(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let o=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let l=n+s>>>1;e<t[l]?s=l:n=l+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],o=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,l=2*t-n;break;case 2402:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*n-t;break;case 2402:s=1,o=n+r[1]-r[0];break;default:s=e-1,o=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(n-t)/(r-t),_=f*f,g=_*f,m=-p*g+2*p*_-p*f,v=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*f+1,b=(-1-d)*g+(1.5+d)*_+.5*f,x=d*g-d*_;for(let y=0;y!==l;++y)a[y]=m*s[h+y]+v*s[c+y]+b*s[o+y]+x*s[u+y];return a}},Hl=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(r-t),u=1-h;for(let p=0;p!==l;++p)a[p]=s[c+p]*u+s[o+p]*h;return a}},Vl=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jl=class extends oi{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-t)/(r-t),_=1-f;for(let g=0;g!==l;++g)a[g]=s[c+g]*_+s[o+g]*f;return a}let p=2*l,d=e-1;for(let f=0;f!==l;++f){let _=s[c+f],g=s[o+f],m=d*p+2*f,v=u[m],b=u[m+1],x=e*p+2*f,y=h[x],M=h[x+1],S=rv(n,t,v,y,r);a[f]=bm(S,_,b,M,g)}return a}};function bm(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function iv(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function rv(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let l=bm(a,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;let o=iv(a,e,t,n,r);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var dn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=er(t,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:er(e.times,Array),values:er(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ws(e.settings)&&(n.settings={inTangents:er(e.settings.inTangents,Array),outTangents:er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ws(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ws(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){ke("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(s!==null&&s>o){ke("KeyframeTrack: Out of order keys.",this,l,o,s),e=!1;break}s=o}if(r!==void 0&&G0(r))for(let l=0,o=r.length;l!==o;++l){let c=r[l];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let l=1;l<a;++l){let o=!1,c=e[l];if(c!==e[l+1]&&(l!==1||c!==e[0]))if(r)o=!0;else{let h=l*n,u=h-n,p=h+n;for(let d=0;d!==n;++d){let f=t[h+d];if(f!==t[u+d]||f!==t[p+d]){o=!0;break}}}if(o){if(l!==s){e[s]=e[l];let h=l*n,u=s*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++s}}if(a>0){e[s]=e[a];for(let l=a*n,o=s*n,c=0;c!==n;++c)t[o+c]=t[l+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ws(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ff(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="",dn.prototype.TimeBufferType=Float32Array,dn.prototype.ValueBufferType=Float32Array,dn.prototype.DefaultInterpolation=2301;var Li=class extends dn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool",Li.prototype.ValueBufferType=Array,Li.prototype.DefaultInterpolation=2300,Li.prototype.InterpolantFactoryMethodLinear=void 0,Li.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};eo.prototype.ValueTypeName="color";var Ui=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Ui.prototype.ValueTypeName="number";var Wl=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=(n-t)/(r-t),c=e*l;for(let h=c+l;c!==h;c+=4)Ct.slerpFlat(a,0,s,c-l,s,c,o);return a}},li=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};li.prototype.ValueTypeName="quaternion",li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends dn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string",Ii.prototype.ValueBufferType=Array,Ii.prototype.DefaultInterpolation=2300,Ii.prototype.InterpolantFactoryMethodLinear=void 0,Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Bi.prototype.ValueTypeName="vector";var Oa=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,l=n.length;s!==l;++s)t.push(sv(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(dn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let l=0;l<a;l++){let o=[],c=[];o.push((l+a-1)%a,l,(l+1)%a),c.push(0,1,0);let h=tv(o);o=pf(o,1,h),c=pf(c,1,h),r||o[0]!==0||(o.push(a),c.push(c[0])),s.push(new Ui(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(a);if(h&&h.length>1){let u=h[1],p=r[u];p||(r[u]=p=[]),p.push(c)}}let s=[];for(let l in r)s.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function av(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return eo;case"quaternion":return li;case"bool":case"boolean":return Li;case"string":return Ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function sv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=av(i.type);if(i.times===void 0){let n=[],r=[];nv(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),ws(i.settings)&&(t.settings={inTangents:er(i.settings.inTangents,Float32Array),outTangents:er(i.settings.outTangents,Float32Array)}),t}var ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ql=class{constructor(e,t,n){let r=this,a,s=!1,l=0,o=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,l,o),s=!0},this.itemEnd=function(h){l++,r.onProgress!==void 0&&r.onProgress(h,l,o),l===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],f=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xm=new ql,ci=class{constructor(e){this.manager=e!==void 0?e:xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Sh=class extends Error{constructor(e,t){super(e),this.response=t}},Fa=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=ai.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Pi[e]!==void 0)return void Pi[e].push({onLoad:t,onProgress:n,onError:r});Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Pi[e],u=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=p?parseInt(p):0,f=d!==0,_=0,g=new ReadableStream({start(m){(function v(){u.read().then(({done:b,value:x})=>{if(b)m.close();else{_+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:d});for(let M=0,S=h.length;M<S;M++){let C=h[M];C.onProgress&&C.onProgress(y)}m.enqueue(x),v()}},b=>{m.error(b)})})()}});return new Response(g)}throw new Sh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),u=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{ai.add(`file:${e}`,c);let h=Pi[e];delete Pi[e];for(let u=0,p=h.length;u<p;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Pi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Pi[e];for(let u=0,p=h.length;u<p;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ga=new WeakMap,Xl=class extends ci{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ai.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=ga.get(s);u===void 0&&(u=[],ga.set(s,u)),u.push({onLoad:t,onError:r})}return s}let l=ba("img");function o(){h(),t&&t(this);let u=ga.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onLoad&&d.onLoad(this)}ga.delete(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),ai.remove(`image:${e}`);let p=ga.get(this)||[];for(let d=0;d<p.length;d++){let f=p[d];f.onError&&f.onError(u)}ga.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,l),a.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var to=class extends ci{constructor(e){super(e)}load(e,t,n,r){let a=new Ft,s=new Xl(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(l){a.image=l,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},Ua=class extends xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var gh=new Fe,_f=new w,vf=new w,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,o=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=new w,dl=new Ct,ni=new w,ka=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,dl,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ul,dl,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new w,bf=new se,xf=new se,It=class extends ka{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ar*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*_a*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ar*Math.atan(Math.tan(.5*_a*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,bf,xf),t.subVectors(xf,bf)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*_a*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*n/c,r*=s.width/o,n*=s.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eh=class extends Ba{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Ar*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},no=class extends Ua{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Th=class extends Ba{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0}},io=class extends Ua{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Th}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nr=class extends ka{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,l=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends Ba{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends Ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _h=new WeakMap,ao=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=ai.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{_h.has(s)===!0?(r&&r(_h.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),_h.set(o,c),ai.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dE=new Fe,pE=new Fe,fE=new Fe;var za=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new It(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new It(-90,1,e,t);s.layers=this.layers,this.add(s);let l=new It(-90,1,e,t);l.layers=this.layers,this.add(l);let o=new It(-90,1,e,t);o.layers=this.layers,this.add(o);let c=new It(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,l,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,o,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Kl=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mE=new w,gE=new Ct,_E=new w,vE=new w,bE=new w;var xE=new w,yE=new Ct,ME=new w,SE=new w;var ov=new RegExp("[\\[\\]\\.:\\/]","g"),ju="[^\\[\\]\\.:\\/]",lv="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",ju),hv=/(WCOD+)?/.source.replace("WCOD",lv),uv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),pv=new RegExp("^"+cv+hv+uv+dv+"$"),fv=["material","materials","bones","map"],Ah=class{constructor(e,t,n){let r=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(e){let t=pv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);fv.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ie("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void ke("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void ke("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Ah,ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray],ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EE=new Float32Array(1);var yf=new Fe,hi=class{constructor(e,t,n=0,r=1/0){this.ray=new si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(e,t=!0,n=[]){return Rh(e,this,n,t),n.sort(Mf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Rh(e[r],this,n,t);return n.sort(Mf),n}};function Mf(i,e){return i.distance-e.distance}function Rh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,l=a.length;s<l;s++)Rh(a[s],e,t,!0)}}var Ga=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ju=class Ju{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Ju.prototype.isMatrix2=!0;var Ch=Ju,TE=new se;var wE=new w,AE=new w,RE=new w,CE=new w,PE=new w,LE=new w,IE=new w;var DE=new w;var NE=new w,OE=new Fe,FE=new Fe;var UE=new w,BE=new Le,kE=new Le;var zE=new w,GE=new w,HE=new w;var VE=new w,jE=new ka;var WE=new yt;var qE=new w;var so=class extends qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Wu(i,e,t,n){let r=mv(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mv(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gm(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function bv(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let l=a.array,o=a.usage,c=l.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(s,h),i.bufferData(s,l,o),a.onUploadCallback(),l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)u=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,l){let o=s.array,c=s.updateRanges;if(i.bindBuffer(l,a),c.length===0)i.bufferSubData(l,0,o);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],d=c[u];d.start<=p.start+p.count+1?p.count=Math.max(p.count,d.start+d.count-p.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let d=c[u];i.bufferSubData(l,d.start*o.BYTES_PER_ELEMENT,o,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var xv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yv=`#ifdef USE_ALPHAHASH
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
#endif`,Mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wv=`#ifdef USE_AOMAP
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
#endif`,Av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rv=`#ifdef USE_BATCHING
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
#endif`,Cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Nv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vv=`#define PI 3.141592653589793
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
} // validated`,jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$v=`#ifdef USE_ENVMAP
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
#endif`,Zv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qv=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tb=`#ifdef USE_ENVMAP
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
#endif`,nb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ab=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sb=`#ifdef USE_GRADIENTMAP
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
}`,ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ub=`#ifdef USE_ENVMAP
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
#endif`,db=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gb=`PhysicalMaterial material;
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
#endif`,_b=`uniform sampler2D dfgLUT;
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
}`,vb=`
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
#endif`,bb=`#if defined( RE_IndirectDiffuse )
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
#endif`,xb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ab=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cb=`#if defined( USE_POINTS_UV )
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
#endif`,Pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ib=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Db=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ob=`#ifdef USE_MORPHTARGETS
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
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ub=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hb=`#ifdef USE_NORMALMAP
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
#endif`,Vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,jx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,qx=`#define TOON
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
}`,Xx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:xv,alphahash_pars_fragment:yv,alphamap_fragment:Mv,alphamap_pars_fragment:Sv,alphatest_fragment:Ev,alphatest_pars_fragment:Tv,aomap_fragment:wv,aomap_pars_fragment:Av,batching_pars_vertex:Rv,batching_vertex:Cv,begin_vertex:Pv,beginnormal_vertex:Lv,bsdfs:Iv,iridescence_fragment:Dv,bumpmap_pars_fragment:Nv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Uv,clipping_planes_vertex:Bv,color_fragment:kv,color_pars_fragment:zv,color_pars_vertex:Gv,color_vertex:Hv,common:Vv,defaultnormal_vertex:jv,displacementmap_pars_vertex:Wv,displacementmap_vertex:qv,emissivemap_fragment:Xv,emissivemap_pars_fragment:Kv,colorspace_fragment:Yv,colorspace_pars_fragment:Jv,envmap_fragment:$v,envmap_common_pars_fragment:Zv,envmap_pars_fragment:Qv,envmap_pars_vertex:eb,envmap_physical_pars_fragment:ub,envmap_vertex:tb,fog_vertex:nb,fog_pars_vertex:ib,fog_fragment:rb,fog_pars_fragment:ab,gradientmap_pars_fragment:sb,lightmap_pars_fragment:ob,lights_lambert_fragment:lb,lights_lambert_pars_fragment:cb,lights_pars_begin:hb,lights_toon_fragment:db,lights_toon_pars_fragment:pb,lights_phong_fragment:fb,lights_phong_pars_fragment:mb,lights_physical_fragment:gb,lights_physical_pars_fragment:_b,lights_fragment_begin:vb,lights_fragment_maps:bb,lights_fragment_end:xb,lightprobes_pars_fragment:yb,logdepthbuf_fragment:Mb,logdepthbuf_pars_fragment:Sb,logdepthbuf_pars_vertex:Eb,logdepthbuf_vertex:Tb,map_fragment:wb,map_pars_fragment:Ab,map_particle_fragment:Rb,map_particle_pars_fragment:Cb,metalnessmap_fragment:Pb,metalnessmap_pars_fragment:Lb,morphinstance_vertex:Ib,morphcolor_vertex:Db,morphnormal_vertex:Nb,morphtarget_pars_vertex:Ob,morphtarget_vertex:Fb,normal_fragment_begin:Ub,normal_fragment_maps:Bb,normal_pars_fragment:kb,normal_pars_vertex:zb,normal_vertex:Gb,normalmap_pars_fragment:Hb,clearcoat_normal_fragment_begin:Vb,clearcoat_normal_fragment_maps:jb,clearcoat_pars_fragment:Wb,iridescence_pars_fragment:qb,opaque_fragment:Xb,packing:Kb,premultiplied_alpha_fragment:Yb,project_vertex:Jb,dithering_fragment:$b,dithering_pars_fragment:Zb,roughnessmap_fragment:Qb,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:rx,skinbase_vertex:ax,skinning_pars_vertex:sx,skinning_vertex:ox,skinnormal_vertex:lx,specularmap_fragment:cx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:dx,transmission_fragment:px,transmission_pars_fragment:fx,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:_x,worldpos_vertex:vx,background_vert:bx,background_frag:xx,backgroundCube_vert:yx,backgroundCube_frag:Mx,cube_vert:Sx,cube_frag:Ex,depth_vert:Tx,depth_frag:wx,distance_vert:Ax,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Px,linedashed_vert:Lx,linedashed_frag:Ix,meshbasic_vert:Dx,meshbasic_frag:Nx,meshlambert_vert:Ox,meshlambert_frag:Fx,meshmatcap_vert:Ux,meshmatcap_frag:Bx,meshnormal_vert:kx,meshnormal_frag:zx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Vx,meshphysical_frag:jx,meshtoon_vert:Wx,meshtoon_frag:qx,points_vert:Xx,points_frag:Kx,shadow_vert:Yx,shadow_frag:Jx,sprite_vert:$x,sprite_frag:Zx},Me={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},mi={basic:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:$t([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:$t([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:$t([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:$t([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:$t([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:$t([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:$t([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:$t([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:$t([Me.common,Me.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:$t([Me.lights,Me.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};mi.physical={uniforms:$t([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var cc={r:0,b:0,g:0},Qx=new Fe,Hm=new Ge;function ey(i,e,t,n,r,a){let s=new Le(0),l,o,c=r===!0?0:1,h=null,u=0,p=null;function d(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let m=_.backgroundBlurriness>0;g=e.get(g,m)}return g}function f(_,g){_.getRGB(cc,Vu(i)),t.buffers.color.setClear(cc.r,cc.g,cc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(_,g=1){s.set(_),c=g,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,f(s,c)},render:function(_){let g=!1,m=d(_);m===null?f(s,c):m&&m.isColor&&(f(m,1),g=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(_,g){let m=d(g);m&&m.isCubeTexture?(o===void 0&&(o=new tt(new pn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:zr(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(v,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=m,o.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Hm),o.material.toneMapped=Je.getTransfer(m.colorSpace)!==dt,h===m&&u===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new tt(new Ia(2,2),new sn({name:"BackgroundMaterial",uniforms:zr(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Je.getTransfer(m.colorSpace)!==dt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function ty(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function l(m){return i.bindVertexArray(m)}function o(m){return i.deleteVertexArray(m)}function c(m){let v=[],b=[],x=[];for(let y=0;y<t;y++)v[y]=0,b[y]=0,x[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:b,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=a.newAttributes;for(let v=0,b=m.length;v<b;v++)m[v]=0}function u(m){p(m,0)}function p(m,v){let b=a.newAttributes,x=a.enabledAttributes,y=a.attributeDivisors;b[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),y[m]!==v&&(i.vertexAttribDivisor(m,v),y[m]=v)}function d(){let m=a.newAttributes,v=a.enabledAttributes;for(let b=0,x=v.length;b<x;b++)v[b]!==m[b]&&(i.disableVertexAttribArray(b),v[b]=0)}function f(m,v,b,x,y,M,S){S===!0?i.vertexAttribIPointer(m,v,b,y,M):i.vertexAttribPointer(m,v,b,x,y,M)}function _(){g(),s=!0,a!==r&&(a=r,l(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,v,b,x,y){let M=!1,S=(function(C,I,R,z){let D=z.wireframe===!0,O=n[I.id];O===void 0&&(O={},n[I.id]=O);let G=C.isInstancedMesh===!0?C.id:0,q=O[G];q===void 0&&(q={},O[G]=q);let W=q[R.id];W===void 0&&(W={},q[R.id]=W);let F=W[D];return F===void 0&&(F=c(i.createVertexArray()),W[D]=F),F})(m,x,b,v);a!==S&&(a=S,l(a.object)),M=(function(C,I,R,z){let D=a.attributes,O=I.attributes,G=0,q=R.getAttributes();for(let W in q)if(q[W].location>=0){let F=D[W],j=O[W];if(j===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),F===void 0||F.attribute!==j||j&&F.data!==j.data)return!0;G++}return a.attributesNum!==G||a.index!==z})(m,x,b,y),M&&(function(C,I,R,z){let D={},O=I.attributes,G=0,q=R.getAttributes();for(let W in q)if(q[W].location>=0){let F=O[W];F===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(F=C.instanceColor));let j={};j.attribute=F,F&&F.data&&(j.data=F.data),D[W]=j,G++}a.attributes=D,a.attributesNum=G,a.index=z})(m,x,b,y),y!==null&&e.update(y,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(C,I,R,z){h();let D=z.attributes,O=R.getAttributes(),G=I.defaultAttributeValues;for(let q in O){let W=O[q];if(W.location>=0){let F=D[q];if(F===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),F!==void 0){let j=F.normalized,ne=F.itemSize,le=e.get(F);if(le===void 0)continue;let me=le.buffer,K=le.type,H=le.bytesPerElement,Y=K===i.INT||K===i.UNSIGNED_INT||F.gpuType===Xh;if(F.isInterleavedBufferAttribute){let ie=F.data,de=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ce=F.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)p(W.location+fe,ie.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let fe=0;fe<W.locationSize;fe++)u(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,me);for(let fe=0;fe<W.locationSize;fe++)f(W.location+fe,ne/W.locationSize,K,j,de*H,(ce+ne/W.locationSize*fe)*H,Y)}else{if(F.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)p(W.location+ie,F.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ie=0;ie<W.locationSize;ie++)u(W.location+ie);i.bindBuffer(i.ARRAY_BUFFER,me);for(let ie=0;ie<W.locationSize;ie++)f(W.location+ie,ne/W.locationSize,K,j,ne*H,ne/W.locationSize*ie*H,Y)}}else if(G!==void 0){let j=G[q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(W.location,j);break;case 3:i.vertexAttrib3fv(W.location,j);break;case 4:i.vertexAttrib4fv(W.location,j);break;default:i.vertexAttrib1fv(W.location,j)}}}}d()})(m,v,b,x),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let m in n){let v=n[m];for(let b in v){let x=v[b];for(let y in x){let M=x[y];for(let S in M)o(M[S].object),delete M[S];delete x[y]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let v=n[m.id];for(let b in v){let x=v[b];for(let y in x){let M=x[y];for(let S in M)o(M[S].object),delete M[S];delete x[y]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let v in n){let b=n[v],x=m.isInstancedMesh===!0?m.id:0,y=b[x];if(y!==void 0){for(let M in y){let S=y[M];for(let C in S)o(S[C].object),delete S[C];delete y[M]}delete b[x],Object.keys(b).length===0&&delete n[v]}}},releaseStatesOfProgram:function(m){for(let v in n){let b=n[v];for(let x in b){let y=b[x];if(y[m.id]===void 0)continue;let M=y[m.id];for(let S in M)o(M[S].object),delete M[S];delete y[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function ny(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let l=0;for(let o=0;o<s;o++)l+=a[o];t.update(l,n,1)}}function iy(i,e,t,n){let r;function a(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",l=a(s);l!==s&&(Ie("WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let o=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&o===!1;return t.reversedDepthBuffer===!0&&o===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&o===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(h){return h===Gi||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Yn&&h!==zi&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function ry(i){let e=this,t=null,n=0,r=!1,a=!1,s=new nn,l=new Ge,o={value:null,needsUpdate:!1};function c(h,u,p,d){let f=h!==null?h.length:0,_=null;if(f!==0){if(_=o.value,d!==!0||_===null){let g=p+4*f,m=u.matrixWorldInverse;l.getNormalMatrix(m),(_===null||_.length<g)&&(_=new Float32Array(g));for(let v=0,b=p;v!==f;++v,b+=4)s.copy(h[v]).applyMatrix4(m,l),s.normal.toArray(_,b),_[b+3]=s.constant}o.value=_,o.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,_}this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,f=h.clipIntersection,_=h.clipShadows,g=i.get(h);if(!r||d===null||d.length===0||a&&!_)a?c(null):(function(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,v=4*m,b=g.clippingState||null;o.value=b,b=c(d,u,v,p);for(let x=0;x!==v;++x)b[x]=t[x];g.clippingState=b,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=m}}}Hm.set(-1,0,0,0,1,0,0,0,1);var mo=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Gs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pn(5,5,5),a=new sn({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:Or});a.uniforms.tEquirect.value=t;let s=new tt(r,a),l=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Jt),new za(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var ay=new w,sy=new Le,uc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new za(1,10,null),this._boxMesh=new tt(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:l=ay}=a,o=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,p=o.autoClearColor,d=o.autoClearDepth,f=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(sy));let g=new za(n,r,h);return g.position.copy(l),g.update(o,e),o.autoClear=u,o.autoClearColor=p,o.autoClearDepth=d,o.autoClearStencil=f,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,ku(e))}_fromTexture(e,t){e.mapping===co||e.mapping===ja?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ym(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ym(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===co||e.mapping===ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oy(),this._integrationMaterial=ly());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let l=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=o,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cy());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function ym(i,e,t){return new mo(i,{minFilter:Kn,generateMipmaps:e,type:pi,colorSpace:mn,depthBuffer:t})}function go(i,e,t){return new sn({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:qt,blending:Or,depthTest:!1,depthWrite:!1})}function oy(){return go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function ly(){return go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function cy(){return go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Mm(){return go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sm(){return go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hy(i){let e=new WeakMap,t=new WeakMap,n=null;function r(l,o){return o===$l?l.mapping=co:o===Zl&&(l.mapping=ja),l}function a(l){let o=l.target;o.removeEventListener("dispose",a);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(l){let o=l.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}return{get:function(l,o=!1){return l==null?null:o?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===$l||h===Zl,p=h===co||h===ja;if(u||p){let d=t.get(c),f=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new uc(i)),d=u?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{let _=c.image;return u&&_&&_.height>0||p&&_&&(function(g){let m=0,v=6;for(let b=0;b<v;b++)g[b]!==void 0&&m++;return m===v})(_)?(n===null&&(n=new uc(i)),d=u?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",s),d.texture):null}}}return c})(l):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===$l||h===Zl){if(e.has(c))return r(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new mo(u.height);return p.fromEquirectangularTexture(i,c),e.set(c,p),c.addEventListener("dispose",a),r(p.texture,c.mapping)}return null}}}return c})(l)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function uy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&wr("WebGLRenderer: "+n+" extension not supported."),r}}}function dy(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(h=>delete r[h]);function l(h){o(h.target)}function o(h){h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",l),delete r[h.id],s.unregister(h);let u=a.get(h);u&&(e.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,p=h.attributes.position,d=0;if(p===void 0)return;let f=u!==null?u.array.length:p.array.length/3-1,_=new(p.count>=65535?Ns:Ds)(6*Math.ceil(f/3),1),g=_.array;if(u!==null){let v=u.array;d=u.version;for(let b=0,x=0;b<f;b+=3){let y=v[b+0],M=v[b+1],S=v[b+2];g[x++]=y,g[x++]=M,g[x++]=M,g[x++]=S,g[x++]=S,g[x++]=y}}else{d=p.version;for(let v=0,b=0;v<f;v+=3){let x=v+0,y=v+1,M=v+2;g[b++]=x,g[b++]=y,g[b++]=y,g[b++]=M,g[b++]=M,g[b++]=x}}_.version=d;let m=a.get(h);m&&e.remove(m),a.set(h,_)}return{get:function(h,u){return r[u.id]!==void 0||(u.addEventListener("dispose",l),r[u.id]=new WeakRef(u),s.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=a.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return a.get(h)},dispose:function(){for(let h in r){let u=r[h].deref();u!==void 0&&o(u)}}}}function py(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,l){i.drawElements(n,l,r,s*a),t.update(l,n,1)},this.renderInstances=function(s,l,o){o!==0&&(i.drawElementsInstanced(n,l,r,s*a,o),t.update(l,n,o))},this.renderMultiDraw=function(s,l,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,s,0,o);let c=0;for(let h=0;h<o;h++)c+=l[h];t.update(c,n,1)}}function fy(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:ke("WebGLInfo: Unknown draw mode:",n)}}}}function my(i,e,t){let n=new WeakMap,r=new lt;return{update:function(a,s,l){let o=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let p=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],v=0;p===!0&&(v=1),d===!0&&(v=2),f===!0&&(v=3);let b=s.attributes.position.count*v,x=1;b>e.maxTextureSize&&(x=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*x*4*h),M=new Ls(y,b,x,h);M.type=zi,M.needsUpdate=!0;let S=4*v;for(let C=0;C<h;C++){let I=_[C],R=g[C],z=m[C],D=b*x*4*C;for(let O=0;O<I.count;O++){let G=O*S;p===!0&&(r.fromBufferAttribute(I,O),y[D+G+0]=r.x,y[D+G+1]=r.y,y[D+G+2]=r.z,y[D+G+3]=0),d===!0&&(r.fromBufferAttribute(R,O),y[D+G+4]=r.x,y[D+G+5]=r.y,y[D+G+6]=r.z,y[D+G+7]=0),f===!0&&(r.fromBufferAttribute(z,O),y[D+G+8]=r.x,y[D+G+9]=r.y,y[D+G+10]=r.z,y[D+G+11]=z.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new se(b,x)},n.set(s,u),s.addEventListener("dispose",function C(){M.dispose(),n.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let f=0;f<o.length;f++)p+=o[f];let d=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function gy(i,e,t,n,r){let a=new WeakMap;function s(l){let o=l.target;o.removeEventListener("dispose",s),n.releaseStatesOfObject(o),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(l){let o=r.render.frame,c=l.geometry,h=e.get(l,c);if(a.get(h)!==o&&(e.update(h),a.set(h,o)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==o&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,o))),l.isSkinnedMesh){let u=l.skeleton;a.get(u)!==o&&(u.update(),a.set(u,o))}return h},dispose:function(){a=new WeakMap}}}var _y={[zh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function vy(i,e,t,n,r,a){let s=new Mn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new at;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let u=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new tt(h,u),d=new Nr(-1,1,1,-1,0,1),f,_=null,g=null,m=!1,v=null,b=[],x=!1;this.setSize=function(y,M){s.setSize(y,M),l!==null&&l.setSize(y,M),o!==null&&o.setSize(y,M);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(y,M)}},this.setEffects=function(y){b=y,x=b.length>0&&b[0].isRenderPass===!0;let M=s.width,S=s.height;b.length>0&&l===null&&(l=new Mn(M,S,{type:pi,depthBuffer:!1,stencilBuffer:!1}),o=new Mn(M,S,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&b.some(I=>I.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new Fi(M,S),a===!0&&(c.format=lr,c.type=Ur)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let I=0;I<b.length;I++){let R=b[I];R.setSize&&R.setSize(M,S),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,M){if(m||y.toneMapping===di&&b.length===0)return!1;if(v=M,M!==null){let S=M.width,C=M.height;s.width===S&&s.height===C||this.setSize(S,C)}return x===!1&&y.setRenderTarget(s),f=y.toneMapping,y.toneMapping=di,!0},this.hasRenderPass=function(){return x},this.end=function(y,M){y.toneMapping=f,m=!0;let S=s,C=l;for(let I=0;I<b.length;I++){let R=b[I];R.enabled!==!1&&(R.render(y,C,S,M),R.needsSwap!==!1&&(S=C,C=C===l?o:l))}if(_!==y.outputColorSpace||g!==y.toneMapping){_=y.outputColorSpace,g=y.toneMapping,u.defines={},Je.getTransfer(_)===dt&&(u.defines.SRGB_TRANSFER="");let I=_y[g];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(v),y.render(p,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}var Vm=new Ft,jm=new Fi(1,1),Wm=new Hs(1),qm=new Ls,Xm=new ml,Km=new Gs,Em=[],Tm=[],wm=new Float32Array(16),Am=new Float32Array(9),Rm=new Float32Array(4);function $a(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Em[r];if(a===void 0&&(a=new Float32Array(r),Em[r]=a),e!==0){n.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,i[s].toArray(a,l)}return a}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pc(i,e){let t=Tm[e];t===void 0&&(t=new Int32Array(e),Tm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Rm.set(n),i.uniformMatrix2fv(this.addr,!1,Rm),Bt(t,n)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;Am.set(n),i.uniformMatrix3fv(this.addr,!1,Am),Bt(t,n)}}function Ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ut(t,n))return;wm.set(n),i.uniformMatrix4fv(this.addr,!1,wm),Bt(t,n)}}function wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ly(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function fc(i){return i.version===0&&(i.compareFunction=Ou,i.needsUpdate=!0),i}function Ny(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?fc(jm):Vm,t.setTexture2D(e||a,r)}function Oy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Xm,r)}function Fy(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?fc(Wm):Km,t.setTextureCube(e||a,r)}function Uy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||qm,r)}function By(i){switch(i){case 5126:return by;case 35664:return xy;case 35665:return yy;case 35666:return My;case 35674:return Sy;case 35675:return Ey;case 35676:return Ty;case 5124:case 35670:return wy;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Ly;case 36295:return Iy;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Uy}}function ky(i,e){i.uniform1fv(this.addr,e)}function zy(i,e){let t=$a(e,this.size,2);i.uniform2fv(this.addr,t)}function Gy(i,e){let t=$a(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=$a(e,this.size,4);i.uniform4fv(this.addr,t)}function Vy(i,e){let t=$a(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jy(i,e){let t=$a(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wy(i,e){let t=$a(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qy(i,e){i.uniform1iv(this.addr,e)}function Xy(i,e){i.uniform2iv(this.addr,e)}function Ky(i,e){i.uniform3iv(this.addr,e)}function Yy(i,e){i.uniform4iv(this.addr,e)}function Jy(i,e){i.uniform1uiv(this.addr,e)}function $y(i,e){i.uniform2uiv(this.addr,e)}function Zy(i,e){i.uniform3uiv(this.addr,e)}function Qy(i,e){i.uniform4uiv(this.addr,e)}function e1(i,e,t){let n=this.cache,r=e.length,a=pc(t,r),s;Ut(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?fc(jm):Vm;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||s,a[l])}function t1(i,e,t){let n=this.cache,r=e.length,a=pc(t,r);Ut(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Xm,a[s])}function n1(i,e,t){let n=this.cache,r=e.length,a=pc(t,r),s;Ut(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?fc(Wm):Km;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||s,a[l])}function i1(i,e,t){let n=this.cache,r=e.length,a=pc(t,r);Ut(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||qm,a[s])}function r1(i){switch(i){case 5126:return ky;case 35664:return zy;case 35665:return Gy;case 35666:return Hy;case 35674:return Vy;case 35675:return jy;case 35676:return Wy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return Ky;case 35669:case 35673:return Yy;case 5125:return Jy;case 36294:return $y;case 36295:return Zy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=By(t.type)}},ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r1(t.type)}},td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;function Cm(i,e){i.seq.push(e),i.map[e.id]=e}function a1(i,e,t){let n=i.name,r=n.length;for($u.lastIndex=0;;){let a=$u.exec(n),s=$u.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l|=0),c===void 0||c==="["&&s+2===r){Cm(t,c===void 0?new Qu(l,i,e):new ed(l,i,e));break}{let h=t.map[l];h===void 0&&(h=new td(l),Cm(t,h)),t=h}}}var Ja=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let l=e.getActiveUniform(t,s);a1(l,e.getUniformLocation(t,l.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Pm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var s1=0;function o1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let l=s+1;n.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return n.join(`
`)}var Lm=new Ge;function l1(i){Je._getMatrix(Lm,Je.workingColorSpace,i);let e=`mat3( ${Lm.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Iu:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Im(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+o1(i.getShaderSource(e),s)}return r}function c1(i,e){let t=l1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h1={[zh]:"Linear",[Gh]:"Reinhard",[Hh]:"Cineon",[Vh]:"ACESFilmic",[Wh]:"AgX",[qh]:"Neutral",[jh]:"Custom"};function u1(i,e){let t=h1[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new w;function d1(){return Je.getLuminanceCoefficients(hc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${hc.x.toFixed(4)}, ${hc.y.toFixed(4)}, ${hc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function f1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:l}}return t}function fo(i){return i!==""}function Dm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(i){return i.replace(g1,_1)}function _1(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nd(t)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(i){return i.replace(v1,b1)}function b1(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Fm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var x1={[oo]:"SHADOWMAP_TYPE_PCF",[Ha]:"SHADOWMAP_TYPE_VSM"};function y1(i){return x1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M1={[ja]:"ENVMAP_MODE_REFRACTION"};function S1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E1={[qf]:"ENVMAP_BLENDING_MULTIPLY",[Xf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function T1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E1[i.combine]||"ENVMAP_BLENDING_NONE"}function w1(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,o=y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S1(t),u=T1(t),p=p1(t),d=f1(a),f=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(fo).join(`
`),g.length>0&&(g+=`
`)):(_=[Fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),g=[Fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?Ke.tonemapping_pars_fragment:"",t.toneMapping!==di?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),d1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),s=nd(s),s=Dm(s,t),s=Nm(s,t),l=nd(l),l=Dm(l,t),l=Nm(l,t),s=Om(s),l=Om(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+s,b=m+g+l,x=Pm(r,r.VERTEX_SHADER,v),y=Pm(r,r.FRAGMENT_SHADER,b);function M(R){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(f)||"",D=r.getShaderInfoLog(x)||"",O=r.getShaderInfoLog(y)||"",G=z.trim(),q=D.trim(),W=O.trim(),F=!0,j=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,f,x,y);else{let ne=Im(r,x,"vertex"),le=Im(r,y,"fragment");ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+ne+`
`+le)}else G!==""?Ie("WebGLProgram: Program Info Log:",G):q!==""&&W!==""||(j=!1);j&&(R.diagnostics={runnable:F,programLog:G,vertexShader:{log:q,prefix:_},fragmentShader:{log:W,prefix:g}})}r.deleteShader(x),r.deleteShader(y),S=new Ja(r,f),C=m1(r,f)}let S,C;r.attachShader(f,x),r.attachShader(f,y),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f),this.getUniforms=function(){return S===void 0&&M(this),S},this.getAttributes=function(){return C===void 0&&M(this),C};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(f,37297)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=x,this.fragmentShader=y,this}var A1=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rd(e),t.set(e,n)),n}},rd=class{constructor(e){this.id=A1++,this.code=e,this.usedTimes=0}};function R1(i){return i===Br||i===ac||i===sc}function C1(i,e,t,n,r,a){let s=new Ma,l=new id,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(f){return o.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,_,g,m,v,b){let x=m.fog,y=v.geometry,M=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?m.environment:null,S=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,C=e.get(f.envMap||M,S),I=p[f.type],R=n.precision;f.precision!==null&&(R=n.getMaxPrecision(f.precision),R!==f.precision&&Ie("WebGLProgram.getParameters:",f.precision,"not supported, using",R,"instead."));let z=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,D=z!==void 0?z.length:0,O,G,q,W,F=0;if(y.morphAttributes.position!==void 0&&(F=1),y.morphAttributes.normal!==void 0&&(F=2),y.morphAttributes.color!==void 0&&(F=3),I){let ht=mi[I];O=ht.vertexShader,G=ht.fragmentShader}else{O=f.vertexShader,G=f.fragmentShader;let ht=l.getVertexShaderStage(f),Pt=l.getFragmentShaderStage(f);l.update(f,ht,Pt),q=ht.id,W=Pt.id}let j=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),le=v.isInstancedMesh===!0,me=v.isBatchedMesh===!0,K=!!f.map,H=!!f.matcap,Y=!!C,ie=Y&&C.isPMREMTexture===!0,de=!!f.aoMap,ce=!!f.lightMap,fe=!!f.bumpMap&&f.wireframe===!1,Ee=!!f.normalMap,ve=!!f.displacementMap,Z=!!f.emissiveMap,he=!!f.metalnessMap,P=!!f.roughnessMap,J=f.anisotropy>0,T=f.clearcoat>0,E=f.diffuseRoughness>0,L=f.dispersion>0,V=f.retroreflectivity>0,U=f.iridescence>0,X=f.sheen>0,te=f.transmission>0,N=J&&!!f.anisotropyMap,re=T&&!!f.clearcoatMap,ge=T&&!!f.clearcoatNormalMap,ye=T&&!!f.clearcoatRoughnessMap,oe=E&&!!f.diffuseRoughnessMap,He=U&&!!f.iridescenceMap,Se=U&&!!f.iridescenceThicknessMap,we=X&&!!f.sheenColorMap,nt=X&&!!f.sheenRoughnessMap,De=!!f.specularMap,be=!!f.specularColorMap,Oe=!!f.specularIntensityMap,We=te&&!!f.transmissionMap,_t=te&&!!f.thicknessMap,st=!!f.gradientMap,mt=!!f.alphaMap,gt=f.alphaTest>0,Re=!!f.alphaHash,Ye=!!f.extensions,Q=di;f.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(Q=i.toneMapping));let xe=ie?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,je={shaderID:I,shaderType:f.type,shaderName:f.name,vertexShader:O,fragmentShader:G,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:W,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:R,batching:me,batchingColor:me&&v._colorsTexture!==null,instancing:le,instancingColor:le&&v.instanceColor!==null,instancingMorph:le&&v.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:K,matcap:H,envMap:Y,envMapMode:Y&&C.mapping,envMapPMREM:ie,envMapMaxLod:ie?xe.length-1:null,envMapSize:ie?xe[0].width:null,aoMap:de,lightMap:ce,bumpMap:fe,normalMap:Ee,displacementMap:ve,emissiveMap:Z,normalMapObjectSpace:Ee&&f.normalMapType===nm,normalMapTangentSpace:Ee&&f.normalMapType===Lu,packedNormalMap:Ee&&f.normalMapType===Lu&&R1(f.normalMap.format),metalnessMap:he,roughnessMap:P,anisotropy:J,anisotropyMap:N,clearcoat:T,clearcoatMap:re,clearcoatNormalMap:ge,clearcoatRoughnessMap:ye,diffuseRoughness:E,diffuseRoughnessMap:oe,dispersion:L,retroreflection:V,iridescence:U,iridescenceMap:He,iridescenceThicknessMap:Se,sheen:X,sheenColorMap:we,sheenRoughnessMap:nt,specularMap:De,specularColorMap:be,specularIntensityMap:Oe,transmission:te,transmissionMap:We,thicknessMap:_t,gradientMap:st,opaque:f.transparent===!1&&f.blending===lo&&f.alphaToCoverage===!1,alphaMap:mt,alphaTest:gt,alphaHash:Re,combine:f.combine,mapUv:K&&d(f.map.channel),aoMapUv:de&&d(f.aoMap.channel),lightMapUv:ce&&d(f.lightMap.channel),bumpMapUv:fe&&d(f.bumpMap.channel),normalMapUv:Ee&&d(f.normalMap.channel),displacementMapUv:ve&&d(f.displacementMap.channel),emissiveMapUv:Z&&d(f.emissiveMap.channel),metalnessMapUv:he&&d(f.metalnessMap.channel),roughnessMapUv:P&&d(f.roughnessMap.channel),anisotropyMapUv:N&&d(f.anisotropyMap.channel),clearcoatMapUv:re&&d(f.clearcoatMap.channel),clearcoatNormalMapUv:ge&&d(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&d(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(f.diffuseRoughnessMap.channel),iridescenceMapUv:He&&d(f.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(f.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(f.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(f.sheenRoughnessMap.channel),specularMapUv:De&&d(f.specularMap.channel),specularColorMapUv:be&&d(f.specularColorMap.channel),specularIntensityMapUv:Oe&&d(f.specularIntensityMap.channel),transmissionMapUv:We&&d(f.transmissionMap.channel),thicknessMapUv:_t&&d(f.thicknessMap.channel),alphaMapUv:mt&&d(f.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(Ee||J),vertexNormals:!!y.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!y.attributes.uv&&(K||mt),fog:!!x,useFog:f.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||y.attributes.normal===void 0&&Ee===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:F,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:b.filter(ht=>ht.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:K&&f.map.isVideoTexture===!0&&Je.getTransfer(f.map.colorSpace)===dt,decodeVideoTextureEmissive:Z&&f.emissiveMap.isVideoTexture===!0&&Je.getTransfer(f.emissiveMap.colorSpace)===dt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===ln,flipSided:f.side===qt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ye&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&f.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return je.vertexUv1s=o.has(1),je.vertexUv2s=o.has(2),je.vertexUv3s=o.has(3),o.clear(),je},getProgramCacheKey:function(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)_.push(g),_.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(_,f),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(_,f),_.push(i.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()},getUniforms:function(f){let _=p[f.type],g;if(_){let m=mi[_];g=vm.clone(m.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,_){let g=h.get(_);return g!==void 0?++g.usedTimes:(g=new w1(i,_,f,r),c.push(g),h.set(_,g)),g},releaseProgram:function(f){if(--f.usedTimes===0){let _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function P1(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function L1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Um(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bm(){let i=[],e=0,t=[],n=[],r=[];function a(l){let o=0;return l.isInstancedMesh&&(o+=2),l.isSkinnedMesh&&(o+=1),o}function s(l,o,c,h,u,p){let d=i[e];return d===void 0?(d={id:l.id,object:l,geometry:o,material:c,materialVariant:a(l),groupOrder:h,renderOrder:l.renderOrder,z:u,group:p},i[e]=d):(d.id=l.id,d.object=l,d.geometry=o,d.material=c,d.materialVariant=a(l),d.groupOrder=h,d.renderOrder=l.renderOrder,d.z=u,d.group=p),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(l,o,c,h,u,p,d){d.reversedDepth===!0&&(u=-u);let f=s(l,o,c,h,u,p);c.transmission>0?n.push(f):c.transparent===!0?r.push(f):t.push(f)},unshift:function(l,o,c,h,u,p){let d=s(l,o,c,h,u,p);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let l=e,o=i.length;l<o;l++){let c=i[l];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(l,o){t.length>1&&t.sort(l||L1),n.length>1&&n.sort(o||Um),r.length>1&&r.sort(o||Um)}}}function I1(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Bm,i.set(e,[r])):t>=n.length?(r=new Bm,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Le};break;case"SpotLight":t={position:new w,direction:new w,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function N1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var O1=0;function F1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function U1(i){let e=new D1,t=N1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let r=new w,a=new Fe,s=new Fe;return{setup:function(l){let o=0,c=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,p=0,d=0,f=0,_=0,g=0,m=0,v=0,b=0,x=0,y=0,M=0,S=0,C=0;l.sort(F1);for(let R=0,z=l.length;R<z;R++){let D=l[R],O=D.color,G=D.intensity,q=D.distance,W=null;if(D.shadow&&D.shadow.map&&(W=D.shadow.map.texture.format===Br?D.shadow.map.texture:D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)o+=O.r*G,c+=O.g*G,h+=O.b*G;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],G);C++}else if(D.isSunLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ne=t.get(D);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=W;let le=j.getViewportCount();for(let me=0;me<le;me++)n.sunShadowMatrix[d+me]=j.getMatrix(me),n.sunShadowCascade[d+me]=j._cascadeData[me];d+=le,p++}n.sun[u]=F,u++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ne=t.get(D);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,n.directionalShadow[f]=ne,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=D.shadow.matrix,b++}n.directional[f]=F,f++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(O).multiplyScalar(G),F.distance=q,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[g]=F;let j=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,j.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[g]=j.matrix,D.castShadow){let ne=t.get(D);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,n.spotShadow[g]=ne,n.spotShadowMap[g]=W,y++}g++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(O).multiplyScalar(G),F.halfWidth.set(.5*D.width,0,0),F.halfHeight.set(0,.5*D.height,0),n.rectArea[m]=F,m++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let j=D.shadow,ne=t.get(D);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,ne.shadowCameraNear=j.camera.near,ne.shadowCameraFar=j.camera.far,n.pointShadow[_]=ne,n.pointShadowMap[_]=W,n.pointShadowMatrix[_]=D.shadow.matrix,x++}n.point[_]=F,_++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(G),F.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[v]=F,v++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=c,n.ambient[2]=h;let I=n.hash;I.sunLength===u&&I.directionalLength===f&&I.pointLength===_&&I.spotLength===g&&I.rectAreaLength===m&&I.hemiLength===v&&I.numSunShadows===p&&I.numDirectionalShadows===b&&I.numPointShadows===x&&I.numSpotShadows===y&&I.numSpotMaps===M&&I.numLightProbes===C||(n.sun.length=u,n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,I.sunLength=u,I.directionalLength=f,I.pointLength=_,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=x,I.numSpotShadows=y,I.numSpotMaps=M,I.numLightProbes=C,n.version=O1++)},setupView:function(l,o){let c=0,h=0,u=0,p=0,d=0,f=0,_=o.matrixWorldInverse;for(let g=0,m=l.length;g<m;g++){let v=l[g];if(v.isSunLight){let b=n.sun[c];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),c++}else if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),h++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let b=n.rectArea[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),s.identity(),a.copy(v.matrixWorld),a.premultiply(_),s.extractRotation(a),b.halfWidth.set(.5*v.width,0,0),b.halfHeight.set(0,.5*v.height,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),d++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),f++}}},state:n}}function km(i){let e=new U1(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,l)=>s.priority-l.priority||s.id-l.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function B1(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new km(i),e.set(t,[a])):n>=r.length?(a=new km(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`,G1=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],H1=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],zm=new Fe,po=new w,Zu=new w;function V1(i,e,t){let n=new Oi,r=new se,a=new se,s=new lt,l=new kl,o=new zl,c={},h=t.maxTextureSize,u={[sr]:qt,[qt]:sr,[ln]:ln},p=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:k1,fragmentShader:z1}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new at;f.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;function v(M,S){let C=e.update(_);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Mn(r.x,r.y,{format:Br,type:pi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,C,p,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,C,d,_,null)}function b(M,S,C,I){let R=null,z=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)R=z;else if(R=C.isPointLight===!0?o:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=R.uuid,O=S.uuid,G=c[D];G===void 0&&(G={},c[D]=G);let q=G[O];q===void 0&&(q=R.clone(),G[O]=q,S.addEventListener("dispose",y)),R=q}return R.visible=S.visible,R.wireframe=S.wireframe,R.side=I===Ha?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=C),R}function x(M,S,C,I,R,z){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&z===Ha)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let O=e.update(M),G=M.material;if(Array.isArray(G)){let q=O.groups;for(let W=0,F=q.length;W<F;W++){let j=q[W],ne=G[j.materialIndex];if(ne&&ne.visible){let le=b(M,ne,I,z);M.onBeforeShadow(i,M,S,C,O,le,j),i.renderBufferDirect(C,null,O,le,M,j),M.onAfterShadow(i,M,S,C,O,le,j)}}}else if(G.visible){let q=b(M,G,I,z);M.onBeforeShadow(i,M,S,C,O,q,null),i.renderBufferDirect(C,null,O,q,M,null),M.onAfterShadow(i,M,S,C,O,q,null)}}let D=M.children;for(let O=0,G=D.length;O<G;O++)x(D[O],S,C,I,R,z)}function y(M){M.target.removeEventListener("dispose",y);for(let S in c){let C=c[S],I=M.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}this.render=function(M,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Tf&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Or),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=m!==this.type;O&&S.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=M.length;G<q;G++){let W=M[G],F=W.shadow;if(F===void 0){Ie("WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let j=F.getFrameExtents();r.multiply(j),a.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/j.x),r.x=a.x*j.x,F.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/j.y),r.y=a.y*j.y,F.mapSize.y=a.y));let ne=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=ne,F.map===null||O===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ha){if(W.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Mn(r.x,r.y,{format:Br,type:pi,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),F.map.texture.name=W.name+".shadowMap",F.map.depthTexture=new Fi(r.x,r.y,zi),F.map.depthTexture.name=W.name+".shadowMapDepth",F.map.depthTexture.format=Ka,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Xn,F.map.depthTexture.magFilter=Xn}else W.isPointLight?(F.map=new mo(r.x),F.map.depthTexture=new Hs(r.x,or)):(F.map=new Mn(r.x,r.y),F.map.depthTexture=new Fi(r.x,r.y,or)),F.map.depthTexture.name=W.name+".shadowMap",F.map.depthTexture.format=Ka,this.type===oo?(F.map.depthTexture.compareFunction=ne?Nu:Du,F.map.depthTexture.minFilter=Jt,F.map.depthTexture.magFilter=Jt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Xn,F.map.depthTexture.magFilter=Xn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget===!0||F.map.width===r.x&&F.map.height===r.y||F.map.setSize(r.x,r.y);let le=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();W.isPointLight!==!0&&F.updateMatrices(W,C);let me=4294967294&F.camera.layers.mask?F.camera.layers:C.layers;for(let K=0;K<le;K++){let H=F.getCamera(K);if(W.isPointLight){let Y=F.camera,ie=F.matrix,de=W.distance||Y.far;de!==Y.far&&(Y.far=de,Y.updateProjectionMatrix()),po.setFromMatrixPosition(W.matrixWorld),Y.position.copy(po),Zu.copy(Y.position),Zu.add(G1[K]),Y.up.copy(H1[K]),Y.lookAt(Zu),Y.updateMatrixWorld(),ie.makeTranslation(-po.x,-po.y,-po.z),zm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(zm,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,K),i.clear();else{K===0&&(i.setRenderTarget(F.map),i.clear());let Y=F.getViewport(K);s.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),D.viewport(s)}n=F.getFrustum(K),x(S,C,H,W,me,this.type)}F.isPointLightShadow!==!0&&this.type===Ha&&v(F,C),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,z)}}function j1(i,e){let t=new function(){let P=!1,J=new lt,T=null,E=new lt(0,0,0,0);return{setMask:function(L){T===L||P||(i.colorMask(L,L,L,L),T=L)},setLocked:function(L){P=L},setClear:function(L,V,U,X,te){te===!0&&(L*=X,V*=X,U*=X),J.set(L,V,U,X),E.equals(J)===!1&&(i.clearColor(L,V,U,X),E.copy(J))},reset:function(){P=!1,T=null,E.set(-1,0,0,0)}}},n=new function(){let P=!1,J=!1,T=null,E=null,L=null;return{setReversed:function(V){if(J!==V){let U=e.get("EXT_clip_control");V?U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT):U.clipControlEXT(U.LOWER_LEFT_EXT,U.NEGATIVE_ONE_TO_ONE_EXT),J=V;let X=L;L=null,this.setClear(X)}},getReversed:function(){return J},setTest:function(V){V?ie(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(V){T===V||P||(i.depthMask(V),T=V)},setFunc:function(V){if(J&&(V=um[V]),E!==V){switch(V){case Dh:i.depthFunc(i.NEVER);break;case Nh:i.depthFunc(i.ALWAYS);break;case Oh:i.depthFunc(i.LESS);break;case Jl:i.depthFunc(i.LEQUAL);break;case Fh:i.depthFunc(i.EQUAL);break;case Uh:i.depthFunc(i.GEQUAL);break;case Bh:i.depthFunc(i.GREATER);break;case kh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=V}},setLocked:function(V){P=V},setClear:function(V){L!==V&&(L=V,J&&(V=1-V),i.clearDepth(V))},reset:function(){P=!1,T=null,E=null,L=null,J=!1}}},r=new function(){let P=!1,J=null,T=null,E=null,L=null,V=null,U=null,X=null,te=null;return{setTest:function(N){P||(N?ie(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(N){J===N||P||(i.stencilMask(N),J=N)},setFunc:function(N,re,ge){T===N&&E===re&&L===ge||(i.stencilFunc(N,re,ge),T=N,E=re,L=ge)},setOp:function(N,re,ge){V===N&&U===re&&X===ge||(i.stencilOp(N,re,ge),V=N,U=re,X=ge)},setLocked:function(N){P=N},setClear:function(N){te!==N&&(i.clearStencil(N),te=N)},reset:function(){P=!1,J=null,T=null,E=null,L=null,V=null,U=null,X=null,te=null}}},a={},s=new WeakMap,l={},o={},c={},h=new WeakMap,u=[],p=null,d=!1,f=null,_=null,g=null,m=null,v=null,b=null,x=null,y=new Le(0,0,0),M=0,S=!1,C=null,I=null,R=null,z=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=q>=2);let F=null,j={},ne=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),me=new lt().fromArray(ne),K=new lt().fromArray(le);function H(P,J,T,E){let L=new Uint8Array(4),V=i.createTexture();i.bindTexture(P,V),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let U=0;U<T;U++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(J+U,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return V}let Y={};function ie(P){l[P]!==!0&&(i.enable(P),l[P]=!0)}function de(P){l[P]!==!1&&(i.disable(P),l[P]=!1)}Y[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ie(i.DEPTH_TEST),n.setFunc(Jl),ve(!1),Z(Ph),ie(i.CULL_FACE),Ee(Or);let ce={[Va]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};ce[Cf]=i.MIN,ce[Pf]=i.MAX;let fe={[Lf]:i.ZERO,[If]:i.ONE,[Df]:i.SRC_COLOR,[Of]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[Ff]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[jf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(P,J,T,E,L,V,U,X,te,N){if(P!==Or){if(d===!1&&(ie(i.BLEND),d=!0),P===wf)L=L||J,V=V||T,U=U||E,J===_&&L===v||(i.blendEquationSeparate(ce[J],ce[L]),_=J,v=L),T===g&&E===m&&V===b&&U===x||(i.blendFuncSeparate(fe[T],fe[E],fe[V],fe[U]),g=T,m=E,b=V,x=U),X.equals(y)!==!1&&te===M||(i.blendColor(X.r,X.g,X.b,te),y.copy(X),M=te),f=P,S=!1;else if(P!==f||N!==S){if(_===Va&&v===Va||(i.blendEquation(i.FUNC_ADD),_=Va,v=Va),N)switch(P){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",P)}else switch(P){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",P)}g=null,m=null,b=null,x=null,y.set(0,0,0),M=0,f=P,S=N}}else d===!0&&(de(i.BLEND),d=!1)}function ve(P){C!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),C=P)}function Z(P){P!==Sf?(ie(i.CULL_FACE),P!==I&&(P===Ph?i.cullFace(i.BACK):P===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),I=P}function he(P,J,T){P?(ie(i.POLYGON_OFFSET_FILL),z===J&&D===T||(z=J,D=T,n.getReversed()&&(J=-J,T=-T),i.polygonOffset(J,T))):de(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ie,disable:de,bindFramebuffer:function(P,J){return c[P]!==J&&(i.bindFramebuffer(P,J),c[P]=J,P===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=J),P===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=J),!0)},drawBuffers:function(P,J){let T=u,E=!1;if(P){T=h.get(J),T===void 0&&(T=[],h.set(J,T));let L=P.textures;if(T.length!==L.length||T[0]!==i.COLOR_ATTACHMENT0){for(let V=0,U=L.length;V<U;V++)T[V]=i.COLOR_ATTACHMENT0+V;T.length=L.length,E=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,E=!0);E&&i.drawBuffers(T)},useProgram:function(P){return p!==P&&(i.useProgram(P),p=P,!0)},setBlending:Ee,setMaterial:function(P,J){P.side===ln?de(i.CULL_FACE):ie(i.CULL_FACE);let T=P.side===qt;J&&(T=!T),ve(T),P.blending===lo&&P.transparent===!1?Ee(Or):Ee(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),n.setFunc(P.depthFunc),n.setTest(P.depthTest),n.setMask(P.depthWrite),t.setMask(P.colorWrite);let E=P.stencilWrite;r.setTest(E),E&&(r.setMask(P.stencilWriteMask),r.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),r.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),he(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ve,setCullFace:Z,setLineWidth:function(P){P!==R&&(G&&i.lineWidth(P),R=P)},setPolygonOffset:he,setScissorTest:function(P){P?ie(i.SCISSOR_TEST):de(i.SCISSOR_TEST)},activeTexture:function(P){P===void 0&&(P=i.TEXTURE0+O-1),F!==P&&(i.activeTexture(P),F=P)},bindTexture:function(P,J,T){T===void 0&&(T=F===null?i.TEXTURE0+O-1:F);let E=j[T];E===void 0&&(E={type:void 0,texture:void 0},j[T]=E),E.type===P&&E.texture===J||(F!==T&&(i.activeTexture(T),F=T),i.bindTexture(P,J||Y[P]),E.type=P,E.texture=J)},unbindTexture:function(){let P=j[F];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(P){ke("WebGLState:",P)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(P){ke("WebGLState:",P)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(P){ke("WebGLState:",P)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(P){ke("WebGLState:",P)}},pixelStorei:function(P,J){o[P]!==J&&(i.pixelStorei(P,J),o[P]=J)},getParameter:function(P){return o[P]!==void 0?o[P]:i.getParameter(P)},updateUBOMapping:function(P,J){let T=s.get(J);T===void 0&&(T=new WeakMap,s.set(J,T));let E=T.get(P);E===void 0&&(E=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,E,E),T.set(P,E))},uniformBlockBinding:function(P,J,T){let E=s.get(J).get(P);a[E]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(P){ke("WebGLState:",P)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(P){ke("WebGLState:",P)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(P){ke("WebGLState:",P)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(P){ke("WebGLState:",P)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ke("WebGLState:",P)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ke("WebGLState:",P)}},scissor:function(P){me.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),me.copy(P))},viewport:function(P){K.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),K.copy(P))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},o={},F=null,j={},c={},a={},h=new WeakMap,u=[],p=null,d=!1,f=null,_=null,g=null,m=null,v=null,b=null,x=null,y=new Le(0,0,0),M=0,S=!1,C=null,I=null,R=null,z=null,D=null,me.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function W1(i,e,t,n,r,a,s){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u=new Set,p,d=new WeakMap,f=new Set,_=new FinalizationRegistry(T=>f.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):ba("canvas")}function v(T,E,L){let V=1,U=J(T);if((U.width>L||U.height>L)&&(V=L/Math.max(U.width,U.height)),V<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(V*U.width),te=Math.floor(V*U.height);p===void 0&&(p=m(X,te));let N=E?m(X,te):p;return N.width=X,N.height=te,N.getContext("2d").drawImage(T,0,0,X,te),Ie("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+X+"x"+te+")."),N}return"data"in T&&Ie("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),T}return T}function b(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,E,L,V,U,X=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te;V&&(te=e.get("EXT_texture_norm16"),te||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=E;if(E===i.RED&&(L===i.FLOAT&&(N=i.R32F),L===i.HALF_FLOAT&&(N=i.R16F),L===i.UNSIGNED_BYTE&&(N=i.R8),L===i.UNSIGNED_SHORT&&te&&(N=te.R16_EXT),L===i.SHORT&&te&&(N=te.R16_SNORM_EXT)),E===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(N=i.R8UI),L===i.UNSIGNED_SHORT&&(N=i.R16UI),L===i.UNSIGNED_INT&&(N=i.R32UI),L===i.BYTE&&(N=i.R8I),L===i.SHORT&&(N=i.R16I),L===i.INT&&(N=i.R32I)),E===i.RG&&(L===i.FLOAT&&(N=i.RG32F),L===i.HALF_FLOAT&&(N=i.RG16F),L===i.UNSIGNED_BYTE&&(N=i.RG8),L===i.UNSIGNED_SHORT&&te&&(N=te.RG16_EXT),L===i.SHORT&&te&&(N=te.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(N=i.RG8UI),L===i.UNSIGNED_SHORT&&(N=i.RG16UI),L===i.UNSIGNED_INT&&(N=i.RG32UI),L===i.BYTE&&(N=i.RG8I),L===i.SHORT&&(N=i.RG16I),L===i.INT&&(N=i.RG32I)),E===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(N=i.RGB8UI),L===i.UNSIGNED_SHORT&&(N=i.RGB16UI),L===i.UNSIGNED_INT&&(N=i.RGB32UI),L===i.BYTE&&(N=i.RGB8I),L===i.SHORT&&(N=i.RGB16I),L===i.INT&&(N=i.RGB32I)),E===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),L===i.UNSIGNED_INT&&(N=i.RGBA32UI),L===i.BYTE&&(N=i.RGBA8I),L===i.SHORT&&(N=i.RGBA16I),L===i.INT&&(N=i.RGBA32I)),E===i.RGB&&(L===i.UNSIGNED_SHORT&&te&&(N=te.RGB16_EXT),L===i.SHORT&&te&&(N=te.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),E===i.RGBA){let re=X?Iu:Je.getTransfer(U);L===i.FLOAT&&(N=i.RGBA32F),L===i.HALF_FLOAT&&(N=i.RGBA16F),L===i.UNSIGNED_BYTE&&(N=re===dt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&te&&(N=te.RGBA16_EXT),L===i.SHORT&&te&&(N=te.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return N!==i.R16F&&N!==i.R32F&&N!==i.RG16F&&N!==i.RG32F&&N!==i.RGBA16F&&N!==i.RGBA32F||e.get("EXT_color_buffer_float"),N}function S(T,E){let L;return T?E===null||E===or||E===Ur?L=i.DEPTH24_STENCIL8:E===zi?L=i.DEPTH32F_STENCIL8:E===ho&&(L=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===or||E===Ur?L=i.DEPTH_COMPONENT24:E===zi?L=i.DEPTH_COMPONENT32F:E===ho&&(L=i.DEPTH_COMPONENT16),L}function C(T,E){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xn&&T.minFilter!==Jt?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function I(T){let E=new WeakRef(T);n.get(T).__ref=E,f.add(E),_.register(T,E,E)}function R(T){let E=n.get(T).__ref;E!==void 0&&(f.delete(E),_.unregister(E))}function z(T){O(T.target)}function D(T){G(T.target)}function O(T){T.removeEventListener("dispose",z),R(T),(function(E){let L=n.get(E);if(L.__webglInit===void 0)return;let V=E.source,U=d.get(V);if(U){let X=U[L.__cacheKey];X.usedTimes--,X.usedTimes===0&&q(E),Object.keys(U).length===0&&d.delete(V)}n.remove(E)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function G(T){T.removeEventListener("dispose",D),R(T),(function(E){let L=n.get(E);L.__depthDisposeCallback&&L.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&O(V),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(L.__webglFramebuffer[X]))for(let te=0;te<L.__webglFramebuffer[X].length;te++)i.deleteFramebuffer(L.__webglFramebuffer[X][te]);else i.deleteFramebuffer(L.__webglFramebuffer[X]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[X])}else{if(Array.isArray(L.__webglFramebuffer))for(let X=0;X<L.__webglFramebuffer.length;X++)i.deleteFramebuffer(L.__webglFramebuffer[X]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let X=0;X<L.__webglColorRenderbuffer.length;X++)L.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[X]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let U=E.textures;for(let X=0,te=U.length;X<te;X++){let N=n.get(U[X]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),s.memory.textures--),n.remove(U[X])}n.remove(E)})(T)}function q(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let L=T.source;delete d.get(L)[E.__cacheKey],s.memory.textures--}let W=0;function F(T,E){let L=n.get(T);if(T.isVideoTexture&&(function(V){let U=s.render.frame;h.get(V)!==U&&(h.set(V,U),V.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&L.__version!==T.version){let V=T.image;if(V===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else{if(V.complete!==!1)return void ie(L,T,E);Ie("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+E)}function j(T,E){let L=n.get(T);T.version>0&&L.__version!==T.version?(function(V,U,X){if(U.image.length!==6)return;let te=H(V,U),N=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+X);let re=n.get(N);if(N.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+X);let ge=Je.getPrimaries(Je.workingColorSpace),ye=U.colorSpace===kr?null:Je.getPrimaries(U.colorSpace),oe=U.colorSpace===kr||ge===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let He=U.isCompressedTexture||U.image[0].isCompressedTexture,Se=U.image[0]&&U.image[0].isDataTexture,we=[];for(let Re=0;Re<6;Re++)we[Re]=He||Se?Se?U.image[Re].image:U.image[Re]:v(U.image[Re],!0,r.maxCubemapSize),we[Re]=P(U,we[Re]);let nt=we[0],De=a.convert(U.format,U.colorSpace),be=a.convert(U.type),Oe=M(U.internalFormat,De,be,U.normalized,U.colorSpace),We=U.isVideoTexture!==!0,_t=re.__version===void 0||te===!0,st=N.dataReady,mt,gt=C(U,nt);if(K(i.TEXTURE_CUBE_MAP,U),U.isDepthTexture){if(Oe=S(U.format===lr,U.type),_t)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,nt.width,nt.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Oe,nt.width,nt.height,0,De,be,null)}else if(He){We&&_t&&t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Oe,nt.width,nt.height);for(let Re=0;Re<6;Re++){mt=we[Re].mipmaps;for(let Ye=0;Ye<mt.length;Ye++){let Q=mt[Ye];U.format!==Gi?De!==null?We?st&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye,0,0,Q.width,Q.height,De,Q.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye,Oe,Q.width,Q.height,0,Q.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?st&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye,0,0,Q.width,Q.height,De,be,Q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye,Oe,Q.width,Q.height,0,De,be,Q.data)}}}else{if(mt=U.mipmaps,We&&_t){mt.length>0&&gt++;let Re=J(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Oe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Se){We?st&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,we[Re].width,we[Re].height,De,be,we[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Oe,we[Re].width,we[Re].height,0,De,be,we[Re].data);for(let Ye=0;Ye<mt.length;Ye++){let Q=mt[Ye].image[Re].image;We?st&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye+1,0,0,Q.width,Q.height,De,be,Q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye+1,Oe,Q.width,Q.height,0,De,be,Q.data)}}else{We?st&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,De,be,we[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Oe,De,be,we[Re]);for(let Ye=0;Ye<mt.length;Ye++){let Q=mt[Ye];We?st&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye+1,0,0,De,be,Q.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ye+1,Oe,De,be,Q.image[Re])}}}b(U)&&U.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),re.__version=N.version,U.onUpdate&&U.onUpdate(U)}V.__version=U.version})(L,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+E)}let ne={[Wa]:i.REPEAT,[qa]:i.CLAMP_TO_EDGE,[Ql]:i.MIRRORED_REPEAT},le={[Xn]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},me={[im]:i.NEVER,[Ou]:i.ALWAYS,[rm]:i.LESS,[Du]:i.LEQUAL,[am]:i.EQUAL,[Nu]:i.GEQUAL,[sm]:i.GREATER,[om]:i.NOTEQUAL};function K(T,E){if(E.type!==zi||e.has("OES_texture_float_linear")!==!1||E.magFilter!==Jt&&E.magFilter!==Xa&&E.magFilter!==Fr&&E.magFilter!==Kn&&E.minFilter!==Jt&&E.minFilter!==Xa&&E.minFilter!==Fr&&E.minFilter!==Kn||Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ne[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ne[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,ne[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,le[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xn||E.minFilter!==Fr&&E.minFilter!==Kn||E.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function H(T,E){let L=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",z),I(E));let V=E.source,U=d.get(V);U===void 0&&(U={},d.set(V,U));let X=(function(te){let N=[];return N.push(te.wrapS),N.push(te.wrapT),N.push(te.wrapR||0),N.push(te.magFilter),N.push(te.minFilter),N.push(te.anisotropy),N.push(te.internalFormat),N.push(te.format),N.push(te.type),N.push(te.generateMipmaps),N.push(te.mipmapsAutoUpdate),N.push(te.premultiplyAlpha),N.push(te.flipY),N.push(te.unpackAlignment),N.push(te.colorSpace),N.join()})(E);if(X!==T.__cacheKey){U[X]===void 0&&(U[X]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,L=!0),U[X].usedTimes++;let te=U[T.__cacheKey];te!==void 0&&(U[T.__cacheKey].usedTimes--,te.usedTimes===0&&q(E)),T.__cacheKey=X,T.__webglTexture=U[X].texture}return L}function Y(T,E,L){return Math.floor(Math.floor(T/L)/E)}function ie(T,E,L){let V=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(V=i.TEXTURE_3D);let U=H(T,E),X=E.source;t.bindTexture(V,T.__webglTexture,i.TEXTURE0+L);let te=n.get(X);if(X.version!==te.__version||U===!0){if(t.activeTexture(i.TEXTURE0+L),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let be=Je.getPrimaries(Je.workingColorSpace),Oe=E.colorSpace===kr?null:Je.getPrimaries(E.colorSpace),We=E.colorSpace===kr||be===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let N=v(E.image,!1,r.maxTextureSize);N=P(E,N);let re=a.convert(E.format,E.colorSpace),ge=a.convert(E.type),ye,oe=M(E.internalFormat,re,ge,E.normalized,E.colorSpace,E.isVideoTexture);K(V,E);let He=E.mipmaps,Se=E.isVideoTexture!==!0,we=te.__version===void 0||U===!0,nt=X.dataReady,De=C(E,N);if(E.isDepthTexture)oe=S(E.format===lr,E.type),we&&(Se?t.texStorage2D(i.TEXTURE_2D,1,oe,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,oe,N.width,N.height,0,re,ge,null));else if(E.isDataTexture)if(He.length>0){Se&&we&&t.texStorage2D(i.TEXTURE_2D,De,oe,He[0].width,He[0].height);for(let be=0,Oe=He.length;be<Oe;be++)ye=He[be],Se?nt&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,re,ge,ye.data):t.texImage2D(i.TEXTURE_2D,be,oe,ye.width,ye.height,0,re,ge,ye.data);E.generateMipmaps=!1}else Se?(we&&t.texStorage2D(i.TEXTURE_2D,De,oe,N.width,N.height),nt&&(function(be,Oe,We,_t){let st=be.updateRanges;if(st.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe.width,Oe.height,We,_t,Oe.data);else{st.sort((Q,xe)=>Q.start-xe.start);let mt=0;for(let Q=1;Q<st.length;Q++){let xe=st[mt],je=st[Q],ht=xe.start+xe.count,Pt=Y(je.start,Oe.width,4),Lt=Y(xe.start,Oe.width,4);je.start<=ht+1&&Pt===Lt&&Y(je.start+je.count-1,Oe.width,4)===Pt?xe.count=Math.max(xe.count,je.start+je.count-xe.start):(++mt,st[mt]=je)}st.length=mt+1;let gt=t.getParameter(i.UNPACK_ROW_LENGTH),Re=t.getParameter(i.UNPACK_SKIP_PIXELS),Ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Oe.width);for(let Q=0,xe=st.length;Q<xe;Q++){let je=st[Q],ht=Math.floor(je.start/4),Pt=Math.ceil(je.count/4),Lt=ht%Oe.width,B=Math.floor(ht/Oe.width),wn=Pt;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Lt,B,wn,1,We,_t,Oe.data)}be.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,gt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye)}})(E,N,re,ge)):t.texImage2D(i.TEXTURE_2D,0,oe,N.width,N.height,0,re,ge,N.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,oe,He[0].width,He[0].height,N.depth);for(let be=0,Oe=He.length;be<Oe;be++)if(ye=He[be],E.format!==Gi)if(re!==null)if(Se){if(nt)if(E.layerUpdates.size>0){let We=Wu(ye.width,ye.height,E.format,E.type);for(let _t of E.layerUpdates){let st=ye.data.subarray(_t*We/ye.data.BYTES_PER_ELEMENT,(_t+1)*We/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,_t,ye.width,ye.height,1,re,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,N.depth,re,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,oe,ye.width,ye.height,N.depth,0,ye.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?nt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,N.depth,re,ge,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,oe,ye.width,ye.height,N.depth,0,re,ge,ye.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&we&&t.texStorage2D(i.TEXTURE_2D,De,oe,He[0].width,He[0].height);for(let be=0,Oe=He.length;be<Oe;be++)ye=He[be],E.format!==Gi?re!==null?Se?nt&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,re,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,be,oe,ye.width,ye.height,0,ye.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?nt&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ye.width,ye.height,re,ge,ye.data):t.texImage2D(i.TEXTURE_2D,be,oe,ye.width,ye.height,0,re,ge,ye.data)}else if(E.isDataArrayTexture)if(Se){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,oe,N.width,N.height,N.depth),nt)if(E.layerUpdates.size>0){let be=Wu(N.width,N.height,E.format,E.type);for(let Oe of E.layerUpdates){let We=N.data.subarray(Oe*be/N.data.BYTES_PER_ELEMENT,(Oe+1)*be/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,N.width,N.height,1,re,ge,We)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,re,ge,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,N.width,N.height,N.depth,0,re,ge,N.data);else if(E.isData3DTexture)Se?(we&&t.texStorage3D(i.TEXTURE_3D,De,oe,N.width,N.height,N.depth),nt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,re,ge,N.data)):t.texImage3D(i.TEXTURE_3D,0,oe,N.width,N.height,N.depth,0,re,ge,N.data);else if(E.isFramebufferTexture){if(we)if(Se)t.texStorage2D(i.TEXTURE_2D,De,oe,N.width,N.height);else{let be=N.width,Oe=N.height;for(let We=0;We<De;We++)t.texImage2D(i.TEXTURE_2D,We,oe,be,Oe,0,re,ge,null),be>>=1,Oe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),N.parentNode!==be)return be.appendChild(N),u.add(E),be.onpaint=Oe=>{let We=Oe.changedElements;for(let _t of u)We.includes(_t.image)&&(_t.needsUpdate=!0)},void be.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,N);else{let We=i.RGBA,_t=i.RGBA,st=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,We,_t,st,N)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(He.length>0){if(Se&&we){let be=J(He[0]);t.texStorage2D(i.TEXTURE_2D,De,oe,be.width,be.height)}for(let be=0,Oe=He.length;be<Oe;be++)ye=He[be],Se?nt&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re,ge,ye):t.texImage2D(i.TEXTURE_2D,be,oe,re,ge,ye);E.generateMipmaps=!1}else if(Se){if(we){let be=J(N);t.texStorage2D(i.TEXTURE_2D,De,oe,be.width,be.height)}nt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ge,N)}else t.texImage2D(i.TEXTURE_2D,0,oe,re,ge,N);b(E)&&E.mipmapsAutoUpdate===!0&&x(V),te.__version=X.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function de(T,E,L,V,U,X){let te=a.convert(L.format,L.colorSpace),N=a.convert(L.type),re=M(L.internalFormat,te,N,L.normalized,L.colorSpace),ge=n.get(E),ye=n.get(L);if(ye.__renderTarget=E,!ge.__hasExternalTextures){let oe=Math.max(1,E.width>>X),He=Math.max(1,E.height>>X);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,X,re,oe,He,E.depth,0,te,N,null):t.texImage2D(U,X,re,oe,He,0,te,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),he(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,U,ye.__webglTexture,0,Z(E)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,U,ye.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(T,E,L){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer){let V=E.depthTexture,U=V&&V.isDepthTexture?V.type:null,X=S(E.stencilBuffer,U),te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(E),X,E.width,E.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(E),X,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,X,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,T)}else{let V=E.textures;for(let U=0;U<V.length;U++){let X=V[U],te=a.convert(X.format,X.colorSpace),N=a.convert(X.type),re=M(X.internalFormat,te,N,X.normalized,X.colorSpace);he(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(E),re,E.width,E.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(T,E,L){let V=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=n.get(E.depthTexture);U.__renderTarget=E;let X=V?E.depthTexture.image[0]:E.depthTexture.image;U.__webglTexture&&X.width===E.width&&X.height===E.height||(X.width=E.width,X.height=E.height,E.depthTexture.needsUpdate=!0),V?j(E.depthTexture,0):F(E.depthTexture,0);let te=U.__webglTexture,N=Z(E),re=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ge=E.depthTexture.format===lr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ka)he(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,re,te,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,ge,re,te,0);else{if(E.depthTexture.format!==lr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");he(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,re,te,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,ge,re,te,0)}}function Ee(T){let E=n.get(T),L=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let V=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),V){let U=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,V.removeEventListener("dispose",U)};V.addEventListener("dispose",U),E.__depthDisposeCallback=U}E.__boundDepthTexture=V}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(L)for(let V=0;V<6;V++)fe(E.__webglFramebuffer[V],T,V);else T.texture.mipmaps.length>0?fe(E.__webglFramebuffer[0],T,0):fe(E.__webglFramebuffer,T,0);else if(L){E.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[V]),E.__webglDepthbuffer[V]===void 0)E.__webglDepthbuffer[V]=i.createRenderbuffer(),ce(E.__webglDepthbuffer[V],T,!1);else{let U=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,X)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ce(E.__webglDepthbuffer,T,!1);else{let V=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,U)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ve=[];function Z(T){return Math.min(r.maxSamples,T.samples)}function he(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function P(T,E){let L=T.colorSpace,V=T.format,U=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||L!==mn&&L!==kr&&(Je.getTransfer(L)===dt?V===Gi&&U===Yn||Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",L)),E}function J(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=W;return T>=r.maxTextures&&Ie("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,T},this.resetTextureUnits=function(){W=0},this.getTextureUnits=function(){return W},this.setTextureUnits=function(T){W=T},this.setTexture2D=F,this.setTexture2DArray=function(T,E){let L=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version?ie(L,T,E):(T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(T,E){let L=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version?ie(L,T,E):t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=j,this.rebindTextures=function(T,E,L){let V=n.get(T);E!==void 0&&de(V.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Ee(T)},this.setupRenderTarget=function(T){let E=T.texture,L=n.get(T),V=n.get(E);T.addEventListener("dispose",D),I(T);let U=T.textures,X=T.isWebGLCubeRenderTarget===!0,te=U.length>1;if(te||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=E.version,s.memory.textures++),X){L.__webglFramebuffer=[];for(let N=0;N<6;N++)if(E.mipmaps.length>0){L.__webglFramebuffer[N]=[];for(let re=0;re<E.mipmaps.length;re++)L.__webglFramebuffer[N][re]=i.createFramebuffer()}else L.__webglFramebuffer[N]=i.createFramebuffer()}else{if(E.mipmaps.length>0){L.__webglFramebuffer=[];for(let N=0;N<E.mipmaps.length;N++)L.__webglFramebuffer[N]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(te)for(let N=0,re=U.length;N<re;N++){let ge=n.get(U[N]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&he(T)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let N=0;N<U.length;N++){let re=U[N];L.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[N]);let ge=a.convert(re.format,re.colorSpace),ye=a.convert(re.type),oe=M(re.internalFormat,ge,ye,re.normalized,re.colorSpace,T.isXRRenderTarget===!0),He=Z(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,oe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,L.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(L.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),K(i.TEXTURE_CUBE_MAP,E);for(let N=0;N<6;N++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)de(L.__webglFramebuffer[N][re],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,re);else de(L.__webglFramebuffer[N],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);b(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(te){for(let N=0,re=U.length;N<re;N++){let ge=U[N],ye=n.get(ge),oe=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ye.__webglTexture),K(oe,ge),de(L.__webglFramebuffer,T,ge,i.COLOR_ATTACHMENT0+N,oe,0),b(ge)&&x(oe)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,V.__webglTexture),K(N,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)de(L.__webglFramebuffer[re],T,E,i.COLOR_ATTACHMENT0,N,re);else de(L.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,N,0);b(E)?x(N):E.mipmaps.length>0&&i.texParameteri(N,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ee(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let L=0,V=E.length;L<V;L++){let U=E[L];if(b(U)&&U.mipmapsAutoUpdate===!0){let X=y(T),te=n.get(U).__webglTexture;t.bindTexture(X,te),x(X),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(he(T)===!1){let E=T.textures,L=T.width,V=T.height,U=i.COLOR_BUFFER_BIT,X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(T),N=E.length>1;if(N)for(let re=0;re<E.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let re=0;re<E.length;re++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[re]);let ge=n.get(E[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,L,V,0,0,L,V,U,i.NEAREST),o===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+re),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ve.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let re=0;re<E.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,te.__webglColorRenderbuffer[re]);let ge=n.get(E[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=de,this.useMultisampledRTT=he,this.dispose=function(){for(let T of f){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):O(E))}f.clear(),u.clear()}}function q1(i,e){return{convert:function(t,n=kr){let r,a=Je.getTransfer(n);if(t===Yn)return i.UNSIGNED_BYTE;if(t===Kh)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Yh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===$f)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Yf)return i.BYTE;if(t===Jf)return i.SHORT;if(t===ho)return i.UNSIGNED_SHORT;if(t===Xh)return i.INT;if(t===or)return i.UNSIGNED_INT;if(t===zi)return i.FLOAT;if(t===pi)return i.HALF_FLOAT;if(t===Qf)return i.ALPHA;if(t===em)return i.RGB;if(t===Gi)return i.RGBA;if(t===Ka)return i.DEPTH_COMPONENT;if(t===lr)return i.DEPTH_STENCIL;if(t===tm)return i.RED;if(t===Jh)return i.RED_INTEGER;if(t===Br)return i.RG;if(t===$h)return i.RG_INTEGER;if(t===Zh)return i.RGBA_INTEGER;if(t===tc||t===nc||t===ic||t===rc)if(a===dt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Qh||t===eu||t===tu||t===nu){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Qh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===nu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===iu||t===ru||t===au||t===su||t===ou||t===ac||t===lu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===iu||t===ru)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===au)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===su)return r.COMPRESSED_R11_EAC;if(t===ou)return r.COMPRESSED_SIGNED_R11_EAC;if(t===ac)return r.COMPRESSED_RG11_EAC;if(t===lu)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===cu||t===hu||t===uu||t===du||t===pu||t===fu||t===mu||t===gu||t===_u||t===vu||t===bu||t===xu||t===yu||t===Mu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===cu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===hu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===uu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===du)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===pu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===fu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===mu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===gu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===_u)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===vu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===bu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===xu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===yu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Mu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Su||t===Eu||t===Tu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Su)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===wu||t===Au||t===sc||t===Ru){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===wu)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ur?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`,ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:X1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends qn{constructor(e,t){super();let n=this,r=null,a=1,s=null,l="local-floor",o=1,c=null,h=null,u=null,p=null,d=null,f=null,_=typeof XRWebGLBinding<"u",g=new ad,m={},v=t.getContextAttributes(),b=null,x=null,y=[],M=[],S=new se,C=null,I=null,R=new It;R.viewport=new lt;let z=new It;z.viewport=new lt;let D=[R,z],O=new Kl,G=null,q=null;function W(K){let H=M.indexOf(K.inputSource);if(H===-1)return;let Y=y[H];Y!==void 0&&(Y.update(K.inputSource,K.frame,c||s),Y.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",j);for(let K=0;K<y.length;K++){let H=M[K];H!==null&&(M[K]=null,y[K].disconnect(H))}G=null,q=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(b),d=null,p=null,u=null,r=null,x=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}function j(K){for(let H=0;H<K.removed.length;H++){let Y=K.removed[H],ie=M.indexOf(Y);ie>=0&&(M[ie]=null,y[ie].disconnect(Y))}for(let H=0;H<K.added.length;H++){let Y=K.added[H],ie=M.indexOf(Y);if(ie===-1){for(let ce=0;ce<y.length;ce++){if(ce>=M.length){M.push(Y),ie=ce;break}if(M[ce]===null){M[ce]=Y,ie=ce;break}}if(ie===-1)break}let de=y[ie];de&&de.connect(Y)}}function ne(K,H){H===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(H.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let H=y[K];return H===void 0&&(H=new Sa,y[K]=H),H.getTargetRaySpace()},this.getControllerGrip=function(K){let H=y[K];return H===void 0&&(H=new Sa,y[K]=H),H.getGripSpace()},this.getHand=function(K){let H=y[K];return H===void 0&&(H=new Sa,y[K]=H),H.getHandSpace()},this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",F),r.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,Y=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=v.stencil?lr:Ka,Y=v.stencil?Ur:or);let de={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:a};u=this.getBinding(),p=u.createProjectionLayer(de),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Mn(p.textureWidth,p.textureHeight,{format:Gi,type:Yn,depthTexture:new Fi(p.textureWidth,p.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,s=await r.requestReferenceSpace(l),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(K){if(r===null)return;let H=K.near,Y=K.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),O.near=z.near=R.near=H,O.far=z.far=R.far=Y,G===O.near&&q===O.far||(r.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,q=O.far),O.layers.mask=6|K.layers.mask,R.layers.mask=-5&O.layers.mask,z.layers.mask=-3&O.layers.mask;let ie=K.parent,de=O.cameras;ne(O,ie);for(let ce=0;ce<de.length;ce++)ne(de[ce],ie);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),(function(ce,fe,Ee){Ee===null?ce.matrix.copy(fe.matrixWorld):(ce.matrix.copy(Ee.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(fe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(fe.projectionMatrix),ce.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=2*Ar*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)})(K,O,ie)},this.getCamera=function(){return O},this.getFoveation=function(){if(p!==null||d!==null)return o},this.setFoveation=function(K){o=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(K){return m[K]};let le=null,me=new Gm;me.setAnimationLoop(function(K,H){if(h=H.getViewerPose(c||s),f=H,h!==null){let Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ie=!1;Y.length!==O.cameras.length&&(O.cameras.length=0,ie=!0);for(let ce=0;ce<Y.length;ce++){let fe=Y[ce],Ee=null;if(d!==null)Ee=d.getViewport(fe);else{let Z=u.getViewSubImage(p,fe);Ee=Z.viewport,ce===0&&(e.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(x))}let ve=D[ce];ve===void 0&&(ve=new It,ve.layers.enable(ce),ve.viewport=new lt,D[ce]=ve),ve.matrix.fromArray(fe.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(fe.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),ce===0&&(O.matrix.copy(ve.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ie===!0&&O.cameras.push(ve)}let de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ce=u.getDepthInformation(Y[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,r.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let ce=0;ce<Y.length;ce++){let fe=Y[ce].camera;if(fe){let Ee=m[fe];Ee||(Ee=new Vs,m[fe]=Ee);let ve=u.getCameraImage(fe);Ee.sourceTexture=ve}}}}for(let Y=0;Y<y.length;Y++){let ie=M[Y],de=y[Y];ie!==null&&de!==void 0&&de.update(ie,H,c||s)}le&&le(K,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),f=null}),this.setAnimationLoop=function(K){le=K},this.dispose=function(){}}},Y1=new Fe,Ym=new Ge;function J1(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===qt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===qt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),l=s.envMap,o=s.envMapRotation;l&&(r.envMap.value=l,r.envMapRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(o)).transpose(),l.isCubeTexture&&l.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Ym),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Vu(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,o){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===qt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,o)):a.isMeshMatcapMaterial?(n(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function $1(i,e,t,n){let r={},a={};function s(u,p,d,f){if((function(_,g,m,v){let b=_.value,x=g+"_"+m;if(Array.isArray(b)){v[x]===void 0&&(v[x]=[]);let y=v[x],M=!1;for(let S=0;S<b.length;S++)o(b[S],y,S)===!0&&(M=!0);return M}return o(b,v,x)})(u,p,d,f)===!0){let _=u.__offset,g=u.value;if(Array.isArray(g)){let m=0;for(let v=0;v<g.length;v++){let b=g[v],x=c(b,!0);l(b,u.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else l(g,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,u.__data)}}function l(u,p,d){typeof u=="number"||typeof u=="boolean"?p[d]=u:u.isMatrix3?(p[d]=u.elements[0],p[d+1]=u.elements[1],p[d+2]=u.elements[2],p[d+3]=0,p[d+4]=u.elements[3],p[d+5]=u.elements[4],p[d+6]=u.elements[5],p[d+7]=0,p[d+8]=u.elements[6],p[d+9]=u.elements[7],p[d+10]=u.elements[8],p[d+11]=0):ArrayBuffer.isView(u)?p.set(u.subarray(0,p.length-d),d):u.toArray(p,d)}function o(u,p,d){if(p[d]===void 0)return typeof u=="number"||typeof u=="boolean"?p[d]=u:ArrayBuffer.isView(u)?p[d]=u.slice():p[d]=u.clone(),!0;{let f=p[d];if(typeof u=="number"||typeof u=="boolean"){if(f!==u)return p[d]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(f.equals(u)===!1)return f.copy(u),!0}}return!1}function c(u,p){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=16,d.storage=48):u.isMatrix4?(d.boundary=16,d.storage=64):u.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(d.boundary=16,d.storage=u.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",u),p===!0&&(d.boundary=16,d.storage=16*Math.ceil(d.storage/16)),d}function h(u){let p=u.target;p.removeEventListener("dispose",h),i.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(u,p){let d=p.program;n.uniformBlockBinding(u,d,r[u.id])},update:function(u,p){let d=r[u.id];d===void 0&&((function(g){let m=g.uniforms,v=0,b=16;for(let y=0,M=m.length;y<M;y++){let S=Array.isArray(m[y])?m[y]:[m[y]];for(let C=0,I=S.length;C<I;C++){let R=S[C],z=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(m[y])||Array.isArray(R.value),O=v;for(let q=0,W=z.length;q<W;q++){let F=c(z[q],D),j=v%b,ne=j%F.boundary,le=j+ne;v+=ne,le!==0&&b-le<F.storage&&(v+=b-le),q===0&&(O=v),v+=F.storage}let G=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new G((v-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}let x=v%b;x>0&&(v+=b-x),g.__size=v,g.__cache={}})(u),d=(function(g){let m=i.createBuffer(),v=g.__size,b=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(u),r[u.id]=d,u.addEventListener("dispose",h));let f=p.program;n.updateUBOMapping(u,f);let _=e.render.frame;a[u.id]!==_&&((function(g){let m=r[g.id],v=g.uniforms,b=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,y=v.length;x<y;x++){let M=v[x];if(Array.isArray(M))for(let S=0,C=M.length;S<C;S++)s(M[S],x,S,b);else s(M,x,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),a[u.id]=_)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);r={},a={}}}}Ym.set(-1,0,0,0,1,0,0,0,1);var Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function Q1(){return fi===null&&(fi=new wa(Z1,16,16,Br,pi),fi.name="DFG_LUT",fi.minFilter=Jt,fi.magFilter=Jt,fi.wrapS=qa,fi.wrapT=qa,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var dc=class{constructor(e={}){let{canvas:t=lm(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=Yn}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=s;let _=d,g=new Set([Zh,$h,Jh]),m=new Set([Yn,or,ho,Ur,Kh,Yh]),v=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,M=null,S=[],C=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,D=null,O=null,G=null,q=null;this._outputColorSpace=fn;let W=0,F=0,j=null,ne=-1,le=null,me=new lt,K=new lt,H=null,Y=new Le(0),ie=0,de=t.width,ce=t.height,fe=1,Ee=null,ve=null,Z=new lt(0,0,de,ce),he=new lt(0,0,de,ce),P=!1,J=new Oi,T=new Bs,E=!1,L=!1,V=new Fe,U=new w,X=new lt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function re(){return j===null?fe:1}let ge,ye,oe,He,Se,we,nt,De,be,Oe,We,_t,st,mt,gt,Re,Ye,Q,xe,je,ht,Pt,Lt,B=n;function wn(A,k){return t.getContext(A,k)}try{let A={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",br,!1),t.addEventListener("webglcontextrestored",Xi,!1),t.addEventListener("webglcontextcreationerror",ot,!1),B===null){let k="webgl2";if(B=wn(k,A),B===null)throw wn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zr()}catch(A){throw t.removeEventListener("webglcontextlost",br,!1),t.removeEventListener("webglcontextrestored",Xi,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),ke("WebGLRenderer: "+A.message),A}function Zr(){ge=new uy(B),ge.init(),ht=new q1(B,ge),ye=new iy(B,ge,e,ht),oe=new j1(B,ge),ye.reversedDepthBuffer&&p&&oe.buffers.depth.setReversed(!0),O=B.createFramebuffer(),G=B.createFramebuffer(),q=B.createFramebuffer(),He=new fy(B),Se=new P1,we=new W1(B,ge,oe,Se,ye,ht,He),nt=new hy(R),De=new bv(B),Pt=new ty(B,De),be=new dy(B,De,He,Pt),Oe=new gy(B,be,De,Pt,He),Q=new my(B,ye,we),gt=new ry(Se),We=new C1(R,nt,ge,ye,Pt,gt),_t=new J1(R,Se),st=new I1,mt=new B1(ge),Ye=new ey(R,nt,oe,Oe,f,o),Re=new V1(R,Oe,ye),Lt=new $1(B,He,ye,oe),xe=new ny(B,ge,He),je=new py(B,ge,He),He.programs=We.programs,R.capabilities=ye,R.extensions=ge,R.properties=Se,R.renderLists=st,R.shadowMap=Re,R.state=oe,R.info=He}_!==Yn&&(I=new vy(_,t.width,t.height,l,r,a));let Mt=new sd(R,B);function br(A){A.preventDefault(),Ps("WebGLRenderer: Context Lost."),z=!0}function Xi(){Ps("WebGLRenderer: Context Restored."),z=!1;let A=He.autoReset,k=Re.enabled,$=Re.autoUpdate,ae=Re.needsUpdate,ee=Re.type;Zr(),He.autoReset=A,Re.enabled=k,Re.autoUpdate=$,Re.needsUpdate=ae,Re.type=ee}function ot(A){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function kn(A){let k=A.target;k.removeEventListener("dispose",kn),(function($){(function(ae){let ee=Se.get(ae).programs;ee!==void 0&&(ee.forEach(function(_e){We.releaseProgram(_e)}),ae.isShaderMaterial&&We.releaseShaderCache(ae))})($),Se.remove($)})(k)}function ei(A,k,$,ae){D!==null&&A.isNodeMaterial&&D.setObject(ae,A),E===!0&&gt.setState(A,$,!1),A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,ls(A,k,ae),A.side=sr,A.needsUpdate=!0,ls(A,k,ae),A.side=ln):ls(A,k,ae)}this.xr=Mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(de,ce,!1))},this.getSize=function(A){return A.set(de,ce)},this.setSize=function(A,k,$=!0){Mt.isPresenting?Ie("WebGLRenderer: Can't change size while VR device is presenting."):(de=A,ce=k,t.width=Math.floor(A*fe),t.height=Math.floor(k*fe),$===!0&&(t.style.width=A+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,k))},this.getDrawingBufferSize=function(A){return A.set(de*fe,ce*fe).floor()},this.setDrawingBufferSize=function(A,k,$){de=A,ce=k,fe=$,t.width=Math.floor(A*$),t.height=Math.floor(k*$),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_!==Yn){if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])}else ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy(Z)},this.setViewport=function(A,k,$,ae){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,k,$,ae),oe.viewport(me.copy(Z).multiplyScalar(re()).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,k,$,ae){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,k,$,ae),oe.scissor(K.copy(he).multiplyScalar(re()).round())},this.getScissorTest=function(){return P},this.setScissorTest=function(A){oe.setScissorTest(P=A)},this.setOpaqueSort=function(A){Ee=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,$=!0){let ae=0;if(A){let ee=!1;if(j!==null){let _e=j.texture.format;ee=g.has(_e)}if(ee){let _e=j.texture.type,Te=m.has(_e),Ae=Ye.getClearColor(),Ce=Ye.getClearAlpha(),Ue=Ae.r,et=Ae.g,it=Ae.b;Te?(v[0]=Ue,v[1]=et,v[2]=it,v[3]=Ce,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=Ue,b[1]=et,b[2]=it,b[3]=Ce,B.clearBufferiv(B.COLOR,0,b))}else ae|=B.COLOR_BUFFER_BIT}k&&(ae|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(ae|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&B.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",br,!1),t.removeEventListener("webglcontextrestored",Xi,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),Ye.dispose(),st.dispose(),mt.dispose(),we.dispose(),Se.dispose(),nt.dispose(),Oe.dispose(),be.dispose(),Pt.dispose(),Lt.dispose(),We.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Io),Mt.removeEventListener("sessionend",pp),xr.stop()},this.renderBufferDirect=function(A,k,$,ae,ee,_e){k===null&&(k=te);let Te=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ae=(function(Qe,vt,Wt,ze,Ve){vt.isScene!==!0&&(vt=te),we.resetTextureUnits();let zn=vt.fog,Uc=ze.isMeshStandardMaterial||ze.isMeshLambertMaterial||ze.isMeshPhongMaterial?vt.environment:null,cs=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Je.workingColorSpace,hs=ze.isMeshStandardMaterial||ze.isMeshLambertMaterial&&!ze.envMap||ze.isMeshPhongMaterial&&!ze.envMap,ti=nt.get(ze.envMap||Uc,hs),Qr=ze.vertexColors===!0&&!!Wt.attributes.color&&Wt.attributes.color.itemSize===4,Si=!!Wt.attributes.tangent&&(!!ze.normalMap||ze.anisotropy>0),Bc=!!Wt.morphAttributes.position,ea=!!Wt.morphAttributes.normal,B0=!!Wt.morphAttributes.color,kc=di;ze.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(kc=R.toneMapping));let yp=Wt.morphAttributes.position||Wt.morphAttributes.normal||Wt.morphAttributes.color,k0=yp!==void 0?yp.length:0,Xe=Se.get(ze),Ei=M.state.lights;if(E===!0&&(L===!0||Qe!==le)){let ft=Qe===le&&ze.id===ne;gt.setState(ze,Qe,ft)}let Gn=!1,zc=!1;ze.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Ei.state.version||Ve.isBatchedMesh&&Xe.batching===!1?Gn=!0:Ve.isBatchedMesh||Xe.batching!==!0?Ve.isBatchedMesh&&Xe.batchingColor===!0&&Ve._colorsTexture===null||Ve.isBatchedMesh&&Xe.batchingColor===!1&&Ve._colorsTexture!==null||Ve.isInstancedMesh&&Xe.instancing===!1?Gn=!0:Ve.isInstancedMesh||Xe.instancing!==!0?Ve.isSkinnedMesh&&Xe.skinning===!1?Gn=!0:Ve.isSkinnedMesh||Xe.skinning!==!0?Ve.isInstancedMesh&&Xe.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&Xe.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&Xe.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&Xe.instancingMorph===!1&&Ve.morphTexture!==null||Xe.envMap!==ti||ze.fog===!0&&Xe.fog!==zn?Gn=!0:Xe.numClippingPlanes===void 0||Xe.numClippingPlanes===gt.numPlanes&&Xe.numIntersection===gt.numIntersection?Xe.vertexAlphas!==Qr||Xe.vertexTangents!==Si||Xe.morphTargets!==Bc||Xe.morphNormals!==ea||Xe.morphColors!==B0||Xe.morphTargetsCount!==k0||Xe.numLightProbeGrids!==_p(M.state.lightProbeGridArray)?Gn=!0:Xe.outputColorSpace===cs&&Xe.toneMapping===kc||(zc=!0):Gn=!0:Gn=!0:Gn=!0:Gn=!0:(Gn=!0,Xe.__version=ze.version);let Ki=Xe.currentProgram;Gn!==!0&&zc!==!0||(Ki=zc===!0?(function(ft,Cn,Hn,ds,Sp){let yr=Se.get(ft),Ep=yr.currentProgram.id+","+ds+","+Sp,ps=yr.programVariants.get(Ep);return ps===void 0?(ps=ls(ft,Cn,Hn),yr.programVariants.set(Ep,ps)):(yr.currentProgram=ps,yr.uniformsList=null,yr.outputColorSpace=ds,yr.toneMapping=Sp),ps})(ze,vt,Ve,cs,kc):ls(ze,vt,Ve),D&&ze.isNodeMaterial&&D.onUpdateProgram(ze,Ki,Xe));let Mp=!1,us=!1,Gc=!1,bt=Ki.getUniforms(),An=Xe.uniforms;if(oe.useProgram(Ki.program)&&(Mp=!0,us=!0,Gc=!0),ze.id!==ne&&(ne=ze.id,us=!0),Mp||le!==Qe){oe.buffers.depth.getReversed()&&Qe.reversedDepth!==!0&&(Qe._reversedDepth=!0,Qe.updateProjectionMatrix()),bt.setValue(B,"projectionMatrix",Qe.projectionMatrix),bt.setValue(B,"viewMatrix",Qe.matrixWorldInverse);let ft=bt.map.cameraPosition;ft!==void 0&&ft.setValue(B,U.setFromMatrixPosition(Qe.matrixWorld)),ye.logarithmicDepthBuffer&&bt.setValue(B,"logDepthBufFC",2/(Math.log(Qe.far+1)/Math.LN2)),(ze.isMeshPhongMaterial||ze.isMeshToonMaterial||ze.isMeshLambertMaterial||ze.isMeshBasicMaterial||ze.isMeshStandardMaterial||ze.isShaderMaterial)&&bt.setValue(B,"isOrthographic",Qe.isOrthographicCamera===!0),le!==Qe&&(le=Qe,us=!0,Gc=!0)}if(Xe.needsLights&&(Ei.state.sunShadowMap.length>0&&bt.setValue(B,"sunShadowMap",Ei.state.sunShadowMap,we),Ei.state.directionalShadowMap.length>0&&bt.setValue(B,"directionalShadowMap",Ei.state.directionalShadowMap,we),Ei.state.spotShadowMap.length>0&&bt.setValue(B,"spotShadowMap",Ei.state.spotShadowMap,we),Ei.state.pointShadowMap.length>0&&bt.setValue(B,"pointShadowMap",Ei.state.pointShadowMap,we)),Ve.isSkinnedMesh){bt.setOptional(B,Ve,"bindMatrix"),bt.setOptional(B,Ve,"bindMatrixInverse");let ft=Ve.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),bt.setValue(B,"boneTexture",ft.boneTexture,we))}Ve.isBatchedMesh&&(bt.setOptional(B,Ve,"batchingTexture"),bt.setValue(B,"batchingTexture",Ve._matricesTexture,we),bt.setOptional(B,Ve,"batchingIdTexture"),bt.setValue(B,"batchingIdTexture",Ve._indirectTexture,we),bt.setOptional(B,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&bt.setValue(B,"batchingColorTexture",Ve._colorsTexture,we));let Hc=Wt.morphAttributes;if(Hc.position===void 0&&Hc.normal===void 0&&Hc.color===void 0||Q.update(Ve,Wt,Ki),(us||Xe.receiveShadow!==Ve.receiveShadow)&&(Xe.receiveShadow=Ve.receiveShadow,bt.setValue(B,"receiveShadow",Ve.receiveShadow)),(ze.isMeshStandardMaterial||ze.isMeshLambertMaterial||ze.isMeshPhongMaterial)&&ze.envMap===null&&vt.environment!==null&&(An.envMapIntensity.value=vt.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=Q1()),us){if(bt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Xe.needsLights&&(bn=Gc,(Rn=An).ambientLightColor.needsUpdate=bn,Rn.lightProbe.needsUpdate=bn,Rn.sunLights.needsUpdate=bn,Rn.sunLightShadows.needsUpdate=bn,Rn.directionalLights.needsUpdate=bn,Rn.directionalLightShadows.needsUpdate=bn,Rn.pointLights.needsUpdate=bn,Rn.pointLightShadows.needsUpdate=bn,Rn.spotLights.needsUpdate=bn,Rn.spotLightShadows.needsUpdate=bn,Rn.rectAreaLights.needsUpdate=bn,Rn.hemisphereLights.needsUpdate=bn),zn&&ze.fog===!0&&_t.refreshFogUniforms(An,zn),_t.refreshMaterialUniforms(An,ze,fe,ce,M.state.transmissionRenderTarget[Qe.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let ft=x,Cn=0;for(let Hn of M.state.lightProbeGridArray)Hn.texture!==null&&(ft.textures[Cn]=Hn.texture,ft.min[Cn]=Hn.boundingBox.min,ft.max[Cn]=Hn.boundingBox.max,ft.resolution[Cn]=Hn.resolution,Cn++);for(let Hn in ft)ft[Hn].length=Cn;An.probesSH.value=ft.textures,An.probesMin.value=ft.min,An.probesMax.value=ft.max,An.probesResolution.value=ft.resolution}Ja.upload(B,vp(Xe),An,we)}var Rn,bn;if(ze.isShaderMaterial&&ze.uniformsNeedUpdate===!0&&(Ja.upload(B,vp(Xe),An,we),ze.uniformsNeedUpdate=!1),ze.isSpriteMaterial&&bt.setValue(B,"center",Ve.center),bt.setValue(B,"modelViewMatrix",Ve.modelViewMatrix),bt.setValue(B,"normalMatrix",Ve.normalMatrix),bt.setValue(B,"modelMatrix",Ve.matrixWorld),ze.uniformsGroups!==void 0){let ft=ze.uniformsGroups;for(let Cn=0,Hn=ft.length;Cn<Hn;Cn++){let ds=ft[Cn];Lt.update(ds,Ki),Lt.bind(ds,Ki)}}return Ki})(A,k,$,ae,ee);oe.setMaterial(ae,Te);let Ce=$.index,Ue=1;if(ae.wireframe===!0){if(Ce=be.getWireframeAttribute($),Ce===void 0)return;Ue=2}let et=$.drawRange,it=$.attributes.position,Pe=et.start*Ue,Ze=(et.start+et.count)*Ue;_e!==null&&(Pe=Math.max(Pe,_e.start*Ue),Ze=Math.min(Ze,(_e.start+_e.count)*Ue)),Ce!==null?(Pe=Math.max(Pe,0),Ze=Math.min(Ze,Ce.count)):it!=null&&(Pe=Math.max(Pe,0),Ze=Math.min(Ze,it.count));let Ht=Ze-Pe;if(Ht<0||Ht===1/0)return;let St;Pt.setup(ee,ae,Ae,$,Ce);let Et=xe;if(Ce!==null&&(St=De.get(Ce),Et=je,Et.setIndex(St)),ee.isMesh)ae.wireframe===!0?(oe.setLineWidth(ae.wireframeLinewidth*re()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if(ee.isLine){let Qe=ae.linewidth;Qe===void 0&&(Qe=1),oe.setLineWidth(Qe*re()),ee.isLineSegments?Et.setMode(B.LINES):ee.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else ee.isPoints?Et.setMode(B.POINTS):ee.isSprite&&Et.setMode(B.TRIANGLES);if(ee.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Et.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Qe=ee._multiDrawStarts,vt=ee._multiDrawCounts,Wt=ee._multiDrawCount,ze=Ce?De.get(Ce).bytesPerElement:1,Ve=Se.get(ae).currentProgram.getUniforms();for(let zn=0;zn<Wt;zn++)Ve.setValue(B,"_gl_DrawID",zn),Et.render(Qe[zn]/ze,vt[zn])}else if(ee.isInstancedMesh)Et.renderInstances(Pe,Ht,ee.count);else if($.isInstancedBufferGeometry){let Qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,vt=Math.min($.instanceCount,Qe);Et.renderInstances(Pe,Ht,vt)}else Et.render(Pe,Ht)},this.compile=function(A,k,$=null){$===null&&($=A),D!==null&&D.renderStart(A,k,$),M=mt.get($),M.init(k),C.push(M),$.traverseVisible(function(ee){ee.isLight&&ee.layers.test(k.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),A!==$&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(k.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),L=this.localClippingEnabled,E=gt.init(this.clippingPlanes,L),E===!0&&gt.setGlobalState(this.clippingPlanes,k),D!==null&&Re.render(M.state.shadowsArray,$,k);let ae=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let _e=ee.material;if(_e)if(Array.isArray(_e))for(let Te=0;Te<_e.length;Te++){let Ae=_e[Te];ei(Ae,$,k,ee),ae.add(Ae)}else ei(_e,$,k,ee),ae.add(_e)}),M=C.pop(),D!==null&&D.renderEnd(),ae},this.compileAsync=function(A,k,$=null){let ae=this.compile(A,k,$);return new Promise(ee=>{function _e(){ae.forEach(function(Te){let Ae=Se.get(Te).currentProgram;(Ae===void 0||Ae.isReady())&&ae.delete(Te)}),ae.size!==0?setTimeout(_e,10):ee(A)}ge.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Mi=null;function Io(){xr.stop()}function pp(){xr.start()}let xr=new Gm;function Fc(A,k,$,ae){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let _e=k.isArrayCamera?T:J;if(!A.frustumCulled||A.intersectsFrustum(_e)){ae&&X.setFromMatrixPosition(A.matrixWorld).applyMatrix4(V);let Te=Oe.update(A),Ae=A.material;Ae.visible&&y.push(A,Te,Ae,$,X.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let _e=k.isArrayCamera?T:J;if(!A.frustumCulled||A.intersectsFrustum(_e)){let Te=Oe.update(A),Ae=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),X.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),X.copy(Te.boundingSphere.center)),X.applyMatrix4(A.matrixWorld).applyMatrix4(V)),Array.isArray(Ae)){let Ce=Te.groups;for(let Ue=0,et=Ce.length;Ue<et;Ue++){let it=Ce[Ue],Pe=Ae[it.materialIndex];Pe&&Pe.visible&&y.push(A,Te,Pe,$,X.z,it,k)}}else Ae.visible&&y.push(A,Te,Ae,$,X.z,null,k)}}}let ee=A.children;for(let _e=0,Te=ee.length;_e<Te;_e++)Fc(ee[_e],k,$,ae)}function fp(A,k,$,ae){let{opaque:ee,transmissive:_e,transparent:Te}=A;M.setupLightsView($),E===!0&&gt.setGlobalState(R.clippingPlanes,$),ae&&oe.viewport(me.copy(ae)),ee.length>0&&Do(ee,k,$),_e.length>0&&Do(_e,k,$),Te.length>0&&Do(Te,k,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function mp(A,k,$,ae){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ae.id]===void 0){let it=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ae.id]=new Mn(1,1,{generateMipmaps:!0,type:it?pi:Yn,minFilter:Kn,samples:Math.max(4,ye.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let ee=M.state.transmissionRenderTarget[ae.id],_e=ae.viewport||me;ee.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(ee),R.getClearColor(Y),ie=R.getClearAlpha(),ie<1&&R.setClearColor(16777215,.5),R.clear(),N&&Ye.render($);let Ue=R.toneMapping;R.toneMapping=di;let et=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),M.setupLightsView(ae),E===!0&&gt.setGlobalState(R.clippingPlanes,ae),Do(A,$,ae),we.updateMultisampleRenderTarget(ee),we.updateRenderTargetMipmap(ee),ge.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Pe=0,Ze=k.length;Pe<Ze;Pe++){let Ht=k[Pe],{object:St,geometry:Et,material:Qe,group:vt}=Ht;if(Qe.side===ln&&St.layers.test(ae.layers)){let Wt=Qe.side;Qe.side=qt,Qe.needsUpdate=!0,gp(St,$,ae,Et,Qe,vt),Qe.side=Wt,Qe.needsUpdate=!0,it=!0}}it===!0&&(we.updateMultisampleRenderTarget(ee),we.updateRenderTargetMipmap(ee))}R.setRenderTarget(Te,Ae,Ce),R.setClearColor(Y,ie),et!==void 0&&(ae.viewport=et),R.toneMapping=Ue}function Do(A,k,$){let ae=k.isScene===!0?k.overrideMaterial:null;for(let ee=0,_e=A.length;ee<_e;ee++){let Te=A[ee],{object:Ae,geometry:Ce,group:Ue}=Te,et=Te.material;et.allowOverride===!0&&ae!==null&&(et=ae),Ae.layers.test($.layers)&&gp(Ae,k,$,Ce,et,Ue)}}function gp(A,k,$,ae,ee,_e){D!==null&&ee.isNodeMaterial&&D.setObject(A,ee),A.onBeforeRender(R,k,$,ae,ee,_e),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(R,k,$,ae,A,_e),ee.transparent===!0&&ee.side===ln&&ee.forceSinglePass===!1?(ee.side=qt,ee.needsUpdate=!0,R.renderBufferDirect($,k,ae,ee,A,_e),ee.side=sr,ee.needsUpdate=!0,R.renderBufferDirect($,k,ae,ee,A,_e),ee.side=ln):R.renderBufferDirect($,k,ae,ee,A,_e),A.onAfterRender(R,k,$,ae,ee,_e)}function _p(A){let k=0;for(let $ of A)$.texture!==null&&k++;return k}function ls(A,k,$){k.isScene!==!0&&(k=te);let ae=Se.get(A),ee=M.state.lights,_e=M.state.shadowsArray,Te=ee.state.version,Ae=We.getParameters(A,ee.state,_e,k,$,M.state.lightProbeGridArray),Ce=We.getProgramCacheKey(Ae),Ue=ae.programs;ae.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,ae.fog=k.fog;let et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ae.envMap=nt.get(A.envMap||ae.environment,et),ae.envMapRotation=ae.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",kn),Ue=new Map,ae.programs=Ue,ae.programVariants=new Map);let it=Ue.get(Ce);if(it!==void 0){if(ae.currentProgram===it&&ae.lightsStateVersion===Te)return bp(A,Ae),it}else Ae.uniforms=We.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,$,Ae),A.onBeforeCompile(Ae,R),it=We.acquireProgram(Ae,Ce),Ue.set(Ce,it),ae.uniforms=Ae.uniforms;let Pe=ae.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Pe.clippingPlanes=gt.uniform),bp(A,Ae),ae.needsLights=(function(Ze){return Ze.isMeshLambertMaterial||Ze.isMeshToonMaterial||Ze.isMeshPhongMaterial||Ze.isMeshStandardMaterial||Ze.isShadowMaterial||Ze.isShaderMaterial&&Ze.lights===!0})(A),ae.lightsStateVersion=Te,ae.needsLights&&(Pe.ambientLightColor.value=ee.state.ambient,Pe.lightProbe.value=ee.state.probe,Pe.sunLights.value=ee.state.sun,Pe.sunLightShadows.value=ee.state.sunShadow,Pe.directionalLights.value=ee.state.directional,Pe.directionalLightShadows.value=ee.state.directionalShadow,Pe.spotLights.value=ee.state.spot,Pe.spotLightShadows.value=ee.state.spotShadow,Pe.rectAreaLights.value=ee.state.rectArea,Pe.ltc_1.value=ee.state.rectAreaLTC1,Pe.ltc_2.value=ee.state.rectAreaLTC2,Pe.pointLights.value=ee.state.point,Pe.pointLightShadows.value=ee.state.pointShadow,Pe.hemisphereLights.value=ee.state.hemi,Pe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Pe.sunShadowCascade.value=ee.state.sunShadowCascade,Pe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Pe.spotLightMatrix.value=ee.state.spotLightMatrix,Pe.spotLightMap.value=ee.state.spotLightMap,Pe.pointShadowMatrix.value=ee.state.pointShadowMatrix),ae.numLightProbeGrids=_p(M.state.lightProbeGridArray),ae.currentProgram=it,ae.uniformsList=null,it}function vp(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Ja.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function bp(A,k){let $=Se.get(A);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function xp(A){let k=Se.get(A);return k.__readFormat===A.format&&k.__readType===A.type||(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=ye.textureFormatReadable(A.format),k.__typeReadable=ye.textureTypeReadable(A.type)),k}xr.setAnimationLoop(function(A){Mi&&Mi(A)}),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(A){Mi=A,Mt.setAnimationLoop(A),A===null?xr.stop():xr.start()},Mt.addEventListener("sessionstart",Io),Mt.addEventListener("sessionend",pp),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0)return void ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(z===!0)return;D!==null&&D.renderStart(A,k);let $=Mt.enabled===!0&&Mt.isPresenting===!0,ae=I!==null&&(j===null||$)&&I.begin(R,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Mt.enabled!==!0||Mt.isPresenting!==!0||I!==null&&I.isCompositing()!==!1||(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(k),k=Mt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,j),M=mt.get(A,C.length),M.init(k),M.state.textureUnits=we.getTextureUnits(),C.push(M),V.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?T.setFromArrayCamera(k):J.setFromProjectionMatrix(V,Uu,k.reversedDepth),L=this.localClippingEnabled,E=gt.init(this.clippingPlanes,L),y=st.get(A,S.length),y.init(),S.push(y),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&Fc(_e,k,-1/0,R.sortObjects)}Fc(A,k,0,R.sortObjects),y.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&y.sort(Ee,ve),N=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,N&&Ye.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),E===!0&&gt.beginShadows();let ee=M.state.shadowsArray;if(Re.render(ee,A,k),E===!0&&gt.endShadows(),(ae&&I.hasRenderPass())===!1){let _e=y.opaque,Te=y.transmissive;if(M.setupLights(),k.isArrayCamera){let Ae=k.cameras;if(Te.length>0)for(let Ce=0,Ue=Ae.length;Ce<Ue;Ce++)mp(_e,Te,A,Ae[Ce]);N&&Ye.render(A);for(let Ce=0,Ue=Ae.length;Ce<Ue;Ce++){let et=Ae[Ce];fp(y,A,et,et.viewport)}}else Te.length>0&&mp(_e,Te,A,k),N&&Ye.render(A),fp(y,A,k)}j!==null&&F===0&&(we.updateMultisampleRenderTarget(j),we.updateRenderTargetMipmap(j)),ae&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),Pt.resetDefaultState(),ne=-1,le=null,C.pop(),C.length>0?(M=C[C.length-1],we.setTextureUnits(M.state.textureUnits),E===!0&&gt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),y=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,k,$){let ae=Se.get(A);ae.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=k,Se.get(A.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:$,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let $=Se.get(A);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,$=0){j=A,W=k,F=$;let ae=null,ee=!1,_e=!1;if(A){let Te=Se.get(A);if(Te.__useDefaultFramebuffer!==void 0)return oe.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),me.copy(A.viewport),K.copy(A.scissor),H=A.scissorTest,oe.viewport(me),oe.scissor(K),oe.setScissorTest(H),void(ne=-1);if(Te.__webglFramebuffer===void 0)we.setupRenderTarget(A);else if(Te.__hasExternalTextures)we.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ue=A.depthTexture;if(Te.__boundDepthTexture!==Ue){if(Ue!==null&&Se.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let Ce=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ae=Array.isArray(Ce[k])?Ce[k][$]:Ce[k],ee=!0):ae=A.samples>0&&we.useMultisampledRTT(A)===!1?Se.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[$]:Ce,me.copy(A.viewport),K.copy(A.scissor),H=A.scissorTest}else me.copy(Z).multiplyScalar(fe).floor(),K.copy(he).multiplyScalar(fe).floor(),H=P;if($!==0&&(ae=O),oe.bindFramebuffer(B.FRAMEBUFFER,ae)&&oe.drawBuffers(A,ae),oe.viewport(me),oe.scissor(K),oe.setScissorTest(H),ee){let Te=Se.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,$)}else if(_e){let Te=k;for(let Ae=0;Ae<A.textures.length;Ae++){let Ce=Se.get(A.textures[Ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ae,Ce.__webglTexture,$,Te)}}else if(A!==null&&$!==0){let Te=Se.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,$)}ne=-1},this.readRenderTargetPixels=function(A,k,$,ae,ee,_e,Te,Ae=0){if(!A||!A.isWebGLRenderTarget)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){oe.bindFramebuffer(B.FRAMEBUFFER,Ce);try{let Ue=A.textures[Ae],et=Ue.format,it=Ue.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let Pe=xp(Ue);if(Pe.__formatReadable===!1)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");k>=0&&k<=A.width-ae&&$>=0&&$<=A.height-ee&&B.readPixels(k,$,ae,ee,ht.convert(et),ht.convert(it),_e)}finally{let Ue=j!==null?Se.get(j).__webglFramebuffer:null;oe.bindFramebuffer(B.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,k,$,ae,ee,_e,Te,Ae=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){if(k>=0&&k<=A.width-ae&&$>=0&&$<=A.height-ee){oe.bindFramebuffer(B.FRAMEBUFFER,Ce);let Ue=A.textures[Ae],et=Ue.format,it=Ue.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let Pe=xp(Ue);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.bufferData(B.PIXEL_PACK_BUFFER,_e.byteLength,B.STREAM_READ),B.readPixels(k,$,ae,ee,ht.convert(et),ht.convert(it),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ht=j!==null?Se.get(j).__webglFramebuffer:null;oe.bindFramebuffer(B.FRAMEBUFFER,Ht);let St=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hm(B,St,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_e),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ze),B.deleteSync(St),_e}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,$=0){let ae=Math.pow(2,-$),ee=Math.floor(A.image.width*ae),_e=Math.floor(A.image.height*ae),Te=k!==null?k.x:0,Ae=k!==null?k.y:0;we.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Te,Ae,ee,_e),oe.unbindTexture()},this.copyTextureToTexture=function(A,k,$=null,ae=null,ee=0,_e=0){let Te,Ae,Ce,Ue,et,it,Pe,Ze,Ht,St=A.isCompressedTexture?A.mipmaps[_e]:A.image;if($!==null)Te=$.max.x-$.min.x,Ae=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,Ue=$.min.x,et=$.min.y,it=$.isBox3?$.min.z:0;else{let ti=Math.pow(2,-ee);Te=Math.floor(St.width*ti),Ae=Math.floor(St.height*ti),Ce=A.isDataArrayTexture?St.depth:A.isData3DTexture?Math.floor(St.depth*ti):1,Ue=0,et=0,it=0}ae!==null?(Pe=ae.x,Ze=ae.y,Ht=ae.z):(Pe=0,Ze=0,Ht=0);let Et=ht.convert(k.format),Qe=ht.convert(k.type),vt;k.isData3DTexture?(we.setTexture3D(k,0),vt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(we.setTexture2DArray(k,0),vt=B.TEXTURE_2D_ARRAY):(we.setTexture2D(k,0),vt=B.TEXTURE_2D),oe.activeTexture(B.TEXTURE0),oe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),oe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),oe.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Wt=oe.getParameter(B.UNPACK_ROW_LENGTH),ze=oe.getParameter(B.UNPACK_IMAGE_HEIGHT),Ve=oe.getParameter(B.UNPACK_SKIP_PIXELS),zn=oe.getParameter(B.UNPACK_SKIP_ROWS),Uc=oe.getParameter(B.UNPACK_SKIP_IMAGES);oe.pixelStorei(B.UNPACK_ROW_LENGTH,St.width),oe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St.height),oe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ue),oe.pixelStorei(B.UNPACK_SKIP_ROWS,et),oe.pixelStorei(B.UNPACK_SKIP_IMAGES,it);let cs=A.isDataArrayTexture||A.isData3DTexture,hs=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ti=Se.get(A),Qr=Se.get(k),Si=Se.get(ti.__renderTarget),Bc=Se.get(Qr.__renderTarget);oe.bindFramebuffer(B.READ_FRAMEBUFFER,Si.__webglFramebuffer),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Bc.__webglFramebuffer);for(let ea=0;ea<Ce;ea++)cs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,ee,it+ea),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.get(k).__webglTexture,_e,Ht+ea)),B.blitFramebuffer(Ue,et,Ue+Te,et+Ae,Pe,Ze,Pe+Te,Ze+Ae,B.DEPTH_BUFFER_BIT,B.NEAREST);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||Se.has(A)){let ti=Se.get(A),Qr=Se.get(k);oe.bindFramebuffer(B.READ_FRAMEBUFFER,G),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Si=0;Si<Ce;Si++)cs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ti.__webglTexture,ee,it+Si):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ti.__webglTexture,ee),hs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qr.__webglTexture,_e,Ht+Si):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qr.__webglTexture,_e),ee!==0?B.blitFramebuffer(Ue,et,Ue+Te,et+Ae,Pe,Ze,Pe+Te,Ze+Ae,B.COLOR_BUFFER_BIT,B.NEAREST):hs?B.copyTexSubImage3D(vt,_e,Pe,Ze,Ht+Si,Ue,et,Te,Ae):B.copyTexSubImage2D(vt,_e,Pe,Ze,Ue,et,Te,Ae);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else hs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(vt,_e,Pe,Ze,Ht,Te,Ae,Ce,Et,Qe,St.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(vt,_e,Pe,Ze,Ht,Te,Ae,Ce,Et,St.data):B.texSubImage3D(vt,_e,Pe,Ze,Ht,Te,Ae,Ce,Et,Qe,St):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_e,Pe,Ze,Te,Ae,Et,Qe,St.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_e,Pe,Ze,St.width,St.height,Et,St.data):B.texSubImage2D(B.TEXTURE_2D,_e,Pe,Ze,Te,Ae,Et,Qe,St);oe.pixelStorei(B.UNPACK_ROW_LENGTH,Wt),oe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ze),oe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),oe.pixelStorei(B.UNPACK_SKIP_ROWS,zn),oe.pixelStorei(B.UNPACK_SKIP_IMAGES,Uc),_e===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(vt),oe.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&we.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?we.setTextureCube(A,0):A.isData3DTexture?we.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?we.setTexture2DArray(A,0):we.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){W=0,F=0,j=null,oe.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Uu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};function od(i,e){if(e===Pu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ya||e===uo){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Ya)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Jm(i){let e=new Map,t=new Map,n=i.clone();return $m(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),l=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=l.map(function(o){return t.get(o)}),a.bind(a.skeleton,a.bindMatrix)}),n}function $m(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)$m(i.children[n],e.children[n],t)}var mc=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new gc(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new gc(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rd(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=ki.extractUrlBase(e);s=ki.resolveURL(c,this.path)}else s=ki.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},o=new Fa(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},l={},o=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===ng){try{s[$e.KHR_BINARY_GLTF]=new Cd(e)}catch(u){r&&r(u);return}a=JSON.parse(s[$e.KHR_BINARY_GLTF].content)}else a=JSON.parse(o.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Fd(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],p=a.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:s[u]=new dd;break;case $e.KHR_DRACO_MESH_COMPRESSION:s[u]=new Pd(a,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:s[u]=new Ld;break;case $e.KHR_MESH_QUANTIZATION:s[u]=new Id;break;default:p.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(l),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function eM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ud=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new Le(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],mn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new ro(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new io(h),c.distance=u;break;case"spot":c=new no(h),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),gi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],l=(a.extensions&&a.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},dd=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let r=[];e.color=new Le(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],mn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,fn))}return Promise.all(r)}},pd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},fd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_d=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,fn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],mn),Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],mn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,fn)),Promise.all(r)}},Sd=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Ed=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Td=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},wd=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},Ad=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},gc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(l){let o=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,p=new Uint8Array(l,o,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,p,r.mode,r.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(d),h,u,p,r.mode,r.filter),d})})}else return null}},Rd=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Nn.TRIANGLES&&c.mode!==Nn.TRIANGLE_STRIP&&c.mode!==Nn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,l=[],o={};for(let c in s)l.push(this.parser.getDependency("accessor",s[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],p=c[0].count,d=[];for(let f of u){let _=new Fe,g=new w,m=new Ct,v=new w(1,1,1),b=new Us(f.geometry,f.material,p);for(let y=0;y<p;y++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,y),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,y),o.SCALE&&v.fromBufferAttribute(o.SCALE,y),b.setMatrixAt(y,_.compose(g,m,v));let x=null;for(let y in o)if(y==="_COLOR_0"){let M=o[y];b.instanceColor=new Ni(M.array,M.itemSize,M.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(x===null){let S=b.geometry;x=new at,x.name=S.name;for(let C in S.attributes)x.setAttribute(C,S.attributes[C]);for(let C in S.morphAttributes)x.morphAttributes[C]=S.morphAttributes[C];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let C of S.groups)x.addGroup(C.start,C.count,C.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),b.geometry=x}let M=o[y];x.setAttribute(y,new Ni(M.array,M.itemSize,M.normalized))}xt.prototype.copy.call(b,f),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ng="glTF",_o=12,Zm={JSON:1313821514,BIN:5130562},Cd=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ng)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-_o,a=new DataView(e,_o),s=0;for(;s<r;){let l=a.getUint32(s,!0);s+=4;let o=a.getUint32(s,!0);if(s+=4,o===Zm.JSON){let c=new Uint8Array(e,_o+s,l);this.content=n.decode(c)}else if(o===Zm.BIN){let c=_o+s;this.body=e.slice(c,c+l)}s+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,l={},o={},c={};for(let h in s){let u=Nd[h]||h.toLowerCase();l[u]=s[h]}for(let h in e.attributes){let u=Nd[h]||h.toLowerCase();if(s[h]!==void 0){let p=n.accessors[e.attributes[h]],d=Za[p.componentType];c[u]=d.name,o[u]=p.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,p){r.decodeDracoFile(h,function(d){for(let f in d.attributes){let _=d.attributes[f],g=o[f];g!==void 0&&(_.normalized=g)}u(d)},l,c,mn,p)})})}},Ld=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Id=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},_c=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=r-t,u=(n-t)/h,p=u*u,d=p*u,f=e*c,_=f-c,g=-2*d+3*p,m=d-p,v=1-g,b=m-p+u;for(let x=0;x!==l;x++){let y=s[_+x+l],M=s[_+x+o]*h,S=s[f+x+l],C=s[f+x]*h;a[x]=v*y+b*M+g*S+m*C}return a}},tM=new Ct,Dd=class extends _c{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return tM.fromArray(a).normalize().toArray(a),a}},Nn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Za={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qm={9728:Xn,9729:Jt,9984:ec,9985:Xa,9986:Fr,9987:Kn},eg={33071:qa,33648:Ql,10497:Wa},ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nM={CUBICSPLINE:void 0,LINEAR:oc,STEP:Cu},cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Dr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:sr})),i.DefaultMaterial}function Hr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rM(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],l=[],o=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let p=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;s.push(p)}if(r){let p=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;l.push(p)}if(a){let p=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;o.push(p)}}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],u=c[1],p=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),a&&(i.morphAttributes.color=p),i.morphTargetsRelative=!0,i})}function aM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sM(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hd(t.attributes):e=i.indices+":"+hd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+hd(i.targets[n]);return e}function hd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Od(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lM=new Fe,Fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);r=n&&o?parseInt(o[1],10):-1,a=l.indexOf("Firefox")>-1,s=a?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new to(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let l={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return Hr(a,l,r),gi(l,r),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let l=0,o=s.length;l<o;l++)e[s[l]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,l)=>{let o=this.associations.get(s);o!=null&&this.associations.set(l,o);for(let[c,h]of s.children.entries())a(h,l.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(ki.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=ld[r.type],l=Za[r.componentType],o=r.normalized===!0,c=new l(r.count*s);return Promise.resolve(new jt(c,s,o))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let l=s[0],o=ld[r.type],c=Za[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*o,p=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,f=r.normalized===!0,_,g;if(d&&d!==u){let m=Math.floor(p/d),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,b=t.cache.get(v);b||(_=new c(l,m*d,r.count*d/h),b=new Rr(_,d/h),t.cache.add(v,b)),g=new tr(b,o,p%d/h,f)}else l===null?_=new c(r.count*o):_=new c(l,p,r.count*o),g=new jt(_,o,f);if(r.sparse!==void 0){let m=ld.SCALAR,v=Za[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,y=new v(s[1],b,r.sparse.count*m),M=new c(s[2],x,r.sparse.count*o);l!==null&&(g=new jt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,C=y.length;S<C;S++){let I=y[S];if(g.setX(I,M[S*o]),o>=2&&g.setY(I,M[S*o+1]),o>=3&&g.setZ(I,M[S*o+2]),o>=4&&g.setW(I,M[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=f}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],l=this.textureLoader;if(s.uri){let o=n.manager.getHandler(s.uri);o!==null&&(l=o)}return this.loadTextureImage(e,a,l)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],l=a.images[t],o=(l.uri||l.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let p=(a.samplers||{})[s.sampler]||{};return h.magFilter=Qm[p.magFilter]||Jt,h.minFilter=Qm[p.minFilter]||Kn,h.wrapS=eg[p.wrapS]||Wa,h.wrapT=eg[p.wrapT]||Wa,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xn&&h.minFilter!==Jt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(p=>p.clone());let s=r.images[e],l=self.URL||self.webkitURL,o=s.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)h=n.getDependency("bufferView",s.bufferView).then(function(p){return new Promise(function(d,f){t.parse(p,d,f)})});else{if(s.bufferView!==void 0)o=n.getDependency("bufferView",s.bufferView).then(function(p){c=!0;let d=new Blob([p],{type:s.mimeType});return o=l.createObjectURL(d),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(o).then(function(p){return new Promise(function(d,f){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){let m=new Ft(g);m.needsUpdate=!0,d(m)}),t.load(ki.resolveURL(p,a.path),_,void 0,f)})})}let u=h.then(function(p){return c===!0&&l.revokeObjectURL(o),gi(p,s),p.userData.mimeType=s.mimeType||oM(s.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),p});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[$e.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=a.associations.get(s);s=a.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(s,l),a.associations.set(s,o)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Aa,an.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new nr,an.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(r||a||s){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),a&&(l+="vertex-colors:"),s&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),a&&(o.vertexColors=!0),s&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Dr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,l={},o=a.extensions||{},c=[];if(o[$e.KHR_MATERIALS_UNLIT]){let u=r[$e.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(l,a,t))}else{let u=a.pbrMetallicRoughness||{};if(l.color=new Le(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let p=u.baseColorFactor;l.color.setRGB(p[0],p[1],p[2],mn),l.opacity=p[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,fn)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,l)})))}a.doubleSided===!0&&(l.side=ln);let h=a.alphaMode||cd.OPAQUE;if(h===cd.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===cd.MASK&&(l.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Ot&&(c.push(t.assignTexture(l,"normalMap",a.normalTexture)),l.normalScale=new se(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;l.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==Ot&&(c.push(t.assignTexture(l,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Ot){let u=a.emissiveFactor;l.emissive=new Le().setRGB(u[0],u[1],u[2],mn)}return a.emissiveTexture!==void 0&&s!==Ot&&c.push(t.assignTexture(l,"emissiveMap",a.emissiveTexture,fn)),Promise.all(c).then(function(){let u=new s(l);return a.name&&(u.name=a.name),gi(u,a),t.associations.set(u,{materials:e}),a.extensions&&Hr(r,u,a),u})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(l){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return tg(o,l,t)})}let s=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],h=sM(c),u=r[h];if(u)s.push(u.promise);else{let p;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?p=a(c):p=tg(new at,c,t),c.mode===Nn.TRIANGLE_STRIP?p=p.then(d=>od(d,uo)):c.mode===Nn.TRIANGLE_FAN&&(p=p.then(d=>od(d,Ya))),r[h]={primitive:c,promise:p},s.push(p)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,l=[];for(let o=0,c=s.length;o<c;o++){let h=s[o].material===void 0?iM(this.cache):this.getDependency("material",s[o].material);l.push(h)}return l.push(t.loadGeometries(s)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],u=[];for(let d=0,f=h.length;d<f;d++){let _=h[d],g=s[d],m,v=c[d];if(g.mode===Nn.TRIANGLES||g.mode===Nn.TRIANGLE_STRIP||g.mode===Nn.TRIANGLE_FAN||g.mode===void 0){let b=a.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&x?new Os(_,v):new tt(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Nn.LINES)m=new Lr(_,v);else if(g.mode===Nn.LINE_STRIP)m=new Pr(_,v);else if(g.mode===Nn.LINE_LOOP)m=new ks(_,v);else if(g.mode===Nn.POINTS)m=new zs(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&aM(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),gi(m,a),g.extensions&&Hr(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,f=u.length;d<f;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return a.extensions&&Hr(r,u[0],a),u[0];let p=new un;a.extensions&&Hr(r,p,a),t.associations.set(p,{meshes:e});for(let d=0,f=u.length;d<f;d++)p.add(u[d]);return p})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new It(Dn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Nr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,l=[],o=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){l.push(u);let p=new Fe;a!==null&&p.fromArray(a.array,c*16),o.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Fs(l,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],l=[],o=[],c=[],h=[];for(let u=0,p=r.channels.length;u<p;u++){let d=r.channels[u],f=r.samplers[d.sampler],_=d.target,g=_.node,m=r.parameters!==void 0?r.parameters[f.input]:f.input,v=r.parameters!==void 0?r.parameters[f.output]:f.output;_.node!==void 0&&(s.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",v)),c.push(f),h.push(_))}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(u){let p=u[0],d=u[1],f=u[2],_=u[3],g=u[4],m=[];for(let b=0,x=p.length;b<x;b++){let y=p[b],M=d[b],S=f[b],C=_[b],I=g[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=n._createAnimationTracks(y,M,S,C,I);if(R)for(let z=0;z<R.length;z++)m.push(R[z])}let v=new Oa(a,void 0,m);return gi(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(l){if(l.isMesh)for(let o=0,c=r.weights.length;o<c;o++)l.morphTargetInfluences[o]=r.weights[o]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],l=r.children||[];for(let c=0,h=l.length;c<h;c++)s.push(n.getDependency("node",l[c]));let o=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),o]).then(function(c){let h=c[0],u=c[1],p=c[2];p!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(p,lM)});for(let d=0,f=u.length;d<f;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,f=u[0];h.pivot=new w().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],f.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",l=[],o=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),a.camera!==void 0&&l.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(a.isBone===!0?h=new Ta:c.length>1?h=new un:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,p=c.length;u<p;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),gi(h,a),a.extensions&&Hr(n,h,a),a.matrix!==void 0){let u=new Fe;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new un;n.name&&(a.name=r.createUniqueName(n.name)),gi(a,n),n.extensions&&Hr(t,a,n);let s=n.nodes||[],l=[];for(let o=0,c=s.length;o<c;o++)l.push(r.getDependency("node",s[o]));return Promise.all(l).then(function(o){for(let h=0,u=o.length;h<u;h++){let p=o[h];p.parent!==null?a.add(Jm(p)):a.add(p)}let c=h=>{let u=new Map;for(let[p,d]of r.associations)(p instanceof an||p instanceof Ft)&&u.set(p,d);return h.traverse(p=>{let d=r.associations.get(p);d!=null&&u.set(p,d)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],l=e.name?e.name:e.uuid,o=[];function c(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}cr[a.path]===cr.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let h;switch(cr[a.path]){case cr.weights:h=Ui;break;case cr.rotation:h=li;break;case cr.translation:case cr.scale:h=Bi;break;default:n.itemSize===1?h=Ui:h=Bi;break}let u=r.interpolation!==void 0?nM[r.interpolation]:oc,p=this._getArrayFromAccessor(n);for(let d=0,f=o.length;d<f;d++){let _=new h(o[d]+"."+cr[a.path],t.array,p,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),s.push(_)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Od(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof li?Dd:_c;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cM(i,e,t){let n=e.attributes,r=new yt;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(r.set(new w(o[0],o[1],o[2]),new w(c[0],c[1],c[2])),l.normalized){let h=Od(Za[l.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let l=new w,o=new w;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let p=t.json.accessors[u.POSITION],d=p.min,f=p.max;if(d!==void 0&&f!==void 0){if(o.setX(Math.max(Math.abs(d[0]),Math.abs(f[0]))),o.setY(Math.max(Math.abs(d[1]),Math.abs(f[1]))),o.setZ(Math.max(Math.abs(d[2]),Math.abs(f[2]))),p.normalized){let _=Od(Za[p.componentType]);o.multiplyScalar(_)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let s=new rn;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function tg(i,e,t){let n=e.attributes,r=[];function a(s,l){return t.getDependency("accessor",s).then(function(o){i.setAttribute(l,o)})}for(let s in n){let l=Nd[s]||s.toLowerCase();l in i.attributes||r.push(a(n[s],l))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(s)}return Je.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),gi(i,e),cM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?rM(i,e.targets,t):i})}var ig={type:"change"},Bd={type:"start"},ag={type:"end"},vc=new si,rg=new nn,hM=Math.cos(70*Dn.DEG2RAD),kt=new w,gn=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ud=1e-6,bc=class extends so{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rr.ROTATE,MIDDLE:rr.DOLLY,RIGHT:rr.PAN},this.touches={ONE:ar.ROTATE,TWO:ar.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Ct,this._lastTargetPosition=new w,this._quat=new Ct().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ga,this._sphericalDelta=new Ga,this._scale=1,this._panOffset=new w,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new w,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dM.bind(this),this._onPointerDown=uM.bind(this),this._onPointerUp=pM.bind(this),this._onContextMenu=xM.bind(this),this._onMouseWheel=gM.bind(this),this._onKeyDown=_M.bind(this),this._onTouchStart=vM.bind(this),this._onTouchMove=bM.bind(this),this._onMouseDown=fM.bind(this),this._onMouseMove=mM.bind(this),this._interceptControlDown=yM.bind(this),this._interceptControlUp=MM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ig),this.update(),this.state=rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),r<-Math.PI?r+=gn:r>Math.PI&&(r-=gn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let l=kt.length();s=this._clampDistance(l*this._scale);let o=l-s;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),s=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(vc.origin.copy(this.object.position),vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vc.direction))<hM?this.object.lookAt(this.target):(rg.setFromNormalAndCoplanarPoint(this.object.up,this.target),vc.intersectPlane(rg,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Ud||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ud||this._lastTargetPosition.distanceToSquared(this.target)>Ud?(this.dispatchEvent(ig),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?gn/60*this.autoRotateSpeed*e:gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;kt.copy(r).sub(this.target);let a=kt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,l=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(s,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function uM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function dM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function pM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ag),this.state=rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=rt.DOLLY;break;case rr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rt.ROTATE}break;case rr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Bd)}function mM(i){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function gM(i){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(i.preventDefault(),this.dispatchEvent(Bd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ag))}function _M(i){this.enabled!==!1&&this._handleKeyDown(i)}function vM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ar.ROTATE:if(this.enableRotate===!1){this.state=rt.NONE;break}this._handleTouchStartRotate(i),this.state=rt.TOUCH_ROTATE;break;case ar.PAN:if(this.enablePan===!1){this.state=rt.NONE;break}this._handleTouchStartPan(i),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case ar.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=rt.TOUCH_DOLLY_PAN;break;case ar.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Bd)}function bM(i){switch(this._trackPointer(i),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=rt.NONE}}function xM(i){this.enabled!==!1&&i.preventDefault()}function yM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function MM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?l(e):l(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function l(m){for(var v=new Uint8Array(m.length),b=0;b<m.length;++b){var x=m.charCodeAt(b);v[b]=x>96?x-97:x>64?x-39:x+4}for(var y=0,b=0;b<m.length;++b)v[y++]=v[b]<60?n[v[b]]:(v[b]-60)*64+v[++b];return v.buffer.slice(0,y)}function o(m,v,b,x,y,M,S){var C=m.exports.sbrk,I=x+3&-4,R=C(I*y),z=C(M.length),D=new Uint8Array(m.exports.memory.buffer);D.set(M,z);var O=v(R,x,y,z,M.length);if(O==0&&S&&S(R,I,y),b.set(D.subarray(R,R+x*y)),C(R-C(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],p=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(b){var x=b.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function f(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),b=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(b),y=u.length;y<m;++y)u[y]=d(x);for(var y=m;y<u.length;++y)u[y].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function _(m,v,b,x,y){for(var M=u[0],S=1;S<u.length;++S)u[S].pending<M.pending&&(M=u[S]);return new Promise(function(C,I){var R=new Uint8Array(b),z=++p;M.pending+=m,M.requests[z]={resolve:C,reject:I},M.object.postMessage({id:z,count:m,size:v,source:R,mode:x,filter:y},[R.buffer])})}function g(m){var v=m.data;self.ready.then(function(b){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);o(b,b.exports[v.mode],x,v.count,v.size,v.source,b.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:v.id,count:v.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(m){f(m)},decodeVertexBuffer:function(m,v,b,x,y){o(a,a.exports.meshopt_decodeVertexBuffer,m,v,b,x,a.exports[c[y]])},decodeIndexBuffer:function(m,v,b,x){o(a,a.exports.meshopt_decodeIndexBuffer,m,v,b,x)},decodeIndexSequence:function(m,v,b,x){o(a,a.exports.meshopt_decodeIndexSequence,m,v,b,x)},decodeGltfBuffer:function(m,v,b,x,y,M){o(a,a.exports[h[y]],m,v,b,x,a.exports[c[M]])},decodeGltfBufferAsync:function(m,v,b,x,y){return u.length>0?_(m,v,b,h[x],c[y]):s.then(function(){var M=new Uint8Array(m*v);return o(a,a.exports[h[x]],M,m,v,b,a.exports[c[y]]),M})}}})();var SM=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],EM=["#vistas",".barra","#pasos","#b-sonido"],TM=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],og=["#pasos"];function lg({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:l=()=>!0,margen:o=1.25,pegado:c=.028,marco:h=!1,cambio:u=()=>{}}){let p={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function d(){let H=t.getBoundingClientRect();if(!H.width||!H.height)return null;let Y=Ee=>{let ve=document.querySelector(Ee);if(!ve||ve.hidden||ve.closest("[hidden]"))return null;let Z=ve.getBoundingClientRect(),he=H.left+H.width*.3,P=H.right-H.width*.3;return Z.width&&Z.height&&Z.right>he&&Z.left<P&&Z.bottom>H.top&&Z.top<H.bottom?Z:null},ie=H.top+H.height*.5,de=Ee=>(Ee.top+Ee.bottom)/2,ce=Ee=>{let ve=0,Z=H.height;for(let he of EM){let P=og.includes(he);if(P&&!Ee)continue;let J=Y(he);J&&(P?de(J)<ie:J.top-H.top<H.height*.5)&&(ve=Math.max(ve,J.bottom-H.top+6))}for(let he of TM){let P=og.includes(he);if(P&&!Ee)continue;let J=Y(he);J&&(P?de(J)>=ie:J.bottom-H.top>H.height*.5)&&(Z=Math.min(Z,J.top-H.top-6))}return{a:ve,b:Z}},fe=ce(!0);return fe.b-fe.a<H.height*.3&&(fe=ce(!1)),fe.b-fe.a<H.height*.3?{a:0,b:H.height}:fe}function f(){let H=t.clientWidth,Y=t.clientHeight;if(!(!H||!Y)){if(p.a<=.5&&Math.abs(p.b-Y)<=.5)i.clearViewOffset(),i.aspect=H/Y,p.puesto=!1;else{let ie=Math.max(1,p.b-p.a);i.aspect=H/ie,i.setViewOffset(H,ie,0,-p.a,H,Y),p.puesto=!0}p.aspecto=i.aspect,i.updateProjectionMatrix(),u()}}function _(H){if(H-p.t>160){p.t=H;let ce=d();ce&&(p.b||(p.a=ce.a,p.b=ce.b),p.ta=ce.a,p.tb=ce.b)}let Y=(ce,fe)=>Math.abs(ce-fe)<.5,ie=Y(p.a,p.ta)?p.ta:p.a+(p.ta-p.a)*.22,de=Y(p.b,p.tb)?p.tb:p.b+(p.tb-p.b)*.22;(ie!==p.a||de!==p.b||Math.abs(i.aspect-p.aspecto)>1e-6)&&(p.a=ie,p.b=de,f())}function g(){p.a=0,p.b=0,p.t=-1e9,p.puesto&&(i.clearViewOffset(),p.puesto=!1)}let m=new hi,v=new w,b=new w,x=new yt,y={rescates:0,dobles:0},M=!1,S=0,C=0,I=-1e9,R=new w(1e9,0,0);function z(){e.maxDistance=Math.max(e.minDistance*2,r()*o)}function D(H,Y,ie){b.subVectors(Y,H);let de=b.length();return m.set(H,b.divideScalar(de)),m.near=0,m.far=de,m.intersectObjects(ie,!1).length}function O(H=n(),Y=i.position){if(!H.length)return!1;for(let ie of SM)if(v.copy(Y).addScaledVector(ie,4),D(v,Y,H)<=D(Y,v,H))return!1;return!0}function G(H=n()){return H.length?(i.getWorldDirection(b),m.set(i.position,b),m.near=0,m.far=c,m.intersectObjects(H,!1).length>0):!1}function q(){let H=n(),Y=new yt,ie=new w,de=new hi,ce={dentro:null,pegada:null};for(let fe of H){if(Y.setFromObject(fe),Y.isEmpty())continue;let Ee=Y.max.x-Y.min.x>.03&&Y.max.z-Y.min.z>.03;Y.getCenter(ie),de.set(ie.clone().setY(Y.max.y+.05),new w(0,-1,0));let ve=de.intersectObject(fe,!1)[0];de.set(ie.clone().setY(Y.min.y-.05),new w(0,1,0));let Z=de.intersectObject(fe,!1)[0];if(ve){if(!ce.pegada&&Ee&&(ce.pegada={p:[ve.point.x+5e-4,ve.point.y+.012,ve.point.z],t:[ve.point.x,ve.point.y-.2,ve.point.z]}),!ce.dentro&&Z&&ve.point.y-Z.point.y>.004){let he=ve.point.clone().lerp(Z.point,.5);O(H,he)&&(ce.dentro={p:he.toArray(),t:[he.x+.1,he.y-.08,he.z+.08]})}if(ce.dentro&&ce.pegada)break}}return ce}let W=(H,Y)=>!!l({clientX:H,clientY:Y}),F=()=>i.position.distanceTo(e.target);function j(H){if(h&&_(H),e.enablePan&&H-I>2e3){I=H,x.makeEmpty();for(let ie of n())x.expandByObject(ie)}if(e.enablePan&&!x.isEmpty()&&e.target.clamp(x.min,x.max),M||!s()||H-S<220||(S=H,R.distanceToSquared(i.position)<1e-10&&!C))return;R.copy(i.position);let Y=n();O(Y)||G(Y)?++C>=2&&(C=0,y.rescates++,a()):C=0}e.addEventListener("start",()=>{M=!0}),e.addEventListener("end",()=>{M=!1,R.set(1e9,0,0)});let ne=new Set,le=null,me=null;t.addEventListener("pointerdown",H=>{ne.add(H.pointerId),le=ne.size===1?{x:H.clientX,y:H.clientY,t:performance.now(),id:H.pointerId}:null,ne.size>1&&(me=null)});let K=H=>{ne.delete(H.pointerId),le?.id===H.pointerId&&(le=null)};return t.addEventListener("pointercancel",K),t.addEventListener("pointerup",H=>{let Y=le;K(H);let ie=performance.now();if(!Y||Y.id!==H.pointerId||ie-Y.t>300||Math.hypot(H.clientX-Y.x,H.clientY-Y.y)>10){me=null;return}if(me&&ie-me.t<380&&Math.hypot(H.clientX-me.x,H.clientY-me.y)<36){me=null,l(H)&&setTimeout(()=>{s()!==!1&&(y.dobles++,a())},0);return}me=l(H)?{x:H.clientX,y:H.clientY,t:ie}:null}),z(),Object.assign(y,{limites:z,revisar:j,sinMarco:g,dentro:O,pegada:G,posesDePrueba:q,libreEn:W,distancia:F,marco:()=>({a:p.a,b:p.b}),medirMarco:d})}function cg(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var UA=new It;function hg({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],l=null,o=null,c=0;function h(_){o=null,cancelAnimationFrame(c),delete n.dataset.viaja,l=_&&_.length?_:null,l||(n.hidden=!0)}function u(_){let g=typeof _=="function"?_():_;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function p(_,{hacia:g=null,ciclo:m=1700}={}){if(l=null,cancelAnimationFrame(c),o=_?{que:_,hacia:g,ciclo:m,t0:performance.now()}:null,!o){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let v=()=>{o&&(d(),c=requestAnimationFrame(v))};v()}function d(_=performance.now()){let g=u(o.que),m=o.hacia?u(o.hacia):null;if(!g){n.hidden=!0;return}let v=g.x,b=g.y-6;if(m){let M=(_-o.t0)%o.ciclo/o.ciclo,S=Math.min(1,Math.max(0,(M-.15)/.6)),C=S*S*(3-2*S);v=g.x+(m.x-g.x)*C,b=g.y-6+(m.y-g.y)*C}let x=(n.parentElement||i).getBoundingClientRect(),y=22;v=Math.min(x.right-y,Math.max(x.left+y,v)),b=Math.min(x.bottom-4,Math.max(x.top+50,b)),n.hidden=!1,n.style.left=`${v-x.left}px`,n.style.top=`${b-x.top}px`,n.style.setProperty("--giro","0deg")}function f(){if(o){d();return}if(!l||!e||!t){n.hidden=!0;return}a.length=0;for(let R of l)R.traverse(z=>{var G;let D=z.geometry;if(!D?.attributes?.position)return;D.boundingBox||D.computeBoundingBox();let O=D.boundingBox;if(!O.isEmpty()){z.updateWorldMatrix(!0,!1);for(let q=0;q<8;q++){let W=s[G=a.length]||(s[G]=new w);a.push(W.set(q&1?O.max.x:O.min.x,q&2?O.max.y:O.min.y,q&4?O.max.z:O.min.z).applyMatrix4(z.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let _=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!_.width||!_.height){n.hidden=!0;return}let m=1/0,v=-1/0,b=1/0,x=-1/0,y=0;for(let R of a){if(r.copy(R).project(e),r.z>1){y++;continue}let z=(r.x+1)/2*_.width,D=(1-r.y)/2*_.height;m=Math.min(m,z),v=Math.max(v,z),b=Math.min(b,D),x=Math.max(x,D)}if(y===a.length){n.hidden=!0;return}let M=(m+v)/2,S=Math.max(b-10,(b+x)/2-24),C=0,I=30;if(M<I||M>_.width-I||S<I+26||S>_.height-I){let R=_.width/2,z=_.height/2,D=Math.min(_.width-I,Math.max(I,M)),O=Math.min(_.height-I,Math.max(I+26,S));(D!==M||O!==S+0)&&(C=Math.atan2(S-z,M-R)*180/Math.PI-90),M=D,S=O}n.hidden=!1,n.style.left=`${_.left-g.left+M}px`,n.style.top=`${_.top-g.top+S}px`,n.style.setProperty("--giro",`${C}deg`)}return{apuntar:h,apuntar2D:p,colocar:f,el:n,en2D:()=>!!o}}var wM={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function ug({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],l=document.createElement("section");l.className="kit-bienvenida",l.id="bienvenida",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","bienvenida-titulo"),l.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(l);let o=p=>l.querySelector("#"+p),c=0,h=()=>{let p=s[c];o("bienvenida-dibujo").innerHTML=wM[p.dibujo]||"",o("bienvenida-num").textContent=`${c+1} de ${s.length}`,o("bienvenida-titulo").textContent=p.titulo,o("bienvenida-texto").textContent=p.texto,o("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",o("bienvenida-saltar").hidden=c===s.length-1},u=p=>{l.remove();try{localStorage.setItem(i,"1")}catch{}n?.(p)};return o("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?u(!0):(c++,h())}),o("bienvenida-saltar").addEventListener("click",()=>u(!1)),l.addEventListener("keydown",p=>{p.key==="Escape"&&u(!1)}),h(),o("bienvenida-sig").focus(),{cerrar:u,el:l}}var AM=`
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
}`,RM=`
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
}`,pg=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,fg=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var CM=`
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
}`,PM=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,LM={value:0},vo={value:new w},zd={value:0},kd=new Map,GA=new Le("#fff3c4"),IM=new Le("#c9c2ae"),DM={led:null};function NM(i){let e=new Le("#"+i),t={};return e.getHSL(t,fn),new Le().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,fn)}var dg=!1;var OM={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function hr(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(kd.has(i.name))return kd.get(i.name);let r;if(t==="flama"||t==="luz")r=new sn({vertexShader:CM,fragmentShader:PM,transparent:!0,depthWrite:!1,blending:ui,side:ln,uniforms:{uColor:{value:new Le("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:LM,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new Ot({color:"#"+n}),t==="led"&&(DM.led=r,r.color.copy(IM));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new sn({vertexShader:AM,fragmentShader:RM,uniforms:{uColor:{value:new Le("#"+n)},uSol:vo,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:zd,...dg?{uPapel:{value:t==="toon"?OM[n]??.2:0}}:{}},...dg?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:ln})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,kd.set(i.name,r),r}function bo(i,e,t=null){let n=new tt(i.geometry,t||new sn({vertexShader:pg,fragmentShader:fg,side:qt,uniforms:{uGrosor:{value:e},uColor:{value:NM(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function xc(i="#a8323e"){return new sn({vertexShader:pg,fragmentShader:fg,side:qt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Le(i)}}})}var Ne=null,_i=null,yo=null,bg=null,xo=null,En=!1,FM=!1,xg="codice-volumen",ur=(()=>{try{let i=parseFloat(localStorage.getItem(xg));return i>=0&&i<=1?i:.6}catch{return .6}})(),yg=()=>ur,Mg=i=>i*i*1.1;function UM(i){ur=Math.min(1,Math.max(0,i));try{localStorage.setItem(xg,String(ur))}catch{}yo&&yo.gain.setTargetAtTime(Mg(ur),Ne.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(ur*100)&&(e.value=Math.round(ur*100))}var Mo=()=>En;function Sg(){if(!Ne){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Ne=new i,_i=Ne.createGain(),_i.gain.value=0;let e=Ne.createBiquadFilter(),t=Ne.createBiquadFilter(),n=Ne.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,yo=Ne.createGain(),yo.gain.value=Mg(ur),_i.connect(e).connect(t).connect(n).connect(yo).connect(Ne.destination);let r=Ne.sampleRate,a=Ne.createBuffer(1,r,r),s=a.getChannelData(0);for(let l=0;l<r;l++)s[l]=Math.random()*2-1;bg=a}En=!En,En&&(Ne.resume?.(),HM()),_i.gain.setTargetAtTime(En?1:0,Ne.currentTime,.015),jM();for(let i of Object.keys(es))Hd(i);return En}var BM=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),kM=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],yc={},es={},Mc={},zM=.2;function GM(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,zM/n):1}var mg=!1;function HM(){if(!(mg||!Ne)){mg=!0;for(let i of kM)fetch(new URL(i+".mp3",BM)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Ne.decodeAudioData(e,t,n))).then(e=>{yc[i]=e,Mc[i]=GM(e),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let t of Object.keys(es))Hd(t)}).catch(()=>{})}}function Hi(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0}={}){let s=yc[i];if(!s)return!1;if(dr>=Tg)return!0;e*=Mc[i]||1;let l=Ne.currentTime+a,o=Ne.createBufferSource(),c=Ne.createGain();return o.buffer=s,o.playbackRate.value=t,dr++,o.onended=()=>{dr--},r?(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(e,l+.04),c.gain.setValueAtTime(e,l+r-.08),c.gain.linearRampToValueAtTime(1e-4,l+r)):c.gain.value=e,o.connect(c).connect(_i),r?o.start(l,n,r+.02):o.start(l,n),!0}function Eg(i,e,t=1){let n=es[i]||(es[i]={on:!1,vol:1,nodo:null});n.on===!!e&&n.vol===t||(n.on=!!e,n.vol=t,Hd(i))}function Hd(i){let e=es[i];if(!e||!Ne)return;let t=En&&e.on&&yc[i];if(t&&!e.nodo){let n=Ne.createBufferSource(),r=Ne.createGain(),a=yc[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Ne.currentTime),r.gain.setTargetAtTime(e.vol*.6*(Mc[i]||1),Ne.currentTime,.12),n.connect(r).connect(_i),n.start(0,.15),e.nodo={f:n,g:r},cn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(Mc[i]||1),Ne.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Ne.currentTime,.08),n.stop(Ne.currentTime+.5)}}function cn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var Tg=8,gg={},dr=0;function VM(i,e){let t=performance.now();return t-(gg[i]??-1e9)<e?!1:(gg[i]=t,!0)}function Zt(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Ne.createBufferSource(),l=Ne.createBiquadFilter(),o=Ne.createGain();s.buffer=bg,l.type=a,l.frequency.value=e,l.Q.value=t,o.gain.setValueAtTime(r,i),o.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(l).connect(o).connect(_i),dr++,s.onended=()=>{dr--},s.start(i,Math.random()*.5,n+.02)}function Vr(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Ne.createOscillator(),s=Ne.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(_i),dr++,a.onended=()=>{dr--},a.start(i),a.stop(i+t+.02)}var _n=(i,e=90)=>En&&Ne&&Ne.state!=="closed"&&dr<Tg&&VM(i,e),pr={revolver(){if(!_n("revolver",150)||(cn("revolver"),Hi("clic",{gan:.8,tono:.8})))return;let i=Ne.currentTime;Zt(i,{f:2600,q:5,dur:.025,gan:.55}),Vr(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),Zt(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!_n("trinquete",45)||(cn("trinquete"),Hi("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Ne.currentTime;Zt(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!_n("interruptor",90)||(cn("interruptor"),Hi("interruptor",{gan:.8})))return;let i=Ne.currentTime;Zt(i,{f:1800,q:2,dur:.02,gan:.5}),Vr(i,{f:180,dur:.05,gan:.25}),Zt(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!_n("pinza",120)||(cn("pinza"),Hi("clic",{gan:.6,tono:1.15})))return;let i=Ne.currentTime;Zt(i,{f:3e3,q:4,dur:.02,gan:.5}),Vr(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),Zt(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!_n("vidrio",200)||(cn("vidrio"),Hi("vidrio",{gan:.6})))return;let i=Ne.currentTime;Zt(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])Vr(i+.003,{f:e,dur:n,gan:t});Zt(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!_n("crujido",500))return;cn("crujido");let i=Ne.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;Zt(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}Vr(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!_n("pesa",90)||(cn("pesa"),Hi("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Ne.currentTime;Zt(i,{f:1500,q:4,dur:.018,gan:.45}),Vr(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!_n("tope",120))return;cn("tope");let e=Ne.currentTime;Zt(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),Vr(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!_n("gota",70))return;cn("gota");let e=Ne.currentTime,t=Ne.createOscillator(),n=Ne.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(_i),t.start(e),t.stop(e+.09)},verter(i=.5){if(!_n("verter",100)||(cn("verter"),Hi("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Ne.currentTime,t=Math.min(1,i);Zt(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!_n("hervor",250))return;cn("hervor");let i=Ne.currentTime;for(let e=0;e<3;e++)Zt(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(_n("servir",1200)&&(cn("servir"),!Hi("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)Zt(Ne.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!_n("vertido",400))return;cn("vertido");let i=Ne.currentTime;Zt(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function jM(){if(!Ne)return;let i=En&&FM;if(i&&!xo){let e=Ne.createOscillator(),t=Ne.createOscillator(),n=Ne.createBiquadFilter(),r=Ne.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Ne.currentTime),r.gain.linearRampToValueAtTime(.012,Ne.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(_i),e.start(),t.start(),xo={o:e,o2:t,g:r},cn("zumbido")}else if(!i&&xo){let e=xo,t=Ne.currentTime;xo=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function vn(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var Qa=!1,_g=0;function jr(i){Qa=i,clearTimeout(_g),i&&(_g=setTimeout(()=>jr(!1),6e3)),Gd()}function Gd(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=En&&Qa&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function vg(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(ur*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{UM(+n.value/100),jr(!0)}),n.addEventListener("change",()=>{_n("prueba-volumen",250)&&Hi("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(En&&!Qa){a.stopImmediatePropagation(),a.preventDefault(),jr(!0);return}if(En&&Qa){jr(!1);return}setTimeout(()=>jr(En),0)},!0),addEventListener("pointerdown",a=>{Qa&&!e.contains(a.target)&&!i.contains(a.target)&&jr(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&Qa&&jr(!1)}),new MutationObserver(Gd).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Gd)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",vg):vg());var wg={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},WM=new Set(["y","o","no"]),Ag="A-Za-z_áéíóúñÁÉÍÓÚÑ",Vd=`\\w${Ag.slice(7)}`,qM=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Vd}])|(?![${Vd}.]))|([${Ag}\\d][${Vd}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function XM(i){let e=[],t=qM,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(WM.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function jd(i){if(typeof i!="string")return null;let e=XM(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=l();for(;a("p","o");){t++;let m=l(),v=g;g=b=>v(b)||m(b)}return g}function l(){let g=o();for(;a("p","y");){t++;let m=o(),v=g;g=b=>v(b)&&m(b)}return g}function o(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],v=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(v)m={n:+v[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let b=null;return x=>{let y=x.__t??globalThis.performance.now();return g(x)?(b??(b=y),y-b>=m.n*1e3):(b=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return h()}function h(){let g=p(),m=r();if(a("id","entre")){t++;let v=p();if(!a("p","y"))throw 0;t++;let b=p();return x=>{let y=g(x);return y>=v(x)-1e-9&&y<=b(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let v=p(),b=m.op,x=u();if(x&&(b==="=="||b==="!="))return b==="=="?M=>Math.abs(g(M)-v(M))<=x(M)+1e-9:M=>Math.abs(g(M)-v(M))>x(M)+1e-9;if(x)throw 0;let y=(M,S)=>typeof M=="number"&&typeof S=="number"?Math.abs(M-S)<1e-9:M===S;return{"==":M=>y(g(M),v(M)),"!=":M=>!y(g(M),v(M)),"<":M=>g(M)<v(M)-1e-9,">":M=>g(M)>v(M)+1e-9,"<=":M=>g(M)<=v(M)+1e-9,">=":M=>g(M)>=v(M)-1e-9}[b]}return g}function u(){if(a("op","±"))return t++,p();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=p();if(!a("op",")"))throw 0;return t++,g}return null}function p(){let g=d();for(;a("op","+")||a("op","-");){let m=e[t++].op,v=d(),b=g;g=m==="+"?x=>b(x)+v(x):x=>b(x)-v(x)}return g}function d(){let g=f();for(;a("op","*")||a("op","/");){let m=e[t++].op,v=f(),b=g;g=m==="*"?x=>b(x)*v(x):x=>b(x)/v(x)}return g}function f(){if(a("op","-")){t++;let g=f();return m=>-g(m)}return _()}function _(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&wg[g.id]){let v=wg[g.id];t++;let b=[];if(!a("op",")"))for(b.push(s());a("op",",");)t++,b.push(s());if(!a("op",")"))throw 0;return t++,x=>v(...b.map(y=>y(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:v=>m in v?v[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var Wd=["secundaria","prepa","examen"],KM=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function Cg(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return $M(await t.json(),e)}function Rg(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var YM=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function JM(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return Wd.includes(i)?i:"secundaria"}function $M(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=JM()}={}){let a=KM.filter(S=>!(S in i)),s=[],l=Wd.indexOf(r),o=S=>Wd.indexOf(S.nivel||"secundaria")<=l,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),h=(i.derivadas||[]).map(S=>{let C=t[S.id]||jd(S.formula);return!C&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,C]});function u(S){let C={...S};for(let[I,R]of h)R&&(C[I]=R(C));return C}let p=(S,C,I,R)=>{if(I)return I;let z=jd(C);if(!z)return s.push(`${R} ${S}: ${C}`),null;let D=O=>!!z(u(O));return D.durante=z.durante,D},d=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),f=(S,C,I)=>{let R=S.id||`${I}${C+1}`,z=p(R,S.se_cumple,e[R],"paso"),D=(S.textos||[]).map((W,F)=>({f:p(`${R}.textos${F+1}`,W.si,null,"texto"),texto:W.texto})).filter(W=>W.f),O=S.pide_respuesta,G=typeof O=="object"&&O?O:{},q=O?{variable:G.variable||"respuesta",unidad:G.unidad??YM(S.se_cumple),etiqueta:G.etiqueta||S.titulo||Rg(S.texto),opciones:G.opciones||S.opciones||null,boton:G.boton||null}:null;return{id:R,titulo:S.titulo||Rg(S.texto),corto:S.corto,apunta:S.apunta||null,texto:D.length?W=>D.find(F=>F.f(W))?.texto??S.texto:S.texto,control:S.control||(S.apunta?d[S.apunta]||S.apunta:null),hecho:z||(()=>!1),manual:!z,cadaCuadro:!!z?.durante,pide:q}},_=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:p(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(o).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((C,I)=>{let R=typeof C=="string",z=R?C:C.texto,D=!R&&C.se_cumple?p(`${S.id}.${I+1}`,C.se_cumple,null,"reto"):null;return{...R?{}:C,texto:z,f:D,manual:!D}})})),m=(i.guia||[]).map((S,C)=>f(S,C,"paso")),v={antes:(i.cuidado?.antes||[]).map((S,C)=>f(S,C,"antes")),despues:(i.cuidado?.despues||[]).map((S,C)=>f(S,C,"despues")),seguridad:i.cuidado?.seguridad||[]},b=Object.fromEntries([...v.antes,...m,...v.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])b[S]||a.push(`orden_guiame: ${S}`);let{nota:y,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:u,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(C=>[C,S.nodo]))),controles:i.controles||[],controlDe:d,pasos:m,cuidado:v,guiame:x?x.filter(S=>b[S]).map(S=>b[S]):m,arranqueGuia:M,errores:_,resumenErrores:_.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(o).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var vi=i=>document.getElementById(i),Pg=(i,e,t)=>Math.min(t,Math.max(e,i));function Lg(i){vi("ficha-titulo").textContent=i[0],vi("ficha-sirve").textContent=i[1],vi("ficha-uso").textContent=i[2],vi("ficha-error").textContent=i[3],vi("ficha").hidden=!1}function Ig({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:l,activo:o=()=>!0,cambio:c=()=>{},grosor:h=.0015}){let u=xc(),p=new nr({color:u.uniforms.uColor.value}),d=null,f={nombre:null,t:0,i:0,f:.4};function _(x){if(d?.nombre===x)return;g();let y=i[x];if(!y)return;let M=[];y.traverse(R=>{R.isMesh&&R.material.userData?.tipo&&e(R)===x&&M.push(R)});let S=[],C=new Map;for(let R of M){if(R.material.userData.tipo==="vidrio"){let z=new Lr(new Ca(R.geometry,30),p);z.renderOrder=3,R.add(z),S.push(z)}else{let z=bo(R,h,u);z.renderOrder=3,S.push(z)}if(R.material.isShaderMaterial){if(!C.has(R.material)){let z=R.material.clone();z.uniforms.uSol=vo,z.uniforms.uAtenuar={value:0},C.set(R.material,z)}R.userData.materialOriginal=R.material,R.material=C.get(R.material)}}let I=[];y.traverse(R=>{R.userData?.cvJunta&&R.material.uniforms?.uElegida&&e(R)===x&&(R.material.uniforms.uElegida.value=1,I.push(R))}),d={nombre:x,base:M,extras:S,juntas:I},vi("etiqueta").textContent=l(x),c()}function g(){if(d){for(let x of d.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of d.juntas)x.material.uniforms.uElegida.value=0;for(let x of d.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);d=null,vi("etiqueta").hidden=!0,vi("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,y){let M=1/0,S=1/0,C=-1/0,I=-1/0;for(let R=0;R<8;R++){let z=new w(R&1?x.max.x:x.min.x,R&2?x.max.y:x.min.y,R&4?x.max.z:x.min.z).project(n),D=(z.x+1)/2*y.width,O=(1-z.y)/2*y.height;M=Math.min(M,D),C=Math.max(C,D),S=Math.min(S,O),I=Math.max(I,O)}return{x0:M,y0:S,x1:C,y1:I}}function v(){let x=new yt;for(let y of d.base)x.expandByObject(y);return x}function b(){let x=vi("etiqueta"),y=vi("etiqueta-linea");if(!d||!o()){x.hidden=!0,y.toggleAttribute("hidden",!0);return}let M=v(),S=M.getCenter(new w).project(n),{r:C,arriba:I,abajo:R}=s(),z=a.getBoundingClientRect(),D=(S.x+1)/2*C.width,O=(1-S.y)/2*C.height;if(S.z>1||D<0||D>C.width||O<0||O>C.height){x.hidden=!0,y.toggleAttribute("hidden",!0);return}x.hidden=!1,y.toggleAttribute("hidden",!1);let G=x.offsetWidth,q=x.offsetHeight,W=8,F=26,j=m(M,C),ne=(ve,Z)=>ve+f.f*(Z-ve),le=[{lx:j.x1+F+G/2,ly:O,aire:C.width-W-(j.x1+F+G),dx:ne(D,j.x1),dy:O},{lx:j.x0-F-G/2,ly:O,aire:j.x0-F-G-W,dx:ne(D,j.x0),dy:O},{lx:D,ly:j.y0-F-q/2,aire:j.y0-F-q-I,dx:D,dy:ne(O,j.y0)},{lx:D,ly:j.y1+F+q/2,aire:R-(j.y1+F+q),dx:D,dy:ne(O,j.y1)}],me=ve=>[Pg(ve.lx,G/2+W,C.width-G/2-W),Pg(ve.ly,I+q/2,Math.max(I+q/2,R-q/2))],K=performance.now();if(f.nombre!==d.nombre||K-f.t>250){let ve=U=>{let[X,te]=me(U);return[-.4,0,.4].every(N=>!t({clientX:C.left+X+N*G,clientY:C.top+te}))},Z=(U,X)=>X.aire>U.aire?X:U,he=le.map((U,X)=>({q:U,i:X})).filter(U=>U.q.aire>=0),P=he.filter(U=>ve(U.q)),J=U=>U.find(X=>X.i<2)||(U.length?U.reduce((X,te)=>Z(X.q,te.q)===te.q?te:X):null),T=J(P)||J(he);f.i=T?T.i:le.indexOf(Z(Z(le[0],le[1]),Z(le[2],le[3])));let E=le[f.i],L=f.i===0?j.x1:f.i===1?j.x0:D,V=f.i<2?O:f.i===2?j.y0:j.y1;f.f=[.4,.6,.2,0,.8].find(U=>t({clientX:C.left+D+U*(L-D),clientY:C.top+O+U*(V-O)})===d.nombre)??.4,f.nombre=d.nombre,f.t=K,le[f.i]={...E,dx:D+f.f*(L-D),dy:O+f.f*(V-O)}}let H=le[f.i],[Y,ie]=me(H);x.dataset.lado=String(le.indexOf(H));let de=C.left-z.left,ce=C.top-z.top;x.style.left=`${de+Y}px`,x.style.top=`${ce+ie}px`;let fe=y.querySelector("line"),Ee=y.querySelector("circle");fe.setAttribute("x1",Y),fe.setAttribute("y1",ie),fe.setAttribute("x2",H.dx),fe.setAttribute("y2",H.dy),Ee.setAttribute("cx",H.dx),Ee.setAttribute("cy",H.dy)}return{seleccionar:_,quitar:g,colocar:b,caja:v,rectPantalla:m,material:u,actual:()=>d}}function ZM(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function Sc(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=u=>{n.textContent=u||"",n.hidden=!u},a=u=>{let p=e(u);return typeof p=="string"?r(p):p!==!1&&(r(""),t.reset()),p};if(i.opciones?.length){let u=document.createElement("div");u.className="kit-respuesta-ops",u.setAttribute("role","group"),u.setAttribute("aria-label",i.etiqueta);for(let p of i.opciones){let d=document.createElement("button");d.type="button",d.className="boton",d.textContent=String(p),d.dataset.valor=String(p),d.addEventListener("click",()=>a(p)),u.append(d)}return t.append(u,n),t.addEventListener("submit",p=>p.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let l=document.createElement("span");l.className="kit-respuesta-etiqueta",l.textContent=i.etiqueta;let o=document.createElement("input");o.type="text",o.inputMode="decimal",o.autocomplete="off",o.placeholder="0.0",o.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),o.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(l,o,c);let h=document.createElement("button");return h.type="submit",h.className="boton principal",h.textContent=i.boton||"Responder",t.append(s,h,n),t.addEventListener("submit",u=>{u.preventDefault();let p=ZM(o.value);if(!Number.isFinite(p)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),o.focus();return}a(p)}),t}var fr=i=>document.getElementById(i),Dg=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function Ng({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:l}){let o={activa:!1,paso:0,marcados:0,usado:{}};function c(d){o.activa=d,o.paso=0,o.marcados=0,o.usado={};let f=fr("paso-acciones");f&&(f.dataset.paso=""),d&&l&&l({...s||{}})}function h(d){if(!o.activa)return;for(;o.paso<i.length&&i[o.paso].hecho(d);)o.paso++;let f=Math.min(o.paso+1,i.length),_=o.paso>=i.length;fr("paso-num").textContent=_?"¡Listo!":`Paso ${f} de ${i.length}`,_&&n?.(),fr("paso-texto").textContent=_?t:Dg(i[o.paso],d);let g=_?null:i[o.paso],m=g?.acciones,v=fr("paso-acciones");if(v.dataset.paso!==String(_?-1:o.paso)){v.dataset.paso=String(_?-1:o.paso);let b=(m||[]).map(([x,y])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=x,M.addEventListener("click",y),M});g?.pide&&a&&b.push(Sc(g.pide,x=>a(g.pide.variable,x,g))),v.replaceChildren(...b),v.hidden=!b.length}o.paso>o.marcados&&(e?.pasos(o.paso-o.marcados),o.marcados=o.paso),fr("pasos-barra-txt").textContent=`${f}/${i.length}`,fr("pasos-relleno").style.width=`${Math.min(o.paso,i.length)/i.length*100}%`,fr("pasos-pastilla").textContent=_?"¡Listo!":`Paso ${f} · ${i[o.paso].titulo}`,r?.(o.paso),document.querySelectorAll("#pasos-lista li").forEach((b,x)=>{b.dataset.estado=x<o.paso?"hecho":x===o.paso?"actual":"",b.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<o.paso?" (hecho)":""}`)})}function u(d){let f=i[o.paso];return f?{paso:f,n:o.paso+1,de:i.length,texto:Dg(f,d),control:typeof f.control=="function"?f.control(d):f.control,sentido:f.sentido?.(d)??0,cadaCuadro:!!f.cadaCuadro}:null}function p(d=fr("pasos-lista")){d.replaceChildren(...i.map((f,_)=>{let g=document.createElement("li");return g.textContent=f.titulo,g.dataset.corto=f.corto||f.titulo,g.dataset.k=String(_),g}))}return{G:o,reiniciar:c,evaluar:h,actual:u,llenarLista:p,pasos:i}}var Ec=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function Og(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function Fg(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(l=>l.ok),a=r.length?Math.min(...r.map(l=>l.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([l,o])=>[o,String(i.errores[l]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":Ec(a)]]}function Ug(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}function Bg(i,{sesion:e,alEntrar:t,alSalir:n}={}){let r=i.filter(a=>a.f).map(a=>({e:a,activo:!1}));return{revisar(a){let s=[];for(let l of r){let o=!!l.e.f(a);o&&!l.activo?(l.e.cuenta&&e?.error(l.e.id),s.push(l.e),t?.(l.e,a)):!o&&l.activo&&n?.(l.e,a),l.activo=o}return s},reiniciar(){for(let a of r)a.activo=!1},activos:()=>r.filter(a=>a.activo).map(a=>a.e.id)}}var $n=i=>document.getElementById(i);function On(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function kg({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:l=()=>{},aplicar:o,barajar:c=!1,campo:h=null}){let u={i:0,aciertos:0},p={activo:!1,t0:0,reloj:0,i:0},d=t?.length?t:e?[e]:[],f=()=>d[p.i],_=new Proxy({},{get:(O,G)=>f()?.[G]});function g(O=!0,G="preguntas"){$n("prueba").hidden=!O,O&&(G==="preguntas"&&(u.i=0,u.aciertos=0,m()),$n("prueba-cerrar").focus())}function m(){let[O,G,q,W]=i[u.i],F=$n("prueba-cuerpo"),j=document.createElement("p");j.className="prueba-num",j.textContent=`Pregunta ${u.i+1} de ${i.length}`;let ne=document.createElement("p");ne.className="prueba-pregunta",ne.textContent=O,ne.id="prueba-q";let le=document.createElement("div");le.className="prueba-ops",le.setAttribute("role","group"),le.setAttribute("aria-labelledby","prueba-q");let me=document.createElement("p");me.className="prueba-explica",me.hidden=!0;let K=document.createElement("div");K.className="prueba-botones";let H=G.map((Y,ie)=>ie);if(c)for(let Y=H.length-1;Y>0;Y--){let ie=Math.floor(Math.random()*(Y+1));[H[Y],H[ie]]=[H[ie],H[Y]]}H.forEach(Y=>{let ie=G[Y],de=document.createElement("button");de.type="button",de.className="prueba-op",de.textContent=ie,de.dataset.k=String(Y),de.addEventListener("click",()=>{let ce=Y===q;ce&&u.aciertos++,n?.pregunta(ce),le.querySelectorAll("button").forEach(Ee=>{Ee.disabled=!0,+Ee.dataset.k===q&&(Ee.dataset.estado="bien")}),ce||(de.dataset.estado="mal"),me.textContent=(ce?"¡Correcto! ":`No: es «${G[q]}». `)+W,me.hidden=!1;let fe=u.i===i.length-1;K.replaceChildren(On(fe?"Ver resultado":"Siguiente",()=>{fe?v():(u.i++,m())},!0)),K.querySelector("button").focus()}),le.appendChild(de)}),K.append(On("Saltar al reto",b)),u.i===0&&r&&K.append(On("Resumen de la sesión",()=>{g(!1),r(!0)})),F.replaceChildren(j,ne,le,me,K)}function v(){n?.examen(u.aciertos,i.length);let O=document.createElement("p");O.className="prueba-resultado",O.textContent=`${u.aciertos} de ${i.length} bien`;let G=document.createElement("p");G.className="prueba-explica",G.textContent=u.aciertos===i.length?a:s;let q=document.createElement("div");q.className="prueba-botones",q.append(On("Reto práctico",b,!0),On("Repetir preguntas",()=>g(!0))),$n("prueba-cuerpo").replaceChildren(O,G,q)}function b(){let O=document.createElement("p");O.className="prueba-pregunta",O.textContent=_.titulo;let G=document.createElement("p");G.className="prueba-explica",G.textContent=_.texto;let q=document.createElement("div");q.className="prueba-botones",q.append(On(_.boton,R,!0));let W=[O,G,q];if(d.length>1){let F=document.createElement("p");F.className="prueba-num",F.textContent=`Reto ${p.i+1} de ${d.length}`,W.unshift(F),q.append(On("Otro reto",()=>{I(p.i+1),b()}))}$n("prueba-cuerpo").replaceChildren(...W)}let x=null,y=null,M=document.documentElement;function S(){y?.disconnect(),y=null,x?.remove(),x=null,M.style.removeProperty("--reto-alto")}function C(){S();let O=f(),G=O?.pide;if(!h||!G)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let q=document.createElement("p");q.className="paso-texto",q.textContent=O.datos?.texto||O.texto;let W=document.createElement("div");W.className="kit-reto-respuesta",W.append(Sc({etiqueta:G.etiqueta,unidad:G.unidad,opciones:G.opciones,boton:G.boton||"Listo"},j=>h.alResponder(G.variable,j,O))),x.append(q,W),(h.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let F=()=>{x&&M.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};F(),typeof ResizeObserver=="function"&&(y=new ResizeObserver(F),y.observe(x))}function I(O){return!p.activo&&d.length&&(p.i=(O%d.length+d.length)%d.length),f()}function R(){g(!1),o&&f().arranque&&o({...f().arranque}),f().empezar?.(f()),Object.assign(p,{activo:!0,t0:performance.now()}),$n("reto-reloj").hidden=!1,clearInterval(p.reloj),p.reloj=setInterval(()=>{let O=_.limite-(performance.now()-p.t0);$n("reto-reloj").textContent=`Reto · ${Ec(Math.max(0,O))}`,$n("reto-reloj").classList.toggle("poco",O<2e4),O<=0&&D(!1,_.fueraDeTiempo,"tiempo")},250),C(),f().alEmpezar?.(f())}function z(O,{final:G=!1}={}){if(!p.activo)return null;let q=(f().condiciones||[]).find(W=>W.f&&!W.f(O));return q?G?(D(!1,`Faltó: ${q.texto.charAt(0).toLowerCase()}${q.texto.slice(1)}.`,"condicion"),!1):null:(D(!0),!0)}function D(O,G="",q=O?"logrado":"tiempo"){if(!p.activo)return;let W=performance.now()-p.t0;p.activo=!1,clearInterval(p.reloj),$n("reto-reloj").hidden=!0,S();let F=f();n?.reto({ok:O,ms:Math.round(W),motivo:q,...F.id?{reto:F.id}:{}});let j=document.createElement("p");j.className="prueba-resultado",j.textContent=O?`¡Lo lograste en ${Ec(W)}!`:"Esta vez no";let ne=document.createElement("p");ne.className="prueba-explica",ne.textContent=O?typeof F.bien=="function"?F.bien(W):F.bien:G;let le=document.createElement("div");le.className="prueba-botones",O&&d.length>1?le.append(On("Siguiente reto",()=>{I(p.i+1),b()},!0),On("Repetir reto",R)):le.append(On("Repetir reto",R,!0)),le.append(On("Cerrar",()=>g(!1))),n&&r&&le.append(On("Resumen de la sesión",()=>{g(!1),r(!0)})),$n("prueba-cuerpo").replaceChildren(j,ne,le),$n("prueba").hidden=!1,le.querySelector("button").focus(),O&&l(30)}return{abrir:g,mostrarReto:b,empezarReto:R,terminarReto:D,revisar:z,irReto:I,actual:f,retos:d,reto:p,estado:u,campo:()=>x}}function zg(i,e={}){let t=(i.condiciones||[]).map(n=>n.texto.charAt(0).toLowerCase()+n.texto.slice(1)).join("; ");return{id:i.id,titulo:i.titulo||"Reto",texto:t?`${i.texto} Debes cumplir: ${t}.`:i.texto,boton:`Empezar reto (${i.tiempo_s} s)`,limite:i.tiempo_s*1e3,arranque:i.arranque||{},condiciones:i.condiciones||[],pide:i.pide||null,bien:"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo.",datos:i,...e}}var Gg=new Set,Hg=window.__avisosError||(window.__avisosError=[]),qd="",Vi=null,ts=null,QM=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,eS=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function bi(i,e=""){let t=eS(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),Gg.has(n)||(Gg.add(n),console.error(`[${qd||"kit"}] ${e}`,i),QM.test(t))?!1:(Hg.push(n),jg(),!0)}function Vg(i=""){if(qd=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&bi(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}bi(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>bi(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>bi("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function jg(){if(!document.body){addEventListener("DOMContentLoaded",jg,{once:!0});return}if(!Vi){document.getElementById("aviso-error")?.remove(),Vi=document.createElement("div"),Vi.id="aviso-error",Vi.setAttribute("role","alert"),Vi.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",ts=document.createElement("div"),ts.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{Vi.hidden=!0}),Vi.append(e,ts,t),document.body.append(Vi)}ts.textContent="";for(let e of Hg.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,ts.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${qd||"instrumento"} · ${tS()}`,ts.append(i),Vi.hidden=!1}function tS(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var Wg="codice-lienzo-seguro";var nS=()=>{try{return localStorage.getItem(Wg)==="1"}catch{return!1}},Xd=new URLSearchParams(location.search).get("seguro");if(Xd==="0")try{localStorage.removeItem(Wg)}catch{}var rR={activo:Xd==="1"||Xd!=="0"&&nS(),porVigia:!1};function qg({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,l=!1,o={revisiones:0,planas:0,ultima:null},c=(h=performance.now(),u=!1)=>{if(r||(r=h),l||!u&&(a>=3||h-r<[2e3,4e3,14e3][a]))return o;r=h;try{if(!t())return o;let p=e();if(!p||!p.width||p.getBoundingClientRect().width<2)return o;let d=p.getContext("webgl2")||p.getContext("webgl");if(!d||d.isContextLost())return o;let f=[255,255,255,255],_=[0,0,0,0],g=d.drawingBufferWidth,m=d.drawingBufferHeight,v=new Uint8Array(Math.max(g,m)*4),b=y=>{for(let M=0;M<y*4;M++){let S=M&3;v[M]<f[S]&&(f[S]=v[M]),v[M]>_[S]&&(_[S]=v[M])}};for(let y=0;y<12;y++)d.readPixels(0,Math.floor(m*(y+.5)/12),g,1,d.RGBA,d.UNSIGNED_BYTE,v),b(g),d.readPixels(Math.floor(g*(y+.5)/12),0,1,m,d.RGBA,d.UNSIGNED_BYTE,v),b(m);let x=_.every((y,M)=>y-f[M]<=4);if(a++,o.revisiones=a,o.ultima={plano:x,alfa:_[3]},!x)return s=0,o;if(o.planas++,++s>=2){l=!0;let y="";try{y=n?.()||""}catch{}bi(`${i} quedó vacía${y?` (${y})`:""}`,"3D")}}catch{}return o};return c.estado=o,c}var iS=1.25,rS=160;function Xg({holgura:i=1.25,cuadros:e=160}={}){iS=Math.max(1,i),rS=Math.max(8,e|0)}var Tc=["ligera","media","alta"],wc={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},aS=1e3/24,sS=1e3/12,oS=45,lS=250,cS=3e3;function hS(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var uS=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,dS=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function pS(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function fS({gl:i,nav:e=globalThis.navigator||{}}={}){let t=hS(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",l="equipo con memoria y tarjeta suficientes";return uS.test(t)?(s="ligera",l=`dibujo por software (${t})`):n&&n<=2?(s="ligera",l=`memoria de ${n} GB`):dS.test(t)?(s="ligera",l=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",l=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:l,gpu:t,mem:n??null,nucleos:r}}function Kg({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=Tc.includes(n)?n:null,a=fS({gl:i?.getContext?.()||pS()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return wc[s.nivel]},dpr(f=globalThis.devicePixelRatio||1){return Math.min(f,wc[s.nivel].dpr)},dprCampo(f=globalThis.devicePixelRatio||1){return Math.min(f,wc[s.nivel].dprCampo)},poner:u,bajar:p,cuadro:d,cps:0},l=0,o=[],c=0;function h(f=!1){let _=wc[s.nivel];if(Xg({holgura:_.holgura,cuadros:_.cuadros}),!f)try{e?.(_,s)}catch(g){console.warn("calidad:",g)}}function u(f,_=""){return!Tc.includes(f)||f===s.nivel?!1:(s.nivel=f,s.historia.push({nivel:f,razon:_,t:Math.round(performance.now())}),h(),!0)}function p(f="cuadros lentos"){let _=Tc.indexOf(s.nivel);return _>0?u(Tc[_-1],f):!1}function d(f=performance.now()){let _=f-l;if(l=f,!(_>0)||_>lS||(o.push(_),o.length<oS))return;let g=[...o].sort((v,b)=>v-b),m=g[g.length>>1];s.cps=Math.round(1e3/m),o=[],!(s.forzada||f-c<cS)&&(m>sS&&s.nivel!=="ligera"?(c=f,u("ligera",`${s.cps} cuadros por segundo`)):m>aS&&(c=f,p(`${s.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=s,s}function Yg(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],l=s?.image,o=l?.width||0,c=l?.height||0;if(!o||Math.max(o,c)<=e||s.userData?.cvLimitada)continue;let h=e/Math.max(o,c),u=document.createElement("canvas");u.width=Math.max(1,Math.round(o*h)),u.height=Math.max(1,Math.round(c*h)),u.getContext("2d").drawImage(l,0,0,u.width,u.height),s.image=u,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Kd(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),l=!(e>0&&s<e);n.visible!==l&&(n.visible=l),l||t++}),t}var mS=new URL("./sonidos/",new URL("../sonidos.js",import.meta.url).href),gS=["gas","cerillo","encendido","collarin"],_S=.2,zt=null,ns=null,Jg=!1,So={},Jd={},$g={},Yd={},vS=i=>i*i*1.1;function bS(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,_S/n):1}function Zg(){if(!Mo())return!1;if(!zt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;zt=new i;let e=zt.createBiquadFilter(),t=zt.createBiquadFilter(),n=zt.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,ns=zt.createGain(),e.connect(t).connect(n).connect(ns).connect(zt.destination),ns.entrada=e}if(zt.state==="suspended"&&zt.resume?.(),ns.gain.setTargetAtTime(vS(yg()),zt.currentTime,.03),!Jg){Jg=!0;for(let i of gS)fetch(new URL(i+".mp3",mS)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>zt.decodeAudioData(e,t,n))).then(e=>{So[i]=e,Jd[i]=bS(e),(window.__sonidosMechero||(window.__sonidosMechero=[])).push(i)}).catch(()=>{})}return!0}var Qg=i=>(window.__sonidos||(window.__sonidos=[])).push("mechero:"+i);function mr(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-($g[i]??-1e9)<n||($g[i]=r,Qg(i),!Zg()||!So[i]))return;let a=zt.createBufferSource(),s=zt.createGain();a.buffer=So[i],a.playbackRate.value=t,s.gain.value=e*(Jd[i]||1),a.connect(s).connect(ns.entrada),a.start()}function e0(i,e,t=1){let n=Yd[i]||(Yd[i]={on:!1,vol:1,nodo:null});n.on=!!e,n.vol=t;let r=n.on&&Mo()&&Zg()&&So[i];if(r&&!n.nodo){let a=zt.createBufferSource(),s=zt.createGain(),l=So[i];a.buffer=l,a.loop=!0,a.loopStart=.15,a.loopEnd=Math.max(.3,l.duration-.15),s.gain.setValueAtTime(1e-4,zt.currentTime),a.connect(s).connect(ns.entrada),a.start(0,.15),n.nodo={f:a,g:s},Qg("bucle:"+i)}if(n.nodo)if(r)n.nodo.g.gain.setTargetAtTime(Math.max(1e-4,n.vol*.6*(Jd[i]||1)),zt.currentTime,.12);else{let{f:a,g:s}=n.nodo;n.nodo=null,s.gain.setTargetAtTime(1e-4,zt.currentTime,.08),a.stop(zt.currentTime+.5)}}var t0=18,xS=1.5,n0=(i,e,t)=>Math.min(t,Math.max(e,i)),Wr={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};function i0(i="255,255,255"){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},.45)`),n.addColorStop(1,`rgba(${i},0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Ra(e);return r.colorSpace=fn,r}function r0({partes:i,escena:e,camara:t,lienzo:n,contenedor:r,aviso:a=()=>{},cambio:s=()=>{},activo:l=()=>!0}){let o={...Wr},c={},h=i,u=0,p=0,d=1e9,f=0,_=-1,g=null,m=null,v=null,b=!1,x=[h.mechero_flama_azul,h.mechero_flama_cono],y=h.mechero_flama_amarilla,M=h.mechero_flama_azul.position.y,S=h.mechero_flama_cono.position.y,C=y.position.y,I=h.mechero_cerillo,R=h.mechero_caja_cerillos,z={p:I.position.clone(),q:I.quaternion.clone(),padre:I.parent},D=y.clone(!0);D.visible=!1,D.position.set(0,0,0),D.scale.setScalar(.12),e.add(D);let O=h.mechero_flama_cono.clone(!0);O.visible=!1,O.scale.setScalar(.32),e.add(O);let G=new Ot({color:"#ff4a1c",transparent:!0,opacity:0,blending:ui,depthWrite:!1}),q=new tt(new In(.0061,.0061,.05,20,1,!0),G);q.visible=!1,q.raycast=()=>{},e.add(q);let W=i0("214,224,236"),F=i0("255,170,60"),j=[];for(let Q=0;Q<7;Q++){let xe=new Ea(new Cr({map:W,transparent:!0,opacity:0,depthWrite:!1}));xe.userData.f=Q/7,xe.visible=!1,e.add(xe),j.push(xe)}let ne=new Ea(new Cr({map:F,transparent:!0,opacity:0,depthWrite:!1,blending:ui}));ne.visible=!1,e.add(ne);let le=-1,me=.05,K=document.createElement("div");Object.assign(K.style,{position:"absolute",inset:"0",pointerEvents:"none",background:"radial-gradient(circle at 50% 60%, rgba(255,190,90,.75), rgba(255,120,40,.25) 55%, rgba(255,120,40,0) 80%)",opacity:"0",transition:"opacity .5s ease-out",zIndex:"3"}),K.className="destello-llamarada",r?.appendChild(K);let H=new w,Y=new w;function ie(){let Q=h.mechero_flama_azul.parent;return Q.updateMatrixWorld(!0),H.set(0,M,0).applyMatrix4(Q.matrixWorld)}let de=()=>o.llave/90,ce=()=>o.collarin/90;function fe(){if(!o.encendido)return"apagada";let Q=ce(),xe=de();return Q<.25?"luminosa":Q<=.85?"azul":xe<.4?"calada":"sopla"}function Ee(Q){o[Q]=!0,c[Q]=xS,s()}let ve=()=>.35+.65*de(),Z=new w;function he(){return R.updateMatrixWorld(!0),Z.set(0,.06,0).applyMatrix4(R.matrixWorld)}let P=new Ct().setFromEuler(new Ln(0,0,.55)),J=new Ct().setFromEuler(new Ln(0,.4,.25)),T=new w(.0225,0,0);function E(Q,xe){I.parent!==e&&e.attach(I),I.quaternion.copy(xe),I.updateMatrixWorld(!0);let je=T.clone().applyQuaternion(xe);I.position.copy(Q).sub(je)}function L(Q=new w){return I.updateMatrixWorld(!0),Q.copy(T).applyMatrix4(I.matrixWorld)}function V(){z.padre.attach(I),I.position.copy(z.p),I.quaternion.copy(z.q),o.cerillo="guardado",u=0,D.visible=!1}function U(){return o.huele_a_gas?(a("Con olor a gas no se enciende nada: cierra la llave (palanca cruzada) y espera a que se ventile."),vn(30),!1):o.cerillo!=="guardado"?!1:o.encendido?(a("El mechero ya está encendido."),!1):(mr("cerillo",{gan:.8}),vn(12),g={t0:performance.now(),dur:650,de:L(),q0:I.quaternion.clone()},e.attach(I),o.cerillo="encendido_lejos",u=t0,s(),!0)}function X(){return o.cerillo==="guardado"?!1:(g=null,E(ie().clone().add(Y.set(.007,.003,.002)),J),o.cerillo="encendido_en_la_boca",s(),!0)}function te(Q,xe=!0){let je=o.llave;Q=n0(Q,0,90),!(Math.abs(Q-je)<.001)&&(o.llave=Q,xe&&Math.floor(je/15)!==Math.floor(Q/15)&&mr("collarin",{gan:.35,tono:1.25,ms:220}),(Q===0||Q===90)&&je!==Q&&(pr.interruptor(),vn(10)),s())}function N(Q,xe=!0){let je=o.collarin;if(Q=n0(Q,0,90),!(Math.abs(Q-je)<.001)){if(o.tubo_caliente){re();return}o.collarin=Q,xe&&Math.floor(je/15)!==Math.floor(Q/15)&&mr("collarin",{gan:.45,ms:220}),s()}}function re(){o.quemadura||(Ee("quemadura"),vn(40),a("¡Quema! El tubo y el collarín siguen calientes. No los toques hasta que se enfríen."),K.style.transition="none",K.style.opacity="0.35",requestAnimationFrame(()=>{K.style.transition="opacity .5s ease-out",K.style.opacity="0"}))}let ge=Q=>{m={meta:Q===void 0?o.llave>45?0:90:Q},s()},ye=Q=>{if(o.tubo_caliente){re();return}v={meta:Q===void 0?o.collarin>30?0:60:Q},s()},oe=new hi,He=new se,Se=new nn,we=new w;function nt(Q){let xe=n.getBoundingClientRect();He.set((Q.clientX-xe.left)/xe.width*2-1,-((Q.clientY-xe.top)/xe.height)*2+1),oe.setFromCamera(He,t)}let De=null;function be(Q){let xe=h.mechero_llave_palanca.getWorldPosition(new w);return nt(Q),Se.set(new w(0,1,0),-xe.y),oe.ray.intersectPlane(Se,we)?Dn.radToDeg(Math.atan2(we.z-xe.z,we.x-xe.x)):null}function Oe(Q,xe){return l()?Q==="gas"?(De={control:Q,a0:be(xe),v0:o.llave,x0:xe.clientX},m=null,!0):Q==="aire"?o.tubo_caliente?(re(),!1):(De={control:Q,x0:xe.clientX,v0:o.collarin},v=null,!0):Q==="cerillo"&&o.cerillo!=="guardado"?(De={control:Q,x0:xe.clientX,y0:xe.clientY,movio:!1},g=null,!0):!1:!1}function We(Q){if(De){if(De.control==="gas"){let xe=be(Q);if(xe===null||De.a0===null){te(De.v0+(Q.clientX-De.x0)*.7);return}let je=xe-De.a0;je=(je+540)%360-180,te(De.v0+je)}else if(De.control==="aire")N(De.v0+(Q.clientX-De.x0)*.6);else if(De.control==="cerillo"){let xe=ie().clone();nt(Q),t.getWorldDirection(Y),Se.setFromNormalAndCoplanarPoint(Y,xe),oe.ray.intersectPlane(Se,we)&&(E(we,P),o.cerillo="encendido_lejos",De.movio=!0,s())}}}function _t(){if(!De)return;let Q=De;De=null,Q.control==="cerillo"&&Q.movio&&(L(Y).distanceTo(ie())<.03?X():s())}function st(Q){return l()?Q==="cerillo"?o.cerillo==="guardado"?U():!1:Q==="gas"?(ge(),!0):Q==="aire"?(ye(),!0):Q==="mechero"?o.cerillo==="encendido_lejos"?X():o.tubo_caliente?(re(),!0):!1:!1:!1}function mt(Q){let xe=!1;for(let B of Object.keys(c))c[B]-=Q,c[B]<=0&&(delete c[B],B!=="huele_a_gas"&&(o[B]=!1),xe=!0);if(m){let B=m.meta-o.llave,wn=220*Q;te(Math.abs(B)<=wn?m.meta:o.llave+Math.sign(B)*wn),o.llave===m.meta&&(m=null),xe=!0}if(v){let B=v.meta-o.collarin,wn=160*Q;N(Math.abs(B)<=wn?v.meta:o.collarin+Math.sign(B)*wn),o.collarin===v.meta&&(v=null),xe=!0}let je=de();je>0&&!o.encendido?o.gas_suelto_s+=Q:o.llave===0?o.gas_suelto_s=Math.max(0,o.gas_suelto_s-Q/2):o.gas_suelto_s=0,o.gas_suelto_s>10&&!o.huele_a_gas&&(o.huele_a_gas=!0,a("Huele a gas: la llave está abierta y no hay flama. Ciérrala (palanca cruzada) y espera a que se ventile."),vn(30),xe=!0),o.huele_a_gas&&o.gas_suelto_s<4&&(o.huele_a_gas=!1,xe=!0),je>0&&!o.encendido&&o.gas_suelto_s>2&&!b&&o.cerillo==="guardado"&&(b=!0,a("Se oye el gas salir y no hay flama: ciérralo. El cerillo encendido va primero, luego se abre el gas.")),je===0&&(b=!1),je>0&&!o.encendido&&o.cerillo==="encendido_en_la_boca"&&(o.encendido=!0,_=0,f=0,o.gas_suelto_s>3?(le=0,me=.05+Math.min(.12,o.gas_suelto_s*.012),Ee("llamarada"),vn(60),mr("encendido",{gan:1.6,tono:.72,ms:400}),K.style.transition="none",K.style.opacity="1",requestAnimationFrame(()=>{K.style.transition="opacity .6s ease-out",K.style.opacity="0"}),a("¡Llamarada! Se juntó gas antes de acercar el cerillo. Primero el cerillo encendido en la boca y luego se abre el gas, despacio.")):mr("encendido",{gan:.6,ms:400}),o.gas_suelto_s=0,xe=!0),o.encendido&&je===0&&(o.encendido=!1,d=0,xe=!0),o.cerillo!=="guardado"&&(u-=Q,o.encendido&&_>=0&&(_+=Q)>1.2?(V(),_=-1,xe=!0):(u<=0&&(V(),Ee("cerillo_consumido"),vn(30),a("¡Ay! El cerillo se consumió hasta los dedos. Enciéndelo solo cuando ya vayas a abrir el gas.")),xe=!0));let ht=o.tipo_de_flama;o.tipo_de_flama=fe(),o.tipo_de_flama==="calada"&&ht!=="calada"&&(Ee("flama_calada"),mr("encendido",{gan:.7,tono:.5,ms:600}),a("La flama se metió al tubo (se «caló»): arde abajo, junto a la boquilla, y el tubo se pone al rojo. Cierra el gas y vuelve a encender con menos aire.")),o.tipo_de_flama==="sopla"?(f+=Q,f>2.5&&(o.encendido=!1,o.tipo_de_flama="apagada",Ee("flama_sopla"),d=0,a("Demasiado aire: la flama se despegó de la boca y se apagó, pero el gas sigue saliendo. Cierra la llave."))):f=0,ht!==o.tipo_de_flama&&(xe=!0),o.encendido?(p+=Q*(o.tipo_de_flama==="calada"?7:1),d=0):(d+=Q,d>120&&(p=0));let Pt=o.encendido?p>=20:p>=20&&d<=120;Pt!==o.tubo_caliente&&(o.tubo_caliente=Pt,xe=!0),(o.encendido||o.gas_suelto_s>0||le>=0||g)&&(xe=!0),e0("gas",je>0&&!o.encendido,.25+.6*je);let Lt=o.tipo_de_flama;return Eg("flama",Lt==="azul"||Lt==="luminosa"||Lt==="sopla"||Lt==="calada",Lt==="azul"?2.4*(.45+.55*je):Lt==="calada"?.9:1.1*(.4+.6*je)),xe}function gt(Q){let xe=o.tipo_de_flama,je=de(),ht=ce(),Pt=ve(),Lt=ot=>1+ot*Math.sin(Q/53)*Math.sin(Q/31);h.mechero_llave_palanca.rotation.y=-Dn.degToRad(o.llave),h.mechero_collarin.rotation.y=Dn.degToRad(o.collarin);let B=xe==="azul"||xe==="sopla",wn=xe==="luminosa",Zr=xe==="sopla"?.012+.004*Math.sin(Q/40):0;for(let ot of x)ot.visible=B,ot.scale.set(1+.03*Math.sin(Q/70),Pt*Lt(.04)*(ot===h.mechero_flama_cono?1.15-.4*ht:1),1+.03*Math.cos(Q/61));h.mechero_flama_azul.position.y=M+Zr,h.mechero_flama_cono.position.y=S+Zr,y.visible=wn,y.position.y=C,y.scale.set(1+.05*Math.sin(Q/47),(.45+.55*je)*Lt(.08),1+.05*Math.cos(Q/59)),y.rotation.y=Q/900,O.visible=xe==="calada",O.visible&&(h.mechero_esprea.getWorldPosition(O.position),O.position.y+=.004,O.scale.setScalar(.3*Lt(.1)));let Mt=o.tubo_caliente?xe==="calada"?.55:o.encendido?.12:.12*Math.max(0,1-d/120):0;if(q.visible=Mt>.01,q.visible&&(h.mechero_canon.getWorldPosition(q.position),q.position.y+=.035,G.opacity=Mt),g){let ot=Math.min(1,(Q-g.t0)/g.dur),kn=ot*ot*(3-2*ot),ei=he(),Mi=g.de.clone().lerp(ei,kn);Mi.y+=Math.sin(ot*Math.PI)*.02;let Io=g.q0.clone().slerp(P,kn);E(Mi,Io),ot>=1&&(g=null)}else o.cerillo==="encendido_lejos"&&!De&&I.parent===e&&L(Y).distanceTo(he())>.2&&E(he(),P);if(D.visible=o.cerillo!=="guardado"&&(!g||Q-g.t0>g.dur*.55),D.visible){L(D.position),D.position.y+=.001;let ot=Math.max(.35,u/t0);D.scale.set(.11,.12*ot*Lt(.12),.11)}let br=Math.min(1,o.gas_suelto_s/10),Xi=ie();if(j.forEach((ot,kn)=>{if(ot.visible=br>.02,!ot.visible)return;let ei=(ot.userData.f+Q/4200)%1;ot.position.set(Xi.x+Math.sin(kn*2.1+Q/1800)*.012*ei,Xi.y+.004+.06*ei,Xi.z+Math.cos(kn*1.7)*.01*ei);let Mi=.02+.07*ei*(.5+br);ot.scale.set(Mi,Mi,1),ot.material.opacity=.32*br*Math.sin(ei*Math.PI)}),le>=0){le+=16;let ot=le/700;if(ne.visible=ot<1,ne.visible){ne.position.copy(Xi).add(Y.set(0,.02+.03*ot,0));let kn=me*(.4+1.4*Math.sqrt(ot));ne.scale.set(kn,kn*1.2,1),ne.material.opacity=.95*(1-ot)}else le=-1}}function Re(Q={}){g=null,m=null,v=null,De=null,le=-1,ne.visible=!1;for(let xe of Object.keys(c))delete c[xe];Object.assign(o,Wr,Object.fromEntries(Object.entries(Q).filter(([xe])=>xe in Wr))),p=o.tubo_caliente?25:0,d=1e9,f=0,_=-1,b=!1,o.encendido&&o.llave===0&&(o.llave=90),V(),o.tipo_de_flama=fe(),s()}function Ye(Q=!o.encendido){if(!Q){m=null,te(0),o.encendido&&(o.encendido=!1,o.tipo_de_flama="apagada",d=0),s();return}if(!o.encendido){if(o.huele_a_gas){U();return}o.gas_suelto_s=0,o.cerillo==="guardado"&&(U(),g=null),X(),te(90,!1),N(60,!1),o.encendido=!0,_=0,f=0,o.tipo_de_flama=fe(),mr("encendido",{gan:.6,ms:400}),s()}}return{Q:o,paso:mt,dibujar:gt,reiniciar:Re,empezar:Oe,mover:We,soltar:_t,arrastrando:()=>!!De,tocarPieza:st,encenderCerillo:U,acercarCerillo:X,gas:ge,aire:ye,mechero:Ye,puntoBoca:ie,cabezaMundo:L,calor:()=>o.tipo_de_flama==="azul"?1:o.tipo_de_flama==="luminosa"?.35:o.tipo_de_flama==="sopla"?.5:o.tipo_de_flama==="calada"?.1:0}}function a0({camara:i,mallas:e,zonaLibre:t,margen:n=10}){let r=new yt,a=[],s=h=>{for(;h;h=h.parent)if(!h.visible)return!1;return!0};function l(h){let u=i.position.clone(),p=i.quaternion.clone();i.position.copy(h.p),i.lookAt(h.t),i.updateMatrixWorld();let d=t(),f=d.r.width,_=d.r.height,g=i.view?.enabled?i.view:null,m=n,v=f-n,b=(g?-g.offsetY:d.arriba)+8,x=Math.min(d.abajo,g?-g.offsetY+g.fullHeight:_-70)-22,y=!0;for(let M of a){let S=M.clone().project(i),C=(S.x+1)/2*f,I=(1-S.y)/2*_;if(S.z>1||C<m||C>v||I<b||I>x){y=!1;break}}return i.position.copy(u),i.quaternion.copy(p),i.updateMatrixWorld(),y}function o({dir:h,parte:u=null,holgura:p=1.02,min:d=.2,max:f=2.4}){let _=e();if(!_.length)return null;r.makeEmpty();for(let y of _)s(y)&&(y.updateWorldMatrix(!0,!1),r.expandByObject(y));if(r.isEmpty())return null;u&&(r.min.set(...u[0]),r.max.set(u[1][0],Math.max(u[1][1],r.max.y),u[1][2])),a.length=0;for(let y of[r.min.x,r.max.x])for(let M of[r.min.y,r.max.y])for(let S of[r.min.z,r.max.z])a.push(new w(y,M,S));let g=r.getCenter(new w),m=new w(...h).normalize(),v=y=>({p:g.clone().addScaledVector(m,y),t:g}),b=d,x=f;if(!l(v(x)))return null;for(let y=0;y<14;y++){let M=(b+x)/2;l(v(M))?x=M:b=M}return v(x*p)}function c(h,u){let p=i.position.distanceTo(u);return!!h&&(Math.abs(h.p.distanceTo(h.t)-p)/p>.04||h.t.distanceTo(u)>.02)}return{pose:o,cabe:l,cambio:c,caja:()=>[r.min.toArray(),r.max.toArray()]}}Vg("mechero");var pe=i=>document.getElementById(i),ep=(i,e,t)=>Math.min(t,Math.max(e,i)),yS=i=>i*i*(3-2*i),$d=new URLSearchParams(location.search).get("captura"),MS=fetch("mechero.glb").then(i=>{if(!i.ok)throw new Error("modelo mechero");return i.arrayBuffer()}),SS=Cg("mechero.json"),b0=5200,ES=1500,TS=60,wS=180,AS=12,RS=["listo_cabello","listo_bata","listo_lentes","listo_mesa"],s0=new yt,Ac=new w;function CS(i){for(let e=i;e;e=e.parent)if(e.name==="mechero_base")return .0011;return s0.setFromObject(i),s0.getSize(Ac),Math.max(Ac.x,Ac.y,Ac.z)<.02?6e-4:8e-4}var x0={listo_cabello:!1,listo_bata:!1,listo_lentes:!1,listo_mesa:!1,manguera_revisada:!1,manguera_agrietada:!1,sonda_mm:170,sonda_c:23,en_punto_caliente:!1,alambre_rojo:!1,en_el_cono:!1,hollin:!1,sin_proteccion:!1,solo:!1,toco_caliente:!1},ue={...Wr,...x0,conocer:!1},tp=()=>ue.llave/90,PS=()=>ue.collarin/90,np=()=>.35+.65*tp(),ip=()=>27*np();function rp(){return{...ue,gas:tp(),aire:PS(),altura_flama:np(),punta_del_cono:ip(),persona_lista:ue.listo_cabello&&ue.listo_bata&&ue.listo_lentes,mesa_lista:ue.listo_mesa}}var o0={};function Ic(i){ue[i]=!0,clearTimeout(o0[i]),o0[i]=setTimeout(()=>{ue[i]=!1,Rt()},ES),Rt()}var as=Kg({alCambiar:(i,e)=>{At.setPixelRatio(e.dpr()),i.contornoMin>0&&Un.children.length&&Kd(Un,i.contornoMin),Lc(),Rt()}}),At=new dc({antialias:as.p.antialias,alpha:!0,preserveDrawingBuffer:$d==="portada"});At.setPixelRatio(as.dpr());At.setClearColor(0,0);var Un=new Is,ct=new It(30,1,.005,10),LS=new w(-.5,.78,.55).normalize(),en,Ro=null,ss=null,hn=null,Yr="completa",Jr=!1,ji=!0,Rt=()=>{ji=!0};function y0(i){let e=Dn.degToRad(ct.fov),t=2*Math.atan(Math.tan(e/2)*ct.aspect);return i/Math.sin(Math.min(e,t)/2)*(ct.aspect<1?.72:1.04)}var Zd=a0({camara:ct,mallas:()=>Xr,zonaLibre:()=>D0()}),M0=[.42,.42,1],Cc=0;function Pc(i){if(i==="completa"){let t=Zd.pose({dir:M0});if(t)return t}let e=(t,n,r,a)=>{let s=new w(...t);return{p:s.clone().addScaledVector(new w(...n).normalize(),y0(ct.aspect<1&&a||r)),t:s}};return i==="flama"?e([0,.165,0],[.5,.18,1],.075):i==="collarin"?e([0,.06,0],[.55,.3,1],.06):i==="llave"?e([.17,.03,-.19],[.3,.7,1],.08):i==="manguera"?e([.1,.03,-.11],[.2,1,.8],.15):i==="cerillo"?e([.03,.075,.05],[.3,.4,1],.1,.105):e([.035,.15,-.06],[.42,.42,1],.17,.165)}function S0(i){ct.position.copy(i.p),en&&(en.target.copy(i.t),en.update()),ct.lookAt(i.t)}function Po(i,e){if(!e){S0(i),hn=null;return}hn={t0:performance.now(),dur:e,p0:ct.position.clone(),p1:i.p,q0:en.target.clone(),q1:i.t}}function Bn(i,e=!1){Lc(),Jr=!1,Yr=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),Po(Pc(i),e?0:850)}function Lc(){let i=pe("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;At.setSize(e,t,!1),At.domElement.style.width=`${e}px`,At.domElement.style.height=`${t}px`,ct.aspect=e/t,ct.updateProjectionMatrix(),Rt()}var Zn={},Xr=[],Kr={},l0=[-.065,.03],E0=.118,c0=.345,Eo=null,_r=[],ap=null,Dt=null,qi=null,To=null,gr=null,xi=null,Qd=null,h0=null;function IS(i){return i?i==="sonda"?"sonda":i.startsWith("mechero_caja_cerillos")||i.startsWith("mechero_cerillo")?"cerillo":i.startsWith("mechero_llave")?"gas":i.startsWith("mechero_collarin")?"aire":i.startsWith("mechero_manguera")||i.startsWith("mechero_entrada_gas")?"manguera":i.startsWith("mechero_flama")?null:i.startsWith("mechero")?"mechero":null:null}var u0={manguera:["mechero_manguera"],aire:["mechero_collarin"],cerillo:["mechero_caja_cerillos","mechero_cerillo"],gas:["mechero_llave_palanca"],sonda:["sonda"]};function T0(i){for(;i;){if(i.name&&(Zn[i.name]||i.name==="sonda"))return i.name;i=i.parent}return null}function w0(i){for(;i;){if(_r.some(e=>e.nodo===i.name))return i.name;i=i.parent}return null}var DS=i=>i.material?.userData?.tipo;function NS(i){Un.add(i),i.traverse(d=>{/^mechero/.test(d.name)&&(Zn[d.name]=d)});for(let d of["mechero_caja_cerillos","mechero_cerillo"])Zn[d].position.x+=l0[0],Zn[d].position.z+=l0[1];for(let d of Object.keys(u0))Kr[d]={material:xc(),mallas:[]};qi=new un,qi.name="sonda",Qd=hr({name:"nicromo",userData:{cv_tipo:"metal",cv_hex:"8E9196"}}),To=new tt(new In(7e-4,7e-4,.07,8),Qd),To.rotation.z=Math.PI/2,To.position.x=.012;let e=hr({name:"pinza_madera",userData:{cv_tipo:"toon",cv_hex:"C89B62"}}),t=new tt(new pn(.085,.006,.011),e);t.position.x=.088;let n=new tt(new In(.0035,.0035,.012,10),hr({name:"resorte",userData:{cv_tipo:"metal",cv_hex:"B9BCC2"}}));n.position.x=.07,n.rotation.x=Math.PI/2,gr=new tt(new In(.0016,.0016,.03,8,1,!0),new Ot({color:"#ff5a1f",transparent:!0,opacity:0,blending:ui,depthWrite:!1})),gr.rotation.z=Math.PI/2,gr.raycast=()=>{};let r=new tt(new pn(.15,.016,.022),new Ot({visible:!1}));r.position.x=.05,r.userData.nombre="sonda";let a=hr({name:"soporte_alambre",userData:{cv_tipo:"toon",cv_hex:"8D949E"}}),s=new tt(new pn(.013,.015,.022),a);s.position.set(E0,0,.006),qi.rotation.y=Math.PI,qi.add(To,t,n,gr,r,s),Un.add(qi),Eo=new un,Eo.name="sonda_soporte";let l=new tt(new pn(.075,.007,.055),a);l.position.set(0,.0035,.008);let o=new tt(new In(.003,.003,c0,12),a);o.position.y=c0/2;for(let d of[l,o])d.userData.nombre="sonda";Eo.add(l,o),Un.add(Eo);let c=new tt(new pn(.62,.002,.6),hr({name:"mesa_m",userData:{cv_tipo:"toon",cv_hex:"C9CFD8"}}));c.position.set(.06,-.0011,-.06),Un.add(c);let h=[];Un.traverse(d=>{d.isMesh&&d!==c&&d.material.visible!==!1&&h.push(d)});for(let d of h){if(d===gr)continue;let f=d.material,_=T0(d);f.isShaderMaterial||(d.material=hr(f));let g=DS(d);if(g==="flama"){d.raycast=()=>{};continue}Xr.push(d),_&&(g==="toon"||g==="metal"||g==="coral")&&bo(d,d.parent===qi?6e-4:CS(d));for(let[m,v]of Object.entries(u0)){if(!v.some(x=>{let y=d;for(;y;){if(y.name===x)return!0;y=y.parent}return!1}))continue;let b=bo(d,.0017,Kr[m].material);b.visible=!1,b.renderOrder=2,b.userData.nodo=v.find(x=>{let y=d;for(;y;){if(y.name===x)return!0;y=y.parent}return!1}),Kr[m].mallas.push(b)}}Xr.push(r);let u=new tt(new pn(.085,.05,.075),new Ot({visible:!1}));u.position.set(0,.02,0),u.userData.nombre="mechero_caja_cerillos";let p=new tt(new Da(.024,10,8),new Ot({visible:!1}));p.userData.nombre="mechero_cerillo",Zn.mechero_caja_cerillos.add(u),Zn.mechero_cerillo.add(p),Xr.push(u,p);for(let d of["mechero_flama_azul","mechero_flama_cono","mechero_flama_amarilla"])Zn[d].visible=!1;xi=new tt(new Na(.0062,9e-4,6,18,Math.PI*.9),new Ot({color:"#d9573b"})),xi.visible=!1,xi.raycast=()=>{},Zn.mechero_manguera.add(xi),xi.position.set(.05,0,0),xi.rotation.y=Math.PI/2,Dt=r0({partes:Zn,escena:Un,camara:ct,lienzo:At.domElement,contenedor:pe("escena"),aviso:vr,cambio:Rt,activo:()=>!ue.conocer&&!Qt.activo})}var qr=0,Rc=0,rs=0;function d0(i){let e=ue.tipo_de_flama,t=ip(),n=62*np(),r=23;if(i<0)return r;if(e==="azul"||e==="sopla"){let a=e==="sopla"?.55:1;return i<t-2?r+a*(300+60*(i/Math.max(1,t))-r):i<=t+10?r+a*(1300-r):i<=n+25?r+a*(1300-r)*(1-(i-t-10)/(n+25-t-10))**1.4:r}return e==="luminosa"&&i<150*(.45+.55*tp())?520:r}function OS(i){let e=d0(ue.sonda_mm)*(ue.hollin?.75:1),t=ue.sonda_c;ue.sonda_c+=(e-ue.sonda_c)*(1-Math.exp(-i/(e>ue.sonda_c?1.1:2.2)));let n=ue.tipo_de_flama==="azul",r=ip();ue.en_punto_caliente=n&&ue.sonda_mm>=r-2&&ue.sonda_mm<=r+10;let a=ue.sonda_c>900;return a!==ue.alambre_rojo&&(ue.alambre_rojo=a,Rt()),qr=n&&ue.sonda_mm<r-2?qr+i:0,qr>2&&(qr=-1e9,Ic("en_el_cono")),(!n||ue.sonda_mm>=r-2)&&(qr=Math.max(qr,0)),Rc=ue.tipo_de_flama==="luminosa"&&d0(ue.sonda_mm)>100?Rc+i:0,Rc>2&&!ue.hollin&&(ue.hollin=!0,Rt()),Math.abs(ue.sonda_c-t)>.5}function Dc(i,e=!1){let t=ep(Math.round(i),0,wS);t!==ue.sonda_mm&&(ue.sonda_mm=t,e&&pr.interruptor(),Qn())}function FS(){let i=Dt.puntoBoca();qi.position.set(i.x,i.y+ue.sonda_mm/1e3,i.z),Eo.position.set(i.x-E0,0,i.z-.0155);let e=ep((ue.sonda_c-450)/700,0,1);gr.material.opacity=.9*e,gr.material.color.set(ue.sonda_c>1100?"#ffb347":"#ff4a1c"),gr.scale.set(1,.6+.6*e,1),To.material=ue.hollin?h0||(h0=hr({name:"hollin",userData:{cv_tipo:"toon",cv_hex:"2A2A2A"}})):Qd}function sp(){if(!ue.manguera_revisada){ue.manguera_revisada=!0,yi?.anotar("manguera",{agrietada:ue.manguera_agrietada}),Cc=performance.now()+1500,Po(Pc("manguera"),700),setTimeout(()=>{Yr==="completa"&&Bn("completa")},1700),xi.visible=ue.manguera_agrietada,vr(ue.manguera_agrietada?"¡Está agrietada! Por ahí se saldría el gas. Tócala otra vez para cambiarla por una buena.":"Revisada de punta a punta: sin grietas, sin dobleces y bien metida en las dos puntas.",4500),pr.vidrio?.(),vn(8),Rt();return}if(ue.manguera_agrietada){if(ue.llave>0){vr("Primero cierra la llave del gas: no se cambia una manguera con gas.");return}ue.manguera_agrietada=!1,xi.visible=!1,pr.pinza?.(),vn(12),vr("Manguera nueva, metida hasta el tope en las dos puntas.",3500),Rt();return}vr("La manguera está bien: sin grietas y bien metida.",2500)}var p0=0;function vr(i,e=b0){pe("aviso-texto").textContent=i,pe("aviso").hidden=!1,clearTimeout(p0),p0=setTimeout(op,e),Rt()}function op(){pe("aviso").hidden=!0,Rt()}var US={sin_proteccion:"¡Cuidado! Sin prepararte, un mechón suelto o un papel de la mesa se chamusca con la flama. El cerillo se apagó: completa «Prepárate» antes de encender.",solo:"Un mechero encendido nunca se deja solo: si no lo estás usando, apágalo (cierra la llave).",dentro_del_cono:"El alambre casi no se calienta: está dentro del cono azul, donde hay gas sin quemar. Súbelo justo arriba de la punta del cono.",calentar_con_amarilla:"Con la flama amarilla el alambre se tizna de hollín y calienta poco. Abre el collarín hasta la flama azul."},BS=new Set(["gas_antes","fuga","cerillo_consumido","calada","sopla","tocar_caliente"]);function kS(i){BS.has(i.id)||vr(US[i.id]||i.consecuencia,7e3),i.id==="sin_proteccion"&&(pe("escena").classList.add("chamusca"),setTimeout(()=>pe("escena").classList.remove("chamusca"),900)),i.id==="solo"&&(Jr=!1,Cc=performance.now()+6e3,Po({p:ct.position.clone().multiplyScalar(1.5),t:en.target.clone()},1200)),pr.tope(.35),vn(25)}var Xt=null,Gt=null,Tn=null,$r=null,yi=null,lp=null,Fn=null,wo=0,A0=0,zS={manguera:"manguera",aire:"collarin",cerillo:"completa",boca:"completa",gas:"completa",azul:"completa",caliente:"flama",apagar:"completa",enfriar:"completa",cerrar:"collarin"},f0="";function GS(){let i=Fn?String(Gt.G.paso):"";if(i===f0)return;f0=i;let e=Fn&&zS[Fn.id];e&&!Qt.activo&&(e!==Yr||Jr)&&Bn(e)}var HS=()=>!ue.encendido&&ue.cerillo!=="encendido_en_la_boca"?"cerillo":"gas";function R0(i){let e=Kr[i.control]?.mallas;if(!e||i.control!=="cerillo")return e||null;let t=i.id!=="cerillo"&&ue.cerillo!=="guardado"?"mechero_cerillo":"mechero_caja_cerillos",n=e.filter(r=>r.userData.nodo===t);return n.length?n:e}function VS(){return{...Wr,...x0,conocer:ue.conocer}}function Nc(i){let{nota:e,...t}=i||{};Object.assign(ue,VS(),t),qr=Rc=rs=0,xi&&(xi.visible=!1),Dt?.reiniciar(ue),C0(),lp?.reiniciar(),P0()}function C0(){if(Dt)for(let i of Object.keys(Wr))ue[i]=Dt.Q[i]}function jS(){let i=Xt.errores.filter(t=>t.f&&t.cuenta&&t.en_esta_pagina!==!1).map(t=>t.id);yi=Og("mechero-sesion-v1",i),lp=Bg(Xt.errores.filter(t=>t.en_esta_pagina!==!1),{sesion:yi,alEntrar:kS}),Gt=Ng({pasos:Xt.guiame,sesion:yi,arranque:Xt.arranqueGuia,aplicar:()=>{},listo:"Encendiste como en el laboratorio: preparado, manguera revisada, cerillo primero y luego el gas, flama azul, el punto más caliente, apagado con la llave y el tubo frío.",alListo:()=>{wo||(A0++,wo=setTimeout(()=>{wo=0,Gt.G.paso>=Xt.guiame.length&&Co(!1)},b0))}}),Gt.llenarLista(),Tn=Ig({partes:Zn,parteDe:w0,parteEn:up,camara:ct,lienzo:At.domElement,escena:pe("escena"),zonaLibre:D0,titulo:()=>ap?.f[0]||"",activo:()=>!0,cambio:Rt,grosor:9e-4});let e=Xt.retos.map(t=>zg(t,{empezar:()=>{Gt.G.activa&&Co(!1)},alEmpezar:n=>{vr(`¡Reto! ${n.datos.texto}`),Bn("completa"),Rt()},bien:()=>"¡Logrado! Así se usa un mechero.",fueraDeTiempo:"Se acabó el tiempo. Recuerda: prepárate, revisa la manguera, cerillo primero y luego el gas; flama azul con el collarín."}));$r=kg({preguntas:Xt.preguntas,retos:e,sesion:yi,abrirResumen:os,vibrar:vn,barajar:!0,aplicar:t=>Nc(t),perfecto:"¡Perfecto! Ahora demuéstralo con el mechero.",repaso:"Repasa con «Conocer las partes» o sigue con el reto."})}function Co(i=!0){clearTimeout(wo),wo=0,op(),Gt.reiniciar(i),pe("pasos").hidden=!i,pe("b-guia").setAttribute("aria-pressed",String(i)),i?(Nc(Xt.arranqueGuia),pe("ficha").hidden=!0,pe("pista").hidden=!0,Tn.quitar(),ue.conocer&&Lo(!1),Bn("completa")):pe("pista").hidden=!1,Rt()}function os(i=!0){if(pe("resumen").hidden=!i,!i)return;let e=yi.datos(),t=Fg(e,Xt.resumenErrores.filter(([r])=>Xt.errores.some(a=>a.id===r&&a.f&&a.en_esta_pagina!==!1)),Xt.preguntas.length),n=e.encendidos||[];t.push(["Encendidos: cerillo primero / total",n.length?`${n.filter(r=>r.cerillo_primero).length} / ${n.length}`:"—"]),t.push(["Segundos de gas sin quemar (total)",n.length?`${Math.round(n.reduce((r,a)=>r+a.gas_s,0))} s`:"—"]),Ug(pe("resumen-lista"),t),pe("resumen-ok").focus()}function P0(){let i=0;document.querySelectorAll("#preparar [data-listo]").forEach(e=>{let t=!!ue[e.dataset.listo];e.setAttribute("aria-pressed",String(t)),i+=t}),pe("preparar-n").textContent=`${i} de 4`,pe("preparar").classList.toggle("completo",i===4)}function cp(i,e=_r.find(t=>t.nodo===i)){e&&(ap=e,Lg(e.f),pe("pista").hidden=!0,Tn.seleccionar(e.nodo),pe("etiqueta").textContent=e.f[0])}function Lo(i=!ue.conocer){ue.conocer=i,pe("b-conocer").setAttribute("aria-pressed",String(i)),pe("conocer-banda").hidden=!i,pe("pista").hidden=i||Gt?.G.activa,i||(I0(!1),pe("ficha").hidden=!0,Tn?.quitar(),ap=null),Rt()}var Qt={activo:!1,i:0};function Oc(i){Qt.i=ep(i,0,_r.length-1);let e=_r[Qt.i];cp(e.nodo,e),pe("rec-num").textContent=`${Qt.i+1} de ${_r.length}`,pe("rec-ant").disabled=Qt.i===0,pe("rec-sig").disabled=Qt.i===_r.length-1;let t=Tn.caja(),n=t.getCenter(new w),r=Math.min(.16,Math.max(.02,t.getSize(new w).length()));Jr=!1,Po({p:n.clone().addScaledVector(new w(.45,.4,1.1).normalize(),Math.max(y0(r*.55)*1.35,.12)),t:n},900)}function L0(){ue.conocer||Lo(!0),Qt.activo=!0,pe("conocer-banda").hidden=!0,pe("recorrido").hidden=!1,pe("escena").classList.add("enfoque"),Oc(0)}function I0(i=!0){Qt.activo&&(Qt.activo=!1,pe("recorrido").hidden=!0,pe("escena").classList.remove("enfoque"),pe("conocer-banda").hidden=!ue.conocer,pe("ficha").hidden=!0,Tn.quitar(),i&&Bn("completa"))}function D0(){let i=At.domElement.getBoundingClientRect(),e=0;for(let r of[pe("vistas"),document.querySelector(".barra"),pe("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var hp=new hi,m0=new se;function N0(i){let e=At.domElement.getBoundingClientRect();m0.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),hp.setFromCamera(m0,ct)}function up(i){N0(i);let e=hp.intersectObjects(Xr,!1)[0];return e?w0(e.object):null}function Ao(i){N0(i);for(let e of hp.intersectObjects(Xr,!1)){let t=e.object.userData.nombre||T0(e.object),n=IS(t);return n?{control:n,nombre:t}:null}return null}function Wi(i){let e=At.domElement.getBoundingClientRect(),t=i.clone().project(ct);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}function O0(){let i=Dt.puntoBoca(),e=Wi(i),t=Wi(i.clone().add(new w(0,.1,0)));return Math.max(.2,Math.hypot(t.x-e.x,t.y-e.y)/100)}function Qn(){rs=0,Rt()}function dp(){let i=rp();if(!(i.persona_lista&&i.mesa_lista))return Ic("sin_proteccion"),!1;let e=Dt.encenderCerillo();return e&&!Qt.activo&&Bn("cerillo"),e}var pt=null;function WS(){let i=At.domElement;i.addEventListener("pointerdown",t=>{if(pt)return;Qn();let n=ue.conocer?null:Ao(t);if(!n){pt={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}pt={...n,x0:t.clientX,y0:t.clientY,id:t.pointerId,movio:!1,mm0:ue.sonda_mm,ppm:n.control==="sonda"?O0():1},(n.control==="gas"||n.control==="aire"||n.control==="cerillo"&&ue.cerillo!=="guardado")&&(pt.mech=Dt.empezar(n.control,t)),en.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}Rt()}),i.addEventListener("pointermove",t=>{!pt||pt.conocer||t.pointerId!==pt.id||(!pt.movio&&Math.hypot(t.clientX-pt.x0,t.clientY-pt.y0)>6&&(pt.movio=!0),pt.movio&&(pt.control==="sonda"&&Dc(pt.mm0-(t.clientY-pt.y0)/pt.ppm),pt.mech&&(Dt.mover(t),Qn())))});let e=t=>{if(!pt||t.pointerId!==pt.id)return;let n=pt;if(pt=null,en.enabled=!0,Rt(),n.mech&&Dt.soltar(),!(n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)){if(n.conocer){let r=up(t);r&&ue.conocer&&cp(r);return}n.control==="manguera"?sp():n.control==="cerillo"&&ue.cerillo==="guardado"?dp():n.control!=="sonda"&&Dt.tocarPieza(n.control),Qn()}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{pt&&t.pointerId===pt.id&&(pt.mech&&Dt.soltar(),pt=null,en.enabled=!0,Rt())})}var qS={apagada:"Apagado",luminosa:"Flama amarilla",azul:"Flama azul",calada:"¡Flama calada!",sopla:"Flama que sopla"};function XS(){let i=ue.llave===0?"llave cerrada":ue.llave>=85?"llave abierta":`llave ${Math.round(ue.llave/.9)} %`;pe("estado").textContent=`${qS[ue.tipo_de_flama]} · ${i} · aire ${Math.round(ue.collarin/.9)} %${ue.sonda_c>60?` · alambre ≈ ${Math.round(ue.sonda_c/10)*10} °C`:""}`,pe("a-gas").textContent=ue.llave>45?"Gas: cerrar":"Gas: abrir",pe("a-aire").textContent=ue.collarin>30?"Aire: cerrar":"Aire: abrir",pe("a-acercar").disabled=ue.cerillo!=="encendido_lejos",pe("a-cerillo").disabled=ue.cerillo!=="guardado"||ue.encendido,pe("a-manguera").textContent=ue.manguera_revisada&&ue.manguera_agrietada?"Cambiar la manguera":"Revisar la manguera",pe("a-altura-txt").textContent=`${ue.sonda_mm} mm`}var g0=!1,is=0;function KS(){is=Math.max(is,ue.gas_suelto_s),ue.encendido&&!g0&&(yi.anotar("encendidos",{cerillo_primero:is<=3,gas_s:+is.toFixed(1)}),is=0),!ue.encendido&&ue.llave===0&&(is=0),g0=ue.encendido}var F0=qg({nombre:"la vista 3D del mechero",lienzo:()=>At.domElement,debeVerse:()=>pe("cargando").hidden}),_0=0;function YS(i){let e=Math.min(100,i-(_0||i))/1e3;if(_0=i,Ro&&Ro.revisar(i),Dt){let n=!ue.encendido&&ue.tubo_caliente&&(Gt?.G.activa&&Xt.guiame[Gt.G.paso]?.id==="enfriar"||!1);Dt.paso(e*(n?AS:1))&&(ji=!0),C0(),OS(e)&&(ji=!0),ue.encendido?(rs+=e,rs>TS&&(rs=0,Ic("solo"))):rs=0,ue.quemadura&&!ue.toco_caliente&&(ue.toco_caliente=!0),yi&&KS()}if(hn){let n=Math.min(1,(i-hn.t0)/hn.dur),r=yS(n);ct.position.lerpVectors(hn.p0,hn.p1,r);let a=new w().lerpVectors(hn.q0,hn.q1,r);en.target.copy(a),ct.lookAt(a),n>=1&&(hn=null,cg(en)),ji=!0}else en?.update()&&(ji=!0);if(!hn&&!pt&&Yr==="completa"&&!Jr&&!Qt.activo&&i-Cc>600){Cc=i;let n=Zd.pose({dir:M0});Zd.cambio(n,en.target)&&Po(n,380)}if(!ji)return;ji=!1;let t=rp();if(Gt){lp.revisar(t),Gt.evaluar(t);let n=Gt.G.activa?Gt.actual(t):null;Fn=n?{control:n.paso.id==="gas"?HS():n.control,id:n.paso.id}:null,GS(),$r?.reto.activo&&$r.revisar(t)}XS(),Dt?.dibujar(i),qi&&FS(),Yr==="cerillo"&&ue.cerillo!=="encendido_lejos"&&!hn&&Bn("completa");for(let[n,r]of Object.entries(Kr)){let a=Fn?.control===n;for(let s of r.mallas)s.visible=a}ss?.apuntar(Fn&&Kr[Fn.control]&&!Qt.activo?R0(Fn):null),pe("preparar").classList.toggle("guiada",Fn?.control==="preparar"),Fn?.control==="preparar"&&!pe("preparar").open&&(pe("preparar").open=!0),Tn?.actual()&&(Tn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),zd.value=Tn?.actual()?1:0,ct.updateMatrixWorld(),vo.value.copy(LS).transformDirection(ct.matrixWorldInverse),At.render(Un,ct),as.cuadro(i),F0(i),ss?.colocar(),Tn?.colocar(),(Tn?.actual()||ue.encendido||ue.sonda_c>60)&&(ji=!0)}var v0=!1;function U0(){v0||(v0=!0,pe("b-sonido").hidden=!1,pe("portada").hidden=!0,pe("escena").hidden=!1,pe("lienzo").appendChild(At.domElement),Lc(),new ResizeObserver(()=>{Lc(),Ro?.limites(),!Jr&&!hn&&S0(Pc(Yr))}).observe(pe("lienzo")),en=new bc(ct,At.domElement),Object.assign(en,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.52,rotateSpeed:.8}),en.addEventListener("start",()=>{Jr=!0,Qn()}),ss=hg({contenedor:pe("escena"),camara:ct,lienzo:At.domElement}),Ro=lg({camara:ct,controles:en,lienzo:At.domElement,mallas:()=>Xr,volver:()=>Bn("completa"),lejos:()=>{let i=Pc("completa");return i.p.distanceTo(i.t)},marco:!0,cambio:Rt,activo:()=>!hn&&!pt,libre:i=>!Ao(i)&&!(ue.conocer&&up(i))}),Bn("completa",!0),WS(),Promise.all([MS,SS]).then(([i,e])=>{Xt=e,window.__mechero.L=Xt,_r=Xt.datos.partes.map(n=>({nodo:n.nodo,f:[n.nombre,n.para_que,n.como,n.error]}));let t=new mc().setMeshoptDecoder(sg);return new Promise((n,r)=>t.parse(i,"",a=>n(a.scene),r)).then(n=>{NS(n),jS(),Nc(null),pe("cargando").hidden=!0,Bn("completa",!0),Rt(),Yg(Un,as.p.texturas),as.p.contornoMin>0&&Kd(Un,as.p.contornoMin),document.dispatchEvent(new Event("mechero-listo")),ug({clave:"mechero-bienvenida-v1",pieza:"el mechero"})})}).catch(i=>{pe("cargando").textContent="No se pudo cargar el mechero.",bi(i,"mechero")}),At.setAnimationLoop(i=>{try{YS(i)}catch(e){bi(e,"mechero"),ji=!0}}))}document.addEventListener("visibilitychange",()=>{document.hidden&&ue.encendido&&Gt&&Ic("solo")});pe("empezar").addEventListener("click",U0);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>Bn(i.dataset.vista)));document.querySelectorAll("#preparar [data-listo]").forEach(i=>i.addEventListener("click",()=>{let e=i.dataset.listo;ue[e]=!ue[e],pr.interruptor(),vn(8),P0(),Qn(),RS.every(t=>ue[t])&&setTimeout(()=>{pe("preparar").open=!1,Rt()},600)}));pe("a-manguera").addEventListener("click",()=>{sp(),Qn()});pe("a-cerillo").addEventListener("click",()=>{dp(),Qn()});pe("a-acercar").addEventListener("click",()=>{Dt?.acercarCerillo(),Qn()});pe("a-gas").addEventListener("click",()=>{Dt?.gas(),Qn()});pe("a-aire").addEventListener("click",()=>{Dt?.aire(),Qn()});pe("a-subir").addEventListener("click",()=>Dc(ue.sonda_mm+5,!0));pe("a-bajar").addEventListener("click",()=>Dc(ue.sonda_mm-5,!0));pe("b-guia").addEventListener("click",()=>Co(!Gt?.G.activa));pe("pasos-cerrar").addEventListener("click",()=>Co(!1));pe("pasos-barra").addEventListener("click",()=>{let i=!pe("pasos").classList.contains("desplegada");pe("pasos").classList.toggle("desplegada",i),pe("pasos-barra").setAttribute("aria-expanded",String(i))});pe("pasos-min").addEventListener("click",()=>pe("pasos").classList.add("minimizada"));pe("pasos-pastilla").addEventListener("click",()=>pe("pasos").classList.remove("minimizada"));pe("b-conocer").addEventListener("click",()=>Lo());pe("b-usar").addEventListener("click",()=>Lo(!1));pe("b-recorrido").addEventListener("click",L0);pe("rec-ant").addEventListener("click",()=>Oc(Qt.i-1));pe("rec-sig").addEventListener("click",()=>Oc(Qt.i+1));pe("ficha-cerrar").addEventListener("click",()=>{Qt.activo?I0():(pe("ficha").hidden=!0,Tn.quitar())});pe("b-prueba").addEventListener("click",()=>$r?.abrir(!0));pe("prueba-cerrar").addEventListener("click",()=>$r?.abrir(!1));pe("b-resumen").addEventListener("click",()=>os(!0));pe("resumen-ok").addEventListener("click",()=>os(!1));pe("resumen-cerrar").addEventListener("click",()=>os(!1));pe("resumen-nueva").addEventListener("click",()=>{yi.reiniciar(),os(!0)});pe("aviso-cerrar").addEventListener("click",op);pe("b-sonido").addEventListener("click",()=>{let i=Sg();pe("b-sonido").dataset.activo=String(i),pe("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});window.__mechero={sonda3d:()=>(At.render(Un,ct),F0(performance.now(),!0).ultima),campoDebe:()=>!1,E:ue,estado:rp,empezarDe:Nc,abrirGuia:Co,abrirResumen:os,modoConocer:Lo,ficha:cp,abrirRecorrido:L0,irA:Bn,irParte:Oc,aviso:vr,moverSonda:Dc,tocarManguera:sp,rasparCerillo:dp,guia:()=>({activa:Gt?.G.activa,paso:Gt?.G.paso,de:Xt?.guiame.length,id:Xt?.guiame[Gt?.G.paso]?.id||null,control:Fn?.control||null}),prueba:()=>$r,reto:()=>$r?.actual()?.id,sesion:()=>JSON.parse(JSON.stringify(yi.datos())),guiasListas:()=>A0,fichas:()=>_r.length,seleccion:()=>Tn?.actual()?.nombre||null,puntoQue(i,e){for(let t=0;t<=70;t+=4)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==At.domElement)continue;let s=Ao({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return i},aLaVista(){let i=Fn,e=i&&Kr[i.control]?R0(i):null;if(!e)return null;let t=i.control==="cerillo"?e[0]?.userData.nodo==="mechero_cerillo"?"cerillo":"caja":{gas:"palanca",aire:"collarin"}[i.control]||i.control,n=this.pantalla(t);if(!n)return null;let r=At.domElement.getBoundingClientRect(),a=Ao({clientX:n.x,clientY:n.y}),s=n.x>=r.left&&n.x<=r.right&&n.y>=r.top&&n.y<=r.bottom,l=a?.control===i.control,o=document.elementFromPoint(n.x,n.y)===At.domElement,c=1/0,h=-1/0,u=1/0,p=-1/0,d=new w;ct.updateMatrixWorld();for(let m of e){let v=m.geometry;if(!v?.attributes?.position)continue;v.boundingBox||v.computeBoundingBox();let b=v.boundingBox;if(!b.isEmpty()){m.updateWorldMatrix(!0,!1);for(let x=0;x<8;x++){d.set(x&1?b.max.x:b.min.x,x&2?b.max.y:b.min.y,x&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld).project(ct);let y=r.left+(d.x+1)/2*r.width,M=r.top+(1-d.y)/2*r.height;c=Math.min(c,y),h=Math.max(h,y),u=Math.min(u,M),p=Math.max(p,M)}}}let f=ss?.el&&!ss.el.hidden?ss.el.getBoundingClientRect():null,_=f&&{x:f.left+f.width/2,y:f.bottom},g=_?_.x>=c-12&&_.x<=h+12&&_.y>=u-40&&_.y<=p:null;return{id:i.id,c:i.control,dentro:s,tocable:l,libre:o,flecha:g,punta:_&&[Math.round(_.x),Math.round(_.y)],pieza:[c,u,h,p].map(Math.round),x:Math.round(n.x),y:Math.round(n.y)}},pantalla(i){ct.updateMatrixWorld();let e=(t,n=[0,0,0])=>Zn[t].localToWorld(new w(...n));return i==="caja"?this.puntoQue(Wi(e("mechero_caja_cerillos",[0,.008,0])),t=>t.control==="cerillo"):i==="cerillo"?this.puntoQue(Wi(Dt.cabezaMundo()),t=>t.control==="cerillo"):i==="palanca"?this.puntoQue(Wi(e("mechero_llave_palanca",[.02,.004,0])),t=>t.control==="gas"):i==="collarin"?this.puntoQue(Wi(e("mechero_collarin",[0,.01,0])),t=>t.control==="aire"):i==="manguera"?this.puntoQue(Wi(e("mechero_manguera",[.05,0,0])),t=>t.control==="manguera"):i==="sonda"?this.puntoQue(Wi(qi.localToWorld(new w(.09,0,0))),t=>t.control==="sonda"):i==="boca"?Wi(Dt.puntoBoca().clone()):null},pxPorMm:O0,bajo:(i,e)=>Ao({clientX:i,clientY:e}),vista:()=>Yr,listo:()=>!!Gt,cambio:Rt,sonido:Mo,mq:()=>Dt,cam:()=>ct.position.toArray().map(i=>+i.toFixed(5)),viajando:()=>!!hn,camaraKit:()=>Ro};$d&&$d!=="frio"&&U0();
