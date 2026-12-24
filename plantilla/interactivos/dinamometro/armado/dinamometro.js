var Or={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},If=0,Ah=1,Df=2;var Ds=1,Nf=2,ho=3,_i=0,Wt=1,sn=2,pa=0,Ns=1,Os=2,Rh=3,Ch=4,Nc=5;var Ur=100,Of=101,Ff=102,Uf=103,zf=104,Fs=200,Us=201,Oc=202,Fc=203,Bf=204,kf=205,Gf=206,jf=207,Hf=208,Vf=209,Wf=210,qf=211,Xf=212,Yf=213,Kf=214,Ph=0,Lh=1,Ih=2,Uc=3,Dh=4,Nh=5,Oh=6,Fh=7,Jf=0,$f=1,Zf=2,zi=0,Uh=1,zh=2,Bh=3,kh=4,Gh=5,jh=6,Hh=7;var zs=301,po=302,zc=303,Bc=304,mo=1e3,fo=1001,kc=1002,xi=1003,Gc=1004;var ma=1005;var ln=1006,go=1007;var yi=1008;var Mi=1009,Qf=1010,eg=1011,Bs=1012,Vh=1013,zr=1014,vr=1015,Bi=1016,Wh=1017,qh=1018,fa=1020,tg=35902,ng=35899,ig=1021,rg=1022,_r=1023,bo=1026,Br=1027,ag=1028,Xh=1029,ga=1030,Yh=1031;var Kh=1033,jc=33776,Hc=33777,Vc=33778,Wc=33779,Jh=35840,$h=35841,Zh=35842,Qh=35843,ed=36196,td=37492,nd=37496,id=37488,rd=37489,qc=37490,ad=37491,od=37808,sd=37809,ld=37810,cd=37811,ud=37812,hd=37813,dd=37814,pd=37815,md=37816,fd=37817,gd=37818,bd=37819,vd=37820,_d=37821,xd=36492,yd=36494,Md=36495,Sd=36283,Ed=36284,Xc=36285,Td=36286;var wd=2300,Yc=2301;var Ad=0,ks=1,vo=2;var Rd=0,og=1,ba="",Xn="srgb",Rn="srgb-linear",Cd="linear",_t="srgb";var sg=512,lg=513,cg=514,Pd=515,ug=516,hg=517,Ld=518,Id=519;var Dd="300 es",Nd=2e3;function fv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dg(){let i=Va("canvas");return i.style.display="block",i}var Fm={},Wa=null;function ns(...i){let e="THREE."+i.shift();Wa?Wa("log",e,...i):console.log(e,...i)}function pg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){let e="THREE."+(i=pg(i)).shift();if(Wa)Wa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){let e="THREE."+(i=pg(i)).shift();if(Wa)Wa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function aa(...i){let e=i.join(" ");e in Fm||(Fm[e]=!0,Oe(...i))}function mg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var fg={[Ph]:0,[Ih]:6,[Dh]:4,[Uc]:5,[Lh]:1,[Oh]:2,[Fh]:7,[Nh]:3},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Um=1234567,ja=Math.PI/180,oa=180/Math.PI;function Si(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(nn[255&i]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[255&e]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[63&t|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[255&n]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Od(i,e){return(i%e+e)%e}function bv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function vv(i,e,t){return i!==e?(t-i)/(e-i):0}function Qo(i,e,t){return(1-t)*i+t*e}function _v(i,e,t,n){return Qo(i,e,1-Math.exp(-t*n))}function xv(i,e=1){return e-Math.abs(Od(i,2*e)-e)}function yv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function Mv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function Sv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ev(i,e){return i+Math.random()*(e-i)}function Tv(i){return i*(.5-Math.random())}function wv(i){i!==void 0&&(Um=i);let e=Um+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Av(i){return i*ja}function Rv(i){return i*oa}function Cv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lv(i,e,t,n,r){let a=Math.cos,o=Math.sin,s=a(t/2),l=o(t/2),c=a((e+n)/2),u=o((e+n)/2),h=a((e-n)/2),m=o((e-n)/2),p=a((n-e)/2),d=o((n-e)/2);switch(r){case"XYX":i.set(s*u,l*h,l*m,s*c);break;case"YZY":i.set(l*m,s*u,l*h,s*c);break;case"ZXZ":i.set(l*h,l*m,s*u,s*c);break;case"XZX":i.set(s*u,l*d,l*p,s*c);break;case"YXY":i.set(l*p,s*u,l*d,s*c);break;case"ZYZ":i.set(l*d,l*p,s*u,s*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(i,e){if(e.constructor===Float32Array)return i;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zd(i,e){if(e.constructor===Float32Array)return i;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Yn={DEG2RAD:ja,RAD2DEG:oa,generateUUID:Si,clamp:Je,euclideanModulo:Od,mapLinear:bv,inverseLerp:vv,lerp:Qo,damp:_v,pingpong:xv,smoothstep:yv,smootherstep:Mv,randInt:Sv,randFloat:Ev,randFloatSpread:Tv,seededRandom:wv,degToRad:Av,radToDeg:Rv,isPowerOfTwo:Cv,ceilPowerOfTwo:Pv,floorPowerOfTwo:Fd,setQuaternionFromProperEuler:Lv,normalize:zd,denormalize:Ud},Hd=class Hd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*r+e.x,this.y=a*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hd.prototype.isVector2=!0;var ie=Hd,jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,o,s){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],m=a[o+0],p=a[o+1],d=a[o+2],b=a[o+3];if(h!==b||l!==m||c!==p||u!==d){let g=l*m+c*p+u*d+h*b;g<0&&(m=-m,p=-p,d=-d,b=-b,g=-g);let f=1-s;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);f=Math.sin(f*v)/_,l=l*f+m*(s=Math.sin(s*v)/_),c=c*f+p*s,u=u*f+d*s,h=h*f+b*s}else{l=l*f+m*s,c=c*f+p*s,u=u*f+d*s,h=h*f+b*s;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,o){let s=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=a[o],m=a[o+1],p=a[o+2],d=a[o+3];return e[t]=s*d+u*h+l*p-c*m,e[t+1]=l*d+u*m+c*h-s*p,e[t+2]=c*d+u*p+s*m-l*h,e[t+3]=u*d-s*h-l*m-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,o=e._order,s=Math.cos,l=Math.sin,c=s(n/2),u=s(r/2),h=s(a/2),m=l(n/2),p=l(r/2),d=l(a/2);switch(o){case"XYZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"YXZ":this._x=m*u*h+c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"ZXY":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h-m*p*d;break;case"ZYX":this._x=m*u*h-c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h+m*p*d;break;case"YZX":this._x=m*u*h+c*p*d,this._y=c*p*h+m*u*d,this._z=c*u*d-m*p*h,this._w=c*u*h-m*p*d;break;case"XZY":this._x=m*u*h-c*p*d,this._y=c*p*h-m*u*d,this._z=c*u*d+m*p*h,this._w=c*u*h+m*p*d;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],o=t[1],s=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=n+s+h;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(o-r)*p}else if(n>s&&n>h){let p=2*Math.sqrt(1+n-s-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(a+c)/p}else if(s>h){let p=2*Math.sqrt(1+s-n-h);this._w=(a-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-s);this._w=(o-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,o=e._w,s=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*s+r*c-a*l,this._y=r*u+o*l+a*s-n*c,this._z=a*u+o*c+n*l-r*s,this._w=o*u-n*s-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,o=e._w,s=this.dot(e);s<0&&(n=-n,r=-r,a=-a,o=-o,s=-s);let l=1-t;if(s<.9995){let c=Math.acos(s),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vd=class Vd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*r-s*n),u=2*(s*t-a*r),h=2*(a*n-o*t);return this.x=t+l*c+o*h-s*u,this.y=n+l*u+s*c-a*h,this.z=r+l*h+a*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,o=t.x,s=t.y,l=t.z;return this.x=r*l-a*s,this.y=a*o-n*l,this.z=n*s-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vd.prototype.isVector3=!0;var A=Vd,Gu=new A,zm=new jt,Wd=class Wd{constructor(e,t,n,r,a,o,s,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,o,s,l,c)}set(e,t,n,r,a,o,s,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=s,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,o=n[0],s=n[3],l=n[6],c=n[1],u=n[4],h=n[7],m=n[2],p=n[5],d=n[8],b=r[0],g=r[3],f=r[6],v=r[1],_=r[4],x=r[7],M=r[2],y=r[5],S=r[8];return a[0]=o*b+s*v+l*M,a[3]=o*g+s*_+l*y,a[6]=o*f+s*x+l*S,a[1]=c*b+u*v+h*M,a[4]=c*g+u*_+h*y,a[7]=c*f+u*x+h*S,a[2]=m*b+p*v+d*M,a[5]=m*g+p*_+d*y,a[8]=m*f+p*x+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*s*c-n*a*u+n*s*l+r*a*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],h=u*o-s*c,m=s*l-u*a,p=c*a-o*l,d=t*h+n*m+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/d;return e[0]=h*b,e[1]=(r*c-u*n)*b,e[2]=(s*n-r*o)*b,e[3]=m*b,e[4]=(u*t-r*l)*b,e[5]=(r*a-s*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,o,s){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*s)+o+e,-r*c,r*l,-r*(-c*o+l*s)+s+t,0,0,1),this}scale(e,t){return aa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ju.makeScale(e,t)),this}rotate(e){return aa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ju.makeRotation(-e)),this}translate(e,t){return aa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wd.prototype.isMatrix3=!0;var Xe=Wd,ju=new Xe,Bm=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,o){return this.enabled!==!1&&a!==o&&a&&o&&(this.spaces[a].transfer==="srgb"&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer==="srgb"&&(r.r=Ha(r.r),r.g=Ha(r.g),r.b=Ha(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Bm,fromXYZ:km,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Xn]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Bm,fromXYZ:km,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var Qe=Iv();function cr(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ha(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Pa,$l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pa===void 0&&(Pa=Va("canvas")),Pa.width=e.width,Pa.height=e.height;let r=Pa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=255*cr(a[o]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*cr(t[n]/255)):t[n]=cr(t[n]);return{data:t,width:e.width,height:e.height}}return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dv=0,qa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,s=r.length;o<s;o++)r[o].isDataTexture?a.push(Hu(r[o].image)):a.push(Hu(r[o]))}else a=Hu(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Nv=0,Vu=new A,$t=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,o=1008,s=1023,l=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Si(),this.name="",this.source=new qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Oe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=300,$t.DEFAULT_ANISOTROPY=1;var qd=class qd{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],p=l[5],d=l[9],b=l[2],g=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-b)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+b)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,M=(f+1)/2,y=(u+m)/4,S=(h+b)/4,P=(d+g)/4;return _>x&&_>M?_<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(_),r=y/n,a=S/n):x>M?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=y/r,a=P/r):M<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),n=S/a,r=P/a),this.set(n,r,a,t),this}let v=Math.sqrt((g-d)*(g-d)+(h-b)*(h-b)+(m-u)*(m-u));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(h-b)/v,this.z=(m-u)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qd.prototype.isVector4=!0;var ot=qd,Zl=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new $t({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new qa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},is=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Dc=class Dc{constructor(e,t,n,r,a,o,s,l,c,u,h,m,p,d,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,o,s,l,c,u,h,m,p,d,b,g)}set(e,t,n,r,a,o,s,l,c,u,h,m,p,d,b,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=a,f[5]=o,f[9]=s,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=p,f[7]=d,f[11]=b,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/La.setFromMatrixColumn(e,0).length(),a=1/La.setFromMatrixColumn(e,1).length(),o=1/La.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,o=Math.cos(n),s=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let m=o*u,p=o*h,d=s*u,b=s*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+d*c,t[5]=m-b*c,t[9]=-s*l,t[2]=b-m*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*u,p=l*h,d=c*u,b=c*h;t[0]=m+b*s,t[4]=d*s-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-s,t[2]=p*s-d,t[6]=b+m*s,t[10]=o*l}else if(e.order==="ZXY"){let m=l*u,p=l*h,d=c*u,b=c*h;t[0]=m-b*s,t[4]=-o*h,t[8]=d+p*s,t[1]=p+d*s,t[5]=o*u,t[9]=b-m*s,t[2]=-o*c,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){let m=o*u,p=o*h,d=s*u,b=s*h;t[0]=l*u,t[4]=d*c-p,t[8]=m*c+b,t[1]=l*h,t[5]=b*c+m,t[9]=p*c-d,t[2]=-c,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,p=o*c,d=s*l,b=s*c;t[0]=l*u,t[4]=b-m*h,t[8]=d*h+p,t[1]=h,t[5]=o*u,t[9]=-s*u,t[2]=-c*u,t[6]=p*h+d,t[10]=m-b*h}else if(e.order==="XZY"){let m=o*l,p=o*c,d=s*l,b=s*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+b,t[5]=o*u,t[9]=p*h-d,t[2]=d*h-p,t[6]=s*u,t[10]=b*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ov,e,Fv)}lookAt(e,t,n){let r=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),wr.crossVectors(n,Nn),wr.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),wr.crossVectors(n,Nn)),wr.normalize(),yl.crossVectors(Nn,wr),r[0]=wr.x,r[4]=yl.x,r[8]=Nn.x,r[1]=wr.y,r[5]=yl.y,r[9]=Nn.y,r[2]=wr.z,r[6]=yl.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,o=n[0],s=n[4],l=n[8],c=n[12],u=n[1],h=n[5],m=n[9],p=n[13],d=n[2],b=n[6],g=n[10],f=n[14],v=n[3],_=n[7],x=n[11],M=n[15],y=r[0],S=r[4],P=r[8],O=r[12],C=r[1],k=r[5],N=r[9],U=r[13],G=r[2],q=r[6],V=r[10],z=r[14],H=r[3],re=r[7],le=r[11],Me=r[15];return a[0]=o*y+s*C+l*G+c*H,a[4]=o*S+s*k+l*q+c*re,a[8]=o*P+s*N+l*V+c*le,a[12]=o*O+s*U+l*z+c*Me,a[1]=u*y+h*C+m*G+p*H,a[5]=u*S+h*k+m*q+p*re,a[9]=u*P+h*N+m*V+p*le,a[13]=u*O+h*U+m*z+p*Me,a[2]=d*y+b*C+g*G+f*H,a[6]=d*S+b*k+g*q+f*re,a[10]=d*P+b*N+g*V+f*le,a[14]=d*O+b*U+g*z+f*Me,a[3]=v*y+_*C+x*G+M*H,a[7]=v*S+_*k+x*q+M*re,a[11]=v*P+_*N+x*V+M*le,a[15]=v*O+_*U+x*z+M*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],o=e[1],s=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],p=e[14],d=e[3],b=e[7],g=e[11],f=e[15],v=l*p-c*m,_=s*p-c*h,x=s*m-l*h,M=o*p-c*u,y=o*m-l*u,S=o*h-s*u;return t*(b*v-g*_+f*x)-n*(d*v-g*M+f*y)+r*(d*_-b*M+f*S)-a*(d*x-b*y+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],o=e[5],s=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-s*c)-n*(a*u-s*l)+r*(a*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],p=e[11],d=e[12],b=e[13],g=e[14],f=e[15],v=t*s-n*o,_=t*l-r*o,x=t*c-a*o,M=n*l-r*s,y=n*c-a*s,S=r*c-a*l,P=u*b-h*d,O=u*g-m*d,C=u*f-p*d,k=h*g-m*b,N=h*f-p*b,U=m*f-p*g,G=v*U-_*N+x*k+M*C-y*O+S*P;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return e[0]=(s*U-l*N+c*k)*q,e[1]=(r*N-n*U-a*k)*q,e[2]=(b*S-g*y+f*M)*q,e[3]=(m*y-h*S-p*M)*q,e[4]=(l*C-o*U-c*O)*q,e[5]=(t*U-r*C+a*O)*q,e[6]=(g*x-d*S-f*_)*q,e[7]=(u*S-m*x+p*_)*q,e[8]=(o*N-s*C+c*P)*q,e[9]=(n*C-t*N-a*P)*q,e[10]=(d*y-b*x+f*v)*q,e[11]=(h*x-u*y-p*v)*q,e[12]=(s*O-o*k-l*P)*q,e[13]=(t*k-n*O+r*P)*q,e[14]=(b*_-d*M-g*v)*q,e[15]=(u*M-h*_+m*v)*q,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,o=e.x,s=e.y,l=e.z,c=a*o,u=a*s;return this.set(c*o+n,c*s-r*l,c*l+r*s,0,c*s+r*l,u*s+n,u*l-r*o,0,c*l-r*s,u*l+r*o,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,o){return this.set(1,n,a,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,o=t._y,s=t._z,l=t._w,c=a+a,u=o+o,h=s+s,m=a*c,p=a*u,d=a*h,b=o*u,g=o*h,f=s*h,v=l*c,_=l*u,x=l*h,M=n.x,y=n.y,S=n.z;return r[0]=(1-(b+f))*M,r[1]=(p+x)*M,r[2]=(d-_)*M,r[3]=0,r[4]=(p-x)*y,r[5]=(1-(m+f))*y,r[6]=(g+v)*y,r[7]=0,r[8]=(d+_)*S,r[9]=(g-v)*S,r[10]=(1-(m+b))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let o=La.set(r[0],r[1],r[2]).length(),s=La.set(r[4],r[5],r[6]).length(),l=La.set(r[8],r[9],r[10]).length();a<0&&(o=-o),fi.copy(this);let c=1/o,u=1/s,h=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),n.x=o,n.y=s,n.z=l,this}makePerspective(e,t,n,r,a,o,s=2e3,l=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),m=(t+e)/(t-e),p=(n+r)/(n-r),d,b;if(l)d=a/(o-a),b=o*a/(o-a);else if(s===2e3)d=-(o+a)/(o-a),b=-2*o*a/(o-a);else{if(s!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);d=-o/(o-a),b=-o*a/(o-a)}return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,o,s=2e3,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),m=-(t+e)/(t-e),p=-(n+r)/(n-r),d,b;if(l)d=1/(o-a),b=o/(o-a);else if(s===2e3)d=-2/(o-a),b=-(o+a)/(o-a);else{if(s!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);d=-1/(o-a),b=-a/(o-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Dc.prototype.isMatrix4=!0;var ze=Dc,La=new A,fi=new ze,Ov=new A(0,0,0),Fv=new A(1,1,1),wr=new A,yl=new A,Nn=new A,Gm=new ze,jm=new jt,ur=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],o=r[4],s=r[8],l=r[1],c=r[5],u=r[9],h=r[2],m=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jm.setFromEuler(this),this.setFromQuaternion(jm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Uv=0,Hm=new A,Ia=new jt,er=new ze,Ml=new A,Ho=new A,zv=new A,Bv=new jt,Vm=new A(1,0,0),Wm=new A(0,1,0),qm=new A(0,0,1),Xm={type:"added"},kv={type:"removed"},Da={type:"childadded",child:null},Wu={type:"childremoved",child:null},Nt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new ur,n=new jt,r=new A(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new Xe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ia.setFromAxisAngle(e,t),this.quaternion.multiply(Ia),this}rotateOnWorldAxis(e,t){return Ia.setFromAxisAngle(e,t),this.quaternion.premultiply(Ia),this}rotateX(e){return this.rotateOnAxis(Vm,e)}rotateY(e){return this.rotateOnAxis(Wm,e)}rotateZ(e){return this.rotateOnAxis(qm,e)}translateOnAxis(e,t){return Hm.copy(e).applyQuaternion(this.quaternion),this.position.add(Hm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vm,e)}translateY(e){return this.translateOnAxis(Wm,e)}translateZ(e){return this.translateOnAxis(qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ml.copy(e):Ml.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Ho,Ml,this.up):er.lookAt(Ml,Ho,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),Ia.setFromRotationMatrix(er),this.quaternion.premultiply(Ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xm),Da.child=e,this.dispatchEvent(Da),Da.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kv),Wu.child=e,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xm),Da.child=e,this.dispatchEvent(Da),Da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,zv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,Bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let o=0,s=a.length;o<s;o++)a[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(s=>({...s})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(a(e.materials,this.material[l]));r.material=s}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];r.animations.push(a(e.animations,l))}}if(t){let s=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),m=o(e.skeletons),p=o(e.animations),d=o(e.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=r,n;function o(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new A(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gv={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,o=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),f=this._getHandJoint(c,b);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&m>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Gv)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function qu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=Od(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=qu(o,a,e+1/3),this.g=qu(o,a,e),this.b=qu(o,a,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=r[1],s=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=gg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Qe.workingToColorSpace(rn.copy(this),e),65536*Math.round(Je(255*rn.r,0,255))+256*Math.round(Je(255*rn.g,0,255))+Math.round(Je(255*rn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,a=rn.b,o=Math.max(n,r,a),s=Math.min(n,r,a),l,c,u=(s+o)/2;if(s===o)l=0,c=0;else{let h=o-s;switch(c=u<=.5?h/(o+s):h/(2-o-s),o){case n:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-n)/h+2;break;case a:l=(n-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e="srgb"){Qe.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(Sl);let n=Qo(Ar.h,Sl.h,t),r=Qo(Ar.s,Sl.s,t),a=Qo(Ar.l,Sl.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ie;Ie.NAMES=gg;var rs=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new A,tr=new A,Xu=new A,nr=new A,Na=new A,Oa=new A,Ym=new A,Yu=new A,Ku=new A,Ju=new A,$u=new ot,Zu=new ot,Qu=new ot,or=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gi.subVectors(e,t),r.cross(gi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){gi.subVectors(r,t),tr.subVectors(n,t),Xu.subVectors(e,t);let o=gi.dot(gi),s=gi.dot(tr),l=gi.dot(Xu),c=tr.dot(tr),u=tr.dot(Xu),h=o*c-s*s;if(h===0)return a.set(0,0,0),null;let m=1/h,p=(c*l-s*u)*m,d=(o*u-s*l)*m;return a.set(1-p-d,d,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,nr)!==null&&nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,n,r,a,o,s,l){return this.getBarycoord(e,t,n,r,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,nr.x),l.addScaledVector(o,nr.y),l.addScaledVector(s,nr.z),l)}static getInterpolatedAttribute(e,t,n,r,a,o){return $u.setScalar(0),Zu.setScalar(0),Qu.setScalar(0),$u.fromBufferAttribute(e,t),Zu.fromBufferAttribute(e,n),Qu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($u,a.x),o.addScaledVector(Zu,a.y),o.addScaledVector(Qu,a.z),o}static isFrontFacing(e,t,n,r){return gi.subVectors(n,t),tr.subVectors(e,t),gi.cross(tr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),.5*gi.cross(tr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,o,s;Na.subVectors(r,n),Oa.subVectors(a,n),Yu.subVectors(e,n);let l=Na.dot(Yu),c=Oa.dot(Yu);if(l<=0&&c<=0)return t.copy(n);Ku.subVectors(e,r);let u=Na.dot(Ku),h=Oa.dot(Ku);if(u>=0&&h<=u)return t.copy(r);let m=l*h-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Na,o);Ju.subVectors(e,a);let p=Na.dot(Ju),d=Oa.dot(Ju);if(d>=0&&p<=d)return t.copy(a);let b=p*c-l*d;if(b<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(n).addScaledVector(Oa,s);let g=u*d-p*h;if(g<=0&&h-u>=0&&p-d>=0)return Ym.subVectors(a,r),s=(h-u)/(h-u+(p-d)),t.copy(r).addScaledVector(Ym,s);let f=1/(g+b+m);return o=b*f,s=m*f,t.copy(n).addScaledVector(Na,o).addScaledVector(Oa,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ht=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,s=a.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(a,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),El.copy(n.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}let r=e.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),Tl.subVectors(this.max,Vo),Fa.subVectors(e.a,Vo),Ua.subVectors(e.b,Vo),za.subVectors(e.c,Vo),Rr.subVectors(Ua,Fa),Cr.subVectors(za,Ua),ta.subVectors(Fa,za);let t=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-ta.z,ta.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,ta.z,0,-ta.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-ta.y,ta.x,0];return!!eh(t,Fa,Ua,za,Tl)&&(t=[1,0,0,0,1,0,0,0,1],!!eh(t,Fa,Ua,za,Tl)&&(wl.crossVectors(Rr,Cr),t=[wl.x,wl.y,wl.z],eh(t,Fa,Ua,za,Tl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(bi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new A,new A,new A,new A,new A,new A,new A,new A],bi=new A,El=new ht,Fa=new A,Ua=new A,za=new A,Rr=new A,Cr=new A,ta=new A,Vo=new A,Tl=new A,wl=new A,na=new A;function eh(i,e,t,n,r){for(let a=0,o=i.length-3;a<=o;a+=3){na.fromArray(i,a);let s=r.x*Math.abs(na.x)+r.y*Math.abs(na.y)+r.z*Math.abs(na.z),l=e.dot(na),c=t.dot(na),u=n.dot(na);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}var mw=jv();function jv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:o,offsetTable:s}}var Ht=new A,Al=new ie,Hv=0,Zt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zd(e,this.array)}};var as=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ge=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vv=new ht,Wo=new A,th=new A,fn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vv.setFromPoints(e).getCenter(n);let r=0;for(let a=0,o=e.length;a<o;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);let t=Wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Wo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(th)),this.expandByPoint(Wo.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wv=0,Wn=new ze,nh=new Nt,Ba=new A,On=new ht,qo=new ht,Jt=new A,ft=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fv(e)?os:as)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Xe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ba).negate(),this.translate(Ba.x,Ba.y,Ba.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];On.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){let s=t[a];qo.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(On.min,qo.min),On.expandByPoint(Jt),Jt.addVectors(On.max,qo.max),On.expandByPoint(Jt)):(On.expandByPoint(qo.min),On.expandByPoint(qo.max))}On.getCenter(n);let r=0;for(let a=0,o=e.count;a<o;a++)Jt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Jt));if(t)for(let a=0,o=t.length;a<o;a++){let s=t[a],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)Jt.fromBufferAttribute(s,c),l&&(Ba.fromBufferAttribute(e,c),Jt.add(Ba)),r=Math.max(r,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,o=this.getAttribute("tangent");o!==void 0&&o.count===n.count||(o=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let s=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)s[O]=new A,l[O]=new A;let u=new A,h=new A,m=new A,p=new ie,d=new ie,b=new ie,g=new A,f=new A;function v(O,C,k){c[O]=c[C]=c[k]=1,u.fromBufferAttribute(n,O),h.fromBufferAttribute(n,C),m.fromBufferAttribute(n,k),p.fromBufferAttribute(a,O),d.fromBufferAttribute(a,C),b.fromBufferAttribute(a,k),h.sub(u),m.sub(u),d.sub(p),b.sub(p);let N=1/(d.x*b.y-b.x*d.y);isFinite(N)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(m,-d.y).multiplyScalar(N),f.copy(m).multiplyScalar(d.x).addScaledVector(h,-b.x).multiplyScalar(N),s[O].add(g),s[C].add(g),s[k].add(g),l[O].add(f),l[C].add(f),l[k].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let O=0,C=_.length;O<C;++O){let k=_[O],N=k.start;for(let U=N,G=N+k.count;U<G;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new A,M=new A,y=new A,S=new A;function P(O){y.fromBufferAttribute(r,O),S.copy(y);let C=s[O];x.copy(C),x.sub(y.multiplyScalar(y.dot(C))).normalize(),M.crossVectors(S,C);let k=M.dot(l[O])<0?-1:1;o.setXYZW(O,x.x,x.y,x.z,k)}for(let O=0,C=n.count;O<C;++O)c[O]&&P(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let r=new A,a=new A,o=new A,s=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let m=0,p=e.count;m<p;m+=3){let d=e.getX(m+0),b=e.getX(m+1),g=e.getX(m+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),u.subVectors(o,a),h.subVectors(r,a),u.cross(h),s.fromBufferAttribute(n,d),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),s.add(u),l.add(u),c.add(u),n.setXYZ(d,s.x,s.y,s.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,p=t.count;m<p;m+=3)r.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,a),h.subVectors(r,a),u.cross(h),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(s,l){let c=s.array,u=s.itemSize,h=s.normalized,m=new c.constructor(l.length*u),p=0,d=0;for(let b=0,g=l.length;b<g;b++){p=s.isInterleavedBufferAttribute?l[b]*s.data.stride+s.offset:l[b]*u;for(let f=0;f<u;f++)m[d++]=c[p++]}return new Zt(m,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let s in r){let l=e(r[s],n);t.setAttribute(s,l)}let a=this.morphAttributes;for(let s in a){let l=[],c=a[s];for(let u=0,h=c.length;u<h;u++){let m=e(c[u],n);l.push(m)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let c=o[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let m=0,p=h.length;m<p;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ka=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Km(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Km(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Km(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new A,Ja=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Kc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){ns("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ns("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zd(e,this.data.array)}},ih=new A,qv=new A,Xv=new Xe,an=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ih.subVectors(n,t).cross(qv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ih),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xv.getNormalMatrix(e),r=this.coplanarPoint(ih).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var Yv=0,An=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Oe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let o=[];for(let s in a){let l=a[s];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),o=r(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new an().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fw=new A,gw=new A,bw=new A,vw=new ie,_w=new ie,xw=new ze,yw=new A,Mw=new A,Sw=new A,Ew=new ie,Tw=new ie,ww=new ie;var Aw=new A,Rw=new A;var rr=new A,rh=new A,Rl=new A,Cl=new A,Ni=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rh.copy(e).add(t).multiplyScalar(.5),Rl.copy(t).sub(e).normalize(),Cl.copy(this.origin).sub(rh);let a=.5*e.distanceTo(t),o=-this.direction.dot(Rl),s=Cl.dot(this.direction),l=-Cl.dot(Rl),c=Cl.lengthSq(),u=Math.abs(1-o*o),h,m,p,d;if(u>0)if(h=o*l-s,m=o*s-l,d=a*u,h>=0)if(m>=-d)if(m<=d){let b=1/u;h*=b,m*=b,p=h*(h+o*m+2*s)+m*(o*h+m+2*l)+c}else m=a,h=Math.max(0,-(o*m+s)),p=-h*h+m*(m+2*l)+c;else m=-a,h=Math.max(0,-(o*m+s)),p=-h*h+m*(m+2*l)+c;else m<=-d?(h=Math.max(0,-(-o*a+s)),m=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+m*(m+2*l)+c):m<=d?(h=0,m=Math.min(Math.max(-a,-l),a),p=m*(m+2*l)+c):(h=Math.max(0,-(o*a+s)),m=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+m*(m+2*l)+c);else m=o>0?-a:a,h=Math.max(0,-(o*m+s)),p=-h*h+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(rh).addScaledVector(Rl,m),p}intersectSphere(e,t){if(e.radius<0)return null;rr.subVectors(e.center,this.origin);let n=rr.dot(this.direction),r=rr.dot(rr)-n*n,a=e.radius*e.radius;if(r>a)return null;let o=Math.sqrt(a-r),s=n-o,l=n+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,o,s,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(a=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(a=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),n>o||a>r?null:((a>n||isNaN(n))&&(n=a),(o<r||isNaN(r))&&(r=o),h>=0?(s=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(s=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),n>l||s>r?null:((s>n||n!=n)&&(n=s),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,n,r,a){let o=this.origin,s=this.direction,l=s.x,c=s.y,u=s.z,h=e.x-o.x,m=e.y-o.y,p=e.z-o.z,d=t.x-o.x,b=t.y-o.y,g=t.z-o.z,f=n.x-o.x,v=n.y-o.y,_=n.z-o.z,x=Math.abs(l),M=Math.abs(c),y=Math.abs(u),S,P,O,C,k,N,U,G,q,V,z,H;if(x>=M&&x>=y?(O=l,N=h,q=d,H=f,l>=0?(S=c,P=u,C=m,k=p,U=b,G=g,V=v,z=_):(S=u,P=c,C=p,k=m,U=g,G=b,V=_,z=v)):M>=y?(O=c,N=m,q=b,H=v,c>=0?(S=u,P=l,C=p,k=h,U=g,G=d,V=_,z=f):(S=l,P=u,C=h,k=p,U=d,G=g,V=f,z=_)):(O=u,N=p,q=g,H=_,u>=0?(S=l,P=c,C=h,k=m,U=d,G=b,V=f,z=v):(S=c,P=l,C=m,k=h,U=b,G=d,V=v,z=f)),O===0)return null;let re=S/O,le=P/O,Me=C-re*N,K=k-le*N,oe=U-re*q,ue=G-le*q,he=V-re*H,_e=z-le*H,pe=he*ue-_e*oe,Ee=Me*_e-K*he,De=oe*K-ue*Me;if(r){if(pe<0||Ee<0||De<0)return null}else if((pe<0||Ee<0||De<0)&&(pe>0||Ee>0||De>0))return null;let Ne=pe+Ee+De;if(Ne===0)return null;let ne=1/O*(pe*N+Ee*q+De*H);return(Ne>0?ne<0:ne>0)?null:this.at(ne/Ne,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jm=new ze,ia=new Ni,Pl=new fn,$m=new A,Ll=new A,Il=new A,Dl=new A,ah=new A,Nl=new A,Zm=new A,Ol=new A,dt=class extends Nt{constructor(e=new ft,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Nl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=s[l],h=a[l];u!==0&&(ah.fromBufferAttribute(h,e),o?Nl.addScaledVector(ah,u):Nl.addScaledVector(ah.sub(t),u))}t.add(Nl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(a),ia.copy(e.ray).recast(e.near),Pl.containsPoint(ia.origin)===!1&&(ia.intersectSphere(Pl,$m)===null||ia.origin.distanceToSquared($m)>(e.far-e.near)**2))return;Jm.copy(a).invert(),ia.copy(e.ray).applyMatrix4(Jm),n.boundingBox!==null&&ia.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ia)}}_computeIntersections(e,t,n){let r,a=this.geometry,o=this.material,s=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,m=a.groups,p=a.drawRange;if(s!==null)if(Array.isArray(o))for(let d=0,b=m.length;d<b;d++){let g=m[d],f=o[g.materialIndex];for(let v=Math.max(g.start,p.start),_=Math.min(s.count,Math.min(g.start+g.count,p.start+p.count));v<_;v+=3)r=Fl(this,f,e,n,c,u,h,s.getX(v),s.getX(v+1),s.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),b=Math.min(s.count,p.start+p.count);d<b;d+=3)r=Fl(this,o,e,n,c,u,h,s.getX(d),s.getX(d+1),s.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(l!==void 0)if(Array.isArray(o))for(let d=0,b=m.length;d<b;d++){let g=m[d],f=o[g.materialIndex];for(let v=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));v<_;v+=3)r=Fl(this,f,e,n,c,u,h,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);d<b;d+=3)r=Fl(this,o,e,n,c,u,h,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function Kv(i,e,t,n,r,a,o,s){let l;if(l=e.side===1?n.intersectTriangle(o,a,r,!0,s):n.intersectTriangle(r,a,o,e.side===0,s),l===null)return null;Ol.copy(s),Ol.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ol);return c<t.near||c>t.far?null:{distance:c,point:Ol.clone(),object:i}}function Fl(i,e,t,n,r,a,o,s,l,c){i.getVertexPosition(s,Ll),i.getVertexPosition(l,Il),i.getVertexPosition(c,Dl);let u=Kv(i,e,t,n,Ll,Il,Dl,Zm);if(u){let h=new A;or.getBarycoord(Zm,Ll,Il,Dl,h),r&&(u.uv=or.getInterpolatedAttribute(r,s,l,c,h,new ie)),a&&(u.uv1=or.getInterpolatedAttribute(a,s,l,c,h,new ie)),o&&(u.normal=or.getInterpolatedAttribute(o,s,l,c,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a:s,b:l,c,normal:new A,materialIndex:0};or.getNormal(Ll,Il,Dl,m.normal),u.face=m,u.barycoord=h}return u}var Xo=new ot,Qm=new ot,ef=new ot,Jv=new ot,tf=new ze,Ul=new A,oh=new fn,nf=new ze,sh=new Ni,ss=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ht),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ul),this.boundingBox.expandByPoint(Ul)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ul),this.boundingSphere.expandByPoint(Ul)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(r),e.ray.intersectsSphere(oh)!==!1&&(nf.copy(r).invert(),sh.copy(e.ray).applyMatrix4(nf),this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Qm.fromBufferAttribute(r.attributes.skinIndex,e),ef.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Xo.copy(t),t.set(0,0,0,0)):(Xo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xo.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let o=ef.getComponent(a);if(o!==0){let s=Qm.getComponent(a);tf.multiplyMatrices(n.bones[s].matrixWorld,n.boneInverses[s]),t.addScaledVector(Jv.copy(Xo).applyMatrix4(tf),o)}}return t.isVector4&&(t.w=Xo.w),t.applyMatrix4(this.bindMatrixInverse)}},$a=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Za=class extends $t{constructor(e=null,t=1,n=1,r,a,o,s,l,c=1003,u=1003,h,m){super(null,o,s,l,c,u,r,a,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rf=new ze,$v=new ze,ls=class i{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,o=e.length;a<o;a++){let s=e[a]?e[a].matrixWorld:$v;rf.multiplyMatrices(s,t[a]),rf.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Za(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],o=t[a];o===void 0&&(Oe("Skeleton: No bone found with UUID:",a),o=new $a),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let o=t[r];e.bones.push(o.uuid);let s=n[r];e.boneInverses.push(s.toArray())}return e}},hr=class extends Zt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ka=new ze,af=new ze,zl=[],of=new ht,Zv=new ze,Yo=new dt,Ko=new fn,cs=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ka),of.copy(e.boundingBox).applyMatrix4(ka),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ka),Ko.copy(e.boundingSphere).applyMatrix4(ka),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ka),af.multiplyMatrices(n,ka),Yo.matrixWorld=af,Yo.raycast(e,zl);for(let o=0,s=zl.length;o<s;o++){let l=zl[o];l.instanceId=a,l.object=this,t.push(l)}zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let s=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return a[l]=s,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ra=new fn,Qv=new ie(.5,.5),Bl=new A,dr=class{constructor(e=new an,t=new an,n=new an,r=new an,a=new an,o=new an){this.planes=[e,t,n,r,a,o]}set(e,t,n,r,a,o){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(r),s[4].copy(a),s[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,o=a[0],s=a[1],l=a[2],c=a[3],u=a[4],h=a[5],m=a[6],p=a[7],d=a[8],b=a[9],g=a[10],f=a[11],v=a[12],_=a[13],x=a[14],M=a[15];if(r[0].setComponents(c-o,p-u,f-d,M-v).normalize(),r[1].setComponents(c+o,p+u,f+d,M+v).normalize(),r[2].setComponents(c+s,p+h,f+b,M+_).normalize(),r[3].setComponents(c-s,p-h,f-b,M-_).normalize(),n)r[4].setComponents(l,m,g,x).normalize(),r[5].setComponents(c-l,p-m,f-g,M-x).normalize();else if(r[4].setComponents(c-l,p-m,f-g,M-x).normalize(),t===2e3)r[5].setComponents(c+l,p+m,f+g,M+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,m,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ra)}intersectsSprite(e){ra.center.set(0,0,0);let t=Qv.distanceTo(e.center);return ra.radius=.7071067811865476+t,ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(ra)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Bl.x=r.normal.x>0?e.max.x:e.min.x,Bl.y=r.normal.y>0?e.max.y:e.min.y,Bl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sf=new ze,us=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];sf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new dr),n[r].setFromProjectionMatrix(sf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,o=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];o.push(s),this.index++,s.start=e,s.count=t,s.z=n,s.index=r}reset(){this.list.length=0,this.index=0}},Cw=new ze,Pw=new Ie(1,1,1),Lw=new dr,Iw=new us,Dw=new ht,Nw=new fn,Ow=new A,Fw=new A,Uw=new A,zw=new A,Bw=new fh,kw=new dt;var Ir=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ec=new A,tc=new A,lf=new ze,Jo=new Ni,kl=new fn,lh=new A,cf=new A,sa=class extends Nt{constructor(e=new ft,t=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)ec.fromBufferAttribute(t,r-1),tc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new Ge(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(r),kl.radius+=a,e.ray.intersectsSphere(kl)===!1)return;lf.copy(r).invert(),Jo.copy(e.ray).applyMatrix4(lf);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=m,b=p-1;d<b;d+=c){let g=u.getX(d),f=u.getX(d+1),v=Gl(this,e,Jo,l,g,f,d);v&&t.push(v)}if(this.isLineLoop){let d=u.getX(p-1),b=u.getX(m),g=Gl(this,e,Jo,l,d,b,p-1);g&&t.push(g)}}else{let m=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let d=m,b=p-1;d<b;d+=c){let g=Gl(this,e,Jo,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=Gl(this,e,Jo,l,p-1,m,p-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gl(i,e,t,n,r,a,o){let s=i.geometry.attributes.position;if(ec.fromBufferAttribute(s,r),tc.fromBufferAttribute(s,a),t.distanceSqToSegment(ec,tc,lh,cf)>n)return;lh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lh);return l<e.near||l>e.far?void 0:{distance:l,point:cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var uf=new A,hf=new A,la=class extends sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)uf.fromBufferAttribute(t,r),hf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+uf.distanceTo(hf);e.setAttribute("lineDistance",new Ge(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},hs=class extends sa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qa=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new ze,gh=new Ni,jl=new fn,Hl=new A,ds=class extends Nt{constructor(e=new ft,t=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(r),jl.radius+=a,e.ray.intersectsSphere(jl)===!1)return;df.copy(r).invert(),gh.copy(e.ray).applyMatrix4(df);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);h<m;h++){let p=c.getX(h);Hl.fromBufferAttribute(u,p),pf(Hl,p,l,r,e,t,this)}else for(let h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);h<m;h++)Hl.fromBufferAttribute(u,h),pf(Hl,h,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pf(i,e,t,n,r,a,o){let s=gh.distanceSqToPoint(i);if(s<t){let l=new A;gh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ps=class extends $t{constructor(e=[],t=301,n,r,a,o,s,l,c,u){super(e,t,n,r,a,o,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var pr=class extends $t{constructor(e,t,n=1014,r,a,o,s=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,o,s,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ms=class extends pr{constructor(e,t=1014,n=301,r,a,o=1003,s=1003,l,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fs=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qn=class i extends ft{constructor(e=1,t=1,n=1,r=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:o};let s=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);let l=[],c=[],u=[],h=[],m=0,p=0;function d(b,g,f,v,_,x,M,y,S,P,O){let C=x/S,k=M/P,N=x/2,U=M/2,G=y/2,q=S+1,V=P+1,z=0,H=0,re=new A;for(let le=0;le<V;le++){let Me=le*k-U;for(let K=0;K<q;K++){let oe=K*C-N;re[b]=oe*v,re[g]=Me*_,re[f]=G,c.push(re.x,re.y,re.z),re[b]=0,re[g]=0,re[f]=y>0?1:-1,u.push(re.x,re.y,re.z),h.push(K/S),h.push(1-le/P),z+=1}}for(let le=0;le<P;le++)for(let Me=0;Me<S;Me++){let K=m+Me+q*le,oe=m+Me+q*(le+1),ue=m+(Me+1)+q*(le+1),he=m+(Me+1)+q*le;l.push(K,oe,he),l.push(oe,ue,he),H+=6}s.addGroup(p,H,O),p+=H,m+=z}d("z","y","x",-1,-1,n,t,e,o,a,0),d("z","y","x",1,-1,n,t,-e,o,a,1),d("x","z","y",1,1,e,n,t,r,o,2),d("x","z","y",1,-1,e,n,-t,r,o,3),d("x","y","z",1,-1,e,t,n,r,a,4),d("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},nc=class i extends ft{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let o=[],s=[],l=[],c=[],u=t/2,h=Math.PI/2*e,m=t,p=2*h+m,d=2*n+a,b=r+1,g=new A,f=new A;for(let v=0;v<=d;v++){let _=0,x=0,M=0,y=0;if(v<=n){let O=v/n,C=O*Math.PI/2;x=-u-e*Math.cos(C),M=e*Math.sin(C),y=-e*Math.cos(C),_=O*h}else if(v<=n+a){let O=(v-n)/a;x=O*t-u,M=e,y=0,_=h+O*m}else{let O=(v-n-a)/n,C=O*Math.PI/2;x=u+e*Math.sin(C),M=e*Math.cos(C),y=e*Math.sin(C),_=h+m+O*h}let S=Math.max(0,Math.min(1,_/p)),P=0;v===0?P=.5/r:v===d&&(P=-.5/r);for(let O=0;O<=r;O++){let C=O/r,k=C*Math.PI*2,N=Math.sin(k),U=Math.cos(k);f.x=-M*U,f.y=x,f.z=M*N,s.push(f.x,f.y,f.z),g.set(-M*U,y,M*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+P,S)}if(v>0){let O=(v-1)*b;for(let C=0;C<r;C++){let k=O+C,N=O+C+1,U=v*b+C,G=v*b+C+1;o.push(k,N,U),o.push(N,G,U)}}}this.setIndex(o),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ic=class i extends ft{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],o=[],s=[],l=[],c=new A,u=new ie;o.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),s.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(s,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Un=class i extends ft{constructor(e=1,t=1,n=1,r=32,a=1,o=!1,s=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:o,thetaStart:s,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],m=[],p=[],d=0,b=[],g=n/2,f=0;function v(_){let x=d,M=new ie,y=new A,S=0,P=_===!0?e:t,O=_===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,g*O,0),m.push(0,O,0),p.push(.5,.5),d++;let C=d;for(let k=0;k<=r;k++){let N=k/r*l+s,U=Math.cos(N),G=Math.sin(N);y.x=P*G,y.y=g*O,y.z=P*U,h.push(y.x,y.y,y.z),m.push(0,O,0),M.x=.5*U+.5,M.y=.5*G*O+.5,p.push(M.x,M.y),d++}for(let k=0;k<r;k++){let N=x+k,U=C+k;_===!0?u.push(U,U+1,N):u.push(U+1,U,N),S+=3}c.addGroup(f,S,_===!0?1:2),f+=S}(function(){let _=new A,x=new A,M=0,y=(t-e)/n;for(let S=0;S<=a;S++){let P=[],O=S/a,C=O*(t-e)+e;for(let k=0;k<=r;k++){let N=k/r,U=N*l+s,G=Math.sin(U),q=Math.cos(U);x.x=C*G,x.y=-O*n+g,x.z=C*q,h.push(x.x,x.y,x.z),_.set(G,y,q).normalize(),m.push(_.x,_.y,_.z),p.push(N,1-O),P.push(d++)}b.push(P)}for(let S=0;S<r;S++)for(let P=0;P<a;P++){let O=b[P][S],C=b[P+1][S],k=b[P+1][S+1],N=b[P][S+1];(e>0||P!==0)&&(u.push(O,C,N),M+=3),(t>0||P!==a-1)&&(u.push(C,k,N),M+=3)}c.addGroup(f,M,0),f+=M})(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ge(h,3)),this.setAttribute("normal",new Ge(m,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rc=class i extends Un{constructor(e=1,t=1,n=32,r=1,a=!1,o=0,s=2*Math.PI){super(0,e,t,n,r,a,o,s),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:s}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dr=class i extends ft{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],o=[];function s(p,d,b,g){let f=g+1,v=[];for(let _=0;_<=f;_++){v[_]=[];let x=p.clone().lerp(b,_/f),M=d.clone().lerp(b,_/f),y=f-_;for(let S=0;S<=y;S++)v[_][S]=S===0&&_===f?x:x.clone().lerp(M,S/y)}for(let _=0;_<f;_++)for(let x=0;x<2*(f-_)-1;x++){let M=Math.floor(x/2);x%2==0?(l(v[_][M+1]),l(v[_+1][M]),l(v[_][M])):(l(v[_][M+1]),l(v[_+1][M+1]),l(v[_+1][M]))}}function l(p){a.push(p.x,p.y,p.z)}function c(p,d){let b=3*p;d.x=e[b+0],d.y=e[b+1],d.z=e[b+2]}function u(p,d,b,g){g<0&&p.x===1&&(o[d]=p.x-1),b.x===0&&b.z===0&&(o[d]=g/2/Math.PI+.5)}function h(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new A,b=new A,g=new A;for(let f=0;f<t.length;f+=3)c(t[f+0],d),c(t[f+1],b),c(t[f+2],g),s(d,b,g,p)})(r),(function(p){let d=new A;for(let b=0;b<a.length;b+=3)d.x=a[b+0],d.y=a[b+1],d.z=a[b+2],d.normalize().multiplyScalar(p),a[b+0]=d.x,a[b+1]=d.y,a[b+2]=d.z})(n),(function(){let p=new A;for(let d=0;d<a.length;d+=3){p.x=a[d+0],p.y=a[d+1],p.z=a[d+2];let b=h(p)/2/Math.PI+.5,g=m(p)/Math.PI+.5;o.push(b,1-g)}(function(){let d=new A,b=new A,g=new A,f=new A,v=new ie,_=new ie,x=new ie;for(let M=0,y=0;M<a.length;M+=9,y+=6){d.set(a[M+0],a[M+1],a[M+2]),b.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),v.set(o[y+0],o[y+1]),_.set(o[y+2],o[y+3]),x.set(o[y+4],o[y+5]),f.copy(d).add(b).add(g).divideScalar(3);let S=h(f);u(v,y+0,d,S),u(_,y+2,b,S),u(x,y+4,g,S)}})(),(function(){for(let d=0;d<o.length;d+=6){let b=o[d+0],g=o[d+2],f=o[d+4],v=Math.max(b,g,f),_=Math.min(b,g,f);v>.9&&_<.1&&(b<.2&&(o[d+0]+=1),g<.2&&(o[d+2]+=1),f<.2&&(o[d+4]+=1))}})()})(),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(a.slice(),3)),this.setAttribute("uv",new Ge(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ac=class i extends Dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vl=new A,Wl=new A,ch=new A,ql=new or,eo=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ja*t),o=e.getIndex(),s=e.getAttribute("position"),l=o?o.count:s.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),m=new Map,p=[];for(let d=0;d<l;d+=3){o?(c[0]=o.getX(d),c[1]=o.getX(d+1),c[2]=o.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:b,b:g,c:f}=ql;if(b.fromBufferAttribute(s,c[0]),g.fromBufferAttribute(s,c[1]),f.fromBufferAttribute(s,c[2]),ql.getNormal(ch),h[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let v=0;v<3;v++){let _=(v+1)%3,x=h[v],M=h[_],y=ql[u[v]],S=ql[u[_]],P=`${x}_${M}`,O=`${M}_${x}`,C=m.get(O);C?(ch.dot(C.normal)<=a&&(p.push(y.x,y.y,y.z),p.push(S.x,S.y,S.z)),m.set(O,null)):m.has(P)||m.set(P,{index0:c[v],index1:c[_],normal:ch.clone()})}}for(let d of m.values())if(d){let{index0:b,index1:g}=d;Vl.fromBufferAttribute(s,b),Wl.fromBufferAttribute(s,g),p.push(Vl.x,Vl.y,Vl.z),p.push(Wl.x,Wl.y,Wl.z)}this.setAttribute("position",new Ge(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,o;o=t||e*n[a-1];let s,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),s=n[r]-o,s<0)l=r+1;else{if(!(s>0)){c=r;break}c=r-1}if(r=c,n[r]===o)return r/(a-1);let u=n[r];return(r+(o-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let o=this.getPoint(r),s=this.getPoint(a),l=t||(o.isVector2?new ie:new A);return l.copy(s).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,r=[],a=[],o=[],s=new A,l=new ze;for(let p=0;p<=e;p++){let d=p/e;r[p]=this.getTangentAt(d,new A)}a[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),m<=c&&n.set(0,0,1),s.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],s),o[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),o[p]=o[p-1].clone(),s.crossVectors(r[p-1],r[p]),s.length()>Number.EPSILON){s.normalize();let d=Math.acos(Je(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(s,d))}o[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(Je(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(p=-p);for(let d=1;d<=e;d++)a[d].applyMatrix4(l.makeRotationAxis(r[d],p*d)),o[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},to=class extends zn{constructor(e=0,t=0,n=1,r=1,a=0,o=2*Math.PI,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new ie){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=o?0:r),this.aClockwise!==!0||o||(a===r?a=-r:a-=r);let s=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*u-p*h+this.aX,c=m*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oc=class extends to{constructor(e,t,n,r,a,o){super(e,t,n,n,r,a,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bd(){let i=0,e=0,t=0,n=0;function r(a,o,s,l){i=a,e=s,t=-3*a+3*o-2*s-l,n=2*a-2*o+s+l}return{initCatmullRom:function(a,o,s,l,c){r(o,s,c*(s-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,s,l,c,u,h){let m=(o-a)/c-(s-a)/(c+u)+(s-o)/u,p=(s-o)/u-(l-o)/(u+h)+(l-s)/h;m*=u,p*=u,r(o,s,m,p)},calc:function(a){let o=a*a;return i+e*a+t*o+n*(o*a)}}}var mf=new A,ff=new A,uh=new Bd,hh=new Bd,dh=new Bd,sc=class extends zn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new A){let n=t,r=this.points,a=r.length,o=(a-(this.closed?0:1))*e,s,l,c=Math.floor(o),u=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?s=r[(c-1)%a]:(ff.subVectors(r[0],r[1]).add(r[0]),s=ff);let h=r[c%a],m=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(mf.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=mf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(s.distanceToSquared(h),p),b=Math.pow(h.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(l),p);b<1e-4&&(b=1),d<1e-4&&(d=b),g<1e-4&&(g=b),uh.initNonuniformCatmullRom(s.x,h.x,m.x,l.x,d,b,g),hh.initNonuniformCatmullRom(s.y,h.y,m.y,l.y,d,b,g),dh.initNonuniformCatmullRom(s.z,h.z,m.z,l.z,d,b,g)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(s.x,h.x,m.x,l.x,this.tension),hh.initCatmullRom(s.y,h.y,m.y,l.y,this.tension),dh.initCatmullRom(s.z,h.z,m.z,l.z,this.tension));return n.set(uh.calc(u),hh.calc(u),dh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gf(i,e,t,n,r){let a=.5*(n-e),o=.5*(r-t),s=i*i;return(2*t-2*n+a+o)*(i*s)+(-3*t+3*n-2*a-o)*s+a*i+t}function e_(i,e){let t=1-i;return t*t*e}function t_(i,e){return 2*(1-i)*i*e}function n_(i,e){return i*i*e}function es(i,e,t,n){return e_(i,e)+t_(i,t)+n_(i,n)}function i_(i,e){let t=1-i;return t*t*t*e}function r_(i,e){let t=1-i;return 3*t*t*i*e}function a_(i,e){return 3*(1-i)*i*i*e}function o_(i,e){return i*i*i*e}function ts(i,e,t,n,r){return i_(i,e)+r_(i,t)+a_(i,n)+o_(i,r)}var gs=class extends zn{constructor(e=new ie,t=new ie,n=new ie,r=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ie){let n=t,r=this.v0,a=this.v1,o=this.v2,s=this.v3;return n.set(ts(e,r.x,a.x,o.x,s.x),ts(e,r.y,a.y,o.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends zn{constructor(e=new A,t=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new A){let n=t,r=this.v0,a=this.v1,o=this.v2,s=this.v3;return n.set(ts(e,r.x,a.x,o.x,s.x),ts(e,r.y,a.y,o.y,s.y),ts(e,r.z,a.z,o.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bs=class extends zn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends zn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vs=class extends zn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,r=this.v0,a=this.v1,o=this.v2;return n.set(es(e,r.x,a.x,o.x),es(e,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends zn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,r=this.v0,a=this.v1,o=this.v2;return n.set(es(e,r.x,a.x,o.x),es(e,r.y,a.y,o.y),es(e,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xs=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,r=this.points,a=(r.length-1)*e,o=Math.floor(a),s=a-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(gf(s,l.x,c.x,u.x,h.x),gf(s,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ie().fromArray(r))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:sc,CubicBezierCurve:gs,CubicBezierCurve3:lc,EllipseCurve:to,LineCurve:bs,LineCurve3:cc,QuadraticBezierCurve:vs,QuadraticBezierCurve3:_s,SplineCurve:xs}),hc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let o=r[a]-n,s=this.curves[a],l=s.getLength(),c=l===0?0:1-o/l;return s.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let o=a[r],s=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(s);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new uc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ys=class extends hc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bs(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new vs(this.currentPoint.clone(),new ie(e,t),new ie(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,o){let s=new gs(this.currentPoint.clone(),new ie(e,t),new ie(n,r),new ie(a,o));return this.curves.push(s),this.currentPoint.set(a,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,o){let s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+s,t+l,n,r,a,o),this}absarc(e,t,n,r,a,o){return this.absellipse(e,t,n,n,r,a,o),this}ellipse(e,t,n,r,a,o,s,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,o,s,l),this}absellipse(e,t,n,r,a,o,s,l){let c=new to(e,t,n,r,a,o,s,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ms=class extends ys{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ys().fromJSON(r))}return this}};function s_(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=bg(i,0,r,t,!0),o=[];if(!a||a.next===a.prev)return o;let s,l,c;if(n&&(a=d_(i,e,a,t)),i.length>80*t){s=i[0],l=i[1];let u=s,h=l;for(let m=t;m<r;m+=t){let p=i[m],d=i[m+1];p<s&&(s=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-s,h-l),c=c!==0?32767/c:0}return Ss(a,o,t,s,l,c,0),o}function bg(i,e,t,n,r){let a;if(r===S_(i,e,t,n)>0)for(let o=e;o<t;o+=n)a=bf(o/n|0,i[o],i[o+1],a);else for(let o=t-n;o>=e;o-=n)a=bf(o/n|0,i[o],i[o+1],a);return a&&no(a,a.next)&&(Ts(a),a=a.next),a}function ca(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!no(n,n.next)&&Dt(n.prev,n,n.next)!==0)n=n.next;else{if(Ts(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ss(i,e,t,n,r,a,o){if(!i)return;!o&&a&&b_(i,n,r,a);let s=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?c_(i,n,r,a):l_(i))e.push(l.i,i.i,c.i),Ts(i),i=c.next,s=c.next;else if((i=c)===s){o?o===1?Ss(i=u_(ca(i),e),e,t,n,r,a,2):o===2&&h_(i,e,t,n,r,a):Ss(ca(i),e,t,n,r,a,1);break}}}function l_(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let r=e.x,a=t.x,o=n.x,s=e.y,l=t.y,c=n.y,u=Math.min(r,a,o),h=Math.min(s,l,c),m=Math.max(r,a,o),p=Math.max(s,l,c),d=n.next;for(;d!==e;){if(d.x>=u&&d.x<=m&&d.y>=h&&d.y<=p&&$o(r,s,a,l,o,c,d.x,d.y)&&Dt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function c_(i,e,t,n){let r=i.prev,a=i,o=i.next;if(Dt(r,a,o)>=0)return!1;let s=r.x,l=a.x,c=o.x,u=r.y,h=a.y,m=o.y,p=Math.min(s,l,c),d=Math.min(u,h,m),b=Math.max(s,l,c),g=Math.max(u,h,m),f=bh(p,d,e,t,n),v=bh(b,g,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=f&&x&&x.z<=v;){if(_.x>=p&&_.x<=b&&_.y>=d&&_.y<=g&&_!==r&&_!==o&&$o(s,u,l,h,c,m,_.x,_.y)&&Dt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=b&&x.y>=d&&x.y<=g&&x!==r&&x!==o&&$o(s,u,l,h,c,m,x.x,x.y)&&Dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=b&&_.y>=d&&_.y<=g&&_!==r&&_!==o&&$o(s,u,l,h,c,m,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=b&&x.y>=d&&x.y<=g&&x!==r&&x!==o&&$o(s,u,l,h,c,m,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function u_(i,e){let t=i;do{let n=t.prev,r=t.next.next;!no(n,r)&&_g(n,t,t.next,r)&&Es(n,r)&&Es(r,n)&&(e.push(n.i,t.i,r.i),Ts(t),Ts(t.next),t=i=r),t=t.next}while(t!==i);return ca(t)}function h_(i,e,t,n,r,a){let o=i;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&x_(o,s)){let l=xg(o,s);return o=ca(o,o.next),l=ca(l,l.next),Ss(o,e,t,n,r,a,0),void Ss(l,e,t,n,r,a,0)}s=s.next}o=o.next}while(o!==i)}function d_(i,e,t,n){let r=[];for(let a=0,o=e.length;a<o;a++){let s=bg(i,e[a]*n,a<o-1?e[a+1]*n:i.length,n,!1);s===s.next&&(s.steiner=!0),r.push(__(s))}r.sort(p_);for(let a=0;a<r.length;a++)t=m_(r[a],t);return t}function p_(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function m_(i,e){let t=f_(i,e);if(!t)return e;let n=xg(t,i);return ca(n,n.next),ca(t,t.next)}function f_(i,e){let t=e,n=i.x,r=i.y,a,o=-1/0;if(no(i,t))return t;do{if(no(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>o&&(o=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let s=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vg(r<c?n:o,r,l,c,r<c?o:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Es(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&g_(a,t)))&&(a=t,u=h)}t=t.next}while(t!==s);return a}function g_(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function b_(i,e,t,n){let r=i;do r.z===0&&(r.z=bh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,v_(r)}function v_(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let o=r,s=0;for(let c=0;c<t&&(s++,o=o.nextZ,o);c++);let l=t;for(;s>0||l>0&&o;)s!==0&&(l===0||!o||r.z<=o.z)?(n=r,r=r.nextZ,s--):(n=o,o=o.nextZ,l--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=o}a.nextZ=null,t*=2}while(e>1);return i}function bh(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function __(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vg(i,e,t,n,r,a,o,s){return(r-o)*(e-s)>=(i-o)*(a-s)&&(i-o)*(n-s)>=(t-o)*(e-s)&&(t-o)*(a-s)>=(r-o)*(n-s)}function $o(i,e,t,n,r,a,o,s){return!(i===o&&e===s)&&vg(i,e,t,n,r,a,o,s)}function x_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y_(i,e)&&(Es(i,e)&&Es(e,i)&&M_(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||no(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function no(i,e){return i.x===e.x&&i.y===e.y}function _g(i,e,t,n){let r=Yl(Dt(i,e,t)),a=Yl(Dt(i,e,n)),o=Yl(Dt(t,n,i)),s=Yl(Dt(t,n,e));return r!==a&&o!==s||!(r!==0||!Xl(i,t,e))||!(a!==0||!Xl(i,n,e))||!(o!==0||!Xl(t,i,n))||!(s!==0||!Xl(t,e,n))}function Xl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yl(i){return i>0?1:i<0?-1:0}function y_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_g(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Es(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function M_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xg(i,e){let t=vh(i.i,i.x,i.y),n=vh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function bf(i,e,t,n){let r=vh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S_(i,e,t,n){let r=0;for(let a=e,o=t-n;a<t;a+=n)r+=(i[o]-i[a])*(i[a+1]+i[o+1]),o=a;return r}var _h=class{static triangulate(e,t,n=2){return s_(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];vf(e),_f(n,e);let o=e.length;t.forEach(vf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,_f(n,t[l]);let s=_h.triangulate(n,r);for(let l=0;l<s.length;l+=3)a.push(s.slice(l,l+3));return a}};function vf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _f(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dc=class i extends ft{constructor(e=new Ms([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let s=0,l=e.length;s<l;s++)o(e[s]);function o(s){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:E_,_,x,M,y,S,P=!1;if(f){_=f.getSpacedPoints(u),P=!0,m=!1;let ne=!!f.isCatmullRomCurve3&&f.closed;x=f.computeFrenetFrames(u,ne),M=new A,y=new A,S=new A}m||(g=0,p=0,d=0,b=0);let O=s.extractPoints(c),C=O.shape,k=O.holes;if(!Ii.isClockWise(C)){C=C.reverse();for(let ne=0,ce=k.length;ne<ce;ne++){let I=k[ne];Ii.isClockWise(I)&&(k[ne]=I.reverse())}}function N(ne){let ce=10000000000000001e-36,I=ne[0];for(let Q=1;Q<=ne.length;Q++){let w=Q%ne.length,E=ne[w],L=E.x-I.x,j=E.y-I.y,F=L*L+j*j,W=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(I.x),Math.abs(I.y));F<=ce*W*W?(ne.splice(w,1),Q--):I=E}}N(C),k.forEach(N);let U=k.length,G=C;for(let ne=0;ne<U;ne++){let ce=k[ne];C=C.concat(ce)}function q(ne,ce,I){return ce||Ve("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ce,I)}let V=C.length;function z(ne,ce,I){let Q,w,E,L=ne.x-ce.x,j=ne.y-ce.y,F=I.x-ne.x,W=I.y-ne.y,Y=L*L+j*j,D=L*W-j*F;if(Math.abs(D)>Number.EPSILON){let ee=Math.sqrt(Y),be=Math.sqrt(F*F+W*W),fe=ce.x-j/ee,ae=ce.y+L/ee,We=((I.x-W/be-fe)*W-(I.y+F/be-ae)*F)/(L*W-j*F);Q=fe+L*We-ne.x,w=ae+j*We-ne.y;let ye=Q*Q+w*w;if(ye<=2)return new ie(Q,w);E=Math.sqrt(ye/2)}else{let ee=!1;L>Number.EPSILON?F>Number.EPSILON&&(ee=!0):L<-Number.EPSILON?F<-Number.EPSILON&&(ee=!0):Math.sign(j)===Math.sign(W)&&(ee=!0),ee?(Q=-j,w=L,E=Math.sqrt(Y)):(Q=L,w=j,E=Math.sqrt(Y/2))}return new ie(Q/E,w/E)}let H=[];for(let ne=0,ce=G.length,I=ce-1,Q=ne+1;ne<ce;ne++,I++,Q++)I===ce&&(I=0),Q===ce&&(Q=0),H[ne]=z(G[ne],G[I],G[Q]);let re=[],le,Me,K=H.concat();for(let ne=0,ce=U;ne<ce;ne++){let I=k[ne];le=[];for(let Q=0,w=I.length,E=w-1,L=Q+1;Q<w;Q++,E++,L++)E===w&&(E=0),L===w&&(L=0),le[Q]=z(I[Q],I[E],I[L]);re.push(le),K=K.concat(le)}if(g===0)Me=Ii.triangulateShape(G,k);else{let ne=[],ce=[];for(let I=0;I<g;I++){let Q=I/g,w=p*Math.cos(Q*Math.PI/2),E=d*Math.sin(Q*Math.PI/2)+b;for(let L=0,j=G.length;L<j;L++){let F=q(G[L],H[L],E);_e(F.x,F.y,-w),Q===0&&ne.push(F)}for(let L=0,j=U;L<j;L++){let F=k[L];le=re[L];let W=[];for(let Y=0,D=F.length;Y<D;Y++){let ee=q(F[Y],le[Y],E);_e(ee.x,ee.y,-w),Q===0&&W.push(ee)}Q===0&&ce.push(W)}}Me=Ii.triangulateShape(ne,ce)}let oe=Me.length,ue=d+b;for(let ne=0;ne<V;ne++){let ce=m?q(C[ne],K[ne],ue):C[ne];P?(y.copy(x.normals[0]).multiplyScalar(ce.x),M.copy(x.binormals[0]).multiplyScalar(ce.y),S.copy(_[0]).add(y).add(M),_e(S.x,S.y,S.z)):_e(ce.x,ce.y,0)}for(let ne=1;ne<=u;ne++)for(let ce=0;ce<V;ce++){let I=m?q(C[ce],K[ce],ue):C[ce];P?(y.copy(x.normals[ne]).multiplyScalar(I.x),M.copy(x.binormals[ne]).multiplyScalar(I.y),S.copy(_[ne]).add(y).add(M),_e(S.x,S.y,S.z)):_e(I.x,I.y,h/u*ne)}for(let ne=g-1;ne>=0;ne--){let ce=ne/g,I=p*Math.cos(ce*Math.PI/2),Q=d*Math.sin(ce*Math.PI/2)+b;for(let w=0,E=G.length;w<E;w++){let L=q(G[w],H[w],Q);_e(L.x,L.y,h+I)}for(let w=0,E=k.length;w<E;w++){let L=k[w];le=re[w];for(let j=0,F=L.length;j<F;j++){let W=q(L[j],le[j],Q);P?_e(W.x,W.y+_[u-1].y,_[u-1].x+I):_e(W.x,W.y,h+I)}}}function he(ne,ce){let I=ne.length;for(;--I>=0;){let Q=I,w=I-1;w<0&&(w=ne.length-1);for(let E=0,L=u+2*g;E<L;E++){let j=V*E,F=V*(E+1);Ee(ce+Q+j,ce+w+j,ce+w+F,ce+Q+F)}}}function _e(ne,ce,I){l.push(ne),l.push(ce),l.push(I)}function pe(ne,ce,I){De(ne),De(ce),De(I);let Q=r.length/3,w=v.generateTopUV(n,r,Q-3,Q-2,Q-1);Ne(w[0]),Ne(w[1]),Ne(w[2])}function Ee(ne,ce,I,Q){De(ne),De(ce),De(Q),De(ce),De(I),De(Q);let w=r.length/3,E=v.generateSideWallUV(n,r,w-6,w-3,w-2,w-1);Ne(E[0]),Ne(E[1]),Ne(E[3]),Ne(E[1]),Ne(E[2]),Ne(E[3])}function De(ne){r.push(l[3*ne+0]),r.push(l[3*ne+1]),r.push(l[3*ne+2])}function Ne(ne){a.push(ne.x),a.push(ne.y)}(function(){let ne=r.length/3;if(m){let ce=0,I=V*ce;for(let Q=0;Q<oe;Q++){let w=Me[Q];pe(w[2]+I,w[1]+I,w[0]+I)}ce=u+2*g,I=V*ce;for(let Q=0;Q<oe;Q++){let w=Me[Q];pe(w[0]+I,w[1]+I,w[2]+I)}}else{for(let ce=0;ce<oe;ce++){let I=Me[ce];pe(I[2],I[1],I[0])}for(let ce=0;ce<oe;ce++){let I=Me[ce];pe(I[0]+V*u,I[1]+V*u,I[2]+V*u)}}n.addGroup(ne,r.length/3-ne,0)})(),(function(){let ne=r.length/3,ce=0;he(G,ce),ce+=G.length;for(let I=0,Q=k.length;I<Q;I++){let w=k[I];he(w,ce),ce+=w.length}n.addGroup(ne,r.length/3-ne,1)})()}this.setAttribute("position",new Ge(r,3)),this.setAttribute("uv",new Ge(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return T_(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,o=e.shapes.length;a<o;a++){let s=t[e.shapes[a]];n.push(s)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new uc[r.type]().fromJSON(r)),new i(n,e.options)}},E_={generateTopUV:function(i,e,t,n,r){let a=e[3*t],o=e[3*t+1],s=e[3*n],l=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new ie(a,o),new ie(s,l),new ie(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let o=e[3*t],s=e[3*t+1],l=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],m=e[3*r],p=e[3*r+1],d=e[3*r+2],b=e[3*a],g=e[3*a+1],f=e[3*a+2];return Math.abs(s-u)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-h),new ie(m,1-d),new ie(b,1-f)]:[new ie(s,1-l),new ie(u,1-h),new ie(p,1-d),new ie(g,1-f)]}};function T_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pc=class i extends Dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mc=class i extends ft{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Je(r,0,2*Math.PI);let a=[],o=[],s=[],l=[],c=[],u=1/t,h=new A,m=new ie,p=new A,d=new A,b=new A,g=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=1*f,p.y=-g,p.z=0*f,b.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=1*f,p.y=-g,p.z=0*f,d.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),l.push(p.x,p.y,p.z),b.copy(d)}for(let v=0;v<=t;v++){let _=n+v*u*r,x=Math.sin(_),M=Math.cos(_);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*x,h.y=e[y].y,h.z=e[y].x*M,o.push(h.x,h.y,h.z),m.x=v/t,m.y=y/(e.length-1),s.push(m.x,m.y);let S=l[3*y+0]*x,P=l[3*y+1],O=l[3*y+0]*M;c.push(S,P,O)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,M=x,y=x+e.length,S=x+e.length+1,P=x+1;a.push(M,y,P),a.push(S,P,y)}this.setIndex(a),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(s,2)),this.setAttribute("normal",new Ge(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fc=class i extends Dr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},io=class i extends ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,o=t/2,s=Math.floor(n),l=Math.floor(r),c=s+1,u=l+1,h=e/s,m=t/l,p=[],d=[],b=[],g=[];for(let f=0;f<u;f++){let v=f*m-o;for(let _=0;_<c;_++){let x=_*h-a;d.push(x,-v,0),b.push(0,0,1),g.push(_/s),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<s;v++){let _=v+c*f,x=v+c*(f+1),M=v+1+c*(f+1),y=v+1+c*f;p.push(_,x,y),p.push(x,M,y)}this.setIndex(p),this.setAttribute("position",new Ge(d,3)),this.setAttribute("normal",new Ge(b,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gc=class i extends ft{constructor(e=.5,t=1,n=32,r=1,a=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:o},n=Math.max(3,n);let s=[],l=[],c=[],u=[],h=e,m=(t-e)/(r=Math.max(1,r)),p=new A,d=new ie;for(let b=0;b<=r;b++){for(let g=0;g<=n;g++){let f=a+g/n*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,u.push(d.x,d.y)}h+=m}for(let b=0;b<r;b++){let g=b*(n+1);for(let f=0;f<n;f++){let v=f+g,_=v,x=v+n+1,M=v+n+2,y=v+1;s.push(_,x,y),s.push(x,M,y)}}this.setIndex(s),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},bc=class i extends ft{constructor(e=new Ms([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],o=[],s=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(s,l,u),s+=l,l=0;function c(u){let h=r.length/3,m=u.extractPoints(t),p=m.shape,d=m.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=d.length;g<f;g++){let v=d[g];Ii.isClockWise(v)===!0&&(d[g]=v.reverse())}let b=Ii.triangulateShape(p,d);for(let g=0,f=d.length;g<f;g++){let v=d[g];p=p.concat(v)}for(let g=0,f=p.length;g<f;g++){let v=p[g];r.push(v.x,v.y,0),a.push(0,0,1),o.push(v.x,v.y)}for(let g=0,f=b.length;g<f;g++){let v=b[g],_=v[0]+h,x=v[1]+h,M=v[2]+h;n.push(_,x,M),l+=3}}this.setIndex(n),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return w_(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function w_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var ro=class i extends ft{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:o,thetaLength:s},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+s,Math.PI),c=0,u=[],h=new A,m=new A,p=[],d=[],b=[],g=[];for(let f=0;f<=n;f++){let v=[],_=f/n,x=o+_*s,M=e*Math.cos(x),y=Math.sqrt(e*e-M*M),S=0;f===0&&o===0?S=.5/t:f===n&&l===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){let O=P/t,C=r+O*a;h.x=-y*Math.cos(C),h.y=M,h.z=y*Math.sin(C),d.push(h.x,h.y,h.z),m.copy(h).normalize(),b.push(m.x,m.y,m.z),g.push(O+S,1-_),v.push(c++)}u.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let _=u[f][v+1],x=u[f][v],M=u[f+1][v],y=u[f+1][v+1];(f!==0||o>0)&&p.push(_,x,y),(f!==n-1||l<Math.PI)&&p.push(x,M,y)}this.setIndex(p),this.setAttribute("position",new Ge(d,3)),this.setAttribute("normal",new Ge(b,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},vc=class i extends Dr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ua=class i extends ft{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,o=0,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:o,thetaLength:s},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],m=new A,p=new A,d=new A;for(let b=0;b<=n;b++){let g=o+b/n*s;for(let f=0;f<=r;f++){let v=f/r*a;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),m.x=e*Math.cos(v),m.y=e*Math.sin(v),d.subVectors(p,m).normalize(),u.push(d.x,d.y,d.z),h.push(f/r),h.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=r;g++){let f=(r+1)*b+g-1,v=(r+1)*(b-1)+g-1,_=(r+1)*(b-1)+g,x=(r+1)*b+g;l.push(f,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},_c=class i extends ft{constructor(e=1,t=.4,n=64,r=8,a=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:o},n=Math.floor(n),r=Math.floor(r);let s=[],l=[],c=[],u=[],h=new A,m=new A,p=new A,d=new A,b=new A,g=new A,f=new A;for(let _=0;_<=n;++_){let x=_/n*a*Math.PI*2;v(x,a,o,e,p),v(x+.01,a,o,e,d),g.subVectors(d,p),f.addVectors(d,p),b.crossVectors(g,f),f.crossVectors(b,g),b.normalize(),f.normalize();for(let M=0;M<=r;++M){let y=M/r*Math.PI*2,S=-t*Math.cos(y),P=t*Math.sin(y);h.x=p.x+(S*f.x+P*b.x),h.y=p.y+(S*f.y+P*b.y),h.z=p.z+(S*f.z+P*b.z),l.push(h.x,h.y,h.z),m.subVectors(h,p).normalize(),c.push(m.x,m.y,m.z),u.push(_/n),u.push(M/r)}}for(let _=1;_<=n;_++)for(let x=1;x<=r;x++){let M=(r+1)*(_-1)+(x-1),y=(r+1)*_+(x-1),S=(r+1)*_+x,P=(r+1)*(_-1)+x;s.push(M,y,P),s.push(y,S,P)}function v(_,x,M,y,S){let P=Math.cos(_),O=Math.sin(_),C=M/x*_,k=Math.cos(C);S.x=y*(2+k)*.5*P,S.y=y*(2+k)*O*.5,S.z=y*Math.sin(C)*.5}this.setIndex(s),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xc=class i extends ft{constructor(e=new _s(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let o=e.computeFrenetFrames(t,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let s=new A,l=new A,c=new ie,u=new A,h=[],m=[],p=[],d=[];function b(g){u=e.getPointAt(g/t,u);let f=o.normals[g],v=o.binormals[g];for(let _=0;_<=r;_++){let x=_/r*Math.PI*2,M=Math.sin(x),y=-Math.cos(x);l.x=y*f.x+M*v.x,l.y=y*f.y+M*v.y,l.z=y*f.z+M*v.z,l.normalize(),m.push(l.x,l.y,l.z),s.x=u.x+n*l.x,s.y=u.y+n*l.y,s.z=u.z+n*l.z,h.push(s.x,s.y,s.z)}}(function(){for(let g=0;g<t;g++)b(g);b(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let f=0;f<=r;f++)c.x=g/t,c.y=f/r,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let f=1;f<=r;f++){let v=(r+1)*(g-1)+(f-1),_=(r+1)*g+(f-1),x=(r+1)*g+f,M=(r+1)*(g-1)+f;d.push(v,_,M),d.push(_,x,M)}})()})(),this.setIndex(d),this.setAttribute("position",new Ge(h,3)),this.setAttribute("normal",new Ge(m,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},yc=class extends ft{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new A,a=new A;if(e.index!==null){let o=e.attributes.position,s=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:s.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],m=h.start;for(let p=m,d=m+h.count;p<d;p+=3)for(let b=0;b<3;b++){let g=s.getX(p+b),f=s.getX(p+(b+1)%3);r.fromBufferAttribute(o,g),a.fromBufferAttribute(o,f),xf(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let o=e.attributes.position;for(let s=0,l=o.count/3;s<l;s++)for(let c=0;c<3;c++){let u=3*s+c,h=3*s+(c+1)%3;r.fromBufferAttribute(o,u),a.fromBufferAttribute(o,h),xf(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ge(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xf(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Gw=Object.freeze({__proto__:null,BoxGeometry:qn,CapsuleGeometry:nc,CircleGeometry:ic,ConeGeometry:rc,CylinderGeometry:Un,DodecahedronGeometry:ac,EdgesGeometry:eo,ExtrudeGeometry:dc,IcosahedronGeometry:pc,LatheGeometry:mc,OctahedronGeometry:fc,PlaneGeometry:io,PolyhedronGeometry:Dr,RingGeometry:gc,ShapeGeometry:bc,SphereGeometry:ro,TetrahedronGeometry:vc,TorusGeometry:ua,TorusKnotGeometry:_c,TubeGeometry:xc,WireframeGeometry:yc});function va(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(yf(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(yf(r[0])){let a=[];for(let o=0,s=r.length;o<s;o++)a[o]=r[o].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=va(i[t]);for(let r in n)e[r]=n[r]}return e}function yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var yg={clone:va,merge:cn},R_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=A_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(r.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(r.value);break;case"v3":this.uniforms[n].value=new A().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mc=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ha=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends ha{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return aa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){aa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sc=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function P_(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function Mf(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,o=0;o!==n;++a){let s=t[a]*e;for(let l=0;l!==e;++l)r[o++]=i[s+l]}return r}function L_(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let o=a[n];if(o!==void 0)if(Array.isArray(o))do o=a[n],o!==void 0&&(e.push(a.time),t.push(...o)),a=i[r++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[n],o!==void 0&&(e.push(a.time),o.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do o=a[n],o!==void 0&&(e.push(a.time),t.push(o)),a=i[r++];while(a!==void 0)}var Oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let s=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(a=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(n=2,a=s);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}o=n,n=0;break t}break n}for(;n<o;){let s=n+o>>>1;e<t[s]?o=s:n=s+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let o=0;o!==r;++o)t[o]=n[a+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends Oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,o=e+1,s=r[a],l=r[o];if(s===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,s=2*t-n;break;case 2402:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,l=2*n-t;break;case 2402:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,p=this._weightNext,d=(n-t)/(r-t),b=d*d,g=b*d,f=-m*g+2*m*b-m*d,v=(1+m)*g+(-1.5-2*m)*b+(-.5+m)*d+1,_=(-1-p)*g+(1.5+p)*b+.5*d,x=p*g-p*b;for(let M=0;M!==s;++M)a[M]=f*o[u+M]+v*o[c+M]+_*o[l+M]+x*o[h+M];return a}},wc=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=(n-t)/(r-t),h=1-u;for(let m=0;m!==s;++m)a[m]=o[c+m]*h+o[l+m]*u;return a}},Ac=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rc=class extends Oi{interpolate_(e,t,n,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-t)/(r-t),b=1-d;for(let g=0;g!==s;++g)a[g]=o[c+g]*b+o[l+g]*d;return a}let m=2*s,p=e-1;for(let d=0;d!==s;++d){let b=o[c+d],g=o[l+d],f=p*m+2*d,v=h[f],_=h[f+1],x=e*m+2*d,M=u[x],y=u[x+1],S=D_(n,t,v,M,r);a[d]=Mg(S,b,_,y,g)}return a}};function Mg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function I_(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function D_(i,e,t,n,r){let a=(i-e)/(r-e);for(let o=0;o<8;o++){let s=Mg(a,e,t,n,r)-i;if(Math.abs(s)<1e-10)break;let l=I_(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-s/l))}return a}var wn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lr(t,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Lr(e.times,Array),values:Lr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Zo(e.settings)&&(n.settings={inTangents:Lr(e.settings.inTangents,Array),outTangents:Lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Zo(this.settings)&&(Sf(this.settings.inTangents,e),Sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Zo(this.settings)&&(Ef(this.settings.inTangents,e),Ef(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,o=r-1;for(;a!==r&&n[a]<e;)++a;for(;o!==-1&&n[o]>t;)--o;if(++o,a!==0||o!==r){a>=o&&(o=Math.max(o,1),a=o-1);let s=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==a;s++){let l=n[s];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,s,l,o),e=!1;break}o=l}if(r!==void 0&&gv(r))for(let s=0,l=r.length;s!==l;++s){let c=r[s];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,o=1;for(let s=1;s<a;++s){let l=!1,c=e[s];if(c!==e[s+1]&&(s!==1||c!==e[0]))if(r)l=!0;else{let u=s*n,h=u-n,m=u+n;for(let p=0;p!==n;++p){let d=t[u+p];if(d!==t[h+p]||d!==t[m+p]){l=!0;break}}}if(l){if(s!==o){e[o]=e[s];let u=s*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[u+m]}++o}}if(a>0){e[o]=e[a];for(let s=a*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[s+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Zo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ef(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="",wn.prototype.TimeBufferType=Float32Array,wn.prototype.ValueBufferType=Float32Array,wn.prototype.DefaultInterpolation=2301;var sr=class extends wn{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="bool",sr.prototype.ValueBufferType=Array,sr.prototype.DefaultInterpolation=2300,sr.prototype.InterpolantFactoryMethodLinear=void 0,sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};ws.prototype.ValueTypeName="color";var mr=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};mr.prototype.ValueTypeName="number";var Cc=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=(n-t)/(r-t),c=e*s;for(let u=c+s;c!==u;c+=4)jt.slerpFlat(a,0,o,c-s,o,c,l);return a}},Fi=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion",Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends wn{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="string",lr.prototype.ValueBufferType=Array,lr.prototype.DefaultInterpolation=2300,lr.prototype.InterpolantFactoryMethodLinear=void 0,lr.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};fr.prototype.ValueTypeName="vector";var ao=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,s=n.length;o!==s;++o)t.push(O_(n[o]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,o=n.length;a!==o;++a)t.push(wn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,o=[];for(let s=0;s<a;s++){let l=[],c=[];l.push((s+a-1)%a,s,(s+1)%a),c.push(0,1,0);let u=P_(l);l=Mf(l,1,u),c=Mf(c,1,u),r||l[0]!==0||(l.push(a),c.push(c[0])),o.push(new mr(".morphTargetInfluences["+t[s].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,l=e.length;s<l;s++){let c=e[s],u=c.name.match(a);if(u&&u.length>1){let h=u[1],m=r[h];m||(r[h]=m=[]),m.push(c)}}let o=[];for(let s in r)o.push(this.CreateFromMorphTargetSequence(s,r[s],t,n));return o}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function N_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mr;case"vector":case"vector2":case"vector3":case"vector4":return fr;case"color":return ws;case"quaternion":return Fi;case"bool":case"boolean":return sr;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function O_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=N_(i.type);if(i.times===void 0){let n=[],r=[];L_(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),Zo(i.settings)&&(t.settings={inTangents:Lr(i.settings.inTangents,Float32Array),outTangents:Lr(i.settings.outTangents,Float32Array)}),t}var Di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Tf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Tf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pc=class{constructor(e,t,n){let r=this,a,o=!1,s=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,o===!1&&r.onStart!==void 0&&r.onStart(u,s,l),o=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,l),s===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sg=new Pc,Ui=class{constructor(e){this.manager=e!==void 0?e:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar={},xh=class extends Error{constructor(e,t){super(e),this.response=t}},oo=class extends Ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Di.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(ar[e]!==void 0)return void ar[e].push({onLoad:t,onProgress:n,onError:r});ar[e]=[],ar[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ar[e],h=c.body.getReader(),m=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=m?parseInt(m):0,d=p!==0,b=0,g=new ReadableStream({start(f){(function v(){h.read().then(({done:_,value:x})=>{if(_)f.close();else{b+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:b,total:p});for(let y=0,S=u.length;y<S;y++){let P=u[y];P.onProgress&&P.onProgress(M)}f.enqueue(x),v()}},_=>{f.error(_)})})()}});return new Response(g)}throw new xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,s));case"json":return c.json();default:if(s==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(s),h=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(h);return c.arrayBuffer().then(p=>m.decode(p))}}}).then(c=>{Di.add(`file:${e}`,c);let u=ar[e];delete ar[e];for(let h=0,m=u.length;h<m;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=ar[e];if(u===void 0)throw this.manager.itemError(e),c;delete ar[e];for(let h=0,m=u.length;h<m;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ga=new WeakMap,Lc=class extends Ui{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,o=Di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0);else{let h=Ga.get(o);h===void 0&&(h=[],Ga.set(o,h)),h.push({onLoad:t,onError:r})}return o}let s=Va("img");function l(){u(),t&&t(this);let h=Ga.get(this)||[];for(let m=0;m<h.length;m++){let p=h[m];p.onLoad&&p.onLoad(this)}Ga.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),Di.remove(`image:${e}`);let m=Ga.get(this)||[];for(let p=0;p<m.length;p++){let d=m[p];d.onError&&d.onError(h)}Ga.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){s.removeEventListener("load",l,!1),s.removeEventListener("error",c,!1)}return s.addEventListener("load",l,!1),s.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}};var As=class extends Ui{constructor(e){super(e)}load(e,t,n,r){let a=new $t,o=new Lc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},so=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ph=new ze,wf=new A,Af=new A,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(wf),Af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Af),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,o=r?r.z/a.x:1,s=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*s,0,.5*s+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*s,0,.5*s+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kl=new A,Jl=new jt,Li=new A,co=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,Jl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Jl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Kl,Jl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Jl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pr=new A,Rf=new ie,Cf=new ie,zt=class extends co{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*oa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ja*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*oa*Math.atan(Math.tan(.5*ja*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,t){return this.getViewBounds(e,Rf,Cf),t.subVectors(Cf,Rf)}setViewOffset(e,t,n,r,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ja*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yh=class extends lo{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*oa*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Rs=class extends so{constructor(e,t,n=0,r=Math.PI/3,a=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=o,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Mh=class extends lo{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},Cs=class extends so{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Mh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},da=class extends co{constructor(e=-1,t=1,n=1,r=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,o=n+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends lo{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var mh=new WeakMap,Ls=class extends Ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,o=Di.get(`image-bitmap:${e}`);if(o!==void 0)return a.manager.itemStart(e),o.then?void o.then(c=>{mh.has(o)===!0?(r&&r(mh.get(o)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0);let s={};s.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",s.headers=this.requestHeader,s.priority=this.priority,s.cache=this.cache,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,s).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Di.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),mh.set(l,c),Di.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jw=new ze,Hw=new ze,Vw=new ze;var uo=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new zt(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new zt(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new zt(-90,1,e,t);s.layers=this.layers,this.add(s);let l=new zt(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new zt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,o,s,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,s,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,m,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ic=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ww=new A,qw=new jt,Xw=new A,Yw=new A,Kw=new A;var Jw=new A,$w=new jt,Zw=new A,Qw=new A;var F_=new RegExp("[\\[\\]\\.:\\/]","g"),Gd="[^\\[\\]\\.:\\/]",U_="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",z_=/((?:WC+[\/:])*)/.source.replace("WC",Gd),B_=/(WCOD+)?/.source.replace("WCOD",U_),k_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),j_=new RegExp("^"+z_+B_+k_+G_+"$"),H_=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F_,"")}static parseTrackName(e){let t=j_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);H_.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let o=0;o<a.length;o++){let s=a[o];if(s.name===t||s.uuid===t)return s;let l=n(s.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Oe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[r];if(o===void 0)return void Ve("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Eh,vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray],vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eA=new Float32Array(1);var Pf=new ze,br=class{constructor(e,t,n=0,r=1/0){this.ray=new Ni(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(e,t=!0,n=[]){return Th(e,this,n,t),n.sort(Lf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Th(e[r],this,n,t);return n.sort(Lf),n}};function Lf(i,e){return i.distance-e.distance}function Th(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let o=0,s=a.length;o<s;o++)Th(a[o],e,t,!0)}}var Nr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xd=class Xd{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Xd.prototype.isMatrix2=!0;var wh=Xd,tA=new ie;var nA=new A,iA=new A,rA=new A,aA=new A,oA=new A,sA=new A,lA=new A;var cA=new A;var uA=new A,hA=new ze,dA=new ze;var pA=new A,mA=new Ie,fA=new Ie;var gA=new A,bA=new A,vA=new A;var _A=new A,xA=new co;var yA=new ht;var MA=new A;var Is=class extends vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function jd(i,e,t,n){let r=V_(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V_(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vg(){let i=null,e=!1,t=null,n=null;function r(a,o){n=i.requestAnimationFrame(r),t(a,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function K_(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,o){let s=a.array,l=a.usage,c=s.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(o,u),i.bufferData(o,s,l),a.onUploadCallback(),s instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&s instanceof Float16Array)h=i.HALF_FLOAT;else if(s instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(s instanceof Int16Array)h=i.SHORT;else if(s instanceof Uint32Array)h=i.UNSIGNED_INT;else if(s instanceof Int32Array)h=i.INT;else if(s instanceof Int8Array)h=i.BYTE;else if(s instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(s instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+s);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:s.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,o,s){let l=o.array,c=o.updateRanges;if(i.bindBuffer(s,a),c.length===0)i.bufferSubData(s,0,l);else{c.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<c.length;h++){let m=c[u],p=c[h];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,c[u]=p)}c.length=u+1;for(let h=0,m=c.length;h<m;h++){let p=c[h];i.bufferSubData(s,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var J_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$_=`#ifdef USE_ALPHAHASH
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
#endif`,Z_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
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
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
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
#endif`,ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cx=`#ifdef USE_IRIDESCENCE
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
#endif`,ux=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gx=`#ifdef USE_ENVMAP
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qx=`PhysicalMaterial material;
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
#endif`,Xx=`uniform sampler2D dfgLUT;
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ay=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cy=`#if defined( USE_MORPHCOLORS )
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
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`#ifdef USE_MORPHTARGETS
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
#endif`,dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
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
#endif`,_y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,My=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ny=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,By=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jy=`uniform sampler2D t2D;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform float backgroundBlurriness;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,r1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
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
}`,s1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,f1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,_1=`#define STANDARD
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
}`,x1=`#define STANDARD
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
}`,y1=`#define TOON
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
}`,M1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:J_,alphahash_pars_fragment:$_,alphamap_fragment:Z_,alphamap_pars_fragment:Q_,alphatest_fragment:ex,alphatest_pars_fragment:tx,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:rx,batching_vertex:ax,begin_vertex:ox,beginnormal_vertex:sx,bsdfs:lx,iridescence_fragment:cx,bumpmap_pars_fragment:ux,clipping_planes_fragment:hx,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:px,clipping_planes_vertex:mx,color_fragment:fx,color_pars_fragment:gx,color_pars_vertex:bx,color_vertex:vx,common:_x,defaultnormal_vertex:xx,displacementmap_pars_vertex:yx,displacementmap_vertex:Mx,emissivemap_fragment:Sx,emissivemap_pars_fragment:Ex,colorspace_fragment:Tx,colorspace_pars_fragment:wx,envmap_fragment:Ax,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Cx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Gx,envmap_vertex:Lx,fog_vertex:Ix,fog_pars_vertex:Dx,fog_fragment:Nx,fog_pars_fragment:Ox,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Ux,lights_lambert_fragment:zx,lights_lambert_pars_fragment:Bx,lights_pars_begin:kx,lights_toon_fragment:jx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Wx,lights_physical_fragment:qx,lights_physical_pars_fragment:Xx,lights_fragment_begin:Yx,lights_fragment_maps:Kx,lights_fragment_end:Jx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:ey,logdepthbuf_vertex:ty,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:ry,map_particle_pars_fragment:ay,metalnessmap_fragment:oy,metalnessmap_pars_fragment:sy,morphinstance_vertex:ly,morphcolor_vertex:cy,morphnormal_vertex:uy,morphtarget_pars_vertex:hy,morphtarget_vertex:dy,normal_fragment_begin:py,normal_fragment_maps:my,normal_pars_fragment:fy,normal_pars_vertex:gy,normal_vertex:by,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:_y,clearcoat_normal_fragment_maps:xy,clearcoat_pars_fragment:yy,iridescence_pars_fragment:My,opaque_fragment:Sy,packing:Ey,premultiplied_alpha_fragment:Ty,project_vertex:wy,dithering_fragment:Ay,dithering_pars_fragment:Ry,roughnessmap_fragment:Cy,roughnessmap_pars_fragment:Py,shadowmap_pars_fragment:Ly,shadowmap_pars_vertex:Iy,shadowmap_vertex:Dy,shadowmask_pars_fragment:Ny,skinbase_vertex:Oy,skinning_pars_vertex:Fy,skinning_vertex:Uy,skinnormal_vertex:zy,specularmap_fragment:By,specularmap_pars_fragment:ky,tonemapping_fragment:Gy,tonemapping_pars_fragment:jy,transmission_fragment:Hy,transmission_pars_fragment:Vy,uv_pars_fragment:Wy,uv_pars_vertex:qy,uv_vertex:Xy,worldpos_vertex:Yy,background_vert:Ky,background_frag:Jy,backgroundCube_vert:$y,backgroundCube_frag:Zy,cube_vert:Qy,cube_frag:e1,depth_vert:t1,depth_frag:n1,distance_vert:i1,distance_frag:r1,equirect_vert:a1,equirect_frag:o1,linedashed_vert:s1,linedashed_frag:l1,meshbasic_vert:c1,meshbasic_frag:u1,meshlambert_vert:h1,meshlambert_frag:d1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:f1,meshnormal_frag:g1,meshphong_vert:b1,meshphong_frag:v1,meshphysical_vert:_1,meshphysical_frag:x1,meshtoon_vert:y1,meshtoon_frag:M1,points_vert:S1,points_frag:E1,shadow_vert:T1,shadow_frag:w1,sprite_vert:A1,sprite_frag:R1},xe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Gi={basic:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:cn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:cn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:cn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:cn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:cn([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:cn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:cn([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:cn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:cn([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:cn([xe.common,xe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:cn([xe.lights,xe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Gi.physical={uniforms:cn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Jc={r:0,b:0,g:0},C1=new ze,Wg=new Xe;function P1(i,e,t,n,r,a){let o=new Ie(0),s,l,c=r===!0?0:1,u=null,h=0,m=null;function p(b){let g=b.isScene===!0?b.background:null;if(g&&g.isTexture){let f=b.backgroundBlurriness>0;g=e.get(g,f)}return g}function d(b,g){b.getRGB(Jc,kd(i)),t.buffers.color.setClear(Jc.r,Jc.g,Jc.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(b,g=1){o.set(b),c=g,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(o,c)},render:function(b){let g=!1,f=p(b);f===null?d(o,c):f&&f.isColor&&(d(f,1),g=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(b,g){let f=p(g);f&&f.isCubeTexture?(l===void 0&&(l=new dt(new qn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:va(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(g.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wg),l.material.toneMapped=Qe.getTransfer(f.colorSpace)!==_t,u===f&&h===f.version&&m===i.toneMapping||(l.material.needsUpdate=!0,u=f,h=f.version,m=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(s===void 0&&(s=new dt(new io(2,2),new on({name:"BackgroundMaterial",uniforms:va(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),s.geometry.deleteAttribute("normal"),Object.defineProperty(s.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(s)),s.material.uniforms.t2D.value=f,s.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,s.material.toneMapped=Qe.getTransfer(f.colorSpace)!==_t,f.matrixAutoUpdate===!0&&f.updateMatrix(),s.material.uniforms.uvTransform.value.copy(f.matrix),u===f&&h===f.version&&m===i.toneMapping||(s.material.needsUpdate=!0,u=f,h=f.version,m=i.toneMapping),s.layers.enableAll(),b.unshift(s,s.geometry,s.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),s!==void 0&&(s.geometry.dispose(),s.material.dispose(),s=void 0)}}}function L1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,o=!1;function s(f){return i.bindVertexArray(f)}function l(f){return i.deleteVertexArray(f)}function c(f){let v=[],_=[],x=[];for(let M=0;M<t;M++)v[M]=0,_[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:_,attributeDivisors:x,object:f,attributes:{},index:null}}function u(){let f=a.newAttributes;for(let v=0,_=f.length;v<_;v++)f[v]=0}function h(f){m(f,0)}function m(f,v){let _=a.newAttributes,x=a.enabledAttributes,M=a.attributeDivisors;_[f]=1,x[f]===0&&(i.enableVertexAttribArray(f),x[f]=1),M[f]!==v&&(i.vertexAttribDivisor(f,v),M[f]=v)}function p(){let f=a.newAttributes,v=a.enabledAttributes;for(let _=0,x=v.length;_<x;_++)v[_]!==f[_]&&(i.disableVertexAttribArray(_),v[_]=0)}function d(f,v,_,x,M,y,S){S===!0?i.vertexAttribIPointer(f,v,_,M,y):i.vertexAttribPointer(f,v,_,x,M,y)}function b(){g(),o=!0,a!==r&&(a=r,s(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(f,v,_,x,M){let y=!1,S=(function(P,O,C,k){let N=k.wireframe===!0,U=n[O.id];U===void 0&&(U={},n[O.id]=U);let G=P.isInstancedMesh===!0?P.id:0,q=U[G];q===void 0&&(q={},U[G]=q);let V=q[C.id];V===void 0&&(V={},q[C.id]=V);let z=V[N];return z===void 0&&(z=c(i.createVertexArray()),V[N]=z),z})(f,x,_,v);a!==S&&(a=S,s(a.object)),y=(function(P,O,C,k){let N=a.attributes,U=O.attributes,G=0,q=C.getAttributes();for(let V in q)if(q[V].location>=0){let z=N[V],H=U[V];if(H===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),z===void 0||z.attribute!==H||H&&z.data!==H.data)return!0;G++}return a.attributesNum!==G||a.index!==k})(f,x,_,M),y&&(function(P,O,C,k){let N={},U=O.attributes,G=0,q=C.getAttributes();for(let V in q)if(q[V].location>=0){let z=U[V];z===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(z=P.instanceColor));let H={};H.attribute=z,z&&z.data&&(H.data=z.data),N[V]=H,G++}a.attributes=N,a.attributesNum=G,a.index=k})(f,x,_,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(y||o)&&(o=!1,(function(P,O,C,k){u();let N=k.attributes,U=C.getAttributes(),G=O.defaultAttributeValues;for(let q in U){let V=U[q];if(V.location>=0){let z=N[q];if(z===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){let H=z.normalized,re=z.itemSize,le=e.get(z);if(le===void 0)continue;let Me=le.buffer,K=le.type,oe=le.bytesPerElement,ue=K===i.INT||K===i.UNSIGNED_INT||z.gpuType===Vh;if(z.isInterleavedBufferAttribute){let he=z.data,_e=he.isInterleavedBuffer===!0?he.stride:he.itemSize,pe=z.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ee=0;Ee<V.locationSize;Ee++)m(V.location+Ee,he.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)h(V.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Ee=0;Ee<V.locationSize;Ee++)d(V.location+Ee,re/V.locationSize,K,H,_e*oe,(pe+re/V.locationSize*Ee)*oe,ue)}else{if(z.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)m(V.location+he,z.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let he=0;he<V.locationSize;he++)h(V.location+he);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let he=0;he<V.locationSize;he++)d(V.location+he,re/V.locationSize,K,H,re*oe,re/V.locationSize*he*oe,ue)}}else if(G!==void 0){let H=G[q];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(V.location,H);break;case 3:i.vertexAttrib3fv(V.location,H);break;case 4:i.vertexAttrib4fv(V.location,H);break;default:i.vertexAttrib1fv(V.location,H)}}}}p()})(f,v,_,x),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:b,resetDefaultState:g,dispose:function(){b();for(let f in n){let v=n[f];for(let _ in v){let x=v[_];for(let M in x){let y=x[M];for(let S in y)l(y[S].object),delete y[S];delete x[M]}}delete n[f]}},releaseStatesOfGeometry:function(f){if(n[f.id]===void 0)return;let v=n[f.id];for(let _ in v){let x=v[_];for(let M in x){let y=x[M];for(let S in y)l(y[S].object),delete y[S];delete x[M]}}delete n[f.id]},releaseStatesOfObject:function(f){for(let v in n){let _=n[v],x=f.isInstancedMesh===!0?f.id:0,M=_[x];if(M!==void 0){for(let y in M){let S=M[y];for(let P in S)l(S[P].object),delete S[P];delete M[y]}delete _[x],Object.keys(_).length===0&&delete n[v]}}},releaseStatesOfProgram:function(f){for(let v in n){let _=n[v];for(let x in _){let M=_[x];if(M[f.id]===void 0)continue;let y=M[f.id];for(let S in y)l(y[S].object),delete y[S];delete M[f.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:p}}function I1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,o){o!==0&&(i.drawArraysInstanced(n,r,a,o),t.update(a,n,o))},this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,o);let s=0;for(let l=0;l<o;l++)s+=a[l];t.update(s,n,1)}}function D1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",s=a(o);s!==o&&(Oe("WebGLRenderer:",o,"not supported, using",s,"instead."),o=s);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===_r||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Mi&&u!==vr&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function N1(i){let e=this,t=null,n=0,r=!1,a=!1,o=new an,s=new Xe,l={value:null,needsUpdate:!1};function c(u,h,m,p){let d=u!==null?u.length:0,b=null;if(d!==0){if(b=l.value,p!==!0||b===null){let g=m+4*d,f=h.matrixWorldInverse;s.getNormalMatrix(f),(b===null||b.length<g)&&(b=new Float32Array(g));for(let v=0,_=m;v!==d;++v,_+=4)o.copy(u[v]).applyMatrix4(f,s),o.normal.toArray(b,_),b[_+3]=o.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,b}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let m=u.length!==0||h||n!==0||r;return r=h,n=u.length,m},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,m){let p=u.clippingPlanes,d=u.clipIntersection,b=u.clipShadows,g=i.get(u);if(!r||p===null||p.length===0||a&&!b)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let f=a?0:n,v=4*f,_=g.clippingState||null;l.value=_,_=c(p,h,v,m);for(let x=0;x!==v;++x)_[x]=t[x];g.clippingState=_,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=f}}}Wg.set(-1,0,0,0,1,0,0,0,1);var Hs=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ps(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qn(5,5,5),a=new on({name:"CubemapFromEquirect",uniforms:va(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:pa});a.uniforms.tEquirect.value=t;let o=new dt(r,a),s=t.minFilter;return t.minFilter===yi&&(t.minFilter=ln),new uo(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(a)}};var O1=new A,F1=new Ie,Zc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uo(1,10,null),this._boxMesh=new dt(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:o=256,position:s=O1}=a,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,m=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(F1));let g=new uo(n,r,u);return g.position.copy(s),g.update(l,e),l.autoClear=h,l.autoClearColor=m,l.autoClearDepth=p,l.autoClearStencil=d,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Fd(e))}_fromTexture(e,t){e.mapping===zs||e.mapping===po?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eg(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zs||e.mapping===po?(this._cubemapMaterial===null&&(this._cubemapMaterial=wg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=U1(),this._integrationMaterial=z1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let o=0;o<=n;o++){let s=i.lodToRoughness(o,n);if(o>n-3)a.roughness.value=s,this._renderCube(e,o,this._integrationMaterial);else{let l=s>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(s,4)))+.5:0;r.roughness.value=s,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function Eg(i,e,t){return new Hs(i,{minFilter:yi,generateMipmaps:e,type:Bi,colorSpace:Rn,depthBuffer:t})}function Vs(i,e,t){return new on({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Wt,blending:pa,depthTest:!1,depthWrite:!1})}function U1(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function z1(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function B1(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Tg(){return Vs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wg(){return Vs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function k1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(s,l){return l===zc?s.mapping=zs:l===Bc&&(s.mapping=po),s}function a(s){let l=s.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(s){let l=s.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(s,l=!1){return s==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===zc||u===Bc,m=u===zs||u===po;if(h||m){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Zc(i)),p=h?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let b=c.image;return h&&b&&b.height>0||m&&b&&(function(g){let f=0,v=6;for(let _=0;_<v;_++)g[_]!==void 0&&f++;return f===v})(b)?(n===null&&(n=new Zc(i)),p=h?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",o),p.texture):null}}}return c})(s):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===zc||u===Bc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let m=new Hs(h.height);return m.fromEquirectangularTexture(i,c),e.set(c,m),c.addEventListener("dispose",a),r(m.texture,c.mapping)}return null}}}return c})(s)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function G1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&aa("WebGLRenderer: "+n+" extension not supported."),r}}}function j1(i,e,t,n){let r={},a=new WeakMap,o=new FinalizationRegistry(u=>delete r[u]);function s(u){l(u.target)}function l(u){u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",s),delete r[u.id],o.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,m=u.attributes.position,p=0;if(m===void 0)return;let d=h!==null?h.array.length:m.array.length/3-1,b=new(m.count>=65535?os:as)(6*Math.ceil(d/3),1),g=b.array;if(h!==null){let v=h.array;p=h.version;for(let _=0,x=0;_<d;_+=3){let M=v[_+0],y=v[_+1],S=v[_+2];g[x++]=M,g[x++]=y,g[x++]=y,g[x++]=S,g[x++]=S,g[x++]=M}}else{p=m.version;for(let v=0,_=0;v<d;v+=3){let x=v+0,M=v+1,y=v+2;g[_++]=x,g[_++]=M,g[_++]=M,g[_++]=y,g[_++]=y,g[_++]=x}}b.version=p;let f=a.get(u);f&&e.remove(f),a.set(u,b)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",s),r[h.id]=new WeakRef(h),o.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let m=u.index;m!==null&&h.version<m.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&l(h)}}}}function H1(i,e,t){let n,r,a;this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,a=o.bytesPerElement},this.render=function(o,s){i.drawElements(n,s,r,o*a),t.update(s,n,1)},this.renderInstances=function(o,s,l){l!==0&&(i.drawElementsInstanced(n,s,r,o*a,l),t.update(s,n,l))},this.renderMultiDraw=function(o,s,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,s,0,r,o,0,l);let c=0;for(let u=0;u<l;u++)c+=s[u];t.update(c,n,1)}}function V1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:Ve("WebGLInfo: Unknown draw mode:",n)}}}}function W1(i,e,t){let n=new WeakMap,r=new ot;return{update:function(a,o,s){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(o);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],f=o.morphAttributes.color||[],v=0;m===!0&&(v=1),p===!0&&(v=2),d===!0&&(v=3);let _=o.attributes.position.count*v,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*x*4*u),y=new is(M,_,x,u);y.type=vr,y.needsUpdate=!0;let S=4*v;for(let P=0;P<u;P++){let O=b[P],C=g[P],k=f[P],N=_*x*4*P;for(let U=0;U<O.count;U++){let G=U*S;m===!0&&(r.fromBufferAttribute(O,U),M[N+G+0]=r.x,M[N+G+1]=r.y,M[N+G+2]=r.z,M[N+G+3]=0),p===!0&&(r.fromBufferAttribute(C,U),M[N+G+4]=r.x,M[N+G+5]=r.y,M[N+G+6]=r.z,M[N+G+7]=0),d===!0&&(r.fromBufferAttribute(k,U),M[N+G+8]=r.x,M[N+G+9]=r.y,M[N+G+10]=r.z,M[N+G+11]=k.itemSize===4?r.w:1)}}h={count:u,texture:y,size:new ie(_,x)},n.set(o,h),o.addEventListener("dispose",function P(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let d=0;d<l.length;d++)m+=l[d];let p=o.morphTargetsRelative?1:1-m;s.getUniforms().setValue(i,"morphTargetBaseInfluence",p),s.getUniforms().setValue(i,"morphTargetInfluences",l)}s.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),s.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function q1(i,e,t,n,r){let a=new WeakMap;function o(s){let l=s.target;l.removeEventListener("dispose",o),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(s){let l=r.render.frame,c=s.geometry,u=e.get(s,c);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),s.isInstancedMesh&&(s.hasEventListener("dispose",o)===!1&&s.addEventListener("dispose",o),a.get(s)!==l&&(t.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,i.ARRAY_BUFFER),a.set(s,l))),s.isSkinnedMesh){let h=s.skeleton;a.get(h)!==l&&(h.update(),a.set(h,l))}return u},dispose:function(){a=new WeakMap}}}var X1={[Uh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function Y1(i,e,t,n,r,a){let o=new Fn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=null,u=new ft;u.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ge([0,2,0,0,2,0],2));let h=new Mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new dt(u,h),p=new da(-1,1,1,-1,0,1),d,b=null,g=null,f=!1,v=null,_=[],x=!1;this.setSize=function(M,y){o.setSize(M,y),s!==null&&s.setSize(M,y),l!==null&&l.setSize(M,y);for(let S=0;S<_.length;S++){let P=_[S];P.setSize&&P.setSize(M,y)}},this.setEffects=function(M){_=M,x=_.length>0&&_[0].isRenderPass===!0;let y=o.width,S=o.height;_.length>0&&s===null&&(s=new Fn(y,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(y,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&_.some(O=>O.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new pr(y,S),a===!0&&(c.format=Br,c.type=fa)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let O=0;O<_.length;O++){let C=_[O];C.setSize&&C.setSize(y,S),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,y){if(f||M.toneMapping===zi&&_.length===0)return!1;if(v=y,y!==null){let S=y.width,P=y.height;o.width===S&&o.height===P||this.setSize(S,P)}return x===!1&&M.setRenderTarget(o),d=M.toneMapping,M.toneMapping=zi,!0},this.hasRenderPass=function(){return x},this.end=function(M,y){M.toneMapping=d,f=!0;let S=o,P=s;for(let O=0;O<_.length;O++){let C=_[O];C.enabled!==!1&&(C.render(M,P,S,y),C.needsSwap!==!1&&(S=P,P=P===s?l:s))}if(b!==M.outputColorSpace||g!==M.toneMapping){b=M.outputColorSpace,g=M.toneMapping,h.defines={},Qe.getTransfer(b)===_t&&(h.defines.SRGB_TRANSFER="");let O=X1[g];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(v),M.render(m,p),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var qg=new $t,Xg=new pr(1,1),Yg=new ms(1),Kg=new is,Jg=new Ql,$g=new ps,Ag=[],Rg=[],Cg=new Float32Array(16),Pg=new Float32Array(9),Lg=new Float32Array(4);function xo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Ag[r];if(a===void 0&&(a=new Float32Array(r),Ag[r]=a),e!==0){n.toArray(a,0);for(let o=1,s=0;o!==e;++o)s+=t,i[o].toArray(a,s)}return a}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eu(i,e){let t=Rg[e];t===void 0&&(t=new Int32Array(e),Rg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function J1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Lg.set(n),i.uniformMatrix2fv(this.addr,!1,Lg),Xt(t,n)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Pg.set(n),i.uniformMatrix3fv(this.addr,!1,Pg),Xt(t,n)}}function tM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Cg.set(n),i.uniformMatrix4fv(this.addr,!1,Cg),Xt(t,n)}}function nM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function oM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function tu(i){return i.version===0&&(i.compareFunction=Id,i.needsUpdate=!0),i}function uM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?tu(Xg):qg,t.setTexture2D(e||a,r)}function hM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Jg,r)}function dM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?tu(Yg):$g,t.setTextureCube(e||a,r)}function pM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Kg,r)}function mM(i){switch(i){case 5126:return K1;case 35664:return J1;case 35665:return $1;case 35666:return Z1;case 35674:return Q1;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return aM;case 5125:return oM;case 36294:return sM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}function fM(i,e){i.uniform1fv(this.addr,e)}function gM(i,e){let t=xo(e,this.size,2);i.uniform2fv(this.addr,t)}function bM(i,e){let t=xo(e,this.size,3);i.uniform3fv(this.addr,t)}function vM(i,e){let t=xo(e,this.size,4);i.uniform4fv(this.addr,t)}function _M(i,e){let t=xo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xM(i,e){let t=xo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yM(i,e){let t=xo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function MM(i,e){i.uniform1iv(this.addr,e)}function SM(i,e){i.uniform2iv(this.addr,e)}function EM(i,e){i.uniform3iv(this.addr,e)}function TM(i,e){i.uniform4iv(this.addr,e)}function wM(i,e){i.uniform1uiv(this.addr,e)}function AM(i,e){i.uniform2uiv(this.addr,e)}function RM(i,e){i.uniform3uiv(this.addr,e)}function CM(i,e){i.uniform4uiv(this.addr,e)}function PM(i,e,t){let n=this.cache,r=e.length,a=eu(t,r),o;qt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a)),o=this.type===i.SAMPLER_2D_SHADOW?tu(Xg):qg;for(let s=0;s!==r;++s)t.setTexture2D(e[s]||o,a[s])}function LM(i,e,t){let n=this.cache,r=e.length,a=eu(t,r);qt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Jg,a[o])}function IM(i,e,t){let n=this.cache,r=e.length,a=eu(t,r),o;qt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a)),o=this.type===i.SAMPLER_CUBE_SHADOW?tu(Yg):$g;for(let s=0;s!==r;++s)t.setTextureCube(e[s]||o,a[s])}function DM(i,e,t){let n=this.cache,r=e.length,a=eu(t,r);qt(n,a)||(i.uniform1iv(this.addr,a),Xt(n,a));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Kg,a[o])}function NM(i){switch(i){case 5126:return fM;case 35664:return gM;case 35665:return bM;case 35666:return vM;case 35674:return _M;case 35675:return xM;case 35676:return yM;case 5124:case 35670:return MM;case 35667:case 35671:return SM;case 35668:case 35672:return EM;case 35669:case 35673:return TM;case 5125:return wM;case 36294:return AM;case 36295:return RM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return DM}}var Jd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}},$d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NM(t.type)}},Zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let s=r[a];s.setValue(e,t[s.id],n)}}},Yd=/(\w+)(\])?(\[|\.)?/g;function Ig(i,e){i.seq.push(e),i.map[e.id]=e}function OM(i,e,t){let n=i.name,r=n.length;for(Yd.lastIndex=0;;){let a=Yd.exec(n),o=Yd.lastIndex,s=a[1],l=a[2]==="]",c=a[3];if(l&&(s|=0),c===void 0||c==="["&&o+2===r){Ig(t,c===void 0?new Jd(s,i,e):new $d(s,i,e));break}{let u=t.map[s];u===void 0&&(u=new Zd(s),Ig(t,u)),t=u}}}var _o=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let s=e.getActiveUniform(t,o);OM(s,e.getUniformLocation(t,s.name),this)}let r=[],a=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,o=t.length;a!==o;++a){let s=t[a],l=n[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Dg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var FM=0;function UM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=r;o<a;o++){let s=o+1;n.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return n.join(`
`)}var Ng=new Xe;function zM(i){Qe._getMatrix(Ng,Qe.workingColorSpace,i);let e=`mat3( ${Ng.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Cd:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Og(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+UM(i.getShaderSource(e),o)}return r}function BM(i,e){let t=zM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kM={[Uh]:"Linear",[zh]:"Reinhard",[Bh]:"Cineon",[kh]:"ACESFilmic",[jh]:"AgX",[Hh]:"Neutral",[Gh]:"Custom"};function GM(i,e){let t=kM[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $c=new A;function jM(){return Qe.getLuminanceCoefficients($c),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$c.x.toFixed(4)}, ${$c.y.toFixed(4)}, ${$c.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function VM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function WM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),o=a.name,s=1;a.type===i.FLOAT_MAT2&&(s=2),a.type===i.FLOAT_MAT3&&(s=3),a.type===i.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:s}}return t}function js(i){return i!==""}function Fg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ug(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(i){return i.replace(qM,XM)}function XM(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qd(t)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(i){return i.replace(YM,KM)}function KM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Bg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var JM={[Ds]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function $M(i){return JM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZM={[po]:"ENVMAP_MODE_REFRACTION"};function QM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ZM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eS={[Jf]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function tS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eS[i.combine]||"ENVMAP_BLENDING_NONE"}function nS(i,e,t,n){let r=i.getContext(),a=t.defines,o=t.vertexShader,s=t.fragmentShader,l=$M(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=QM(t),h=tS(t),m=HM(t),p=VM(a),d=r.createProgram(),b,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(js).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(js).join(`
`),g.length>0&&(g+=`
`)):(b=[Bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),g=[Bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==zi?GM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,BM("linearToOutputTexel",t.outputColorSpace),jM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),o=Qd(o),o=Fg(o,t),o=Ug(o,t),s=Qd(s),s=Fg(s,t),s=Ug(s,t),o=zg(o),s=zg(s),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=f+b+o,_=f+g+s,x=Dg(r,r.VERTEX_SHADER,v),M=Dg(r,r.FRAGMENT_SHADER,_);function y(C){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(d)||"",N=r.getShaderInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",G=k.trim(),q=N.trim(),V=U.trim(),z=!0,H=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,M);else{let re=Og(r,x,"vertex"),le=Og(r,M,"fragment");Ve("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+re+`
`+le)}else G!==""?Oe("WebGLProgram: Program Info Log:",G):q!==""&&V!==""||(H=!1);H&&(C.diagnostics={runnable:z,programLog:G,vertexShader:{log:q,prefix:b},fragmentShader:{log:V,prefix:g}})}r.deleteShader(x),r.deleteShader(M),S=new _o(r,d),P=WM(r,d)}let S,P;r.attachShader(d,x),r.attachShader(d,M),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return S===void 0&&y(this),S},this.getAttributes=function(){return P===void 0&&y(this),P};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(d,37297)),O},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=M,this}var iS=0,ep=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tp(e),t.set(e,n)),n}},tp=class{constructor(e){this.id=iS++,this.code=e,this.usedTimes=0}};function rS(i){return i===ga||i===qc||i===Xc}function aS(i,e,t,n,r,a){let o=new Xa,s=new ep,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,b,g,f,v,_){let x=f.fog,M=v.geometry,y=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?f.environment:null,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=e.get(d.envMap||y,S),O=m[d.type],C=n.precision;d.precision!==null&&(C=n.getMaxPrecision(d.precision),C!==d.precision&&Oe("WebGLProgram.getParameters:",d.precision,"not supported, using",C,"instead."));let k=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,N=k!==void 0?k.length:0,U,G,q,V,z=0;if(M.morphAttributes.position!==void 0&&(z=1),M.morphAttributes.normal!==void 0&&(z=2),M.morphAttributes.color!==void 0&&(z=3),O){let yt=Gi[O];U=yt.vertexShader,G=yt.fragmentShader}else{U=d.vertexShader,G=d.fragmentShader;let yt=s.getVertexShaderStage(d),Vt=s.getFragmentShaderStage(d);s.update(d,yt,Vt),q=yt.id,V=Vt.id}let H=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),le=v.isInstancedMesh===!0,Me=v.isBatchedMesh===!0,K=!!d.map,oe=!!d.matcap,ue=!!P,he=ue&&P.isPMREMTexture===!0,_e=!!d.aoMap,pe=!!d.lightMap,Ee=!!d.bumpMap&&d.wireframe===!1,De=!!d.normalMap,Ne=!!d.displacementMap,ne=!!d.emissiveMap,ce=!!d.metalnessMap,I=!!d.roughnessMap,Q=d.anisotropy>0,w=d.clearcoat>0,E=d.diffuseRoughness>0,L=d.dispersion>0,j=d.retroreflectivity>0,F=d.iridescence>0,W=d.sheen>0,Y=d.transmission>0,D=Q&&!!d.anisotropyMap,ee=w&&!!d.clearcoatMap,be=w&&!!d.clearcoatNormalMap,fe=w&&!!d.clearcoatRoughnessMap,ae=E&&!!d.diffuseRoughnessMap,We=F&&!!d.iridescenceMap,ye=F&&!!d.iridescenceThicknessMap,we=W&&!!d.sheenColorMap,ut=W&&!!d.sheenRoughnessMap,tt=!!d.specularMap,ge=!!d.specularColorMap,Fe=!!d.specularIntensityMap,Ye=Y&&!!d.transmissionMap,Tt=Y&&!!d.thicknessMap,pt=!!d.gradientMap,wt=!!d.alphaMap,xt=d.alphaTest>0,Re=!!d.alphaHash,Be=!!d.extensions,Ue=zi;d.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Ue=i.toneMapping));let At=he?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,kt={shaderID:O,shaderType:d.type,shaderName:d.name,vertexShader:U,fragmentShader:G,defines:d.defines,customVertexShaderID:q,customFragmentShaderID:V,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:C,batching:Me,batchingColor:Me&&v._colorsTexture!==null,instancing:le,instancingColor:le&&v.instanceColor!==null,instancingMorph:le&&v.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:K,matcap:oe,envMap:ue,envMapMode:ue&&P.mapping,envMapPMREM:he,envMapMaxLod:he?At.length-1:null,envMapSize:he?At[0].width:null,aoMap:_e,lightMap:pe,bumpMap:Ee,normalMap:De,displacementMap:Ne,emissiveMap:ne,normalMapObjectSpace:De&&d.normalMapType===og,normalMapTangentSpace:De&&d.normalMapType===Rd,packedNormalMap:De&&d.normalMapType===Rd&&rS(d.normalMap.format),metalnessMap:ce,roughnessMap:I,anisotropy:Q,anisotropyMap:D,clearcoat:w,clearcoatMap:ee,clearcoatNormalMap:be,clearcoatRoughnessMap:fe,diffuseRoughness:E,diffuseRoughnessMap:ae,dispersion:L,retroreflection:j,iridescence:F,iridescenceMap:We,iridescenceThicknessMap:ye,sheen:W,sheenColorMap:we,sheenRoughnessMap:ut,specularMap:tt,specularColorMap:ge,specularIntensityMap:Fe,transmission:Y,transmissionMap:Ye,thicknessMap:Tt,gradientMap:pt,opaque:d.transparent===!1&&d.blending===Ns&&d.alphaToCoverage===!1,alphaMap:wt,alphaTest:xt,alphaHash:Re,combine:d.combine,mapUv:K&&p(d.map.channel),aoMapUv:_e&&p(d.aoMap.channel),lightMapUv:pe&&p(d.lightMap.channel),bumpMapUv:Ee&&p(d.bumpMap.channel),normalMapUv:De&&p(d.normalMap.channel),displacementMapUv:Ne&&p(d.displacementMap.channel),emissiveMapUv:ne&&p(d.emissiveMap.channel),metalnessMapUv:ce&&p(d.metalnessMap.channel),roughnessMapUv:I&&p(d.roughnessMap.channel),anisotropyMapUv:D&&p(d.anisotropyMap.channel),clearcoatMapUv:ee&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:We&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(d.sheenRoughnessMap.channel),specularMapUv:tt&&p(d.specularMap.channel),specularColorMapUv:ge&&p(d.specularColorMap.channel),specularIntensityMapUv:Fe&&p(d.specularIntensityMap.channel),transmissionMapUv:Ye&&p(d.transmissionMap.channel),thicknessMapUv:Tt&&p(d.thicknessMap.channel),alphaMapUv:wt&&p(d.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(De||Q),vertexNormals:!!M.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!M.attributes.uv&&(K||wt),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||M.attributes.normal===void 0&&De===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:_.filter(yt=>yt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:K&&d.map.isVideoTexture===!0&&Qe.getTransfer(d.map.colorSpace)===_t,decodeVideoTextureEmissive:ne&&d.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(d.emissiveMap.colorSpace)===_t,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===sn,flipSided:d.side===Wt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Be&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&d.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt},getProgramCacheKey:function(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)b.push(g),b.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,f){g.push(f.precision),g.push(f.outputColorSpace),g.push(f.envMapMode),g.push(f.envMapPMREM),g.push(f.envMapMaxLod),g.push(f.envMapSize),g.push(f.mapUv),g.push(f.alphaMapUv),g.push(f.lightMapUv),g.push(f.aoMapUv),g.push(f.bumpMapUv),g.push(f.normalMapUv),g.push(f.displacementMapUv),g.push(f.emissiveMapUv),g.push(f.metalnessMapUv),g.push(f.roughnessMapUv),g.push(f.anisotropyMapUv),g.push(f.clearcoatMapUv),g.push(f.clearcoatNormalMapUv),g.push(f.clearcoatRoughnessMapUv),g.push(f.diffuseRoughnessMapUv),g.push(f.iridescenceMapUv),g.push(f.iridescenceThicknessMapUv),g.push(f.sheenColorMapUv),g.push(f.sheenRoughnessMapUv),g.push(f.specularMapUv),g.push(f.specularColorMapUv),g.push(f.specularIntensityMapUv),g.push(f.transmissionMapUv),g.push(f.thicknessMapUv),g.push(f.combine),g.push(f.fogExp2),g.push(f.sizeAttenuation),g.push(f.morphTargetsCount),g.push(f.numSunLights),g.push(f.numDirLights),g.push(f.numPointLights),g.push(f.numSpotLights),g.push(f.numSpotLightMaps),g.push(f.numHemiLights),g.push(f.numRectAreaLights),g.push(f.numSunLightShadows),g.push(f.numDirLightShadows),g.push(f.numPointLightShadows),g.push(f.numSpotLightShadows),g.push(f.numSpotLightShadowsWithMaps),g.push(f.numLightProbes),g.push(f.numLightProbeGrids),g.push(f.shadowMapType),g.push(f.toneMapping),g.push(f.numClippingPlanes),g.push(f.numClipIntersection),g.push(f.depthPacking)})(b,d),(function(g,f){o.disableAll(),f.instancing&&o.enable(0),f.instancingColor&&o.enable(1),f.instancingMorph&&o.enable(2),f.matcap&&o.enable(3),f.envMap&&o.enable(4),f.normalMapObjectSpace&&o.enable(5),f.normalMapTangentSpace&&o.enable(6),f.clearcoat&&o.enable(7),f.iridescence&&o.enable(8),f.alphaTest&&o.enable(9),f.vertexColors&&o.enable(10),f.vertexAlphas&&o.enable(11),f.vertexUv1s&&o.enable(12),f.vertexUv2s&&o.enable(13),f.vertexUv3s&&o.enable(14),f.vertexTangents&&o.enable(15),f.anisotropy&&o.enable(16),f.alphaHash&&o.enable(17),f.batching&&o.enable(18),f.dispersion&&o.enable(19),f.retroreflection&&o.enable(24),f.diffuseRoughness&&o.enable(25),f.batchingColor&&o.enable(20),f.gradientMap&&o.enable(21),f.packedNormalMap&&o.enable(22),f.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),f.fog&&o.enable(0),f.useFog&&o.enable(1),f.flatShading&&o.enable(2),f.logarithmicDepthBuffer&&o.enable(3),f.reversedDepthBuffer&&o.enable(4),f.skinning&&o.enable(5),f.morphTargets&&o.enable(6),f.morphNormals&&o.enable(7),f.morphColors&&o.enable(8),f.premultipliedAlpha&&o.enable(9),f.shadowMapEnabled&&o.enable(10),f.doubleSided&&o.enable(11),f.flipSided&&o.enable(12),f.useDepthPacking&&o.enable(13),f.dithering&&o.enable(14),f.transmission&&o.enable(15),f.sheen&&o.enable(16),f.opaque&&o.enable(17),f.pointsUvs&&o.enable(18),f.decodeVideoTexture&&o.enable(19),f.decodeVideoTextureEmissive&&o.enable(20),f.alphaToCoverage&&o.enable(21),f.numLightProbeGrids>0&&o.enable(22),f.hasPositionAttribute&&o.enable(23),g.push(o.mask)})(b,d),b.push(i.outputColorSpace)),b.push(d.customProgramCacheKey),b.join()},getUniforms:function(d){let b=m[d.type],g;if(b){let f=Gi[b];g=yg.clone(f.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,b){let g=u.get(b);return g!==void 0?++g.usedTimes:(g=new nS(i,b,d,r),c.push(g),u.set(b,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){s.remove(d)},programs:c,dispose:function(){s.dispose()}}}function oS(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function sS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gg(){let i=[],e=0,t=[],n=[],r=[];function a(s){let l=0;return s.isInstancedMesh&&(l+=2),s.isSkinnedMesh&&(l+=1),l}function o(s,l,c,u,h,m){let p=i[e];return p===void 0?(p={id:s.id,object:s,geometry:l,material:c,materialVariant:a(s),groupOrder:u,renderOrder:s.renderOrder,z:h,group:m},i[e]=p):(p.id=s.id,p.object=s,p.geometry=l,p.material=c,p.materialVariant=a(s),p.groupOrder=u,p.renderOrder=s.renderOrder,p.z=h,p.group=m),e++,p}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(s,l,c,u,h,m,p){p.reversedDepth===!0&&(h=-h);let d=o(s,l,c,u,h,m);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(s,l,c,u,h,m){let p=o(s,l,c,u,h,m);c.transmission>0?n.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let s=e,l=i.length;s<l;s++){let c=i[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,l){t.length>1&&t.sort(s||sS),n.length>1&&n.sort(l||kg),r.length>1&&r.sort(l||kg)}}}function lS(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Gg,i.set(e,[r])):t>=n.length?(r=new Gg,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function cS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new Ie};break;case"SpotLight":t={position:new A,direction:new A,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new A,halfWidth:new A,halfHeight:new A}}return i[e.id]=t,t}}}function uS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var hS=0;function dS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pS(i){let e=new cS,t=uS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let s=0;s<9;s++)n.probe.push(new A);let r=new A,a=new ze,o=new ze;return{setup:function(s){let l=0,c=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let h=0,m=0,p=0,d=0,b=0,g=0,f=0,v=0,_=0,x=0,M=0,y=0,S=0,P=0;s.sort(dS);for(let C=0,k=s.length;C<k;C++){let N=s[C],U=N.color,G=N.intensity,q=N.distance,V=null;if(N.shadow&&N.shadow.map&&(V=N.shadow.map.texture.format===ga?N.shadow.map.texture:N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)l+=U.r*G,c+=U.g*G,u+=U.b*G;else if(N.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(N.sh.coefficients[z],G);P++}else if(N.isSunLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,re=t.get(N);re.shadowIntensity=H.intensity,re.shadowBias=H.bias,re.shadowNormalBias=H.normalBias,re.shadowRadius=H.radius,re.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=re,n.sunShadowMap[m]=V;let le=H.getViewportCount();for(let Me=0;Me<le;Me++)n.sunShadowMatrix[p+Me]=H.getMatrix(Me),n.sunShadowCascade[p+Me]=H._cascadeData[Me];p+=le,m++}n.sun[h]=z,h++}else if(N.isDirectionalLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,re=t.get(N);re.shadowIntensity=H.intensity,re.shadowBias=H.bias,re.shadowNormalBias=H.normalBias,re.shadowRadius=H.radius,re.shadowMapSize=H.mapSize,n.directionalShadow[d]=re,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=N.shadow.matrix,_++}n.directional[d]=z,d++}else if(N.isSpotLight){let z=e.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(U).multiplyScalar(G),z.distance=q,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,n.spot[g]=z;let H=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,H.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[g]=H.matrix,N.castShadow){let re=t.get(N);re.shadowIntensity=H.intensity,re.shadowBias=H.bias,re.shadowNormalBias=H.normalBias,re.shadowRadius=H.radius,re.shadowMapSize=H.mapSize,n.spotShadow[g]=re,n.spotShadowMap[g]=V,M++}g++}else if(N.isRectAreaLight){let z=e.get(N);z.color.copy(U).multiplyScalar(G),z.halfWidth.set(.5*N.width,0,0),z.halfHeight.set(0,.5*N.height,0),n.rectArea[f]=z,f++}else if(N.isPointLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){let H=N.shadow,re=t.get(N);re.shadowIntensity=H.intensity,re.shadowBias=H.bias,re.shadowNormalBias=H.normalBias,re.shadowRadius=H.radius,re.shadowMapSize=H.mapSize,re.shadowCameraNear=H.camera.near,re.shadowCameraFar=H.camera.far,n.pointShadow[b]=re,n.pointShadowMap[b]=V,n.pointShadowMatrix[b]=N.shadow.matrix,x++}n.point[b]=z,b++}else if(N.isHemisphereLight){let z=e.get(N);z.skyColor.copy(N.color).multiplyScalar(G),z.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[v]=z,v++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=u;let O=n.hash;O.sunLength===h&&O.directionalLength===d&&O.pointLength===b&&O.spotLength===g&&O.rectAreaLength===f&&O.hemiLength===v&&O.numSunShadows===m&&O.numDirectionalShadows===_&&O.numPointShadows===x&&O.numSpotShadows===M&&O.numSpotMaps===y&&O.numLightProbes===P||(n.sun.length=h,n.directional.length=d,n.spot.length=g,n.rectArea.length=f,n.point.length=b,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=P,O.sunLength=h,O.directionalLength=d,O.pointLength=b,O.spotLength=g,O.rectAreaLength=f,O.hemiLength=v,O.numSunShadows=m,O.numDirectionalShadows=_,O.numPointShadows=x,O.numSpotShadows=M,O.numSpotMaps=y,O.numLightProbes=P,n.version=hS++)},setupView:function(s,l){let c=0,u=0,h=0,m=0,p=0,d=0,b=l.matrixWorldInverse;for(let g=0,f=s.length;g<f;g++){let v=s[g];if(v.isSunLight){let _=n.sun[c];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(b),c++}else if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(b),u++}else if(v.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(b),m++}else if(v.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),o.identity(),a.copy(v.matrixWorld),a.premultiply(b),o.extractRotation(a),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),h++}else if(v.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(b),d++}}},state:n}}function jg(i){let e=new pS(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(o){a.camera=o,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((o,s)=>o.priority-s.priority||o.id-s.id)},setupLightsView:function(o){e.setupView(t,o)},pushLight:function(o){o.isLightProbeGrid?r.push(o):t.push(o)},pushShadow:function(o){n.push(o)}}}function mS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new jg(i),e.set(t,[a])):n>=r.length?(a=new jg(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var fS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gS=`uniform sampler2D shadow_pass;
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
}`,bS=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],vS=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Hg=new ze,Gs=new A,Kd=new A;function _S(i,e,t){let n=new dr,r=new ie,a=new ie,o=new ot,s=new Sc,l=new Ec,c={},u=t.maxTextureSize,h={[_i]:Wt,[Wt]:_i,[sn]:sn},m=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:fS,fragmentShader:gS}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let d=new ft;d.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new dt(d,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let f=this.type;function v(y,S){let P=e.update(b);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Fn(r.x,r.y,{format:ga,type:Bi}):y.mapPass.width===y.map.width&&y.mapPass.height===y.map.height||y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(S,null,P,m,b,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(S,null,P,p,b,null)}function _(y,S,P,O){let C=null,k=P.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(k!==void 0)C=k;else if(C=P.isPointLight===!0?l:s,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let N=C.uuid,U=S.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let q=G[U];q===void 0&&(q=C.clone(),G[U]=q,S.addEventListener("dispose",M)),C=q}return C.visible=S.visible,C.wireframe=S.wireframe,C.side=O===ho?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],C.alphaMap=S.alphaMap,C.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,C.map=S.map,C.clipShadows=S.clipShadows,C.clippingPlanes=S.clippingPlanes,C.clipIntersection=S.clipIntersection,C.displacementMap=S.displacementMap,C.displacementScale=S.displacementScale,C.displacementBias=S.displacementBias,C.wireframeLinewidth=S.wireframeLinewidth,C.linewidth=S.linewidth,P.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(i.properties.get(C).light=P),C}function x(y,S,P,O,C,k){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&k===ho)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,y.matrixWorld);let U=e.update(y),G=y.material;if(Array.isArray(G)){let q=U.groups;for(let V=0,z=q.length;V<z;V++){let H=q[V],re=G[H.materialIndex];if(re&&re.visible){let le=_(y,re,O,k);y.onBeforeShadow(i,y,S,P,U,le,H),i.renderBufferDirect(P,null,U,le,y,H),y.onAfterShadow(i,y,S,P,U,le,H)}}}else if(G.visible){let q=_(y,G,O,k);y.onBeforeShadow(i,y,S,P,U,q,null),i.renderBufferDirect(P,null,U,q,y,null),y.onAfterShadow(i,y,S,P,U,q,null)}}let N=y.children;for(let U=0,G=N.length;U<G;U++)x(N[U],S,P,O,C,k)}function M(y){y.target.removeEventListener("dispose",M);for(let S in c){let P=c[S],O=y.target.uuid;O in P&&(P[O].dispose(),delete P[O])}}this.render=function(y,S,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Nf&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let O=i.getRenderTarget(),C=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),N=i.state;N.setBlending(pa),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=f!==this.type;U&&S.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=y.length;G<q;G++){let V=y[G],z=V.shadow;if(z===void 0){Oe("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let H=z.getFrameExtents();r.multiply(H),a.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/H.x),r.x=a.x*H.x,z.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/H.y),r.y=a.y*H.y,z.mapSize.y=a.y));let re=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=re,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ho){if(V.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Fn(r.x,r.y,{format:ga,type:Bi,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new pr(r.x,r.y,vr),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=bo,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xi,z.map.depthTexture.magFilter=xi}else V.isPointLight?(z.map=new Hs(r.x),z.map.depthTexture=new ms(r.x,zr)):(z.map=new Fn(r.x,r.y),z.map.depthTexture=new pr(r.x,r.y,zr)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=bo,this.type===Ds?(z.map.depthTexture.compareFunction=re?Ld:Pd,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xi,z.map.depthTexture.magFilter=xi);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget===!0||z.map.width===r.x&&z.map.height===r.y||z.map.setSize(r.x,r.y);let le=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,P);let Me=4294967294&z.camera.layers.mask?z.camera.layers:P.layers;for(let K=0;K<le;K++){let oe=z.getCamera(K);if(V.isPointLight){let ue=z.camera,he=z.matrix,_e=V.distance||ue.far;_e!==ue.far&&(ue.far=_e,ue.updateProjectionMatrix()),Gs.setFromMatrixPosition(V.matrixWorld),ue.position.copy(Gs),Kd.copy(ue.position),Kd.add(bS[K]),ue.up.copy(vS[K]),ue.lookAt(Kd),ue.updateMatrixWorld(),he.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Hg.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Hg,ue.coordinateSystem,ue.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,K),i.clear();else{K===0&&(i.setRenderTarget(z.map),i.clear());let ue=z.getViewport(K);o.set(a.x*ue.x,a.y*ue.y,a.x*ue.z,a.y*ue.w),N.viewport(o)}n=z.getFrustum(K),x(S,P,oe,V,Me,this.type)}z.isPointLightShadow!==!0&&this.type===ho&&v(z,P),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(O,C,k)}}function xS(i,e){let t=new function(){let I=!1,Q=new ot,w=null,E=new ot(0,0,0,0);return{setMask:function(L){w===L||I||(i.colorMask(L,L,L,L),w=L)},setLocked:function(L){I=L},setClear:function(L,j,F,W,Y){Y===!0&&(L*=W,j*=W,F*=W),Q.set(L,j,F,W),E.equals(Q)===!1&&(i.clearColor(L,j,F,W),E.copy(Q))},reset:function(){I=!1,w=null,E.set(-1,0,0,0)}}},n=new function(){let I=!1,Q=!1,w=null,E=null,L=null;return{setReversed:function(j){if(Q!==j){let F=e.get("EXT_clip_control");j?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),Q=j;let W=L;L=null,this.setClear(W)}},getReversed:function(){return Q},setTest:function(j){j?he(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(j){w===j||I||(i.depthMask(j),w=j)},setFunc:function(j){if(Q&&(j=fg[j]),E!==j){switch(j){case Ph:i.depthFunc(i.NEVER);break;case Lh:i.depthFunc(i.ALWAYS);break;case Ih:i.depthFunc(i.LESS);break;case Uc:i.depthFunc(i.LEQUAL);break;case Dh:i.depthFunc(i.EQUAL);break;case Nh:i.depthFunc(i.GEQUAL);break;case Oh:i.depthFunc(i.GREATER);break;case Fh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=j}},setLocked:function(j){I=j},setClear:function(j){L!==j&&(L=j,Q&&(j=1-j),i.clearDepth(j))},reset:function(){I=!1,w=null,E=null,L=null,Q=!1}}},r=new function(){let I=!1,Q=null,w=null,E=null,L=null,j=null,F=null,W=null,Y=null;return{setTest:function(D){I||(D?he(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(D){Q===D||I||(i.stencilMask(D),Q=D)},setFunc:function(D,ee,be){w===D&&E===ee&&L===be||(i.stencilFunc(D,ee,be),w=D,E=ee,L=be)},setOp:function(D,ee,be){j===D&&F===ee&&W===be||(i.stencilOp(D,ee,be),j=D,F=ee,W=be)},setLocked:function(D){I=D},setClear:function(D){Y!==D&&(i.clearStencil(D),Y=D)},reset:function(){I=!1,Q=null,w=null,E=null,L=null,j=null,F=null,W=null,Y=null}}},a={},o=new WeakMap,s={},l={},c={},u=new WeakMap,h=[],m=null,p=!1,d=null,b=null,g=null,f=null,v=null,_=null,x=null,M=new Ie(0,0,0),y=0,S=!1,P=null,O=null,C=null,k=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=q>=2);let z=null,H={},re=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Me=new ot().fromArray(re),K=new ot().fromArray(le);function oe(I,Q,w,E){let L=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let F=0;F<w;F++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(Q+F,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return j}let ue={};function he(I){s[I]!==!0&&(i.enable(I),s[I]=!0)}function _e(I){s[I]!==!1&&(i.disable(I),s[I]=!1)}ue[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),he(i.DEPTH_TEST),n.setFunc(Uc),Ne(!1),ne(Ah),he(i.CULL_FACE),De(pa);let pe={[Ur]:i.FUNC_ADD,[Of]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};pe[Uf]=i.MIN,pe[zf]=i.MAX;let Ee={[Fs]:i.ZERO,[Us]:i.ONE,[Oc]:i.SRC_COLOR,[Bf]:i.SRC_ALPHA,[Wf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[Fc]:i.ONE_MINUS_SRC_COLOR,[kf]:i.ONE_MINUS_SRC_ALPHA,[Vf]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[qf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[Yf]:i.CONSTANT_ALPHA,[Kf]:i.ONE_MINUS_CONSTANT_ALPHA};function De(I,Q,w,E,L,j,F,W,Y,D){if(I!==pa){if(p===!1&&(he(i.BLEND),p=!0),I===Nc)L=L||Q,j=j||w,F=F||E,Q===b&&L===v||(i.blendEquationSeparate(pe[Q],pe[L]),b=Q,v=L),w===g&&E===f&&j===_&&F===x||(i.blendFuncSeparate(Ee[w],Ee[E],Ee[j],Ee[F]),g=w,f=E,_=j,x=F),W.equals(M)!==!1&&Y===y||(i.blendColor(W.r,W.g,W.b,Y),M.copy(W),y=Y),d=I,S=!1;else if(I!==d||D!==S){if(b===Ur&&v===Ur||(i.blendEquation(i.FUNC_ADD),b=Ur,v=Ur),D)switch(I){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",I)}else switch(I){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",I)}g=null,f=null,_=null,x=null,M.set(0,0,0),y=0,d=I,S=D}}else p===!0&&(_e(i.BLEND),p=!1)}function Ne(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function ne(I){I!==If?(he(i.CULL_FACE),I!==O&&(I===Ah?i.cullFace(i.BACK):I===Df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),O=I}function ce(I,Q,w){I?(he(i.POLYGON_OFFSET_FILL),k===Q&&N===w||(k=Q,N=w,n.getReversed()&&(Q=-Q,w=-w),i.polygonOffset(Q,w))):_e(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:he,disable:_e,bindFramebuffer:function(I,Q){return c[I]!==Q&&(i.bindFramebuffer(I,Q),c[I]=Q,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Q),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Q),!0)},drawBuffers:function(I,Q){let w=h,E=!1;if(I){w=u.get(Q),w===void 0&&(w=[],u.set(Q,w));let L=I.textures;if(w.length!==L.length||w[0]!==i.COLOR_ATTACHMENT0){for(let j=0,F=L.length;j<F;j++)w[j]=i.COLOR_ATTACHMENT0+j;w.length=L.length,E=!0}}else w[0]!==i.BACK&&(w[0]=i.BACK,E=!0);E&&i.drawBuffers(w)},useProgram:function(I){return m!==I&&(i.useProgram(I),m=I,!0)},setBlending:De,setMaterial:function(I,Q){I.side===sn?_e(i.CULL_FACE):he(i.CULL_FACE);let w=I.side===Wt;Q&&(w=!w),Ne(w),I.blending===Ns&&I.transparent===!1?De(pa):De(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let E=I.stencilWrite;r.setTest(E),E&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ce(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Ne,setCullFace:ne,setLineWidth:function(I){I!==C&&(G&&i.lineWidth(I),C=I)},setPolygonOffset:ce,setScissorTest:function(I){I?he(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+U-1),z!==I&&(i.activeTexture(I),z=I)},bindTexture:function(I,Q,w){w===void 0&&(w=z===null?i.TEXTURE0+U-1:z);let E=H[w];E===void 0&&(E={type:void 0,texture:void 0},H[w]=E),E.type===I&&E.texture===Q||(z!==w&&(i.activeTexture(w),z=w),i.bindTexture(I,Q||ue[I]),E.type=I,E.texture=Q)},unbindTexture:function(){let I=H[z];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}},pixelStorei:function(I,Q){l[I]!==Q&&(i.pixelStorei(I,Q),l[I]=Q)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,Q){let w=o.get(Q);w===void 0&&(w=new WeakMap,o.set(Q,w));let E=w.get(I);E===void 0&&(E=i.getUniformBlockIndex(Q,I.name),i.uniformBlockBinding(Q,E,E),w.set(I,E))},uniformBlockBinding:function(I,Q,w){let E=o.get(Q).get(I);a[E]!==w&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,w),a[E]=w)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){Ve("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){Ve("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}},scissor:function(I){Me.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Me.copy(I))},viewport:function(I){K.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),K.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),s={},l={},z=null,H={},c={},a={},u=new WeakMap,h=[],m=null,p=!1,d=null,b=null,g=null,f=null,v=null,_=null,x=null,M=new Ie(0,0,0),y=0,S=!1,P=null,O=null,C=null,k=null,N=null,Me.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function yS(i,e,t,n,r,a,o){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h=new Set,m,p=new WeakMap,d=new Set,b=new FinalizationRegistry(w=>d.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,E){return g?new OffscreenCanvas(w,E):Va("canvas")}function v(w,E,L){let j=1,F=Q(w);if((F.width>L||F.height>L)&&(j=L/Math.max(F.width,F.height)),j<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let W=Math.floor(j*F.width),Y=Math.floor(j*F.height);m===void 0&&(m=f(W,Y));let D=E?f(W,Y):m;return D.width=W,D.height=Y,D.getContext("2d").drawImage(w,0,0,W,Y),Oe("WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+W+"x"+Y+")."),D}return"data"in w&&Oe("WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),w}return w}function _(w){return w.generateMipmaps}function x(w){i.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,E,L,j,F,W=!1){if(w!==null){if(i[w]!==void 0)return i[w];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y;j&&(Y=e.get("EXT_texture_norm16"),Y||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=E;if(E===i.RED&&(L===i.FLOAT&&(D=i.R32F),L===i.HALF_FLOAT&&(D=i.R16F),L===i.UNSIGNED_BYTE&&(D=i.R8),L===i.UNSIGNED_SHORT&&Y&&(D=Y.R16_EXT),L===i.SHORT&&Y&&(D=Y.R16_SNORM_EXT)),E===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.R8UI),L===i.UNSIGNED_SHORT&&(D=i.R16UI),L===i.UNSIGNED_INT&&(D=i.R32UI),L===i.BYTE&&(D=i.R8I),L===i.SHORT&&(D=i.R16I),L===i.INT&&(D=i.R32I)),E===i.RG&&(L===i.FLOAT&&(D=i.RG32F),L===i.HALF_FLOAT&&(D=i.RG16F),L===i.UNSIGNED_BYTE&&(D=i.RG8),L===i.UNSIGNED_SHORT&&Y&&(D=Y.RG16_EXT),L===i.SHORT&&Y&&(D=Y.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RG8UI),L===i.UNSIGNED_SHORT&&(D=i.RG16UI),L===i.UNSIGNED_INT&&(D=i.RG32UI),L===i.BYTE&&(D=i.RG8I),L===i.SHORT&&(D=i.RG16I),L===i.INT&&(D=i.RG32I)),E===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RGB8UI),L===i.UNSIGNED_SHORT&&(D=i.RGB16UI),L===i.UNSIGNED_INT&&(D=i.RGB32UI),L===i.BYTE&&(D=i.RGB8I),L===i.SHORT&&(D=i.RGB16I),L===i.INT&&(D=i.RGB32I)),E===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),L===i.UNSIGNED_INT&&(D=i.RGBA32UI),L===i.BYTE&&(D=i.RGBA8I),L===i.SHORT&&(D=i.RGBA16I),L===i.INT&&(D=i.RGBA32I)),E===i.RGB&&(L===i.UNSIGNED_SHORT&&Y&&(D=Y.RGB16_EXT),L===i.SHORT&&Y&&(D=Y.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),E===i.RGBA){let ee=W?Cd:Qe.getTransfer(F);L===i.FLOAT&&(D=i.RGBA32F),L===i.HALF_FLOAT&&(D=i.RGBA16F),L===i.UNSIGNED_BYTE&&(D=ee===_t?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&Y&&(D=Y.RGBA16_EXT),L===i.SHORT&&Y&&(D=Y.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return D!==i.R16F&&D!==i.R32F&&D!==i.RG16F&&D!==i.RG32F&&D!==i.RGBA16F&&D!==i.RGBA32F||e.get("EXT_color_buffer_float"),D}function S(w,E){let L;return w?E===null||E===zr||E===fa?L=i.DEPTH24_STENCIL8:E===vr?L=i.DEPTH32F_STENCIL8:E===Bs&&(L=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zr||E===fa?L=i.DEPTH_COMPONENT24:E===vr?L=i.DEPTH_COMPONENT32F:E===Bs&&(L=i.DEPTH_COMPONENT16),L}function P(w,E){return _(w)===!0||w.isFramebufferTexture&&w.minFilter!==xi&&w.minFilter!==ln?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function O(w){let E=new WeakRef(w);n.get(w).__ref=E,d.add(E),b.register(w,E,E)}function C(w){let E=n.get(w).__ref;E!==void 0&&(d.delete(E),b.unregister(E))}function k(w){U(w.target)}function N(w){G(w.target)}function U(w){w.removeEventListener("dispose",k),C(w),(function(E){let L=n.get(E);if(L.__webglInit===void 0)return;let j=E.source,F=p.get(j);if(F){let W=F[L.__cacheKey];W.usedTimes--,W.usedTimes===0&&q(E),Object.keys(F).length===0&&p.delete(j)}n.remove(E)})(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function G(w){w.removeEventListener("dispose",N),C(w),(function(E){let L=n.get(E);L.__depthDisposeCallback&&L.__depthDisposeCallback();let j=E.depthTexture;if(j&&j.renderTarget===E&&U(j),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(L.__webglFramebuffer[W]))for(let Y=0;Y<L.__webglFramebuffer[W].length;Y++)i.deleteFramebuffer(L.__webglFramebuffer[W][Y]);else i.deleteFramebuffer(L.__webglFramebuffer[W]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[W])}else{if(Array.isArray(L.__webglFramebuffer))for(let W=0;W<L.__webglFramebuffer.length;W++)i.deleteFramebuffer(L.__webglFramebuffer[W]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let W=0;W<L.__webglColorRenderbuffer.length;W++)L.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[W]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let F=E.textures;for(let W=0,Y=F.length;W<Y;W++){let D=n.get(F[W]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(F[W])}n.remove(E)})(w)}function q(w){let E=n.get(w);i.deleteTexture(E.__webglTexture);let L=w.source;delete p.get(L)[E.__cacheKey],o.memory.textures--}let V=0;function z(w,E){let L=n.get(w);if(w.isVideoTexture&&(function(j){let F=o.render.frame;u.get(j)!==F&&(u.set(j,F),j.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&L.__version!==w.version){let j=w.image;if(j===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void he(L,w,E);Oe("WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+E)}function H(w,E){let L=n.get(w);w.version>0&&L.__version!==w.version?(function(j,F,W){if(F.image.length!==6)return;let Y=oe(j,F),D=F.source;t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+W);let ee=n.get(D);if(D.version!==ee.__version||Y===!0){t.activeTexture(i.TEXTURE0+W);let be=Qe.getPrimaries(Qe.workingColorSpace),fe=F.colorSpace===ba?null:Qe.getPrimaries(F.colorSpace),ae=F.colorSpace===ba||be===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let We=F.isCompressedTexture||F.image[0].isCompressedTexture,ye=F.image[0]&&F.image[0].isDataTexture,we=[];for(let Re=0;Re<6;Re++)we[Re]=We||ye?ye?F.image[Re].image:F.image[Re]:v(F.image[Re],!0,r.maxCubemapSize),we[Re]=I(F,we[Re]);let ut=we[0],tt=a.convert(F.format,F.colorSpace),ge=a.convert(F.type),Fe=y(F.internalFormat,tt,ge,F.normalized,F.colorSpace),Ye=F.isVideoTexture!==!0,Tt=ee.__version===void 0||Y===!0,pt=D.dataReady,wt,xt=P(F,ut);if(K(i.TEXTURE_CUBE_MAP,F),F.isDepthTexture){if(Fe=S(F.format===Br,F.type),Tt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,ut.width,ut.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Fe,ut.width,ut.height,0,tt,ge,null)}else if(We){Ye&&Tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Fe,ut.width,ut.height);for(let Re=0;Re<6;Re++){wt=we[Re].mipmaps;for(let Be=0;Be<wt.length;Be++){let Ue=wt[Be];F.format!==_r?tt!==null?Ye?pt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be,0,0,Ue.width,Ue.height,tt,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be,Fe,Ue.width,Ue.height,0,Ue.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be,0,0,Ue.width,Ue.height,tt,ge,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be,Fe,Ue.width,Ue.height,0,tt,ge,Ue.data)}}}else{if(wt=F.mipmaps,Ye&&Tt){wt.length>0&&xt++;let Re=Q(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Fe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(ye){Ye?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,we[Re].width,we[Re].height,tt,ge,we[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Fe,we[Re].width,we[Re].height,0,tt,ge,we[Re].data);for(let Be=0;Be<wt.length;Be++){let Ue=wt[Be].image[Re].image;Ye?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be+1,0,0,Ue.width,Ue.height,tt,ge,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be+1,Fe,Ue.width,Ue.height,0,tt,ge,Ue.data)}}else{Ye?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,tt,ge,we[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Fe,tt,ge,we[Re]);for(let Be=0;Be<wt.length;Be++){let Ue=wt[Be];Ye?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be+1,0,0,tt,ge,Ue.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be+1,Fe,tt,ge,Ue.image[Re])}}}_(F)&&F.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ee.__version=D.version,F.onUpdate&&F.onUpdate(F)}j.__version=F.version})(L,w,E):t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+E)}let re={[mo]:i.REPEAT,[fo]:i.CLAMP_TO_EDGE,[kc]:i.MIRRORED_REPEAT},le={[xi]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Me={[sg]:i.NEVER,[Id]:i.ALWAYS,[lg]:i.LESS,[Pd]:i.LEQUAL,[cg]:i.EQUAL,[Ld]:i.GEQUAL,[ug]:i.GREATER,[hg]:i.NOTEQUAL};function K(w,E){if(E.type!==vr||e.has("OES_texture_float_linear")!==!1||E.magFilter!==ln&&E.magFilter!==go&&E.magFilter!==ma&&E.magFilter!==yi&&E.minFilter!==ln&&E.minFilter!==go&&E.minFilter!==ma&&E.minFilter!==yi||Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,re[E.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,re[E.wrapT]),w!==i.TEXTURE_3D&&w!==i.TEXTURE_2D_ARRAY||i.texParameteri(w,i.TEXTURE_WRAP_R,re[E.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,le[E.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xi||E.minFilter!==ma&&E.minFilter!==yi||E.type===vr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function oe(w,E){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",k),O(E));let j=E.source,F=p.get(j);F===void 0&&(F={},p.set(j,F));let W=(function(Y){let D=[];return D.push(Y.wrapS),D.push(Y.wrapT),D.push(Y.wrapR||0),D.push(Y.magFilter),D.push(Y.minFilter),D.push(Y.anisotropy),D.push(Y.internalFormat),D.push(Y.format),D.push(Y.type),D.push(Y.generateMipmaps),D.push(Y.mipmapsAutoUpdate),D.push(Y.premultiplyAlpha),D.push(Y.flipY),D.push(Y.unpackAlignment),D.push(Y.colorSpace),D.join()})(E);if(W!==w.__cacheKey){F[W]===void 0&&(F[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),F[W].usedTimes++;let Y=F[w.__cacheKey];Y!==void 0&&(F[w.__cacheKey].usedTimes--,Y.usedTimes===0&&q(E)),w.__cacheKey=W,w.__webglTexture=F[W].texture}return L}function ue(w,E,L){return Math.floor(Math.floor(w/L)/E)}function he(w,E,L){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);let F=oe(w,E),W=E.source;t.bindTexture(j,w.__webglTexture,i.TEXTURE0+L);let Y=n.get(W);if(W.version!==Y.__version||F===!0){if(t.activeTexture(i.TEXTURE0+L),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let ge=Qe.getPrimaries(Qe.workingColorSpace),Fe=E.colorSpace===ba?null:Qe.getPrimaries(E.colorSpace),Ye=E.colorSpace===ba||ge===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let D=v(E.image,!1,r.maxTextureSize);D=I(E,D);let ee=a.convert(E.format,E.colorSpace),be=a.convert(E.type),fe,ae=y(E.internalFormat,ee,be,E.normalized,E.colorSpace,E.isVideoTexture);K(j,E);let We=E.mipmaps,ye=E.isVideoTexture!==!0,we=Y.__version===void 0||F===!0,ut=W.dataReady,tt=P(E,D);if(E.isDepthTexture)ae=S(E.format===Br,E.type),we&&(ye?t.texStorage2D(i.TEXTURE_2D,1,ae,D.width,D.height):t.texImage2D(i.TEXTURE_2D,0,ae,D.width,D.height,0,ee,be,null));else if(E.isDataTexture)if(We.length>0){ye&&we&&t.texStorage2D(i.TEXTURE_2D,tt,ae,We[0].width,We[0].height);for(let ge=0,Fe=We.length;ge<Fe;ge++)fe=We[ge],ye?ut&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,fe.width,fe.height,ee,be,fe.data):t.texImage2D(i.TEXTURE_2D,ge,ae,fe.width,fe.height,0,ee,be,fe.data);E.generateMipmaps=!1}else ye?(we&&t.texStorage2D(i.TEXTURE_2D,tt,ae,D.width,D.height),ut&&(function(ge,Fe,Ye,Tt){let pt=ge.updateRanges;if(pt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe.width,Fe.height,Ye,Tt,Fe.data);else{pt.sort((Ue,At)=>Ue.start-At.start);let wt=0;for(let Ue=1;Ue<pt.length;Ue++){let At=pt[wt],kt=pt[Ue],yt=At.start+At.count,Vt=ue(kt.start,Fe.width,4),si=ue(At.start,Fe.width,4);kt.start<=yt+1&&Vt===si&&ue(kt.start+kt.count-1,Fe.width,4)===Vt?At.count=Math.max(At.count,kt.start+kt.count-At.start):(++wt,pt[wt]=kt)}pt.length=wt+1;let xt=t.getParameter(i.UNPACK_ROW_LENGTH),Re=t.getParameter(i.UNPACK_SKIP_PIXELS),Be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Fe.width);for(let Ue=0,At=pt.length;Ue<At;Ue++){let kt=pt[Ue],yt=Math.floor(kt.start/4),Vt=Math.ceil(kt.count/4),si=yt%Fe.width,T=Math.floor(yt/Fe.width),Z=Vt;t.pixelStorei(i.UNPACK_SKIP_PIXELS,si),t.pixelStorei(i.UNPACK_SKIP_ROWS,T),t.texSubImage2D(i.TEXTURE_2D,0,si,T,Z,1,Ye,Tt,Fe.data)}ge.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}})(E,D,ee,be)):t.texImage2D(i.TEXTURE_2D,0,ae,D.width,D.height,0,ee,be,D.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ye&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,ae,We[0].width,We[0].height,D.depth);for(let ge=0,Fe=We.length;ge<Fe;ge++)if(fe=We[ge],E.format!==_r)if(ee!==null)if(ye){if(ut)if(E.layerUpdates.size>0){let Ye=jd(fe.width,fe.height,E.format,E.type);for(let Tt of E.layerUpdates){let pt=fe.data.subarray(Tt*Ye/fe.data.BYTES_PER_ELEMENT,(Tt+1)*Ye/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Tt,fe.width,fe.height,1,ee,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,fe.width,fe.height,D.depth,ee,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,ae,fe.width,fe.height,D.depth,0,fe.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?ut&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,fe.width,fe.height,D.depth,ee,be,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,ae,fe.width,fe.height,D.depth,0,ee,be,fe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ye&&we&&t.texStorage2D(i.TEXTURE_2D,tt,ae,We[0].width,We[0].height);for(let ge=0,Fe=We.length;ge<Fe;ge++)fe=We[ge],E.format!==_r?ee!==null?ye?ut&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,fe.width,fe.height,ee,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,ae,fe.width,fe.height,0,fe.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?ut&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,fe.width,fe.height,ee,be,fe.data):t.texImage2D(i.TEXTURE_2D,ge,ae,fe.width,fe.height,0,ee,be,fe.data)}else if(E.isDataArrayTexture)if(ye){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,ae,D.width,D.height,D.depth),ut)if(E.layerUpdates.size>0){let ge=jd(D.width,D.height,E.format,E.type);for(let Fe of E.layerUpdates){let Ye=D.data.subarray(Fe*ge/D.data.BYTES_PER_ELEMENT,(Fe+1)*ge/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,D.width,D.height,1,ee,be,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ee,be,D.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,D.width,D.height,D.depth,0,ee,be,D.data);else if(E.isData3DTexture)ye?(we&&t.texStorage3D(i.TEXTURE_3D,tt,ae,D.width,D.height,D.depth),ut&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ee,be,D.data)):t.texImage3D(i.TEXTURE_3D,0,ae,D.width,D.height,D.depth,0,ee,be,D.data);else if(E.isFramebufferTexture){if(we)if(ye)t.texStorage2D(i.TEXTURE_2D,tt,ae,D.width,D.height);else{let ge=D.width,Fe=D.height;for(let Ye=0;Ye<tt;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,ae,ge,Fe,0,ee,be,null),ge>>=1,Fe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),D.parentNode!==ge)return ge.appendChild(D),h.add(E),ge.onpaint=Fe=>{let Ye=Fe.changedElements;for(let Tt of h)Ye.includes(Tt.image)&&(Tt.needsUpdate=!0)},void ge.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,D);else{let Ye=i.RGBA,Tt=i.RGBA,pt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,Tt,pt,D)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(ye&&we){let ge=Q(We[0]);t.texStorage2D(i.TEXTURE_2D,tt,ae,ge.width,ge.height)}for(let ge=0,Fe=We.length;ge<Fe;ge++)fe=We[ge],ye?ut&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ee,be,fe):t.texImage2D(i.TEXTURE_2D,ge,ae,ee,be,fe);E.generateMipmaps=!1}else if(ye){if(we){let ge=Q(D);t.texStorage2D(i.TEXTURE_2D,tt,ae,ge.width,ge.height)}ut&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,be,D)}else t.texImage2D(i.TEXTURE_2D,0,ae,ee,be,D);_(E)&&E.mipmapsAutoUpdate===!0&&x(j),Y.__version=W.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function _e(w,E,L,j,F,W){let Y=a.convert(L.format,L.colorSpace),D=a.convert(L.type),ee=y(L.internalFormat,Y,D,L.normalized,L.colorSpace),be=n.get(E),fe=n.get(L);if(fe.__renderTarget=E,!be.__hasExternalTextures){let ae=Math.max(1,E.width>>W),We=Math.max(1,E.height>>W);F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?t.texImage3D(F,W,ee,ae,We,E.depth,0,Y,D,null):t.texImage2D(F,W,ee,ae,We,0,Y,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ce(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,F,fe.__webglTexture,0,ne(E)):(F===i.TEXTURE_2D||F>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,F,fe.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(w,E,L){if(i.bindRenderbuffer(i.RENDERBUFFER,w),E.depthBuffer){let j=E.depthTexture,F=j&&j.isDepthTexture?j.type:null,W=S(E.stencilBuffer,F),Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(E)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(E),W,E.width,E.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(E),W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,w)}else{let j=E.textures;for(let F=0;F<j.length;F++){let W=j[F],Y=a.convert(W.format,W.colorSpace),D=a.convert(W.type),ee=y(W.internalFormat,Y,D,W.normalized,W.colorSpace);ce(E)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(E),ee,E.width,E.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(E),ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(w,E,L){let j=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let F=n.get(E.depthTexture);F.__renderTarget=E;let W=j?E.depthTexture.image[0]:E.depthTexture.image;F.__webglTexture&&W.width===E.width&&W.height===E.height||(W.width=E.width,W.height=E.height,E.depthTexture.needsUpdate=!0),j?H(E.depthTexture,0):z(E.depthTexture,0);let Y=F.__webglTexture,D=ne(E),ee=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,be=E.depthTexture.format===Br?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===bo)ce(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ee,Y,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,be,ee,Y,0);else{if(E.depthTexture.format!==Br)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");ce(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ee,Y,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,be,ee,Y,0)}}function De(w){let E=n.get(w),L=w.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==w.depthTexture){let j=w.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let F=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",F)};j.addEventListener("dispose",F),E.__depthDisposeCallback=F}E.__boundDepthTexture=j}if(w.depthTexture&&!E.__autoAllocateDepthBuffer)if(L)for(let j=0;j<6;j++)Ee(E.__webglFramebuffer[j],w,j);else w.texture.mipmaps.length>0?Ee(E.__webglFramebuffer[0],w,0):Ee(E.__webglFramebuffer,w,0);else if(L){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),pe(E.__webglDepthbuffer[j],w,!1);else{let F=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,W)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pe(E.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,F)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Ne=[];function ne(w){return Math.min(r.maxSamples,w.samples)}function ce(w){let E=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function I(w,E){let L=w.colorSpace,j=w.format,F=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==Rn&&L!==ba&&(Qe.getTransfer(L)===_t?j===_r&&F===Mi||Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",L)),E}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=V;return w>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,w},this.resetTextureUnits=function(){V=0},this.getTextureUnits=function(){return V},this.setTextureUnits=function(w){V=w},this.setTexture2D=z,this.setTexture2DArray=function(w,E){let L=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version?he(L,w,E):(w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(w,E){let L=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version?he(L,w,E):t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=H,this.rebindTextures=function(w,E,L){let j=n.get(w);E!==void 0&&_e(j.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&De(w)},this.setupRenderTarget=function(w){let E=w.texture,L=n.get(w),j=n.get(E);w.addEventListener("dispose",N),O(w);let F=w.textures,W=w.isWebGLCubeRenderTarget===!0,Y=F.length>1;if(Y||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,o.memory.textures++),W){L.__webglFramebuffer=[];for(let D=0;D<6;D++)if(E.mipmaps.length>0){L.__webglFramebuffer[D]=[];for(let ee=0;ee<E.mipmaps.length;ee++)L.__webglFramebuffer[D][ee]=i.createFramebuffer()}else L.__webglFramebuffer[D]=i.createFramebuffer()}else{if(E.mipmaps.length>0){L.__webglFramebuffer=[];for(let D=0;D<E.mipmaps.length;D++)L.__webglFramebuffer[D]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(Y)for(let D=0,ee=F.length;D<ee;D++){let be=n.get(F[D]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ce(w)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let D=0;D<F.length;D++){let ee=F[D];L.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[D]);let be=a.convert(ee.format,ee.colorSpace),fe=a.convert(ee.type),ae=y(ee.internalFormat,be,fe,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),We=ne(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ae,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,L.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(L.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),K(i.TEXTURE_CUBE_MAP,E);for(let D=0;D<6;D++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)_e(L.__webglFramebuffer[D][ee],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,ee);else _e(L.__webglFramebuffer[D],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);_(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Y){for(let D=0,ee=F.length;D<ee;D++){let be=F[D],fe=n.get(be),ae=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ae=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,fe.__webglTexture),K(ae,be),_e(L.__webglFramebuffer,w,be,i.COLOR_ATTACHMENT0+D,ae,0),_(be)&&x(ae)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(D=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,j.__webglTexture),K(D,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)_e(L.__webglFramebuffer[ee],w,E,i.COLOR_ATTACHMENT0,D,ee);else _e(L.__webglFramebuffer,w,E,i.COLOR_ATTACHMENT0,D,0);_(E)?x(D):E.mipmaps.length>0&&i.texParameteri(D,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&De(w)},this.updateRenderTargetMipmap=function(w){let E=w.textures;for(let L=0,j=E.length;L<j;L++){let F=E[L];if(_(F)&&F.mipmapsAutoUpdate===!0){let W=M(w),Y=n.get(F).__webglTexture;t.bindTexture(W,Y),x(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ce(w)===!1){let E=w.textures,L=w.width,j=w.height,F=i.COLOR_BUFFER_BIT,W=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(w),D=E.length>1;if(D)for(let ee=0;ee<E.length;ee++)t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let ee=0;ee<E.length;ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(F|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(F|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ee]);let be=n.get(E[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,L,j,0,0,L,j,F,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+ee),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ne.push(W),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let ee=0;ee<E.length;ee++){t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ee]);let be=n.get(E[ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let E=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ce,this.dispose=function(){for(let w of d){let E=w.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):U(E))}d.clear(),h.clear()}}function MS(i,e){return{convert:function(t,n=ba){let r,a=Qe.getTransfer(n);if(t===Mi)return i.UNSIGNED_BYTE;if(t===Wh)return i.UNSIGNED_SHORT_4_4_4_4;if(t===qh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===tg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===ng)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Qf)return i.BYTE;if(t===eg)return i.SHORT;if(t===Bs)return i.UNSIGNED_SHORT;if(t===Vh)return i.INT;if(t===zr)return i.UNSIGNED_INT;if(t===vr)return i.FLOAT;if(t===Bi)return i.HALF_FLOAT;if(t===ig)return i.ALPHA;if(t===rg)return i.RGB;if(t===_r)return i.RGBA;if(t===bo)return i.DEPTH_COMPONENT;if(t===Br)return i.DEPTH_STENCIL;if(t===ag)return i.RED;if(t===Xh)return i.RED_INTEGER;if(t===ga)return i.RG;if(t===Yh)return i.RG_INTEGER;if(t===Kh)return i.RGBA_INTEGER;if(t===jc||t===Hc||t===Vc||t===Wc)if(a===_t){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Vc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Wc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Jh||t===$h||t===Zh||t===Qh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Jh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===$h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ed||t===td||t===nd||t===id||t===rd||t===qc||t===ad){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===ed||t===td)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===nd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===id)return r.COMPRESSED_R11_EAC;if(t===rd)return r.COMPRESSED_SIGNED_R11_EAC;if(t===qc)return r.COMPRESSED_RG11_EAC;if(t===ad)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===od||t===sd||t===ld||t===cd||t===ud||t===hd||t===dd||t===pd||t===md||t===fd||t===gd||t===bd||t===vd||t===_d){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===od)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===sd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ld)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===cd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ud)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===hd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===dd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===pd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===md)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===fd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===gd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===bd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===vd)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===_d)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===xd||t===yd||t===Md){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===xd)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===yd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Md)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Sd||t===Ed||t===Xc||t===Td){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Sd)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Ed)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Td)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===fa?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var SS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ES=`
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

}`,np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:SS,fragmentShader:ES,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new io(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ip=class extends vi{constructor(e,t){super();let n=this,r=null,a=1,o=null,s="local-floor",l=1,c=null,u=null,h=null,m=null,p=null,d=null,b=typeof XRWebGLBinding<"u",g=new np,f={},v=t.getContextAttributes(),_=null,x=null,M=[],y=[],S=new ie,P=null,O=null,C=new zt;C.viewport=new ot;let k=new zt;k.viewport=new ot;let N=[C,k],U=new Ic,G=null,q=null;function V(K){let oe=y.indexOf(K.inputSource);if(oe===-1)return;let ue=M[oe];ue!==void 0&&(ue.update(K.inputSource,K.frame,c||o),ue.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",H);for(let K=0;K<M.length;K++){let oe=y[K];oe!==null&&(y[K]=null,M[K].disconnect(oe))}G=null,q=null,g.reset();for(let K in f)delete f[K];if(e.setRenderTarget(_),p=null,m=null,h=null,r=null,x=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(S.width,S.height,!1),O!==null){let K=O.camera;K.fov=O.fov,K.zoom=O.zoom,K.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}function H(K){for(let oe=0;oe<K.removed.length;oe++){let ue=K.removed[oe],he=y.indexOf(ue);he>=0&&(y[he]=null,M[he].disconnect(ue))}for(let oe=0;oe<K.added.length;oe++){let ue=K.added[oe],he=y.indexOf(ue);if(he===-1){for(let pe=0;pe<M.length;pe++){if(pe>=y.length){y.push(ue),he=pe;break}if(y[pe]===null){y[pe]=ue,he=pe;break}}if(he===-1)break}let _e=M[he];_e&&_e.connect(ue)}}function re(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=M[K];return oe===void 0&&(oe=new Ya,M[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=M[K];return oe===void 0&&(oe=new Ya,M[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=M[K];return oe===void 0&&(oe=new Ya,M[K]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",z),r.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ue=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Br:bo,ue=v.stencil?fa:zr);let _e={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};h=this.getBinding(),m=h.createProjectionLayer(_e),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new Fn(m.textureWidth,m.textureHeight,{format:_r,type:Mi,depthTexture:new pr(m.textureWidth,m.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Fn(p.framebufferWidth,p.framebufferHeight,{format:_r,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(s),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(K){if(r===null)return;let oe=K.near,ue=K.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),U.near=k.near=C.near=oe,U.far=k.far=C.far=ue,G===U.near&&q===U.far||(r.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,q=U.far),U.layers.mask=6|K.layers.mask,C.layers.mask=-5&U.layers.mask,k.layers.mask=-3&U.layers.mask;let he=K.parent,_e=U.cameras;re(U,he);for(let pe=0;pe<_e.length;pe++)re(_e[pe],he);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&K.isPerspectiveCamera&&(O={camera:K,fov:K.fov,zoom:K.zoom}),(function(pe,Ee,De){De===null?pe.matrix.copy(Ee.matrixWorld):(pe.matrix.copy(De.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Ee.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Ee.projectionMatrix),pe.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=2*oa*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)})(K,U,he)},this.getCamera=function(){return U},this.getFoveation=function(){if(m!==null||p!==null)return l},this.setFoveation=function(K){l=K,m!==null&&(m.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(K){return f[K]};let le=null,Me=new Vg;Me.setAnimationLoop(function(K,oe){if(u=oe.getViewerPose(c||o),d=oe,u!==null){let ue=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let he=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,he=!0);for(let pe=0;pe<ue.length;pe++){let Ee=ue[pe],De=null;if(p!==null)De=p.getViewport(Ee);else{let ne=h.getViewSubImage(m,Ee);De=ne.viewport,pe===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let Ne=N[pe];Ne===void 0&&(Ne=new zt,Ne.layers.enable(pe),Ne.viewport=new ot,N[pe]=Ne),Ne.matrix.fromArray(Ee.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ee.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(De.x,De.y,De.width,De.height),pe===0&&(U.matrix.copy(Ne.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),he===!0&&U.cameras.push(Ne)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let pe=h.getDepthInformation(ue[0]);pe&&pe.isValid&&pe.texture&&g.init(pe,r.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let pe=0;pe<ue.length;pe++){let Ee=ue[pe].camera;if(Ee){let De=f[Ee];De||(De=new fs,f[Ee]=De);let Ne=h.getCameraImage(Ee);De.sourceTexture=Ne}}}}for(let ue=0;ue<M.length;ue++){let he=y[ue],_e=M[ue];he!==null&&_e!==void 0&&_e.update(he,oe,c||o)}le&&le(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),d=null}),this.setAnimationLoop=function(K){le=K},this.dispose=function(){}}},TS=new ze,Zg=new Xe;function wS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Wt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Wt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let o=e.get(a),s=o.envMap,l=o.envMapRotation;s&&(r.envMap.value=s,r.envMapRotation.value.setFromMatrix4(TS.makeRotationFromEuler(l)).transpose(),s.isCubeTexture&&s.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Zg),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,kd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,o,s,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Wt&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,m){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*m,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,o,s):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function AS(i,e,t,n){let r={},a={};function o(h,m,p,d){if((function(b,g,f,v){let _=b.value,x=g+"_"+f;if(Array.isArray(_)){v[x]===void 0&&(v[x]=[]);let M=v[x],y=!1;for(let S=0;S<_.length;S++)l(_[S],M,S)===!0&&(y=!0);return y}return l(_,v,x)})(h,m,p,d)===!0){let b=h.__offset,g=h.value;if(Array.isArray(g)){let f=0;for(let v=0;v<g.length;v++){let _=g[v],x=c(_,!0);s(_,h.__data,f),f+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else s(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,h.__data)}}function s(h,m,p){typeof h=="number"||typeof h=="boolean"?m[p]=h:h.isMatrix3?(m[p]=h.elements[0],m[p+1]=h.elements[1],m[p+2]=h.elements[2],m[p+3]=0,m[p+4]=h.elements[3],m[p+5]=h.elements[4],m[p+6]=h.elements[5],m[p+7]=0,m[p+8]=h.elements[6],m[p+9]=h.elements[7],m[p+10]=h.elements[8],m[p+11]=0):ArrayBuffer.isView(h)?m.set(h.subarray(0,m.length-p),p):h.toArray(m,p)}function l(h,m,p){if(m[p]===void 0)return typeof h=="number"||typeof h=="boolean"?m[p]=h:ArrayBuffer.isView(h)?m[p]=h.slice():m[p]=h.clone(),!0;{let d=m[p];if(typeof h=="number"||typeof h=="boolean"){if(d!==h)return m[p]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(d.equals(h)===!1)return d.copy(h),!0}}return!1}function c(h,m){let p={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(p.boundary=4,p.storage=4):h.isVector2?(p.boundary=8,p.storage=8):h.isVector3||h.isColor?(p.boundary=16,p.storage=12):h.isVector4?(p.boundary=16,p.storage=16):h.isMatrix3?(p.boundary=16,p.storage=48):h.isMatrix4?(p.boundary=16,p.storage=64):h.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(p.boundary=16,p.storage=h.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",h),m===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function u(h){let m=h.target;m.removeEventListener("dispose",u),i.deleteBuffer(r[m.id]),delete r[m.id],delete a[m.id]}return{bind:function(h,m){let p=m.program;n.uniformBlockBinding(h,p,r[h.id])},update:function(h,m){let p=r[h.id];p===void 0&&((function(g){let f=g.uniforms,v=0,_=16;for(let M=0,y=f.length;M<y;M++){let S=Array.isArray(f[M])?f[M]:[f[M]];for(let P=0,O=S.length;P<O;P++){let C=S[P],k=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(f[M])||Array.isArray(C.value),U=v;for(let q=0,V=k.length;q<V;q++){let z=c(k[q],N),H=v%_,re=H%z.boundary,le=H+re;v+=re,le!==0&&_-le<z.storage&&(v+=_-le),q===0&&(U=v),v+=z.storage}let G=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new G((v-U)/Float32Array.BYTES_PER_ELEMENT),C.__offset=U}}let x=v%_;x>0&&(v+=_-x),g.__size=v,g.__cache={}})(h),p=(function(g){let f=i.createBuffer(),v=g.__size,_=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,f),i.bufferData(i.UNIFORM_BUFFER,v,_),i.bindBuffer(i.UNIFORM_BUFFER,null),f})(h),r[h.id]=p,h.addEventListener("dispose",u));let d=m.program;n.updateUBOMapping(h,d);let b=e.render.frame;a[h.id]!==b&&((function(g){let f=r[g.id],v=g.uniforms,_=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,f);for(let x=0,M=v.length;x<M;x++){let y=v[x];if(Array.isArray(y))for(let S=0,P=y.length;S<P;S++)o(y[S],x,S,_);else o(y,x,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=b)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}Zg.set(-1,0,0,0,1,0,0,0,1);var RS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function CS(){return ki===null&&(ki=new Za(RS,16,16,ga,Bi),ki.name="DFG_LUT",ki.minFilter=ln,ki.magFilter=ln,ki.wrapS=fo,ki.wrapT=fo,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Qc=class{constructor(e={}){let{canvas:t=dg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:p=Mi}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let b=p,g=new Set([Kh,Yh,Xh]),f=new Set([Mi,zr,Bs,fa,Wh,qh]),v=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,y=null,S=[],P=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,N=null,U=null,G=null,q=null;this._outputColorSpace=Xn;let V=0,z=0,H=null,re=-1,le=null,Me=new ot,K=new ot,oe=null,ue=new Ie(0),he=0,_e=t.width,pe=t.height,Ee=1,De=null,Ne=null,ne=new ot(0,0,_e,pe),ce=new ot(0,0,_e,pe),I=!1,Q=new dr,w=new us,E=!1,L=!1,j=new ze,F=new A,W=new ot,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function ee(){return H===null?Ee:1}let be,fe,ae,We,ye,we,ut,tt,ge,Fe,Ye,Tt,pt,wt,xt,Re,Be,Ue,At,kt,yt,Vt,si,T=n;function Z(R,B){return t.getContext(R,B)}try{let R={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Gt,!1),T===null){let B="webgl2";if(T=Z(B,R),T===null)throw Z(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(R){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Gt,!1),Ve("WebGLRenderer: "+R.message),R}function de(){be=new G1(T),be.init(),yt=new MS(T,be),fe=new D1(T,be,e,yt),ae=new xS(T,be),fe.reversedDepthBuffer&&m&&ae.buffers.depth.setReversed(!0),U=T.createFramebuffer(),G=T.createFramebuffer(),q=T.createFramebuffer(),We=new V1(T),ye=new oS,we=new yS(T,be,ae,ye,fe,yt,We),ut=new k1(C),tt=new K_(T),Vt=new L1(T,tt),ge=new j1(T,tt,We,Vt),Fe=new q1(T,ge,tt,Vt,We),Ue=new W1(T,fe,we),xt=new N1(ye),Ye=new aS(C,ut,be,fe,Vt,xt),Tt=new wS(C,ye),pt=new lS,wt=new mS(be),Be=new P1(C,ut,ae,Fe,d,l),Re=new _S(C,Fe,fe),si=new AS(T,We,fe,ae),At=new I1(T,be,We),kt=new H1(T,be,We),We.programs=Ye.programs,C.capabilities=fe,C.extensions=be,C.properties=ye,C.renderLists=pt,C.shadowMap=Re,C.state=ae,C.info=We}b!==Mi&&(O=new Y1(b,t.width,t.height,s,r,a));let me=new ip(C,T);function Pe(R){R.preventDefault(),ns("WebGLRenderer: Context Lost."),k=!0}function He(){ns("WebGLRenderer: Context Restored."),k=!1;let R=We.autoReset,B=Re.enabled,X=Re.autoUpdate,te=Re.needsUpdate,$=Re.type;de(),We.autoReset=R,Re.enabled=B,Re.autoUpdate=X,Re.needsUpdate=te,Re.type=$}function Gt(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function mt(R){let B=R.target;B.removeEventListener("dispose",mt),(function(X){(function(te){let $=ye.get(te).programs;$!==void 0&&($.forEach(function(ve){Ye.releaseProgram(ve)}),te.isShaderMaterial&&Ye.releaseShaderCache(te))})(X),ye.remove(X)})(B)}function Mt(R,B,X,te){N!==null&&R.isNodeMaterial&&N.setObject(te,R),E===!0&&xt.setState(R,X,!1),R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=Wt,R.needsUpdate=!0,Gn(R,B,te),R.side=_i,R.needsUpdate=!0,Gn(R,B,te),R.side=sn):Gn(R,B,te)}this.xr=me,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(R){R!==void 0&&(Ee=R,this.setSize(_e,pe,!1))},this.getSize=function(R){return R.set(_e,pe)},this.setSize=function(R,B,X=!0){me.isPresenting?Oe("WebGLRenderer: Can't change size while VR device is presenting."):(_e=R,pe=B,t.width=Math.floor(R*Ee),t.height=Math.floor(B*Ee),X===!0&&(t.style.width=R+"px",t.style.height=B+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,R,B))},this.getDrawingBufferSize=function(R){return R.set(_e*Ee,pe*Ee).floor()},this.setDrawingBufferSize=function(R,B,X){_e=R,pe=B,Ee=X,t.width=Math.floor(R*X),t.height=Math.floor(B*X),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(b!==Mi){if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(R||[])}else Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(R){return R.copy(Me)},this.getViewport=function(R){return R.copy(ne)},this.setViewport=function(R,B,X,te){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,B,X,te),ae.viewport(Me.copy(ne).multiplyScalar(ee()).round())},this.getScissor=function(R){return R.copy(ce)},this.setScissor=function(R,B,X,te){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,B,X,te),ae.scissor(K.copy(ce).multiplyScalar(ee()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(R){ae.setScissorTest(I=R)},this.setOpaqueSort=function(R){De=R},this.setTransparentSort=function(R){Ne=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,X=!0){let te=0;if(R){let $=!1;if(H!==null){let ve=H.texture.format;$=g.has(ve)}if($){let ve=H.texture.type,Se=f.has(ve),Te=Be.getClearColor(),Ce=Be.getClearAlpha(),ke=Te.r,rt=Te.g,at=Te.b;Se?(v[0]=ke,v[1]=rt,v[2]=at,v[3]=Ce,T.clearBufferuiv(T.COLOR,0,v)):(_[0]=ke,_[1]=rt,_[2]=at,_[3]=Ce,T.clearBufferiv(T.COLOR,0,_))}else te|=T.COLOR_BUFFER_BIT}B&&(te|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(te|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&T.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Gt,!1),Be.dispose(),pt.dispose(),wt.dispose(),we.dispose(),ye.dispose(),ut.dispose(),Fe.dispose(),ge.dispose(),Vt.dispose(),si.dispose(),Ye.dispose(),me.dispose(),me.removeEventListener("sessionstart",Qt),me.removeEventListener("sessionend",dn),Ai.stop()},this.renderBufferDirect=function(R,B,X,te,$,ve){B===null&&(B=Y);let Se=$.isMesh&&$.matrixWorld.determinantAffine()<0,Te=(function(it,Rt,en,qe,Ke){Rt.isScene!==!0&&(Rt=Y),we.resetTextureUnits();let di=Rt.fog,Ou=qe.isMeshStandardMaterial||qe.isMeshLambertMaterial||qe.isMeshPhongMaterial?Rt.environment:null,zo=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Qe.workingColorSpace,Bo=qe.isMeshStandardMaterial||qe.isMeshLambertMaterial&&!qe.envMap||qe.isMeshPhongMaterial&&!qe.envMap,Pi=ut.get(qe.envMap||Ou,Bo),Ra=qe.vertexColors===!0&&!!en.attributes.color&&en.attributes.color.itemSize===4,Zi=!!en.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),Fu=!!en.morphAttributes.position,Ca=!!en.morphAttributes.normal,pv=!!en.morphAttributes.color,Uu=zi;qe.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Uu=C.toneMapping));let Im=en.morphAttributes.position||en.morphAttributes.normal||en.morphAttributes.color,mv=Im!==void 0?Im.length:0,$e=ye.get(qe),Qi=y.state.lights;if(E===!0&&(L===!0||it!==le)){let St=it===le&&qe.id===re;xt.setState(qe,it,St)}let pi=!1,zu=!1;qe.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Qi.state.version||Ke.isBatchedMesh&&$e.batching===!1?pi=!0:Ke.isBatchedMesh||$e.batching!==!0?Ke.isBatchedMesh&&$e.batchingColor===!0&&Ke._colorsTexture===null||Ke.isBatchedMesh&&$e.batchingColor===!1&&Ke._colorsTexture!==null||Ke.isInstancedMesh&&$e.instancing===!1?pi=!0:Ke.isInstancedMesh||$e.instancing!==!0?Ke.isSkinnedMesh&&$e.skinning===!1?pi=!0:Ke.isSkinnedMesh||$e.skinning!==!0?Ke.isInstancedMesh&&$e.instancingColor===!0&&Ke.instanceColor===null||Ke.isInstancedMesh&&$e.instancingColor===!1&&Ke.instanceColor!==null||Ke.isInstancedMesh&&$e.instancingMorph===!0&&Ke.morphTexture===null||Ke.isInstancedMesh&&$e.instancingMorph===!1&&Ke.morphTexture!==null||$e.envMap!==Pi||qe.fog===!0&&$e.fog!==di?pi=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===xt.numPlanes&&$e.numIntersection===xt.numIntersection?$e.vertexAlphas!==Ra||$e.vertexTangents!==Zi||$e.morphTargets!==Fu||$e.morphNormals!==Ca||$e.morphColors!==pv||$e.morphTargetsCount!==mv||$e.numLightProbeGrids!==li(y.state.lightProbeGridArray)?pi=!0:$e.outputColorSpace===zo&&$e.toneMapping===Uu||(zu=!0):pi=!0:pi=!0:pi=!0:pi=!0:(pi=!0,$e.__version=qe.version);let Tr=$e.currentProgram;pi!==!0&&zu!==!0||(Tr=zu===!0?(function(St,Vn,mi,Go,Nm){let ea=ye.get(St),Om=ea.currentProgram.id+","+Go+","+Nm,jo=ea.programVariants.get(Om);return jo===void 0?(jo=Gn(St,Vn,mi),ea.programVariants.set(Om,jo)):(ea.currentProgram=jo,ea.uniformsList=null,ea.outputColorSpace=Go,ea.toneMapping=Nm),jo})(qe,Rt,Ke,zo,Uu):Gn(qe,Rt,Ke),N&&qe.isNodeMaterial&&N.onUpdateProgram(qe,Tr,$e));let Dm=!1,ko=!1,Bu=!1,Ct=Tr.getUniforms(),jn=$e.uniforms;if(ae.useProgram(Tr.program)&&(Dm=!0,ko=!0,Bu=!0),qe.id!==re&&(re=qe.id,ko=!0),Dm||le!==it){ae.buffers.depth.getReversed()&&it.reversedDepth!==!0&&(it._reversedDepth=!0,it.updateProjectionMatrix()),Ct.setValue(T,"projectionMatrix",it.projectionMatrix),Ct.setValue(T,"viewMatrix",it.matrixWorldInverse);let St=Ct.map.cameraPosition;St!==void 0&&St.setValue(T,F.setFromMatrixPosition(it.matrixWorld)),fe.logarithmicDepthBuffer&&Ct.setValue(T,"logDepthBufFC",2/(Math.log(it.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&Ct.setValue(T,"isOrthographic",it.isOrthographicCamera===!0),le!==it&&(le=it,ko=!0,Bu=!0)}if($e.needsLights&&(Qi.state.sunShadowMap.length>0&&Ct.setValue(T,"sunShadowMap",Qi.state.sunShadowMap,we),Qi.state.directionalShadowMap.length>0&&Ct.setValue(T,"directionalShadowMap",Qi.state.directionalShadowMap,we),Qi.state.spotShadowMap.length>0&&Ct.setValue(T,"spotShadowMap",Qi.state.spotShadowMap,we),Qi.state.pointShadowMap.length>0&&Ct.setValue(T,"pointShadowMap",Qi.state.pointShadowMap,we)),Ke.isSkinnedMesh){Ct.setOptional(T,Ke,"bindMatrix"),Ct.setOptional(T,Ke,"bindMatrixInverse");let St=Ke.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Ct.setValue(T,"boneTexture",St.boneTexture,we))}Ke.isBatchedMesh&&(Ct.setOptional(T,Ke,"batchingTexture"),Ct.setValue(T,"batchingTexture",Ke._matricesTexture,we),Ct.setOptional(T,Ke,"batchingIdTexture"),Ct.setValue(T,"batchingIdTexture",Ke._indirectTexture,we),Ct.setOptional(T,Ke,"batchingColorTexture"),Ke._colorsTexture!==null&&Ct.setValue(T,"batchingColorTexture",Ke._colorsTexture,we));let ku=en.morphAttributes;if(ku.position===void 0&&ku.normal===void 0&&ku.color===void 0||Ue.update(Ke,en,Tr),(ko||$e.receiveShadow!==Ke.receiveShadow)&&($e.receiveShadow=Ke.receiveShadow,Ct.setValue(T,"receiveShadow",Ke.receiveShadow)),(qe.isMeshStandardMaterial||qe.isMeshLambertMaterial||qe.isMeshPhongMaterial)&&qe.envMap===null&&Rt.environment!==null&&(jn.envMapIntensity.value=Rt.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=CS()),ko){if(Ct.setValue(T,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&(Dn=Bu,(Hn=jn).ambientLightColor.needsUpdate=Dn,Hn.lightProbe.needsUpdate=Dn,Hn.sunLights.needsUpdate=Dn,Hn.sunLightShadows.needsUpdate=Dn,Hn.directionalLights.needsUpdate=Dn,Hn.directionalLightShadows.needsUpdate=Dn,Hn.pointLights.needsUpdate=Dn,Hn.pointLightShadows.needsUpdate=Dn,Hn.spotLights.needsUpdate=Dn,Hn.spotLightShadows.needsUpdate=Dn,Hn.rectAreaLights.needsUpdate=Dn,Hn.hemisphereLights.needsUpdate=Dn),di&&qe.fog===!0&&Tt.refreshFogUniforms(jn,di),Tt.refreshMaterialUniforms(jn,qe,Ee,pe,y.state.transmissionRenderTarget[it.id]),$e.needsLights&&$e.numLightProbeGrids>0){let St=x,Vn=0;for(let mi of y.state.lightProbeGridArray)mi.texture!==null&&(St.textures[Vn]=mi.texture,St.min[Vn]=mi.boundingBox.min,St.max[Vn]=mi.boundingBox.max,St.resolution[Vn]=mi.resolution,Vn++);for(let mi in St)St[mi].length=Vn;jn.probesSH.value=St.textures,jn.probesMin.value=St.min,jn.probesMax.value=St.max,jn.probesResolution.value=St.resolution}_o.upload(T,ci($e),jn,we)}var Hn,Dn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(_o.upload(T,ci($e),jn,we),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&Ct.setValue(T,"center",Ke.center),Ct.setValue(T,"modelViewMatrix",Ke.modelViewMatrix),Ct.setValue(T,"normalMatrix",Ke.normalMatrix),Ct.setValue(T,"modelMatrix",Ke.matrixWorld),qe.uniformsGroups!==void 0){let St=qe.uniformsGroups;for(let Vn=0,mi=St.length;Vn<mi;Vn++){let Go=St[Vn];si.update(Go,Tr),si.bind(Go,Tr)}}return Tr})(R,B,X,te,$);ae.setMaterial(te,Se);let Ce=X.index,ke=1;if(te.wireframe===!0){if(Ce=ge.getWireframeAttribute(X),Ce===void 0)return;ke=2}let rt=X.drawRange,at=X.attributes.position,Le=rt.start*ke,nt=(rt.start+rt.count)*ke;ve!==null&&(Le=Math.max(Le,ve.start*ke),nt=Math.min(nt,(ve.start+ve.count)*ke)),Ce!==null?(Le=Math.max(Le,0),nt=Math.min(nt,Ce.count)):at!=null&&(Le=Math.max(Le,0),nt=Math.min(nt,at.count));let Kt=nt-Le;if(Kt<0||Kt===1/0)return;let Lt;Vt.setup($,te,Te,X,Ce);let It=At;if(Ce!==null&&(Lt=tt.get(Ce),It=kt,It.setIndex(Lt)),$.isMesh)te.wireframe===!0?(ae.setLineWidth(te.wireframeLinewidth*ee()),It.setMode(T.LINES)):It.setMode(T.TRIANGLES);else if($.isLine){let it=te.linewidth;it===void 0&&(it=1),ae.setLineWidth(it*ee()),$.isLineSegments?It.setMode(T.LINES):$.isLineLoop?It.setMode(T.LINE_LOOP):It.setMode(T.LINE_STRIP)}else $.isPoints?It.setMode(T.POINTS):$.isSprite&&It.setMode(T.TRIANGLES);if($.isBatchedMesh)if(be.get("WEBGL_multi_draw"))It.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let it=$._multiDrawStarts,Rt=$._multiDrawCounts,en=$._multiDrawCount,qe=Ce?tt.get(Ce).bytesPerElement:1,Ke=ye.get(te).currentProgram.getUniforms();for(let di=0;di<en;di++)Ke.setValue(T,"_gl_DrawID",di),It.render(it[di]/qe,Rt[di])}else if($.isInstancedMesh)It.renderInstances(Le,Kt,$.count);else if(X.isInstancedBufferGeometry){let it=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,it);It.renderInstances(Le,Kt,Rt)}else It.render(Le,Kt)},this.compile=function(R,B,X=null){X===null&&(X=R),N!==null&&N.renderStart(R,B,X),y=wt.get(X),y.init(B),P.push(y),X.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==X&&R.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),L=this.localClippingEnabled,E=xt.init(this.clippingPlanes,L),E===!0&&xt.setGlobalState(this.clippingPlanes,B),N!==null&&Re.render(y.state.shadowsArray,X,B);let te=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ve=$.material;if(ve)if(Array.isArray(ve))for(let Se=0;Se<ve.length;Se++){let Te=ve[Se];Mt(Te,X,B,$),te.add(Te)}else Mt(ve,X,B,$),te.add(ve)}),y=P.pop(),N!==null&&N.renderEnd(),te},this.compileAsync=function(R,B,X=null){let te=this.compile(R,B,X);return new Promise($=>{function ve(){te.forEach(function(Se){let Te=ye.get(Se).currentProgram;(Te===void 0||Te.isReady())&&te.delete(Se)}),te.size!==0?setTimeout(ve,10):$(R)}be.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Pt=null;function Qt(){Ai.stop()}function dn(){Ai.start()}let Ai=new Vg;function Ri(R,B,X,te){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let ve=B.isArrayCamera?w:Q;if(!R.frustumCulled||R.intersectsFrustum(ve)){te&&W.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);let Se=Fe.update(R),Te=R.material;Te.visible&&M.push(R,Se,Te,X,W.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let ve=B.isArrayCamera?w:Q;if(!R.frustumCulled||R.intersectsFrustum(ve)){let Se=Fe.update(R),Te=R.material;if(te&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),W.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),W.copy(Se.boundingSphere.center)),W.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(Te)){let Ce=Se.groups;for(let ke=0,rt=Ce.length;ke<rt;ke++){let at=Ce[ke],Le=Te[at.materialIndex];Le&&Le.visible&&M.push(R,Se,Le,X,W.z,at,B)}}else Te.visible&&M.push(R,Se,Te,X,W.z,null,B)}}}let $=R.children;for(let ve=0,Se=$.length;ve<Se;ve++)Ri($[ve],B,X,te)}function kn(R,B,X,te){let{opaque:$,transmissive:ve,transparent:Se}=R;y.setupLightsView(X),E===!0&&xt.setGlobalState(C.clippingPlanes,X),te&&ae.viewport(Me.copy(te)),$.length>0&&Qr($,B,X),ve.length>0&&Qr(ve,B,X),Se.length>0&&Qr(Se,B,X),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function $i(R,B,X,te){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[te.id]===void 0){let at=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[te.id]=new Fn(1,1,{generateMipmaps:!0,type:at?Bi:Mi,minFilter:yi,samples:Math.max(4,fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let $=y.state.transmissionRenderTarget[te.id],ve=te.viewport||Me;$.setSize(ve.z*C.transmissionResolutionScale,ve.w*C.transmissionResolutionScale);let Se=C.getRenderTarget(),Te=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget($),C.getClearColor(ue),he=C.getClearAlpha(),he<1&&C.setClearColor(16777215,.5),C.clear(),D&&Be.render(X);let ke=C.toneMapping;C.toneMapping=zi;let rt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),y.setupLightsView(te),E===!0&&xt.setGlobalState(C.clippingPlanes,te),Qr(R,X,te),we.updateMultisampleRenderTarget($),we.updateRenderTargetMipmap($),be.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Le=0,nt=B.length;Le<nt;Le++){let Kt=B[Le],{object:Lt,geometry:It,material:it,group:Rt}=Kt;if(it.side===sn&&Lt.layers.test(te.layers)){let en=it.side;it.side=Wt,it.needsUpdate=!0,Ci(Lt,X,te,It,it,Rt),it.side=en,it.needsUpdate=!0,at=!0}}at===!0&&(we.updateMultisampleRenderTarget($),we.updateRenderTargetMipmap($))}C.setRenderTarget(Se,Te,Ce),C.setClearColor(ue,he),rt!==void 0&&(te.viewport=rt),C.toneMapping=ke}function Qr(R,B,X){let te=B.isScene===!0?B.overrideMaterial:null;for(let $=0,ve=R.length;$<ve;$++){let Se=R[$],{object:Te,geometry:Ce,group:ke}=Se,rt=Se.material;rt.allowOverride===!0&&te!==null&&(rt=te),Te.layers.test(X.layers)&&Ci(Te,B,X,Ce,rt,ke)}}function Ci(R,B,X,te,$,ve){N!==null&&$.isNodeMaterial&&N.setObject(R,$),R.onBeforeRender(C,B,X,te,$,ve),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(C,B,X,te,R,ve),$.transparent===!0&&$.side===sn&&$.forceSinglePass===!1?($.side=Wt,$.needsUpdate=!0,C.renderBufferDirect(X,B,te,$,R,ve),$.side=_i,$.needsUpdate=!0,C.renderBufferDirect(X,B,te,$,R,ve),$.side=sn):C.renderBufferDirect(X,B,te,$,R,ve),R.onAfterRender(C,B,X,te,$,ve)}function li(R){let B=0;for(let X of R)X.texture!==null&&B++;return B}function Gn(R,B,X){B.isScene!==!0&&(B=Y);let te=ye.get(R),$=y.state.lights,ve=y.state.shadowsArray,Se=$.state.version,Te=Ye.getParameters(R,$.state,ve,B,X,y.state.lightProbeGridArray),Ce=Ye.getProgramCacheKey(Te),ke=te.programs;te.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,te.fog=B.fog;let rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;te.envMap=ut.get(R.envMap||te.environment,rt),te.envMapRotation=te.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",mt),ke=new Map,te.programs=ke,te.programVariants=new Map);let at=ke.get(Ce);if(at!==void 0){if(te.currentProgram===at&&te.lightsStateVersion===Se)return ui(R,Te),at}else Te.uniforms=Ye.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,X,Te),R.onBeforeCompile(Te,C),at=Ye.acquireProgram(Te,Ce),ke.set(Ce,at),te.uniforms=Te.uniforms;let Le=te.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Le.clippingPlanes=xt.uniform),ui(R,Te),te.needsLights=(function(nt){return nt.isMeshLambertMaterial||nt.isMeshToonMaterial||nt.isMeshPhongMaterial||nt.isMeshStandardMaterial||nt.isShadowMaterial||nt.isShaderMaterial&&nt.lights===!0})(R),te.lightsStateVersion=Se,te.needsLights&&(Le.ambientLightColor.value=$.state.ambient,Le.lightProbe.value=$.state.probe,Le.sunLights.value=$.state.sun,Le.sunLightShadows.value=$.state.sunShadow,Le.directionalLights.value=$.state.directional,Le.directionalLightShadows.value=$.state.directionalShadow,Le.spotLights.value=$.state.spot,Le.spotLightShadows.value=$.state.spotShadow,Le.rectAreaLights.value=$.state.rectArea,Le.ltc_1.value=$.state.rectAreaLTC1,Le.ltc_2.value=$.state.rectAreaLTC2,Le.pointLights.value=$.state.point,Le.pointLightShadows.value=$.state.pointShadow,Le.hemisphereLights.value=$.state.hemi,Le.sunShadowMatrix.value=$.state.sunShadowMatrix,Le.sunShadowCascade.value=$.state.sunShadowCascade,Le.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Le.spotLightMatrix.value=$.state.spotLightMatrix,Le.spotLightMap.value=$.state.spotLightMap,Le.pointShadowMatrix.value=$.state.pointShadowMatrix),te.numLightProbeGrids=li(y.state.lightProbeGridArray),te.currentProgram=at,te.uniformsList=null,at}function ci(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=_o.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function ui(R,B){let X=ye.get(R);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function hi(R){let B=ye.get(R);return B.__readFormat===R.format&&B.__readType===R.type||(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=fe.textureFormatReadable(R.format),B.__typeReadable=fe.textureTypeReadable(R.type)),B}Ai.setAnimationLoop(function(R){Pt&&Pt(R)}),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(R){Pt=R,me.setAnimationLoop(R),R===null?Ai.stop():Ai.start()},me.addEventListener("sessionstart",Qt),me.addEventListener("sessionend",dn),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0)return void Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(k===!0)return;N!==null&&N.renderStart(R,B);let X=me.enabled===!0&&me.isPresenting===!0,te=O!==null&&(H===null||X)&&O.begin(C,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),me.enabled!==!0||me.isPresenting!==!0||O!==null&&O.isCompositing()!==!1||(me.cameraAutoUpdate===!0&&me.updateCamera(B),B=me.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,B,H),y=wt.get(R,P.length),y.init(B),y.state.textureUnits=we.getTextureUnits(),P.push(y),j.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?w.setFromArrayCamera(B):Q.setFromProjectionMatrix(j,Nd,B.reversedDepth),L=this.localClippingEnabled,E=xt.init(this.clippingPlanes,L),M=pt.get(R,S.length),M.init(),S.push(M),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let ve=C.xr.getDepthSensingMesh();ve!==null&&Ri(ve,B,-1/0,C.sortObjects)}Ri(R,B,0,C.sortObjects),M.finish(),N!==null&&N.updateLights(y.state.lightsArray),C.sortObjects===!0&&M.sort(De,Ne),D=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,D&&Be.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),E===!0&&xt.beginShadows();let $=y.state.shadowsArray;if(Re.render($,R,B),E===!0&&xt.endShadows(),(te&&O.hasRenderPass())===!1){let ve=M.opaque,Se=M.transmissive;if(y.setupLights(),B.isArrayCamera){let Te=B.cameras;if(Se.length>0)for(let Ce=0,ke=Te.length;Ce<ke;Ce++)$i(ve,Se,R,Te[Ce]);D&&Be.render(R);for(let Ce=0,ke=Te.length;Ce<ke;Ce++){let rt=Te[Ce];kn(M,R,rt,rt.viewport)}}else Se.length>0&&$i(ve,Se,R,B),D&&Be.render(R),kn(M,R,B)}H!==null&&z===0&&(we.updateMultisampleRenderTarget(H),we.updateRenderTargetMipmap(H)),te&&O.end(C),R.isScene===!0&&R.onAfterRender(C,R,B),Vt.resetDefaultState(),re=-1,le=null,P.pop(),P.length>0?(y=P[P.length-1],we.setTextureUnits(y.state.textureUnits),E===!0&&xt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,S.pop(),M=S.length>0?S[S.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,B,X){let te=ye.get(R);te.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ye.get(R.texture).__webglTexture=B,ye.get(R.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:X,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let X=ye.get(R);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,X=0){H=R,V=B,z=X;let te=null,$=!1,ve=!1;if(R){let Se=ye.get(R);if(Se.__useDefaultFramebuffer!==void 0)return ae.bindFramebuffer(T.FRAMEBUFFER,Se.__webglFramebuffer),Me.copy(R.viewport),K.copy(R.scissor),oe=R.scissorTest,ae.viewport(Me),ae.scissor(K),ae.setScissorTest(oe),void(re=-1);if(Se.__webglFramebuffer===void 0)we.setupRenderTarget(R);else if(Se.__hasExternalTextures)we.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ke=R.depthTexture;if(Se.__boundDepthTexture!==ke){if(ke!==null&&ye.has(ke)&&(R.width!==ke.image.width||R.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ve=!0);let Ce=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(te=Array.isArray(Ce[B])?Ce[B][X]:Ce[B],$=!0):te=R.samples>0&&we.useMultisampledRTT(R)===!1?ye.get(R).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[X]:Ce,Me.copy(R.viewport),K.copy(R.scissor),oe=R.scissorTest}else Me.copy(ne).multiplyScalar(Ee).floor(),K.copy(ce).multiplyScalar(Ee).floor(),oe=I;if(X!==0&&(te=U),ae.bindFramebuffer(T.FRAMEBUFFER,te)&&ae.drawBuffers(R,te),ae.viewport(Me),ae.scissor(K),ae.setScissorTest(oe),$){let Se=ye.get(R.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,X)}else if(ve){let Se=B;for(let Te=0;Te<R.textures.length;Te++){let Ce=ye.get(R.textures[Te]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Te,Ce.__webglTexture,X,Se)}}else if(R!==null&&X!==0){let Se=ye.get(R.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Se.__webglTexture,X)}re=-1},this.readRenderTargetPixels=function(R,B,X,te,$,ve,Se,Te=0){if(!R||!R.isWebGLRenderTarget)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ae.bindFramebuffer(T.FRAMEBUFFER,Ce);try{let ke=R.textures[Te],rt=ke.format,at=ke.type;R.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Te);let Le=hi(ke);if(Le.__formatReadable===!1)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");B>=0&&B<=R.width-te&&X>=0&&X<=R.height-$&&T.readPixels(B,X,te,$,yt.convert(rt),yt.convert(at),ve)}finally{let ke=H!==null?ye.get(H).__webglFramebuffer:null;ae.bindFramebuffer(T.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,B,X,te,$,ve,Se,Te=0){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){if(B>=0&&B<=R.width-te&&X>=0&&X<=R.height-$){ae.bindFramebuffer(T.FRAMEBUFFER,Ce);let ke=R.textures[Te],rt=ke.format,at=ke.type;R.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Te);let Le=hi(ke);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,nt),T.bufferData(T.PIXEL_PACK_BUFFER,ve.byteLength,T.STREAM_READ),T.readPixels(B,X,te,$,yt.convert(rt),yt.convert(at),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let Kt=H!==null?ye.get(H).__webglFramebuffer:null;ae.bindFramebuffer(T.FRAMEBUFFER,Kt);let Lt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await mg(T,Lt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,nt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ve),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(nt),T.deleteSync(Lt),ve}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,X=0){let te=Math.pow(2,-X),$=Math.floor(R.image.width*te),ve=Math.floor(R.image.height*te),Se=B!==null?B.x:0,Te=B!==null?B.y:0;we.setTexture2D(R,0),T.copyTexSubImage2D(T.TEXTURE_2D,X,0,0,Se,Te,$,ve),ae.unbindTexture()},this.copyTextureToTexture=function(R,B,X=null,te=null,$=0,ve=0){let Se,Te,Ce,ke,rt,at,Le,nt,Kt,Lt=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(X!==null)Se=X.max.x-X.min.x,Te=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,ke=X.min.x,rt=X.min.y,at=X.isBox3?X.min.z:0;else{let Pi=Math.pow(2,-$);Se=Math.floor(Lt.width*Pi),Te=Math.floor(Lt.height*Pi),Ce=R.isDataArrayTexture?Lt.depth:R.isData3DTexture?Math.floor(Lt.depth*Pi):1,ke=0,rt=0,at=0}te!==null?(Le=te.x,nt=te.y,Kt=te.z):(Le=0,nt=0,Kt=0);let It=yt.convert(B.format),it=yt.convert(B.type),Rt;B.isData3DTexture?(we.setTexture3D(B,0),Rt=T.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(we.setTexture2DArray(B,0),Rt=T.TEXTURE_2D_ARRAY):(we.setTexture2D(B,0),Rt=T.TEXTURE_2D),ae.activeTexture(T.TEXTURE0),ae.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,B.flipY),ae.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ae.pixelStorei(T.UNPACK_ALIGNMENT,B.unpackAlignment);let en=ae.getParameter(T.UNPACK_ROW_LENGTH),qe=ae.getParameter(T.UNPACK_IMAGE_HEIGHT),Ke=ae.getParameter(T.UNPACK_SKIP_PIXELS),di=ae.getParameter(T.UNPACK_SKIP_ROWS),Ou=ae.getParameter(T.UNPACK_SKIP_IMAGES);ae.pixelStorei(T.UNPACK_ROW_LENGTH,Lt.width),ae.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Lt.height),ae.pixelStorei(T.UNPACK_SKIP_PIXELS,ke),ae.pixelStorei(T.UNPACK_SKIP_ROWS,rt),ae.pixelStorei(T.UNPACK_SKIP_IMAGES,at);let zo=R.isDataArrayTexture||R.isData3DTexture,Bo=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Pi=ye.get(R),Ra=ye.get(B),Zi=ye.get(Pi.__renderTarget),Fu=ye.get(Ra.__renderTarget);ae.bindFramebuffer(T.READ_FRAMEBUFFER,Zi.__webglFramebuffer),ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,Fu.__webglFramebuffer);for(let Ca=0;Ca<Ce;Ca++)zo&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.get(R).__webglTexture,$,at+Ca),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.get(B).__webglTexture,ve,Kt+Ca)),T.blitFramebuffer(ke,rt,ke+Se,rt+Te,Le,nt,Le+Se,nt+Te,T.DEPTH_BUFFER_BIT,T.NEAREST);ae.bindFramebuffer(T.READ_FRAMEBUFFER,null),ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||ye.has(R)){let Pi=ye.get(R),Ra=ye.get(B);ae.bindFramebuffer(T.READ_FRAMEBUFFER,G),ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,q);for(let Zi=0;Zi<Ce;Zi++)zo?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Pi.__webglTexture,$,at+Zi):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Pi.__webglTexture,$),Bo?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ra.__webglTexture,ve,Kt+Zi):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ra.__webglTexture,ve),$!==0?T.blitFramebuffer(ke,rt,ke+Se,rt+Te,Le,nt,Le+Se,nt+Te,T.COLOR_BUFFER_BIT,T.NEAREST):Bo?T.copyTexSubImage3D(Rt,ve,Le,nt,Kt+Zi,ke,rt,Se,Te):T.copyTexSubImage2D(Rt,ve,Le,nt,ke,rt,Se,Te);ae.bindFramebuffer(T.READ_FRAMEBUFFER,null),ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Bo?R.isDataTexture||R.isData3DTexture?T.texSubImage3D(Rt,ve,Le,nt,Kt,Se,Te,Ce,It,it,Lt.data):B.isCompressedArrayTexture?T.compressedTexSubImage3D(Rt,ve,Le,nt,Kt,Se,Te,Ce,It,Lt.data):T.texSubImage3D(Rt,ve,Le,nt,Kt,Se,Te,Ce,It,it,Lt):R.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ve,Le,nt,Se,Te,It,it,Lt.data):R.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ve,Le,nt,Lt.width,Lt.height,It,Lt.data):T.texSubImage2D(T.TEXTURE_2D,ve,Le,nt,Se,Te,It,it,Lt);ae.pixelStorei(T.UNPACK_ROW_LENGTH,en),ae.pixelStorei(T.UNPACK_IMAGE_HEIGHT,qe),ae.pixelStorei(T.UNPACK_SKIP_PIXELS,Ke),ae.pixelStorei(T.UNPACK_SKIP_ROWS,di),ae.pixelStorei(T.UNPACK_SKIP_IMAGES,Ou),ve===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&T.generateMipmap(Rt),ae.unbindTexture()},this.initRenderTarget=function(R){ye.get(R).__webglFramebuffer===void 0&&we.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?we.setTextureCube(R,0):R.isData3DTexture?we.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?we.setTexture2DArray(R,0):we.setTexture2D(R,0),ae.unbindTexture()},this.resetState=function(){V=0,z=0,H=null,ae.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};function rp(i,e){if(e===Ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vo||e===ks){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let s=0;s<o.count;s++)a.push(s);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===vo)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Qg(i){let e=new Map,t=new Map,n=i.clone();return e0(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,o=e.get(r),s=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=s.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function e0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)e0(i.children[n],e.children[n],t)}var nu=class extends Ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new iu(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new iu(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tp(t)})}load(e,t,n,r){let a=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gr.extractUrlBase(e);o=gr.resolveURL(c,this.path)}else o=gr.extractUrlBase(e);this.manager.itemStart(e);let s=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new oo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,o,function(u){t(u),a.manager.itemEnd(e)},s)}catch(u){s(u)}},n,s)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,o={},s={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===a0){try{o[et.KHR_BINARY_GLTF]=new wp(e)}catch(h){r&&r(h);return}a=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[h.name]=h,o[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],m=a.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:o[h]=new cp;break;case et.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ap(a,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[h]=new Rp;break;case et.KHR_MESH_QUANTIZATION:o[h]=new Cp;break;default:m.indexOf(h)>=0&&s[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(s),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function PS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ot(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lp=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Ie(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Rn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ps(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Cs(u),c.distance=h;break;case"spot":c=new Rs(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(l){return n._getNodeRef(t.cache,s,l)})}},cp=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return gn}extendParams(e,t,n){let r=[];e.color=new Ie(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let o=a.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Rn),e.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,Xn))}return Promise.all(r)}},up=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},hp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},dp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},pp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},mp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},fp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],Rn),Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],Rn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xn)),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,o)}},Sp=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let o=a.extensions[t],s=r.images[o.source],l=n.textureLoader;if(s.uri){let c=n.options.manager.getHandler(s.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ep=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let o=a.extensions[t],s=r.images[o.source],l=n.textureLoader;if(s.uri){let c=n.options.manager.getHandler(s.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},iu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,m=new Uint8Array(s,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,m,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,m,r.mode,r.filter),p})})}else return null}},Tp=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,s=[],l={};for(let c in o)s.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return s.length<1?null:(s.push(this.parser.createNodeMesh(e)),Promise.all(s).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],m=c[0].count,p=[];for(let d of h){let b=new ze,g=new A,f=new jt,v=new A(1,1,1),_=new cs(d.geometry,d.material,m);for(let M=0;M<m;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,b.compose(g,f,v));let x=null;for(let M in l)if(M==="_COLOR_0"){let y=l[M];_.instanceColor=new hr(y.array,y.itemSize,y.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let S=_.geometry;x=new ft,x.name=S.name;for(let P in S.attributes)x.setAttribute(P,S.attributes[P]);for(let P in S.morphAttributes)x.morphAttributes[P]=S.morphAttributes[P];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let P of S.groups)x.addGroup(P.start,P.count,P.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),_.geometry=x}let y=l[M];x.setAttribute(M,new hr(y.array,y.itemSize,y.normalized))}Nt.prototype.copy.call(_,d),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},a0="glTF",Ws=12,t0={JSON:1313821514,BIN:5130562},wp=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ws),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==a0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ws,a=new DataView(e,Ws),o=0;for(;o<r;){let s=a.getUint32(o,!0);o+=4;let l=a.getUint32(o,!0);if(o+=4,l===t0.JSON){let c=new Uint8Array(e,Ws+o,s);this.content=n.decode(c)}else if(l===t0.BIN){let c=Ws+o;this.body=e.slice(c,c+s)}o+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ap=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,s={},l={},c={};for(let u in o){let h=Lp[u]||u.toLowerCase();s[h]=o[u]}for(let u in e.attributes){let h=Lp[u]||u.toLowerCase();if(o[u]!==void 0){let m=n.accessors[e.attributes[u]],p=Mo[m.componentType];c[h]=p.name,l[h]=m.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,m){r.decodeDracoFile(u,function(p){for(let d in p.attributes){let b=p.attributes[d],g=l[d];g!==void 0&&(b.normalized=g)}h(p)},s,c,Rn,m)})})}},Rp=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Cp=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},ru=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[a+o];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=s*2,c=s*3,u=r-t,h=(n-t)/u,m=h*h,p=m*h,d=e*c,b=d-c,g=-2*p+3*m,f=p-m,v=1-g,_=f-m+h;for(let x=0;x!==s;x++){let M=o[b+x+s],y=o[b+x+l]*u,S=o[d+x+s],P=o[d+x]*u;a[x]=v*M+_*y+g*S+f*P}return a}},LS=new jt,Pp=class extends ru{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return LS.fromArray(a).normalize().toArray(a),a}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n0={9728:xi,9729:ln,9984:Gc,9985:go,9986:ma,9987:yi},i0={33071:fo,33648:kc,10497:mo},ap={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},kr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},IS={CUBICSPLINE:void 0,LINEAR:Yc,STEP:wd},op={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function DS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ha({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_i})),i.DefaultMaterial}function _a(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function NS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let o=[],s=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let m=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(m)}if(r){let m=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;s.push(m)}if(a){let m=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(m)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],m=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=m),i.morphTargetsRelative=!0,i})}function OS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function FS(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sp(t.attributes):e=i.indices+":"+sp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+sp(i.targets[n]);return e}function sp(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ip(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function US(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zS=new ze,Dp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new PS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let s=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(s)===!0;let l=s.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=s.indexOf("Firefox")>-1,o=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&o<98?(this.textureLoader=new As(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ls(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let s={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return _a(a,s,r),ji(s,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(s)})).then(function(){for(let l of s.scenes)l.updateMatrixWorld();e(s)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let o=t[r].joints;for(let s=0,l=o.length;s<l;s++)e[o[s]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(o,s)=>{let l=this.associations.get(o);l!=null&&this.associations.set(s,l);for(let[c,u]of o.children.entries())a(u,s.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,o){n.load(gr.resolveURL(t.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=ap[r.type],s=Mo[r.componentType],l=r.normalized===!0,c=new s(r.count*o);return Promise.resolve(new Zt(c,o,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){let s=o[0],l=ap[r.type],c=Mo[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,m=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,b,g;if(p&&p!==h){let f=Math.floor(m/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,_=t.cache.get(v);_||(b=new c(s,f*p,r.count*p/u),_=new Ka(b,p/u),t.cache.add(v,_)),g=new Ja(_,l,m%p/u,d)}else s===null?b=new c(r.count*l):b=new c(s,m,r.count*l),g=new Zt(b,l,d);if(r.sparse!==void 0){let f=ap.SCALAR,v=Mo[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new v(o[1],_,r.sparse.count*f),y=new c(o[2],x,r.sparse.count*l);s!==null&&(g=new Zt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,P=M.length;S<P;S++){let O=M[S];if(g.setX(O,y[S*l]),l>=2&&g.setY(O,y[S*l+1]),l>=3&&g.setZ(O,y[S*l+2]),l>=4&&g.setW(O,y[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,o=t.images[a],s=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(s=l)}return this.loadTextureImage(e,a,s)}loadTextureImage(e,t,n){let r=this,a=this.json,o=a.textures[e],s=a.images[t],l=(s.uri||s.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||s.name||"",u.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(u.name=s.uri);let m=(a.samplers||{})[o.sampler]||{};return u.magFilter=n0[m.magFilter]||ln,u.minFilter=n0[m.minFilter]||yi,u.wrapS=i0[m.wrapS]||mo,u.wrapT=i0[m.wrapT]||mo,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==xi&&u.minFilter!==ln,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let o=r.images[e],s=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(m){return new Promise(function(p,d){t.parse(m,p,d)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(m){c=!0;let p=new Blob([m],{type:o.mimeType});return l=s.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(m){return new Promise(function(p,d){let b=p;t.isImageBitmapLoader===!0&&(b=function(g){let f=new $t(g);f.needsUpdate=!0,p(f)}),t.load(gr.resolveURL(m,a.path),b,void 0,d)})})}let h=u.then(function(m){return c===!0&&s.revokeObjectURL(l),ji(m,o),m.userData.mimeType=o.mimeType||US(o.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),m});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),a.extensions[et.KHR_TEXTURE_TRANSFORM]){let s=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(s){let l=a.associations.get(o);o=a.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,s),a.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let s="PointsMaterial:"+n.uuid,l=this.cache.get(s);l||(l=new Qa,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(s,l)),n=l}else if(e.isLine){let s="LineBasicMaterial:"+n.uuid,l=this.cache.get(s);l||(l=new Ir,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(s,l)),n=l}if(r||a||o){let s="ClonedMaterial:"+n.uuid+":";r&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),o&&(s+="flat-shading:");let l=this.cache.get(s);l||(l=n.clone(),a&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(s,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ha}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],o,s={},l=a.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let h=r[et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(s,a,t))}else{let h=a.pbrMetallicRoughness||{};if(s.color=new Ie(1,1,1),s.opacity=1,Array.isArray(h.baseColorFactor)){let m=h.baseColorFactor;s.color.setRGB(m[0],m[1],m[2],Rn),s.opacity=m[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(s,"map",h.baseColorTexture,Xn)),s.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,s.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(s,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(s,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,s)})))}a.doubleSided===!0&&(s.side=sn);let u=a.alphaMode||op.OPAQUE;if(u===op.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===op.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==gn&&(c.push(t.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new ie(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;s.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&o!==gn&&(c.push(t.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==gn){let h=a.emissiveFactor;s.emissive=new Ie().setRGB(h[0],h[1],h[2],Rn)}return a.emissiveTexture!==void 0&&o!==gn&&c.push(t.assignTexture(s,"emissiveMap",a.emissiveTexture,Xn)),Promise.all(c).then(function(){let h=new o(s);return a.name&&(h.name=a.name),ji(h,a),t.associations.set(h,{materials:e}),a.extensions&&_a(r,h,a),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(s){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(l){return r0(l,s,t)})}let o=[];for(let s=0,l=e.length;s<l;s++){let c=e[s],u=FS(c),h=r[u];if(h)o.push(h.promise);else{let m;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?m=a(c):m=r0(new ft,c,t),c.mode===Kn.TRIANGLE_STRIP?m=m.then(p=>rp(p,ks)):c.mode===Kn.TRIANGLE_FAN&&(m=m.then(p=>rp(p,vo))),r[u]={primitive:c,promise:m},o.push(m)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],o=a.primitives,s=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?DS(this.cache):this.getDependency("material",o[l].material);s.push(u)}return s.push(t.loadGeometries(o)),Promise.all(s).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,d=u.length;p<d;p++){let b=u[p],g=o[p],f,v=c[p];if(g.mode===Kn.TRIANGLES||g.mode===Kn.TRIANGLE_STRIP||g.mode===Kn.TRIANGLE_FAN||g.mode===void 0){let _=a.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=_&&x?new ss(b,v):new dt(b,v),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(g.mode===Kn.LINES)f=new la(b,v);else if(g.mode===Kn.LINE_STRIP)f=new sa(b,v);else if(g.mode===Kn.LINE_LOOP)f=new hs(b,v);else if(g.mode===Kn.POINTS)f=new ds(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&OS(f,a),f.name=t.createUniqueName(a.name||"mesh_"+e),ji(f,a),g.extensions&&_a(r,f,g),t.assignFinalMaterial(f),h.push(f)}for(let p=0,d=h.length;p<d;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return a.extensions&&_a(r,h[0],a),h[0];let m=new mn;a.extensions&&_a(r,m,a),t.associations.set(m,{meshes:e});for(let p=0,d=h.length;p<d;p++)m.add(h[p]);return m})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Yn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new da(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),o=r,s=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){s.push(h);let m=new ze;a!==null&&m.fromArray(a.array,c*16),l.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ls(s,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,o=[],s=[],l=[],c=[],u=[];for(let h=0,m=r.channels.length;h<m;h++){let p=r.channels[h],d=r.samplers[p.sampler],b=p.target,g=b.node,f=r.parameters!==void 0?r.parameters[d.input]:d.input,v=r.parameters!==void 0?r.parameters[d.output]:d.output;b.node!==void 0&&(o.push(this.getDependency("node",g)),s.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",v)),c.push(d),u.push(b))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let m=h[0],p=h[1],d=h[2],b=h[3],g=h[4],f=[];for(let _=0,x=m.length;_<x;_++){let M=m[_],y=p[_],S=d[_],P=b[_],O=g[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let C=n._createAnimationTracks(M,y,S,P,O);if(C)for(let k=0;k<C.length;k++)f.push(C[k])}let v=new ao(a,void 0,f);return ji(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let o=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(s){if(s.isMesh)for(let l=0,c=r.weights.length;l<c;l++)s.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),o=[],s=r.children||[];for(let c=0,u=s.length;c<u;c++)o.push(n.getDependency("node",s[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],m=c[2];m!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(m,zS)});for(let p=0,d=h.length;p<d;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,d=h[0];u.pivot=new A().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],o=a.name?r.createUniqueName(a.name):"",s=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&s.push(l),a.camera!==void 0&&s.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){s.push(c)}),this.nodeCache[e]=Promise.all(s).then(function(c){let u;if(a.isBone===!0?u=new $a:c.length>1?u=new mn:c.length===1?u=c[0]:u=new Nt,u!==c[0])for(let h=0,m=c.length;h<m;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=o),ji(u,a),a.extensions&&_a(n,u,a),a.matrix!==void 0){let h=new ze;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new mn;n.name&&(a.name=r.createUniqueName(n.name)),ji(a,n),n.extensions&&_a(t,a,n);let o=n.nodes||[],s=[];for(let l=0,c=o.length;l<c;l++)s.push(r.getDependency("node",o[l]));return Promise.all(s).then(function(l){for(let u=0,h=l.length;u<h;u++){let m=l[u];m.parent!==null?a.add(Qg(m)):a.add(m)}let c=u=>{let h=new Map;for(let[m,p]of r.associations)(m instanceof An||m instanceof $t)&&h.set(m,p);return u.traverse(m=>{let p=r.associations.get(m);p!=null&&h.set(m,p)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let o=[],s=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}kr[a.path]===kr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(s);let u;switch(kr[a.path]){case kr.weights:u=mr;break;case kr.rotation:u=Fi;break;case kr.translation:case kr.scale:u=fr;break;default:n.itemSize===1?u=mr:u=fr;break}let h=r.interpolation!==void 0?IS[r.interpolation]:Yc,m=this._getArrayFromAccessor(n);for(let p=0,d=l.length;p<d;p++){let b=new u(l[p]+"."+kr[a.path],t.array,m,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),o.push(b)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ip(t.constructor),r=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Fi?Pp:ru;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function BS(i,e,t){let n=e.attributes,r=new ht;if(n.POSITION!==void 0){let s=t.json.accessors[n.POSITION],l=s.min,c=s.max;if(l!==void 0&&c!==void 0){if(r.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),s.normalized){let u=Ip(Mo[s.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let s=new A,l=new A;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let m=t.json.accessors[h.POSITION],p=m.min,d=m.max;if(p!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),m.normalized){let b=Ip(Mo[m.componentType]);l.multiplyScalar(b)}s.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}i.boundingBox=r;let o=new fn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function r0(i,e,t){let n=e.attributes,r=[];function a(o,s){return t.getDependency("accessor",o).then(function(l){i.setAttribute(s,l)})}for(let o in n){let s=Lp[o]||o.toLowerCase();s in i.attributes||r.push(a(n[o],s))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(s){i.setIndex(s)});r.push(o)}return Qe.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),ji(i,e),BS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?NS(i,e.targets,t):i})}var o0={type:"change"},Op={type:"start"},l0={type:"end"},au=new Ni,s0=new an,kS=Math.cos(70*Yn.DEG2RAD),Yt=new A,Cn=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Np=1e-6,ou=class extends Is{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Or.ROTATE,MIDDLE:Or.DOLLY,RIGHT:Or.PAN},this.touches={ONE:Fr.ROTATE,TWO:Fr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new jt,this._lastTargetPosition=new A,this._quat=new jt().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nr,this._sphericalDelta=new Nr,this._scale=1,this._panOffset=new A,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new A,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jS.bind(this),this._onPointerDown=GS.bind(this),this._onPointerUp=HS.bind(this),this._onContextMenu=JS.bind(this),this._onMouseWheel=qS.bind(this),this._onKeyDown=XS.bind(this),this._onTouchStart=YS.bind(this),this._onTouchMove=KS.bind(this),this._onMouseDown=VS.bind(this),this._onMouseMove=WS.bind(this),this._interceptControlDown=$S.bind(this),this._interceptControlUp=ZS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=st.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(o0),this.update(),this.state=st.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),r<-Math.PI?r+=Cn:r>Math.PI&&(r-=Cn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let s=Yt.length();o=this._clampDistance(s*this._scale);let l=s-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let s=new A(this._mouse.x,this._mouse.y,0);s.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(s),this.object.updateMatrixWorld(),o=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(au.origin.copy(this.object.position),au.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(au.direction))<kS?this.object.lookAt(this.target):(s0.setFromNormalAndCoplanarPoint(this.object.up,this.target),au.intersectPlane(s0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Np||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Np||this._lastTargetPosition.distanceToSquared(this.target)>Np?(this.dispatchEvent(o0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Yt.copy(r).sub(this.target);let a=Yt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,o=n.width,s=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(a/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,s=(e.pageY+t.y)*.5;this._updateZoomParameters(o,s)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function GS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function jS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function HS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(l0),this.state=st.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function VS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Or.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=st.DOLLY;break;case Or.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}break;case Or.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Op)}function WS(i){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function qS(i){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(i.preventDefault(),this.dispatchEvent(Op),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(l0))}function XS(i){this.enabled!==!1&&this._handleKeyDown(i)}function YS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fr.ROTATE:if(this.enableRotate===!1){this.state=st.NONE;break}this._handleTouchStartRotate(i),this.state=st.TOUCH_ROTATE;break;case Fr.PAN:if(this.enablePan===!1){this.state=st.NONE;break}this._handleTouchStartPan(i),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case Fr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=st.TOUCH_DOLLY_PAN;break;case Fr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Op)}function KS(i){switch(this._trackPointer(i),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=st.NONE}}function JS(i){this.enabled!==!1&&i.preventDefault()}function $S(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ZS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var c0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?s(e):s(i),a,o=WebAssembly.instantiate(r,{}).then(function(f){a=f.instance,a.exports.__wasm_call_ctors()});function s(f){for(var v=new Uint8Array(f.length),_=0;_<f.length;++_){var x=f.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<f.length;++_)v[M++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,M)}function l(f,v,_,x,M,y,S){var P=f.exports.sbrk,O=x+3&-4,C=P(O*M),k=P(y.length),N=new Uint8Array(f.exports.memory.buffer);N.set(y,k);var U=v(C,x,M,k,y.length);if(U==0&&S&&S(C,O,M),_.set(N.subarray(C,C+x*M)),P(C-P(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],m=0;function p(f){var v={object:new Worker(f),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function d(f){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),M=h.length;M<f;++M)h[M]=p(x);for(var M=f;M<h.length;++M)h[M].object.postMessage({});h.length=f,URL.revokeObjectURL(x)}function b(f,v,_,x,M){for(var y=h[0],S=1;S<h.length;++S)h[S].pending<y.pending&&(y=h[S]);return new Promise(function(P,O){var C=new Uint8Array(_),k=++m;y.pending+=f,y.requests[k]={resolve:P,reject:O},y.object.postMessage({id:k,count:f,size:v,source:C,mode:x,filter:M},[C.buffer])})}function g(f){var v=f.data;self.ready.then(function(_){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:o,supported:!0,useWorkers:function(f){d(f)},decodeVertexBuffer:function(f,v,_,x,M){l(a,a.exports.meshopt_decodeVertexBuffer,f,v,_,x,a.exports[c[M]])},decodeIndexBuffer:function(f,v,_,x){l(a,a.exports.meshopt_decodeIndexBuffer,f,v,_,x)},decodeIndexSequence:function(f,v,_,x){l(a,a.exports.meshopt_decodeIndexSequence,f,v,_,x)},decodeGltfBuffer:function(f,v,_,x,M,y){l(a,a.exports[u[M]],f,v,_,x,a.exports[c[y]])},decodeGltfBufferAsync:function(f,v,_,x,M){return h.length>0?b(f,v,_,u[x],c[M]):o.then(function(){var y=new Uint8Array(f*v);return l(a,a.exports[u[x]],y,f,v,_,a.exports[c[M]]),y})}}})();var u0=`
varying vec3 vN; varying vec3 vV;
#ifdef GRANO
varying vec3 vP;
#endif
#ifdef JUNTO
attribute vec3 aColor; attribute vec4 aSombra; attribute vec4 aPar;
varying vec3 vColor; varying vec3 vSombra; varying vec4 vPar;
#endif
#ifdef TLA
varying vec3 vMV;
#ifdef VIDRIO
uniform vec3 uCentro; varying vec3 vObj;
#endif
#ifdef JUNTO
attribute vec4 aMas; varying vec4 vMas;
#endif
#include <morphtarget_pars_vertex>
#endif
void main() {
  #ifdef JUNTO
  vColor = aColor; vSombra = aSombra.xyz; vPar = vec4(aPar.x * 2.0, aSombra.w, aPar.y, aPar.z);   // luz, metal, gris, papel
  #ifdef TLA
  vMas = aMas;
  #endif
  #endif
  #ifdef GRANO
  vP = position * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
  #endif
  vec3 transformed = vec3(position), objectNormal = vec3(normal);
  #ifdef TLA
  #include <morphtarget_vertex>
  #include <morphnormal_vertex>
  #endif
  vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
  vN = normalize(normalMatrix * objectNormal);
  vV = normalize(-mv.xyz);
  #ifdef TLA
  #ifdef VIDRIO
  vObj = (modelMatrix * vec4(transformed, 1.0)).xyz - uCentro;
  #endif
  vMV = mv.xyz;                     // Tlahcuilo: las formas que cambian (el iris que se cierra) usan los morph del modelo
  #endif
  gl_Position = projectionMatrix * mv;
}`,h0=`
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
#ifdef TLA
// Tlahcuilo: bandas (juego + 1) / 8, moleteado, parejo y temblor / 0.25 de cada pieza; la tabla de bandas es de todos
varying vec3 vMV;
uniform float uBPos[32]; uniform float uBGris[32]; uniform float uBN[4]; uniform vec2 uVela;
#ifdef VIDRIO
uniform vec3 uVidrio; uniform float uVeloLienzo; varying vec3 vObj;      // capa de su tono (opacidad² × 0.6), fuerza del reflejo del sol, pasada (0 tiñe, 1 brilla)
#endif
#ifdef JUNTO
varying vec4 vMas;
#define MAS vMas
#else
uniform vec4 uMas;
#define MAS uMas
#endif
#endif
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
  #ifdef TLA
  // cambio de nivel sin parpadeo: durante 300 ms el nivel que sale y el que entra se reparten los pixeles con una trama
  float trama = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (uVela.y > 0.0 ? trama >= uVela.x : trama < uVela.x) discard;
  #endif
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  #ifdef TLA
  #ifdef FACETADO
  if (MAS.y > 0.5) {                // moleteado: cada cara con su normal (el modelo comparte vértices para no pesar)
    n = normalize(cross(dFdx(vMV), dFdy(vMV))); if (dot(n, v) < 0.0) n = -n;
  }
  #endif
  #endif
  float l = dot(n, uSol) * 0.5 + 0.5;
  #ifdef GRANO
  if (uMetal < 0.5) {               // orilla de pincel: la luz tiembla antes del escalón (dos tamaños de mancha)
    float tiembla = ruido(vP * 55.0) * 0.65 + ruido(vP * 140.0) * 0.35 - 0.5;
    #ifdef TLA
    l += tiembla * MAS.w * 0.25;    // cv_temblor del modelo (papel limpio: orilla casi quieta)
    #else
    l += tiembla * (0.06 + 0.16 * PAPEL);
    #endif
  }
  #endif
  vec3 c;
  #ifdef BANDAS
  int juego = int(MAS.x * 8.0 + 0.5) - 1;
  #else
  const int juego = -1;
  #endif
  if (uMetal > 0.5 && juego >= 0) {
    #ifdef BANDAS
    // cromo ilustrado: escalones duros según la altura del reflejo en el mundo (t = 0 mira al piso, 1 al cielo), en el
    // gris de cada parada y teñidos con el color de la pieza. Las bandas siguen solas el torneado. Sin punto de sol.
    // «arriba» del mundo visto desde la cámara: la COLUMNA de la matriz de vista. Antes se tomaba la fila, que solo
    // coincide con la cámara horizontal: con la cámara inclinada las bandas se volvían anillos tipo diana que tapaban
    // los grabados («4×», «0.10»). Con cámara ortográfica (la hoja) la vista es el eje de la cámara, como en Blender.
    vec3 arriba = normalize(viewMatrix[1].xyz);
    vec3 vb = isOrthographic ? vec3(0.0, 0.0, 1.0) : v;
    float tb = dot(reflect(-vb, n), arriba) * 0.5 + 0.5, ancho = max(fwidth(tb) * 0.7, 1e-4);
    float g = uBGris[juego * 8];
    for (int i = 1; i < 8; i++) {
      if (float(i) < uBN[juego]) g = mix(g, uBGris[juego * 8 + i], smoothstep(-ancho, ancho, tb - uBPos[juego * 8 + i]));
    }
    c = g * uColor / max(max(uColor.r, uColor.g), max(uColor.b, 1e-3));
    #endif
  } else if (uMetal > 0.5) {        // metal pintado: casi sin medio tono, brillo blanco dibujado y banda oscura
    float g = uGris;
    vec3 s = vec3(g * 0.30, g * 0.32, g * 0.44), m = vec3(g, g, g * 1.04), h = min(vec3(1.0), vec3(g * 1.6, g * 1.6, g * 1.58));
    c = mix(mix(s, m, smoothstep(0.36, 0.40, l)), h, smoothstep(0.74, 0.78, l));
    #ifndef TLA
    // brillo dibujado: punto blanco con anillo oscuro. Con Tlahcuilo no va: sobre el cromo grande del deluxe se leía como
    // óvalos de tinta que no eran contorno ni grabado (revisión del 21 dic); ahí el cromo lo pintan las bandas del modelo.
    float e = max(dot(reflect(-uSol, n), v), 0.0);
    float alto = smoothstep(0.955, 0.965, e), cerca = smoothstep(0.86, 0.875, e);
    c = mix(c, vec3(0.008, 0.008, 0.014), cerca * (1.0 - alto));
    c = mix(c, vec3(1.0), alto);
    #endif
  } else {                          // toon: sombra de color (más azul), luz cálida
    vec3 s = uColor * uSombra;
    vec3 h = min(uColor * uLuz * vec3(1.03, 1.0, 0.93), vec3(1.0));
    #ifdef TLA
    if (MAS.z > 0.5) { s = uColor * 0.62; h = min(uColor * 1.05, vec3(1.0)); }   // cv_parejo: el mismo tono en luz y sombra
    #endif
    #ifdef GRANO
    c = mix(mix(s, uColor, smoothstep(0.24, 0.33, l)), h, smoothstep(0.61, 0.70, l));     // escalón más suave: pincel, no regla
    #else
    c = mix(mix(s, uColor, smoothstep(0.26, 0.31, l)), h, smoothstep(0.63, 0.68, l));
    #endif
  }
  #ifdef GRANO
  if (PAPEL > 0.0) {               // papel: manchas grandes y suaves + grano fino (se apaga de lejos para que no chispee)
    float fino = clamp(1.6 - length(fwidth(vP)) * 1400.0, 0.0, 1.0);
    #ifdef TLA
    c *= 1.0 + (ruido(vP * 1400.0) - 0.5) * 0.2 * fino * PAPEL;      // papel limpio: solo grano fino, sin manchas grandes
    #else
    float manchas = ruido(vP * 18.0) * 0.6 + ruido(vP * 45.0) * 0.4 - 0.5;
    c *= 1.0 + ((manchas - 0.08) * 0.5 + (ruido(vP * 1400.0) - 0.5) * 0.2 * fino) * PAPEL;   // un poco hacia abajo: en lo claro la luz ya topa en blanco
    #endif
  }
  #endif
  float rasante = 1.0 - max(dot(n, v), 0.0);                       // luz de borde del lado del sol
  float borde = smoothstep(0.62, 0.7, rasante) * smoothstep(0.55, 0.65, l) * 0.55;
  #ifdef TLA
  if (MAS.z > 0.5 || juego >= 0) borde = 0.0;                      // ni el anillo parejo ni el cromo en bandas llevan luz de borde
  #endif
  #ifdef TLA
  // sobre lo oscuro la luz de borde cálida es casi toda la luz que hay: el negro de la platina salía café verdoso
  c = mix(c, min(c * 1.25 + vec3(0.08, 0.05, 0.0) * clamp(dot(uColor, vec3(0.299, 0.587, 0.114)) * 5.0, 0.0, 1.0), vec3(1.0)), borde);
  #else
  c = mix(c, min(c * 1.25 + vec3(0.08, 0.05, 0.0), vec3(1.0)), borde);
  #endif
  // atenuado (modo «Conocer»: todo menos la parte elegida): menos saturación y contraste, sin transparencia
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), ATENUAR);
  #ifdef VIDRIO
  // vidrio como en la hoja de Blender (hoja-deluxe.py, vidrio_hoja): lo de atrás pasa teñido con el color del vidrio, una
  // capa leve de su tono y encima solo sus brillos (reflejo del sol, orilla rasante y dos franjas de ventana en las caras
  // de arriba). Son dos pasadas de la misma malla: la primera multiplica lo de atrás, la segunda suma.
  float ev = max(dot(reflect(-uSol, n), v), 0.0);
  float br = max(smoothstep(0.975, 0.99, ev) * uVidrio.y, smoothstep(0.77, 0.83, 1.0 - pow(abs(dot(n, v)), 0.6)) * 0.55);
  float tv = vObj.x * 0.7 - vObj.z;
  float franjas = smoothstep(-0.0043, -0.0037, tv) * (1.0 - smoothstep(0.0012, 0.0018, tv)) + smoothstep(0.0037, 0.0043, tv) * (1.0 - smoothstep(0.0052, 0.0058, tv));
  br = max(br, franjas * smoothstep(0.55, 0.65, dot(n, normalize(viewMatrix[1].xyz))) * 0.45);
  float fv = max(uVidrio.x, br);
  vec3 tinte = mix(uColor, vec3(dot(uColor, vec3(0.299, 0.587, 0.114))), ATENUAR * 0.7);
  vec3 suma = fv * mix(c, vec3(1.0), br);
  // La capa del tono (0.05–0.2) se sumaba como luz: 0.18 de luz sobre algo oscuro se ve como 0.46, y con dos vidrios
  // encima lo que tiene color detrás salía lavado (el aceite del gotero pálido, lo negro bajo la funda gris; 23 dic).
  // Con uVeloLienzo la capa se pesa sobre el color codificado, como una veladura; los brillos quedan como estaban.
  if (uVeloLienzo > 0.5) suma = max(pow(uVidrio.x * pow(max(c, vec3(0.0)), vec3(1.0 / 2.2)), vec3(2.2)), br * mix(c, vec3(1.0), br));
  gl_FragColor = vec4(uVidrio.z < 0.5 ? (1.0 - fv) * tinte : suma, 1.0);
  #else
  gl_FragColor = vec4(c, uOpacidad);
  #ifdef FACETADO
  if (MAS.y > 0.5 && uOpacidad >= 1.0) gl_FragColor.a = 0.98;      // marca para la tinta de pantalla (kit/tinta.js): el moleteado va sin tinta propia
  #endif
  #endif
  #include <colorspace_fragment>
}`,QS=.0034,p0=`
  #ifdef TLA
  grosor = min(grosor, ${QS.toFixed(4)} * 2.0 * (projectionMatrix[2][3] < -0.5 ? -mv.z : 1.0) / projectionMatrix[1][1]);
  #endif`,m0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float grosor = uGrosor;${p0}
  mv.xyz += normalize(normalMatrix * normal) * grosor;
  gl_Position = projectionMatrix * mv;
}`,f0=`
  #ifdef TLA
  float trama = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (uVela.y > 0.0 ? trama >= uVela.x : trama < uVela.x) discard;
  #endif`,g0=`
uniform vec3 uColor;
#ifdef TLA
uniform vec2 uVela;
#endif
void main() {${f0}
  gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`,f2=`
attribute vec3 aColor; attribute float aGrosor; attribute float aRadio;
uniform float uMinRadio;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float grosor = aGrosor;${p0}
  mv.xyz += normalize(normalMatrix * normal) * grosor;
  gl_Position = aRadio < uMinRadio ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,g2=`
varying vec3 vColor;
#ifdef TLA
uniform vec2 uVela; uniform vec3 uTinta;
#endif
void main() {${f0}
  #ifdef TLA
  gl_FragColor = vec4(uTinta, 1.0);      // Tlahcuilo: una sola tinta para todos los contornos (se cambia en vivo)
  #else
  gl_FragColor = vec4(vColor, 1.0);
  #endif
  #include <colorspace_fragment>
}`,eE=`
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
}`,tE=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,nE={value:0},qs={value:new A},iE={value:1},zp={value:0},Fp=new Map,b2=new Ie("#fff3c4"),rE=new Ie("#c9c2ae"),aE={led:null};function oE(i){let e=new Ie("#"+i),t={};return e.getHSL(t,Xn),new Ie().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,Xn)}var d0=!1;var su={uBPos:{value:new Float32Array(32)},uBGris:{value:new Float32Array(32)},uBN:{value:new Float32Array(4)}},Up=[];function sE(i,e){if(!Array.isArray(i)||!Array.isArray(e)||!i.length||i.length!==e.length)return-1;let t=JSON.stringify([i,e]),n=Up.indexOf(t);if(n<0){if(Up.length>=4||i.length>8)return console.warn("npr: caben 4 juegos de bandas de hasta 8 paradas; este se pinta como metal de siempre"),-1;n=Up.push(t)-1,i.forEach((r,a)=>{su.uBPos.value[n*8+a]=r,su.uBGris.value[n*8+a]=e[a]}),su.uBN.value[n]=i.length}return n}var lE=i=>({TLA:1,...i.bandas?{BANDAS:1}:{},...i.facetado?{FACETADO:1}:{},...i.grano?{GRANO:1}:{}}),cE={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function lu(i,e=null){let t=i.userData||{},n=t.cv_tipo||"toon",r=t.cv_hex||"888888",a=e?e.id+"|"+i.name:i.name;if(Fp.has(a))return Fp.get(a);let o;if(n==="flama"||n==="luz")o=new on({vertexShader:eE,fragmentShader:tE,transparent:!0,depthWrite:!1,blending:Os,side:sn,uniforms:{uColor:{value:new Ie("#"+r)},uOpacidad:{value:t.cv_opacidad??(n==="flama"?.8:.9)},uTiempo:nE,uOndula:{value:n==="flama"?1:0}}});else if(n==="plano"||n==="led")o=new gn({color:"#"+r,...e?{side:sn}:{}}),n==="led"&&(aE.led=o,e&&(o.userData.ledOn=new Ie("#"+r)),o.color.copy(rE));else{let s=r==="2B2D33",l=r==="FFF4D6",c=e?!!e.grano:d0,u=n==="liquido"?t.cv_opacidad??.55:e&&t.cv_opacidad!=null?t.cv_opacidad:n==="vidrio"?.32:1,h=n==="vidrio"||n==="liquido"||u<1,m=!!e&&(n==="toon"||n==="coral")&&u<1&&u>=.6,p=!!e&&n==="vidrio";if(o=new on({vertexShader:u0,fragmentShader:h0,uniforms:{uColor:{value:new Ie("#"+r)},uSol:qs,uSombra:{value:new A(...n==="coral"?[.78,.78,.78]:l?[.7,.66,.74]:s?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:s?1.45:l?1:1.12},uMetal:{value:n==="metal"?1:0},uGris:{value:t.cv_gris||0},uOpacidad:{value:u},uAtenuar:zp,...c?{uPapel:{value:e?n==="toon"||n==="coral"?t.cv_grano??0:0:n==="toon"?cE[r]??.2:0}}:{},...e?{...su,uVela:e.vela,uMas:{value:new ot((e.bandas&&n==="metal"?sE(t.cv_bandas_pos,t.cv_bandas_gris)+1:0)/8,t.cv_moleteado?1:0,t.cv_parejo?1:0,Math.min(1,(t.cv_temblor??.09)/.25))}}:{}},...e?{defines:{...lE(e),...p?{VIDRIO:1}:{}}}:d0?{defines:{GRANO:1}}:{},transparent:h,depthWrite:!h||m,side:p?_i:sn}),p){let d=o.uniforms,b=u*u*.6;d.uCentro={value:new A},d.uVidrio={value:new A(b,t.cv_brillo??1,0)},d.uVeloLienzo=iE;let g={blending:Nc,blendEquation:Ur,blendSrcAlpha:Fs,blendDstAlpha:Us};Object.assign(o,g,{blendSrc:Fs,blendDst:Oc});let f=new on({vertexShader:u0,fragmentShader:h0,defines:o.defines,transparent:!0,depthWrite:!1,side:_i,uniforms:{...d,uVidrio:{value:new A(b,t.cv_brillo??1,1)}},...g,blendSrc:Us,blendDst:Fc});f.userData.perfil=e,f.userData.tipo=n,f.userData.hex=r,f.name=i.name,o.userData.brillo=f}e&&(o.userData.perfil=e),m&&(o.userData.velo=!0)}return n==="liquido"&&(o.userData.renderOrder=-1),o.userData.tipo=n,o.userData.hex=r,e&&(o.name=i.name),t.cv_moleteado&&(o.userData.moleteado=!0),Fp.set(a,o),o}function xa(i,e,t=null){let n=new dt(i.geometry,t||new on({vertexShader:m0,fragmentShader:g0,side:Wt,uniforms:{uGrosor:{value:e},uColor:{value:oE(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function ya(i="#a8323e"){return new on({vertexShader:m0,fragmentShader:g0,side:Wt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Ie(i)}}})}var b0=i=>typeof i=="number"&&Number.isFinite(i);var Xs=1e-6;function v0(i,e,t,n){let r=!1;b0(n)&&i[1]<n+e&&(i[1]=n+e,r=!0);for(let a=0;a<2;a++){let o=!1;for(let s=0;s<t.length;s++){let l=t[s];if(!l)continue;let c=l.y+l.alto+e-i[1],u=i[1]-(l.y-e);if(!(c>Xs)||!(u>Xs))continue;let h=i[0]-l.x,m=i[2]-l.z,p,d=0,b=0;if(l.tipo===0){let f=l.hx+e-Math.abs(h),v=l.hz+e-Math.abs(m);if(!(f>Xs)||!(v>Xs))continue;f<v?(p=f,d=h<0?-1:1):(p=v,b=m<0?-1:1)}else{let f=Math.sqrt(h*h+m*m);if(p=l.r+e-f,!(p>Xs))continue;f>1e-9?(d=h/f,b=m/f):d=1}let g=!b0(n)||l.y-e>=n+e;c<=p&&(c<=u||!g)?i[1]+=c:g&&u<p&&u<c?i[1]-=u:(i[0]+=d*p,i[2]+=b*p),o=r=!0}if(!o)break}return r}var uE=[new A(0,1,0),new A(1,.35,0).normalize(),new A(-.3,.4,1).normalize()],hE=["#vistas",".barra","#pasos","#b-sonido"],dE=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],_0=["#pasos"];function x0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:o=()=>!0,libre:s=()=>!0,margen:l=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{},dosDedosDePieza:m=()=>!1}){let p={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function d(){let T=t.getBoundingClientRect();if(!T.width||!T.height)return null;let Z=Gt=>{let mt=document.querySelector(Gt);if(!mt||mt.hidden||mt.closest("[hidden]"))return null;let Mt=mt.getBoundingClientRect(),Pt=T.left+T.width*.3,Qt=T.right-T.width*.3;return Mt.width&&Mt.height&&Mt.right>Pt&&Mt.left<Qt&&Mt.bottom>T.top&&Mt.top<T.bottom?Mt:null},de=T.top+T.height*.5,me=Gt=>(Gt.top+Gt.bottom)/2,Pe=Gt=>{let mt=0,Mt=T.height;for(let Pt of hE){let Qt=_0.includes(Pt);if(Qt&&!Gt)continue;let dn=Z(Pt);dn&&(Qt?me(dn)<de:dn.top-T.top<T.height*.5)&&(mt=Math.max(mt,dn.bottom-T.top+6))}for(let Pt of dE){let Qt=_0.includes(Pt);if(Qt&&!Gt)continue;let dn=Z(Pt);dn&&(Qt?me(dn)>=de:dn.bottom-T.top>T.height*.5)&&(Mt=Math.min(Mt,dn.top-T.top-6))}return{a:mt,b:Mt}},He=Pe(!0);return He.b-He.a<T.height*.3&&(He=Pe(!1)),He.b-He.a<T.height*.3?{a:0,b:T.height}:He}function b(){let T=t.clientWidth,Z=t.clientHeight;if(!(!T||!Z)){if(p.a<=.5&&Math.abs(p.b-Z)<=.5)i.clearViewOffset(),i.aspect=T/Z,p.puesto=!1;else{let de=Math.max(1,p.b-p.a);i.aspect=T/de,i.setViewOffset(T,de,0,-p.a,T,Z),p.puesto=!0}p.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function g(T){if(T-p.t>160){p.t=T;let Pe=d();Pe&&(p.b||(p.a=Pe.a,p.b=Pe.b),p.ta=Pe.a,p.tb=Pe.b)}let Z=(Pe,He)=>Math.abs(Pe-He)<.5,de=Z(p.a,p.ta)?p.ta:p.a+(p.ta-p.a)*.22,me=Z(p.b,p.tb)?p.tb:p.b+(p.tb-p.b)*.22;(de!==p.a||me!==p.b||Math.abs(i.aspect-p.aspecto)>1e-6)&&(p.a=de,p.b=me,b())}function f(){p.a=0,p.b=0,p.t=-1e9,p.puesto&&(i.clearViewOffset(),p.puesto=!1)}let v=new br,_=new A,x=new A,M=new A,y=new ht,S={rescates:0,sacadas:0,cajasRotas:0,dobles:0,encuadres:0,agarres:0,selecciones:0,pellizcos:0},P=!1,O=0,C=0,k=-1e9,N=null,U=null,G=-1/0,q=1/0,V=-1e9,z=null,H=-1/0,re=[0,0,0];e.zoomToCursor=!0,t.addEventListener("pointerdown",T=>{e.enablePan=T.pointerType==="mouse"},{capture:!0});let le=new A(1e9,0,0);function Me(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function K(T,Z,de){x.subVectors(Z,T);let me=x.length();return v.set(T,x.divideScalar(me)),v.near=0,v.far=me,v.intersectObjects(de,!1).length}function oe(T=n(),Z=i.position){if(!T.length)return!1;for(let de of uE)if(_.copy(Z).addScaledVector(de,4),K(_,Z,T)<=K(Z,_,T))return!1;return!0}function ue(T=n()){return T.length?(i.getWorldDirection(x),v.set(i.position,x),v.near=0,v.far=c,v.intersectObjects(T,!1).length>0):!1}function he(){let T=n(),Z=new ht,de=new A,me=new br,Pe={dentro:null,pegada:null};for(let He of T){if(Z.setFromObject(He),Z.isEmpty())continue;let Gt=Z.max.x-Z.min.x>.03&&Z.max.z-Z.min.z>.03;Z.getCenter(de),me.set(de.clone().setY(Z.max.y+.05),new A(0,-1,0));let mt=me.intersectObject(He,!1)[0];me.set(de.clone().setY(Z.min.y-.05),new A(0,1,0));let Mt=me.intersectObject(He,!1)[0];if(mt){if(!Pe.pegada&&Gt&&(Pe.pegada={p:[mt.point.x+5e-4,mt.point.y+.012,mt.point.z],t:[mt.point.x,mt.point.y-.2,mt.point.z]}),!Pe.dentro&&Mt&&mt.point.y-Mt.point.y>.004){let Pt=mt.point.clone().lerp(Mt.point,.5);oe(T,Pt)&&(Pe.dentro={p:Pt.toArray(),t:[Pt.x+.1,Pt.y-.08,Pt.z+.08]})}if(Pe.dentro&&Pe.pegada)break}}return Pe}let _e=(T,Z)=>!!s({clientX:T,clientY:Z}),pe=()=>i.position.distanceTo(e.target);function Ee(T){if(u&&g(T),N){pt(T);return}if(!P&&T-V>600&&Number.isFinite(e.target.y)&&(q=Math.min(q,e.target.y)),T-k>2e3){k=T,y.makeEmpty();for(let de of n())y.expandByObject(de);y.isEmpty()?G=-1/0:(G=y.min.y,y.expandByScalar(y.getSize(_).length()*.1))}if(!y.isEmpty()&&!(Number.isFinite(y.min.lengthSq())&&Number.isFinite(y.max.lengthSq()))&&(y.makeEmpty(),G=-1/0,S.cajasRotas++),y.isEmpty()||(M.copy(y.min),M.y=Math.max(M.y,Math.min(G,q)),e.target.clamp(M,y.max)),z){let de=null;try{de=z()}catch{}Array.isArray(de)&&(re[0]=i.position.x,re[1]=i.position.y,re[2]=i.position.z,v0(re,Math.max(.012,(i.near||.01)*1.5),de,H)&&(i.position.set(re[0],re[1],re[2]),i.lookAt(e.target),S.sacadas++,h()))}if(P||!o()||T-O<220||(O=T,le.distanceToSquared(i.position)<1e-10&&!C))return;le.copy(i.position);let Z=n();De()||oe(Z)||ue(Z)?++C>=2&&(C=0,S.rescates++,a()):C=0}let De=()=>i.position.y<G-1e-4;e.addEventListener("start",()=>{P=!0,N=null,V=performance.now()}),e.addEventListener("end",()=>{P=!1,le.set(1e9,0,0),V=performance.now()});let Ne=new Set,ne=null,ce=null;t.addEventListener("pointerdown",T=>{Ne.add(T.pointerId),ne=Ne.size===1?{x:T.clientX,y:T.clientY,t:performance.now(),id:T.pointerId}:null,Ne.size>1&&(ce=null)});let I=T=>{Ne.delete(T.pointerId),ne?.id===T.pointerId&&(ne=null)};t.addEventListener("pointercancel",I),t.addEventListener("pointerup",T=>{let Z=ne;I(T);let de=performance.now();if(!Z||Z.id!==T.pointerId||de-Z.t>300||Math.hypot(T.clientX-Z.x,T.clientY-Z.y)>10){ce=null;return}let me=T.pointerType==="mouse";if(ce&&de-ce.t<380&&Math.hypot(T.clientX-ce.x,T.clientY-ce.y)<36){if(ce=null,U?.ocupada())return;if(!me&&W){ye();return}if(!me&&j(T.clientX,T.clientY)){we(T.clientX,T.clientY);return}let Pe=me?Tt(T.clientX,T.clientY):null;(Pe||s(T))&&setTimeout(()=>{o()!==!1&&(Pe?wt(Pe):(S.dobles++,a()))},0);return}ce={x:T.clientX,y:T.clientY,t:de}});let Q=20,w=ya("#2f7fd0"),E=()=>document.getElementById("b-conocer")?.getAttribute("aria-pressed")==="true",L=(T,Z)=>document.elementFromPoint(T,Z)===t,j=(T,Z)=>!E()&&!_e(T,Z),F=null,W=null,Y=null,D=!1,ee=new Set;function be(T,Z){for(let de=5;de<=Q;de+=5)for(let me=0;me<12;me++){let Pe=T+de*Math.cos(me*Math.PI/6),He=Z+de*Math.sin(me*Math.PI/6);if(L(Pe,He)&&j(Pe,He))return[Pe,He]}return null}function fe(T,Z,de,me,Pe=Z.timeStamp){let He=new PointerEvent(T,{pointerId:Z.pointerId,pointerType:Z.pointerType,isPrimary:Z.isPrimary,clientX:de,clientY:me,button:Z.button,buttons:T==="pointerup"||T==="pointercancel"?0:1,pressure:Z.pressure,width:Z.width,height:Z.height,bubbles:!0,cancelable:!0,composed:!0});Object.defineProperty(He,"timeStamp",{value:Pe}),t.dispatchEvent(He)}let ae=T=>{T.stopImmediatePropagation(),T.cancelable&&T.preventDefault()},We=T=>T.isTrusted&&T.pointerType!=="mouse";function ye(){if(W){for(let T of W.hulls)T.removeFromParent();W=null,h()}}function we(T,Z){let de=t.getBoundingClientRect();v.near=0,v.far=1/0,v.setFromCamera(new ie((T-de.left)/de.width*2-1,-(Z-de.top)/de.height*2+1),i);let me=v.intersectObjects(n(),!1)[0];if(!me)return;ye();let Pe=Ye(me.object);W={o:Pe,malla:me.object,local:me.object.worldToLocal(me.point.clone()),hulls:[]},Pe.traverse(He=>{He.isMesh&&He.visible&&He.material?.visible!==!1&&He.raycast===dt.prototype.raycast&&W.hulls.push(xa(He,.0018,w))});for(let He of W.hulls)He.renderOrder=3;S.selecciones++,h()}function ut(){let T=W.malla.localToWorld(W.local.clone()).project(i),Z=t.getBoundingClientRect();return T.z>1?null:[Z.left+(T.x+1)/2*Z.width,Z.top+(1-T.y)/2*Z.height]}addEventListener("pointerdown",T=>{if(!We(T)||(ee.add(T.pointerId),T.target!==t)||U?.atiende(T))return;if(ee.size===1&&(Y=null),ee.size>1&&Y){let Pe=Y;if(Y=null,!Pe.movio&&!m(T)){ae(T),fe("pointercancel",Pe.ev0,Pe.ev0.clientX,Pe.ev0.clientY),D=!0;try{fe("pointerdown",Pe.ev0,Pe.ev0.clientX,Pe.ev0.clientY),fe("pointerdown",T,T.clientX,T.clientY)}finally{D=!1}S.pellizcos++}return}if(ee.size>1){if(F&&!F.espera&&!F.movio&&fe("pointercancel",F.ev0,F.ev0.clientX+F.dx,F.ev0.clientY+F.dy),F&&(F.espera||!F.movio)){let Pe=F;F=null,ae(T),D=!0;try{fe("pointerdown",Pe.ev0,Pe.ev0.clientX,Pe.ev0.clientY),fe("pointerdown",T,T.clientX,T.clientY)}finally{D=!1}S.pellizcos++}return}let Z=T.clientX,de=T.clientY;if(j(Z,de)){Y={ev0:T,movio:!1};return}let me=be(Z,de);if(me){ae(T),S.agarres++,F={ev0:T,dx:me[0]-Z,dy:me[1]-de,espera:!1},fe("pointerdown",T,me[0],me[1]);return}W&&(ae(T),F={ev0:T,dx:0,dy:0,espera:!0})},!0),addEventListener("pointermove",T=>{if(Y&&T.pointerId===Y.ev0.pointerId&&We(T)&&Math.hypot(T.clientX-Y.ev0.clientX,T.clientY-Y.ev0.clientY)>6&&(Y.movio=!0),!(!F||!We(T)||T.pointerId!==F.ev0.pointerId)){if(ae(T),!F.movio&&Math.hypot(T.clientX-F.ev0.clientX,T.clientY-F.ev0.clientY)>6&&(F.movio=!0),F.espera){if(Math.hypot(T.clientX-F.ev0.clientX,T.clientY-F.ev0.clientY)<=6)return;let Z=W&&ut();if(!Z){F=null;return}F.espera=!1,F.dx=Z[0]-F.ev0.clientX,F.dy=Z[1]-F.ev0.clientY,S.agarres++,fe("pointerdown",F.ev0,Z[0],Z[1],T.timeStamp)}fe("pointermove",T,T.clientX+F.dx,T.clientY+F.dy)}},!0);let tt=T=>{if(!We(T)||(ee.delete(T.pointerId),Y&&T.pointerId===Y.ev0.pointerId&&(Y=null),!F||T.pointerId!==F.ev0.pointerId))return;ae(T);let Z=F;if(F=null,Z.espera){T.type==="pointerup"&&ye();return}fe(T.type,T,T.clientX+Z.dx,T.clientY+Z.dy)};addEventListener("pointerup",tt,!0),addEventListener("pointercancel",tt,!0);let ge=new ht,Fe=T=>ge.setFromObject(T).isEmpty()?0:ge.getSize(_).length();function Ye(T){ge.makeEmpty();for(let me of n())ge.expandByObject(me);let Z=ge.isEmpty()?0:ge.getSize(_).length(),de=T;for(;de.parent&&!de.parent.isScene;)de=de.parent;if(Z&&Fe(de)>Z*.6)for(de=T;de.parent&&!de.parent.isScene&&Fe(de.parent)<Z*.3;)de=de.parent;return de}function Tt(T,Z){let de=t.getBoundingClientRect();v.near=0,v.far=1/0,v.setFromCamera(new ie((T-de.left)/de.width*2-1,-(Z-de.top)/de.height*2+1),i);let me=v.intersectObjects(n(),!1)[0];return me?Ye(me.object):null}function pt(T){let Z=N;Z.inicio==null&&(Z.inicio=T);let de=Z.dur?Math.min(1,(T-Z.inicio)/Z.dur):1,me=1-Math.pow(1-de,3);i.position.lerpVectors(Z.p0,Z.p,me),e.target.lerpVectors(Z.t0,Z.t,me),i.lookAt(e.target),de>=1&&(N=null,pE(e)),h()}function wt(T){let Z=Vt({objetos:[T],margen:.8});if(!Z)return;let de=Math.max(Z.d,e.minDistance*1.02),me=i.position.clone().sub(e.target).normalize();S.encuadres++,xt({p:Z.t.clone().addScaledVector(me,de),t:Z.t})}function xt(T,Z=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),N={p0:i.position.clone(),t0:e.target.clone(),p:T.p.clone(),t:T.t.clone(),inicio:null,dur:Z},h()}function Re(T){let Z=t.getBoundingClientRect(),de=1/0,me=1/0,Pe=-1/0,He=-1/0;i.updateMatrixWorld();for(let Gt of yt([T])){Ue.copy(Gt).project(i);let mt=Z.left+(Ue.x+1)/2*Z.width,Mt=Z.top+(1-Ue.y)/2*Z.height;de=Math.min(de,mt),Pe=Math.max(Pe,mt),me=Math.min(me,Mt),He=Math.max(He,Mt)}return[de,me,Pe,He]}let Be=new zt,Ue=new A,At=new ht;function kt(T=[]){let Z=t.getBoundingClientRect(),de=d()||{a:0,b:Z.height};for(let me of T)for(let Pe of document.querySelectorAll(me)){if(Pe.hidden||Pe.closest("[hidden]"))continue;let He=Pe.getBoundingClientRect();!He.width||!He.height||He.bottom<=Z.top||He.top>=Z.bottom||((He.top+He.bottom)/2<Z.top+Z.height/2?de.a=Math.max(de.a,He.bottom-Z.top+6):de.b=Math.min(de.b,He.top-Z.top-6))}return de.b-de.a<Z.height*.3?{a:0,b:Z.height}:de}let yt=T=>{let Z=[];for(let de of T)if(de&&(At.setFromObject(de),!At.isEmpty()))for(let me=0;me<8;me++)Z.push(new A(me&1?At.max.x:At.min.x,me&2?At.max.y:At.min.y,me&4?At.max.z:At.min.z));return Z};function Vt({objetos:T=n(),dir:Z=null,margen:de=.92,evitar:me=[]}={}){let Pe=yt(T);if(!Pe.length)return null;let He=new ht().setFromPoints(Pe),Gt=He.getCenter(new A),mt=Z?new A(...Z).normalize():i.position.clone().sub(e.target).normalize(),Mt=t.clientWidth,Pt=t.clientHeight,Qt=kt(me),dn=Math.max(1,Qt.b-Qt.a);Be.fov=i.fov,Be.aspect=Mt/dn,Be.near=.005,Be.far=50,Be.updateProjectionMatrix();let Ai=Ci=>{let li=ui=>(Be.position.copy(Ci).addScaledVector(mt,ui),Be.lookAt(Ci),Be.updateMatrixWorld(),Pe.every(hi=>(Ue.copy(hi).project(Be),Ue.z<1&&Math.abs(Ue.x)<=de&&Math.abs(Ue.y)<=de))),Gn=.02,ci=20;for(let ui=0;ui<36;ui++){let hi=(Gn+ci)/2;li(hi)?ci=hi:Gn=hi}return li(ci),ci},Ri=Gt.clone(),kn=Ai(Ri);for(let Ci=0;Ci<4;Ci++){let li=1/0,Gn=-1/0,ci=1/0,ui=-1/0;for(let $ of Pe)Ue.copy($).project(Be),li=Math.min(li,Ue.x),Gn=Math.max(Gn,Ue.x),ci=Math.min(ci,Ue.y),ui=Math.max(ui,Ue.y);let hi=(li+Gn)/2,R=(ci+ui)/2;if(Math.abs(hi)<.01&&Math.abs(R)<.01)break;let B=2*Math.tan(Yn.degToRad(Be.fov)/2)*kn,X=new A().setFromMatrixColumn(Be.matrixWorld,0),te=new A().setFromMatrixColumn(Be.matrixWorld,1);Ri.addScaledVector(X,hi*B*Be.aspect/2).addScaledVector(te,R*B/2),kn=Ai(Ri)}let $i=u?d()||{a:0,b:Pt}:{a:0,b:Pt},Qr=Math.max(1,$i.b-$i.a);if(Math.abs(Qt.a-$i.a)>.5||Math.abs(Qt.b-$i.b)>.5){kn=kn*Qr/dn;let Ci=new A().setFromMatrixColumn(Be.matrixWorld,1),li=2*Math.tan(Yn.degToRad(i.fov)/2)*kn;Ri.addScaledVector(Ci,((Qt.a+Qt.b)/2-($i.a+$i.b)/2)/Qr*li)}return kn*1.02>e.maxDistance&&(e.maxDistance=kn*1.05),{p:Ri.clone().addScaledVector(mt,kn),t:Ri,d:kn}}function si({objetos:T=n(),evitar:Z=[],holgura:de=2}={}){let me=t.getBoundingClientRect(),Pe=kt(Z),He=[];i.updateMatrixWorld();for(let Gt of T)if(Gt)for(let mt of yt([Gt])){Ue.copy(mt).project(i);let Mt=(Ue.x+1)/2*me.width,Pt=(1-Ue.y)/2*me.height;if(Ue.z>1||Mt<-de||Mt>me.width+de||Pt<Pe.a-de||Pt>Pe.b+de){He.push(Gt.name||"(sin nombre)");break}}return He}return Me(),Object.assign(S,{limites:Me,revisar:Ee,sinMarco:f,dentro:oe,pegada:ue,bajoLaMesa:De,suelo:()=>G,posesDePrueba:he,libreEn:_e,distancia:pe,marco:()=>({a:p.a,b:p.b}),medirMarco:d,verTodo:Vt,cortadas:si,mallas:n,objetoDe:Ye,objetoEn:Tt,pantallaDe:Re,ir:xt,viajando:()=>!!N,seleccion:()=>W?.o.name??null,soltarSeleccion:ye,pasando:()=>D,conMano:T=>{U=T},conSolidos:(T,Z)=>{z=typeof T=="function"?T:null,H=typeof Z=="number"?Z:-1/0}})}var M2=new Nr,S2=new A;function pE(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var E2=new zt;function y0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new A,a=[],o=[],s=null,l=null,c=0;function u(b){l=null,cancelAnimationFrame(c),delete n.dataset.viaja,s=b&&b.length?b:null,s||(n.hidden=!0)}function h(b){let g=typeof b=="function"?b():b;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let f=g.getBoundingClientRect();return f.width||f.height?{x:f.left+f.width/2,y:f.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function m(b,{hacia:g=null,ciclo:f=1700}={}){if(s=null,cancelAnimationFrame(c),l=b?{que:b,hacia:g,ciclo:f,t0:performance.now()}:null,!l){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let v=()=>{l&&(p(),c=requestAnimationFrame(v))};v()}function p(b=performance.now()){let g=h(l.que),f=l.hacia?h(l.hacia):null;if(!g){n.hidden=!0;return}let v=g.x,_=g.y-6;if(f){let y=(b-l.t0)%l.ciclo/l.ciclo,S=Math.min(1,Math.max(0,(y-.15)/.6)),P=S*S*(3-2*S);v=g.x+(f.x-g.x)*P,_=g.y-6+(f.y-g.y)*P}let x=(n.parentElement||i).getBoundingClientRect(),M=22;v=Math.min(x.right-M,Math.max(x.left+M,v)),_=Math.min(x.bottom-4,Math.max(x.top+50,_)),n.hidden=!1,n.style.left=`${v-x.left}px`,n.style.top=`${_-x.top}px`,n.style.setProperty("--giro","0deg")}function d(){if(l){p();return}if(!s||!e||!t){n.hidden=!0;return}a.length=0;for(let C of s)C.traverse(k=>{var G;let N=k.geometry;if(!N?.attributes?.position)return;N.boundingBox||N.computeBoundingBox();let U=N.boundingBox;if(!U.isEmpty()){k.updateWorldMatrix(!0,!1);for(let q=0;q<8;q++){let V=o[G=a.length]||(o[G]=new A);a.push(V.set(q&1?U.max.x:U.min.x,q&2?U.max.y:U.min.y,q&4?U.max.z:U.min.z).applyMatrix4(k.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let b=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!b.width||!b.height){n.hidden=!0;return}let f=1/0,v=-1/0,_=1/0,x=-1/0,M=0;for(let C of a){if(r.copy(C).project(e),r.z>1){M++;continue}let k=(r.x+1)/2*b.width,N=(1-r.y)/2*b.height;f=Math.min(f,k),v=Math.max(v,k),_=Math.min(_,N),x=Math.max(x,N)}if(M===a.length){n.hidden=!0;return}let y=(f+v)/2,S=Math.max(_-10,(_+x)/2-24),P=0,O=30;if(y<O||y>b.width-O||S<O+26||S>b.height-O){let C=b.width/2,k=b.height/2,N=Math.min(b.width-O,Math.max(O,y)),U=Math.min(b.height-O,Math.max(O+26,S));(N!==y||U!==S+0)&&(P=Math.atan2(S-k,y-C)*180/Math.PI-90),y=N,S=U}n.hidden=!1,n.style.left=`${b.left-g.left+y}px`,n.style.top=`${b.top-g.top+S}px`,n.style.setProperty("--giro",`${P}deg`)}return{apuntar:u,apuntar2D:m,colocar:d,el:n,en2D:()=>!!l}}var mE={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function M0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let o=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],s=document.createElement("section");s.className="kit-bienvenida",s.id="bienvenida",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-labelledby","bienvenida-titulo"),s.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(s);let l=m=>s.querySelector("#"+m),c=0,u=()=>{let m=o[c];l("bienvenida-dibujo").innerHTML=mE[m.dibujo]||"",l("bienvenida-num").textContent=`${c+1} de ${o.length}`,l("bienvenida-titulo").textContent=m.titulo,l("bienvenida-texto").textContent=m.texto,l("bienvenida-sig").textContent=c===o.length-1?"Empezar":"Siguiente",l("bienvenida-saltar").hidden=c===o.length-1},h=m=>{s.remove();try{localStorage.setItem(i,"1")}catch{}n?.(m)};return l("bienvenida-sig").addEventListener("click",()=>{c===o.length-1?h(!0):(c++,u())}),l("bienvenida-saltar").addEventListener("click",()=>h(!1)),s.addEventListener("keydown",m=>{m.key==="Escape"&&h(!1)}),u(),l("bienvenida-sig").focus(),{cerrar:h,el:s}}var kp="codice-ajustes",cu=(...i)=>e=>i.includes(e),uu=i=>typeof i=="boolean",Ys={estiloMano:{grupo:"mano",omision:"holograma",valida:cu("suave","cristal","holograma"),texto:"suave | cristal | holograma"},vibracion:{grupo:"sonido",omision:!0,valida:uu,texto:"true | false · vibración corta del cel al tocar, encajar y topar"},volumen:{grupo:"sonido",omision:.6,valida:i=>typeof i=="number"&&i>=0&&i<=1,texto:"número de 0 a 1"},sonidosVetados:{grupo:"sonido",avanzado:!0,omision:[],valida:i=>Array.isArray(i)&&i.length<=200&&i.every(e=>typeof e=="string"&&/^[a-z0-9~][a-z0-9/_.~-]{0,119}$/i.test(e)),texto:"lista (hasta 200) de archivos de sonido, desde interactivos/ y sin .mp3"},calidad:{grupo:"vista",avanzado:!0,omision:"auto",valida:cu("auto","ligera","media","alta","deluxe"),texto:"auto | ligera | media | alta | deluxe · «Forzar calidad» (solo en Avanzadas, regla del 9 dic). deluxe (23 dic): lo guarda el selector de las piezas con Tlahcuilo; en las demás vale como alta"},ciudad:{grupo:"lugar",omision:null,valida:i=>i===null||typeof i=="string"&&/^[a-z0-9-]{1,60}$/.test(i),texto:"null o el id de un lugar de la tabla de lugares del motor de física (solo se recuerda en el aparato)"},altitud:{grupo:"lugar",omision:null,valida:i=>i===null||typeof i=="number"&&i>=-100&&i<=5e3,texto:"null (la de la ciudad) o metros de −100 a 5000 escritos a mano"},letraGrande:{grupo:"vista",omision:!1,valida:uu,texto:"true | false"},altoContraste:{grupo:"vista",omision:!1,valida:uu,texto:"true | false"},colores:{grupo:"vista",omision:"normal",valida:cu("normal","rojo-verde","azul-amarillo"),texto:"normal | rojo-verde | azul-amarillo (qué colores se confunden; los que son contenido, como el pH o la flama, no cambian)"},reducirMovimiento:{grupo:"vista",omision:"auto",valida:cu("auto","si","no"),texto:"auto (el del sistema) | si | no"},modoClase:{grupo:"clase",omision:!1,valida:uu,texto:"true | false · «Modo clase / Preparar para proyector»: entre otras cosas quita la mano"}},hu={volumen:"codice-volumen",estiloMano:"cv-manos-estilo"},S0=()=>{try{return typeof localStorage<"u"?localStorage:null}catch{return null}},So=i=>Array.isArray(i)?i.slice():i,E0=(i,e)=>JSON.stringify(i)===JSON.stringify(e);function T0(){let i={},e={},t=S0();try{e=JSON.parse(t?.getItem(kp)||"{}")||{}}catch{e={}}for(let[n,r]of Object.entries(Ys)){let a=e[n];if(n==="modoClase"&&a===void 0&&e.proyector!==void 0&&(a=e.proyector),(a===void 0||!r.valida(a))&&hu[n]&&t)try{let o=t.getItem(hu[n]);o!==null&&(a=n==="volumen"?parseFloat(o):o)}catch{}i[n]=a!==void 0&&r.valida(a)?So(a):So(r.omision)}return i}var vn=T0(),Bp=new Set;function fE(){let i=S0();if(i)try{i.setItem(kp,JSON.stringify({v:1,...vn})),i.setItem(hu.volumen,String(vn.volumen)),i.setItem(hu.estiloMano,vn.estiloMano)}catch{}}function w0(i,e){for(let t of i)for(let n of Bp)if(!n.clave||n.clave===t.clave)try{n.fn({...t,de:e})}catch(r){console.error("ajustes: un oyente falló",r)}}function Ma(i){if(!Ys[i])throw new Error(`ajustes: no existe «${i}». Hay: ${Object.keys(Ys).join(", ")}`);return So(vn[i])}function gE(i){let e=[];for(let[t,n]of Object.entries(i||{})){let r=Ys[t];if(!r){console.warn(`ajustes: no existe «${t}»`);continue}if(!r.valida(n)){console.warn(`ajustes: «${t}» no acepta ${JSON.stringify(n)} (${r.texto})`);continue}E0(vn[t],n)||(e.push({clave:t,valor:So(n),antes:vn[t]}),vn[t]=So(n))}return e.length&&(fE(),w0(e,"aqui")),e.map(t=>t.clave)}var A0=(i,e)=>gE({[i]:e}).length>0;function Ks(i,e){let t={fn:i,clave:e};return Bp.add(t),()=>Bp.delete(t)}function bE(){let i=vn.reducirMovimiento;if(i!=="auto")return i==="si";try{return!!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches}catch{return!1}}typeof window<"u"&&window.addEventListener&&window.addEventListener("storage",i=>{if(i.key!==kp)return;let e=T0(),t=[];for(let n of Object.keys(Ys))E0(e[n],vn[n])||t.push({clave:n,valor:So(e[n]),antes:vn[n]});vn=e,t.length&&w0(t,"otra-pestana")});function R0(i=globalThis.document?.documentElement){if(!i)return()=>{};let e=()=>{i.dataset.letraGrande=vn.letraGrande?"si":"no",i.dataset.altoContraste=vn.altoContraste?"si":"no",i.dataset.colores=vn.colores,i.dataset.movimientoReducido=bE()?"si":"no",i.dataset.modoClase=vn.modoClase?"si":"no"};e();let t=Ks(n=>{["letraGrande","altoContraste","colores","reducirMovimiento","modoClase"].includes(n.clave)&&e()});try{globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener("change",e)}catch{}return t}var Ae=null,Jn=null,Zs=null,Xp=null,Js=null,xn=!1,vE=!1,Ta=Ma("volumen");var O0=i=>i*i*1.1;function F0(i){Ta=Math.min(1,Math.max(0,i)),Zs&&Zs.gain.setTargetAtTime(O0(Ta),Ae.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Ta*100)&&(e.value=String(Math.round(Ta*100)))}function _E(i){F0(i),A0("volumen",Ta)}Ks(i=>F0(i.valor),"volumen");var pu=()=>xn;function U0(){if(!Ae){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Ae=new i,Jn=Ae.createGain(),Jn.gain.value=0;let e=Ae.createBiquadFilter(),t=Ae.createBiquadFilter(),n=Ae.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,Zs=Ae.createGain(),Zs.gain.value=O0(Ta),Jn.connect(e).connect(t).connect(n).connect(Zs).connect(Ae.destination);let r=Ae.sampleRate,a=Ae.createBuffer(1,r,r),o=a.getChannelData(0);for(let s=0;s<r;s++)o[s]=Math.random()*2-1;Xp=a}xn=!xn,xn&&(Ae.resume?.(),CE()),Jn.gain.setTargetAtTime(xn?1:0,Ae.currentTime,.015),DE();for(let i of Object.keys(To))Yp(i);return xn}var z0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),xE=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],wo={},To={},el={},yE=.2;function ME(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let o=r;o<r+t;o++)a+=e[o]*e[o];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,yE/n):1}var B0={},$s={};function SE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),o=0;for(let m=0;m<r;m++){let p=0;for(let d=m*n;d<(m+1)*n;d++)p+=e[d]*e[d];a[m]=Math.sqrt(p/n),o=Math.max(o,a[m])}let s=o*.02,l=18,c=[],u=-1,h=0;for(let m=0;m<=r;m++)if(m<r&&a[m]>s)u<0&&(u=m),h=0;else if(u>=0&&(++h>=l||m===r)){let d=m-h+1;(d-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(d-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function EE(i){let e=B0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=($s[i]??-1)&&$s[i]!==void 0&&t++,$s[i]=t%e.length,e[$s[i]]}var TE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),wE="codice-sonidos-elegidos",k0={},AE=i=>i.includes("/")?new URL(i+".mp3",TE):new URL(i+".mp3",z0),mu=i=>k0[i]||tl[i]?.archivo;function RE(){let i={};try{i=JSON.parse(localStorage.getItem(wE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",z0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{k0={...e.elecciones||{},...i}})}var Hp=!1,G0=null;function Vp(i){return!i||wo[i]||Gp[i]?Gp[i]:Gp[i]=fetch(AE(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Ae.decodeAudioData(e,t,n))).then(e=>{wo[i]=e,el[i]=ME(e);let t=SE(e);t&&(B0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(To))Yp(n)}).catch(()=>{})}var Gp={};function CE(){if(!(Hp||!Ae)){Hp=!0;for(let i of xE)Vp(i);(G0=RE()).then(()=>{for(let i of Object.keys(tl))Vp(mu(i))})}}var tl={};function j0(i,e){for(let[t,n]of Object.entries(e))tl[`${i}/${t}`]={gan:.7,cada:70,varia:.06,...n},Hp&&Ae&&(G0||Promise.resolve()).then(()=>Vp(mu(`${i}/${t}`)))}var P0=1;function H0(i,e=1){let t=tl[i];if(!t)return;if(t.continuo){V0(i,e);return}if(!_n(i,t.cada))return;tn(i);let n=Math.min(1,Math.max(0,e)),r=1-t.varia/2+Math.random()*t.varia;t.varia&&Math.abs(r-P0)<t.varia*.15&&(r+=(r<1?1:-1)*t.varia*.3),P0=r,!Hi(mu(i),{gan:t.gan*(.45+.55*n)*(t.varia?.88+Math.random()*.24:1),tono:r,toma:!0})&&t.respaldo&&I0[t.respaldo]&&(Wp[t.respaldo]=-1e9,I0[t.respaldo](n))}var Qs={},jp={},du=0;function PE(i){if(jp[i])return jp[i];let e=wo[i];if(!e||e.duration<.6)return null;let t=e.sampleRate,n=e.getChannelData(0),r=Math.round(t*.06),a=n.length-2*r,o=Math.min(Math.round(t*.25),a>>2),s=a-o,l=Ae.createBuffer(1,s,t),c=l.getChannelData(0);for(let u=0;u<s;u++)c[u]=n[r+u];for(let u=0;u<o;u++){let h=u/o;c[u]=n[r+u]*Math.sin(h*Math.PI/2)+n[r+s+u]*Math.cos(h*Math.PI/2)}return jp[i]=l}function V0(i,e=.5){let t=tl[i];if(!t||!xn||!Ae||Ae.state==="closed")return;let n=Math.min(1,Math.max(0,e)),r=Ae.currentTime,a=Qs[i];if(!a){let o=mu(i),s=PE(o),l=Ae.createBufferSource(),c=Ae.createGain();if(l.loop=!0,s)l.buffer=s,l.connect(c),a={f:l,g:c,real:!0,k:el[o]||1};else{let u=Ae.createBiquadFilter();l.buffer=Xp,u.type="bandpass",u.frequency.value=t.tono||900,u.Q.value=1.1,l.connect(u).connect(c),a={f:l,g:c,real:!1,k:.35}}c.gain.setValueAtTime(1e-4,r),c.connect(Jn),l.start(r,Math.random()*(a.real?l.buffer.duration*.9:.5)),Qs[i]=a,tn("roce:"+i)}a.t=performance.now(),a.v=n,a.g.gain.setTargetAtTime(t.gan*a.k*(.12+.88*Math.pow(n,.7)),r,.04),a.f.playbackRate.setTargetAtTime(.78+.5*n,r,.06),du||(du=setInterval(LE,50))}function LE(){let i=performance.now();for(let[e,t]of Object.entries(Qs)){let n=i-t.t;if(n>110&&!t.baja?(t.baja=!0,t.g.gain.setTargetAtTime(1e-4,Ae.currentTime,.05)):n<=110&&(t.baja=!1),n>600||!xn){try{t.f.stop()}catch{}t.g.disconnect(),delete Qs[e]}}Object.keys(Qs).length||(clearInterval(du),du=0)}var L0={};function W0(i,e,t){let n=performance.now(),r=Math.min(.12,Math.max(.008,(n-(L0[i]??n-16))/1e3));L0[i]=n,e&&V0(i,Math.abs(e)/r/t)}function Hi(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:o=!1}={}){let s=wo[i];if(!s)return!1;if(Gr>=q0)return!0;e*=el[i]||1;let l=Ae.currentTime+a,c=Ae.createBufferSource(),u=Ae.createGain();c.buffer=s,c.playbackRate.value=t,Gr++,c.onended=()=>{Gr--};let h=o?EE(i):null;if(h){let m=h[1]/t;return u.gain.setValueAtTime(e,l),u.gain.setValueAtTime(e,l+Math.max(0,m-.012)),u.gain.linearRampToValueAtTime(1e-4,l+m),c.connect(u).connect(Jn),c.start(l,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${$s[i]}`),!0}return r?(u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(e,l+.04),u.gain.setValueAtTime(e,l+r-.08),u.gain.linearRampToValueAtTime(1e-4,l+r)):u.gain.value=e,c.connect(u).connect(Jn),r?c.start(l,n,r+.02):c.start(l,n),!0}function fu(i,e,t=1){let n=To[i]||(To[i]={on:!1,vol:1,nodo:null});n.on===!!e&&n.vol===t||(n.on=!!e,n.vol=t,Yp(i))}function Yp(i){let e=To[i];if(!e||!Ae)return;let t=xn&&e.on&&wo[i];if(t&&!e.nodo){let n=Ae.createBufferSource(),r=Ae.createGain(),a=wo[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Ae.currentTime),r.gain.setTargetAtTime(e.vol*.6*(el[i]||1),Ae.currentTime,.12),n.connect(r).connect(Jn),n.start(0,.15),e.nodo={f:n,g:r},tn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(el[i]||1),Ae.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Ae.currentTime,.08),n.stop(Ae.currentTime+.5)}}function tn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var q0=8,Wp={},Gr=0;function IE(i,e){let t=performance.now();return t-(Wp[i]??-1e9)<e?!1:(Wp[i]=t,!0)}function un(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let o=Ae.createBufferSource(),s=Ae.createBiquadFilter(),l=Ae.createGain();o.buffer=Xp,s.type=a,s.frequency.value=e,s.Q.value=t,l.gain.setValueAtTime(r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+n),o.connect(s).connect(l).connect(Jn),Gr++,o.onended=()=>{Gr--},o.start(i,Math.random()*.5,n+.02)}function Sa(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Ae.createOscillator(),o=Ae.createGain();a.type=r,a.frequency.value=e,o.gain.setValueAtTime(n,i),o.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(o).connect(Jn),Gr++,a.onended=()=>{Gr--},a.start(i),a.stop(i+t+.02)}var _n=(i,e=90)=>xn&&Ae&&Ae.state!=="closed"&&Gr<q0&&IE(i,e),I0={revolver(){if(!_n("revolver",150)||(tn("revolver"),Hi("clic",{gan:.8,tono:.8})))return;let i=Ae.currentTime;un(i,{f:2600,q:5,dur:.025,gan:.55}),Sa(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),un(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!_n("trinquete",45)||(tn("trinquete"),Hi("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Ae.currentTime;un(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!_n("interruptor",90)||(tn("interruptor"),Hi("interruptor",{gan:.8})))return;let i=Ae.currentTime;un(i,{f:1800,q:2,dur:.02,gan:.5}),Sa(i,{f:180,dur:.05,gan:.25}),un(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!_n("pinza",120)||(tn("pinza"),Hi("clic",{gan:.6,tono:1.15})))return;let i=Ae.currentTime;un(i,{f:3e3,q:4,dur:.02,gan:.5}),Sa(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),un(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!_n("vidrio",200)||(tn("vidrio"),Hi("vidrio",{gan:.6})))return;let i=Ae.currentTime;un(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])Sa(i+.003,{f:e,dur:n,gan:t});un(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!_n("crujido",500))return;tn("crujido");let i=Ae.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;un(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}Sa(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!_n("pesa",90)||(tn("pesa"),Hi("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Ae.currentTime;un(i,{f:1500,q:4,dur:.018,gan:.45}),Sa(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!_n("tope",120))return;tn("tope");let e=Ae.currentTime;un(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),Sa(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!_n("gota",70))return;tn("gota");let e=Ae.currentTime,t=Ae.createOscillator(),n=Ae.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(Jn),t.start(e),t.stop(e+.09)},verter(i=.5){if(!_n("verter",100)||(tn("verter"),Hi("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Ae.currentTime,t=Math.min(1,i);un(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!_n("hervor",250))return;tn("hervor");let i=Ae.currentTime;for(let e=0;e<3;e++)un(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(_n("servir",1200)&&(tn("servir"),!Hi("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)un(Ae.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!_n("vertido",400))return;tn("vertido");let i=Ae.currentTime;un(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function DE(){if(!Ae)return;let i=xn&&vE;if(i&&!Js){let e=Ae.createOscillator(),t=Ae.createOscillator(),n=Ae.createBiquadFilter(),r=Ae.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Ae.currentTime),r.gain.linearRampToValueAtTime(.012,Ae.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(Jn),e.start(),t.start(),Js={o:e,o2:t,g:r},tn("zumbido")}else if(!i&&Js){let e=Js,t=Ae.currentTime;Js=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function Vi(i=10){if(Ma("vibracion")!==!1){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}}var Eo=!1,D0=0;function Ea(i){Eo=i,clearTimeout(D0),i&&(D0=setTimeout(()=>Ea(!1),6e3)),qp()}function qp(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=xn&&Eo&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function N0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(Ta*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{_E(+n.value/100),Ea(!0)}),n.addEventListener("change",()=>{_n("prueba-volumen",250)&&Hi("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(xn&&!Eo){a.stopImmediatePropagation(),a.preventDefault(),Ea(!0);return}if(xn&&Eo){Ea(!1);return}setTimeout(()=>Ea(xn),0)},!0),addEventListener("pointerdown",a=>{let o=a.target;Eo&&!e.contains(o)&&!i.contains(o)&&Ea(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&Eo&&Ea(!1)}),new MutationObserver(qp).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",qp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",N0):N0());var gu={metal:"duro",vidrio:"duro",porcelana:"duro",plastico:"duro",madera:"duro",hule:"blando",papel:"blando",tela:"blando",granos:"blando",agua:"fluido",gas:"fluido",fuego:"fuego",cerillo:"fuego",pantalla:"pantalla"},xr={"golpe suave":{clase:"efecto",prioridad:2,cada:120},golpe:{clase:"efecto",prioridad:3,cada:120},clic:{clase:"efecto",prioridad:3,cada:90},tocar:{clase:"efecto",prioridad:1,cada:90},raspar:{clase:"efecto",prioridad:3,cada:200},encender:{clase:"efecto",prioridad:4,cada:300},apagar:{clase:"efecto",prioridad:3,cada:300},gotear:{clase:"efecto",prioridad:2,cada:150},burbuja:{clase:"efecto",prioridad:1,cada:120},chapotear:{clase:"efecto",prioridad:2,cada:200},derramar:{clase:"efecto",prioridad:3,cada:300},crujir:{clase:"efecto",prioridad:4,cada:300},romper:{clase:"efecto",prioridad:5,cada:500},doblar:{clase:"efecto",prioridad:2,cada:150},estirar:{clase:"efecto",prioridad:2,cada:150},apretar:{clase:"efecto",prioridad:2,cada:150},sacudir:{clase:"efecto",prioridad:2,cada:200},aviso:{clase:"aviso",prioridad:5,cada:300},girar:{clase:"continuo",prioridad:1,cada:0},deslizar:{clase:"continuo",prioridad:1,cada:0},frotar:{clase:"continuo",prioridad:1,cada:0},verter:{clase:"continuo",prioridad:2,cada:0},burbujear:{clase:"continuo",prioridad:1,cada:0},sisear:{clase:"continuo",prioridad:2,cada:0},arder:{clase:"continuo",prioridad:1,cada:0}},NE=4,OE=2,X0=500,FE=.02,UE=1.5,Kp=i=>i.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim().replace(/\s+/g," ");function jr(i){let[e,t]=typeof i=="string"?i.split("·").map(Kp):[Kp(i?.material||""),Kp(i?.accion||"")];if(!gu[e])throw new Error(`Caquiztli: material desconocido «${e}» (en «${typeof i=="string"?i:JSON.stringify(i)}»). Hay: ${Object.keys(gu).join(", ")}`);if(!xr[t])throw new Error(`Caquiztli: acción desconocida «${t}» (en «${typeof i=="string"?i:JSON.stringify(i)}»). Hay: ${Object.keys(xr).join(", ")}`);return{material:e,accion:t}}var zE=i=>xr[i]?.clase||"efecto";function BE(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function kE(i,e){return e.accion!==i.accion?-1:e.material===i.material?4:gu[e.material]===gu[i.material]?2:0}function GE(i,e){let t=null,n=-1,r=-1;for(let a of e){let o=kE(i,a);if(o<0)continue;let s=BE(i.material+"|"+i.accion+"|"+a.archivo);(o>n||o===n&&s>r)&&(t=a,n=o,r=s)}return t?{s:t,p:n}:null}function Y0(i,e,t=[]){let n=new Set(t),r=e.filter(s=>!n.has(s.archivo)),a={},o={};for(let s of Object.keys(i).sort()){let l=jr(i[s]),c=GE(l,r);a[s]=c?{archivo:c.s.archivo,material:l.material,accion:l.accion,clase:zE(l.accion),puntos:c.p,comparte:!1}:null,c&&(o[c.s.archivo]=(o[c.s.archivo]||0)+1)}for(let s of Object.values(a))s&&(s.comparte=o[s.archivo]>1);return a}function K0({reloj:i,encendido:e=()=>!0}){let t=[],n=[],r={},a=[],o={},s={},l=null,c=()=>null,u=new Map,h=()=>{let d=null;try{d=c()??null}catch{}return d!==null&&u.set(d,i()),d},m=d=>{let b=h();d.paso=b;let g=[...u].filter(([f,v])=>f!==b&&d.t-v<=UE).map(([f])=>f);return g.length&&(d.recientes=g),t.push(d),t.length>X0&&t.splice(0,t.length-X0),d},p=d=>{for(let b=n.length-1;b>=0;b--)n[b].fin<=d&&n.splice(b,1);for(;l&&l.fin<=d;){l=null;let b=a.shift();b&&(l={...b,fin:Math.max(d,b.desde)+b.dura},m({t:d,evento:b.evento,clase:"aviso",sonido:b.sonido,sono:!0,motivo:"en_cola"}),b.alSonar?.())}};return{pedir(d,{sonido:b,accion:g,dura:f=.3,cada:v,declarado:_=!0,alSonar:x}){let M=i(),y=xr[g]||xr.golpe,S=y.clase;p(M);let P={t:M,evento:d,clase:S,sonido:b,sono:!1,motivo:null};if(!_)return P.motivo="no_declarado",m(P);if(!b)return P.motivo="sin_sonido",m(P);if(!e())return P.motivo="apagado",m(P);if(S==="continuo"){let C=o[d];return o[d]=M,P.sono=!0,C!==void 0&&M-C<.25?P:m(P)}let O=(v??y.cada)/1e3;if(r[d]!==void 0&&M-r[d]<O)return P.motivo="repetido",m(P);if(S==="aviso")return l?a.length>=OE?(P.motivo="cola_llena",m(P)):(a.push({evento:d,sonido:b,dura:f,desde:M,alSonar:x}),r[d]=M,P.motivo="espera",m(P)):(l={evento:d,fin:M+f},r[d]=M,P.sono=!0,m(P));if(n.length>=NE){let C=0;for(let k=1;k<n.length;k++)n[k].prioridad<n[C].prioridad&&(C=k);if(n[C].prioridad>=y.prioridad)return P.motivo="lleno",m(P);m({t:M,evento:n[C].evento,clase:"efecto",sonido:n[C].sonido,sono:!1,motivo:"cortado"}),n.splice(C,1)}return n.push({evento:d,sonido:b,prioridad:y.prioridad,fin:M+f}),r[d]=M,P.sono=!0,m(P)},nivel(d,{sonido:b,accion:g,nivel:f}){let v=i(),_=Number.isFinite(f)?Math.min(1,Math.max(0,f)):0,x=s[d]||0,M=xr[g]?.clase||"continuo",y=_>FE;if(s[d]=y?_:0,y&&!x){let S={t:v,evento:d,clase:M,sonido:b,sono:!1,motivo:null,nivel:+_.toFixed(3)};b?e()?S.sono=!0:S.motivo="apagado":S.motivo="sin_sonido",m(S)}else!y&&x&&m({t:v,evento:d,clase:M,sonido:b,sono:!1,motivo:"termina",nivel:0});return y&&b&&e()?_:0},ponerPaso(d){c=typeof d=="function"?d:()=>null},marcarPaso(){h()},sonando(){return p(i()),{efectos:n.length,aviso:l?.evento||null,cola:a.length}},registro:()=>t.slice(),vaciar(){t=[]}}}function J0(i,e,t,n,r){let[a,o,s,l]=n,c=Number.isFinite(e)?e:0,u=s===a?c>=s?1:0:Math.min(1,Math.max(0,(c-a)/(s-a))),h=o+(l-o)*u;if(r==="continuo")return{nivel:Math.min(1,Math.max(0,h)),golpes:0};if(!(h>0)||!(t>0))return i.acum=0,{nivel:0,golpes:0};i.acum+=Math.min(h*t,4);let m=Math.floor(i.acum+1e-9);return i.acum=Math.max(0,i.acum-m),{nivel:0,golpes:m}}var $n={"microscopio/macro.gira":"metal · girar","microscopio/micro.gira":"metal · girar","microscopio/revolver.encaja":"metal · clic","microscopio/revolver.gira":"metal · girar","microscopio/carro.desliza":"metal · deslizar","microscopio/pinza.cierra":"metal · golpe","microscopio/interruptor.cambia":"plastico · clic","microscopio/luz.gira":"plastico · girar","microscopio/diafragma.desliza":"metal · deslizar","microscopio/laminilla.toca":"vidrio · golpe suave","microscopio/objetivo.cruje":"vidrio · crujir","microscopio/aceite.gotea":"agua · gotear","estereoscopio/enfoque.gira":"plastico · girar","estereoscopio/selector.encaja":"plastico · clic","estereoscopio/tubos.desliza":"plastico · deslizar","estereoscopio/dioptrias.gira":"plastico · girar","estereoscopio/interruptor.cambia":"hule · clic","estereoscopio/placa.asienta":"plastico · golpe suave","estereoscopio/pinzas.cierra":"metal · golpe","mechero/cerillo.sale":"madera · deslizar","mechero/cerillo.raspa":"cerillo · raspar","mechero/cerillo.prende":"cerillo · encender","mechero/cerillo.cae":"madera · golpe suave","mechero/llave.gira":"metal · girar","mechero/llave.tope":"metal · golpe","mechero/collarin.gira":"metal · girar","mechero/collarin.tope":"metal · golpe","mechero/flama.enciende":"fuego · encender","mechero/flama.llamarada":"fuego · encender","mechero/flama.cala":"fuego · encender","mechero/manguera.desliza":"hule · deslizar","mechero/manguera.revisa":"hule · golpe suave","mechero/manguera.conecta":"hule · golpe suave","mechero/manguera.saca":"hule · golpe suave","mechero/fuga.sisea":"gas · sisear","mechero/sonda.mueve":"metal · clic","mechero/pinzas-crisol.cierra":"metal · golpe","mechero/capsula.asienta":"porcelana · golpe suave","mechero/capsula.cae":"porcelana · golpe","mechero/capsula.limpia":"papel · frotar","mechero/pinza-madera.cierra":"madera · golpe","mechero/pinza-madera.suelta":"madera · golpe suave","mechero/tubo.sale":"vidrio · golpe suave","mechero/tubo.asienta":"vidrio · golpe suave","mechero/tubo.hierve":"agua · burbujear","mechero/tubo.proyecta":"agua · burbuja","mechero/error.avisa":"pantalla · aviso","mechero/preparar.marca":"pantalla · tocar","mechero/gas.sale":"gas · sisear","mechero/flama.arde":"fuego · arder","mechero/alambre.chasquea":"metal · clic","separacion/error.avisa":"pantalla · aviso","separacion/pesa.encaja":"metal · clic","separacion/cuchara.toma":"granos · crujir","separacion/polvo.cae":"granos · verter","separacion/polvo.recoge":"granos · crujir","separacion/papel.vacia":"granos · verter","separacion/papel.llega":"papel · golpe suave","separacion/papel.dobla":"papel · doblar","separacion/papel.embudo":"papel · golpe suave","separacion/papel.moja":"agua · gotear","separacion/papel.tira":"papel · golpe suave","separacion/piseta.chorrea":"agua · verter","separacion/piseta.asienta":"plastico · golpe suave","separacion/probeta.asienta":"vidrio · golpe suave","separacion/probeta.tira":"agua · derramar","separacion/vaso.asienta":"vidrio · golpe suave","separacion/agua.vierte":"agua · verter","separacion/filtro.gota":"agua · gotear","separacion/agitador.mueve":"vidrio · frotar","separacion/agitador.guia":"vidrio · golpe suave","separacion/tela.pone":"metal · golpe suave","separacion/capsula.asienta":"porcelana · golpe suave","separacion/capsula.hierve":"agua · burbujear","separacion/capsula.rompe":"porcelana · romper","separacion/sal.chisporrotea":"granos · crujir","separacion/pinzas.cierra":"metal · golpe","separacion/pinzas.borde":"metal · golpe suave","balanza/pesa.desliza":"metal · deslizar","balanza/pesa.diente":"metal · clic","balanza/pesa.encaja":"metal · clic","balanza/perilla.gira":"metal · girar","balanza/perilla.tope":"metal · golpe","balanza/fiel.tope":"metal · golpe","balanza/muestra.pone":"metal · golpe suave","balanza/muestra.quita":"metal · golpe suave","balanza/recipiente.pone":"vidrio · golpe suave","balanza/base.asienta":"metal · golpe suave","balanza/base.golpe":"metal · golpe","balanza/base.recarga":"metal · golpe","balanza/base.cruje":"metal · crujir","balanza/pano.frota":"tela · frotar","termometro/agua.sirve":"agua · chapotear","termometro/agua.hierve":"agua · burbujear","termometro/agua.chasquea":"agua · burbuja","termometro/vaso.cambia":"vidrio · golpe suave","termometro/vaso.estrella":"vidrio · romper","termometro/termometro.asienta":"vidrio · golpe suave","termometro/termometro.sumerge":"agua · chapotear","termometro/termometro.fondo":"vidrio · golpe suave","termometro/termometro.estrella":"vidrio · romper","termometro/pinza.diente":"metal · clic","termometro/pinza.abajo":"metal · golpe","termometro/lectura.paralaje":"pantalla · aviso","termometro/minuto.marca":"pantalla · tocar","dinamometro/objeto.cuelga":"metal · estirar","dinamometro/objeto.platillo":"metal · golpe suave","dinamometro/objeto.mesa":"metal · golpe suave","dinamometro/resorte.suelta":"metal · estirar","dinamometro/resorte.tope":"metal · golpe","dinamometro/fiel.tope":"metal · golpe","dinamometro/tuerca.diente":"metal · clic","dinamometro/pesa.encaja":"metal · clic","dinamometro/pesa.diente":"metal · clic","dinamometro/error.avisa":"pantalla · aviso","dinamometro/respuesta.bien":"pantalla · tocar","ollin/vaso.hierve":"agua · burbujear","probeta/agua.vierte":"agua · verter","probeta/gota.cae":"agua · gotear","probeta/agua.derrama":"agua · derramar","probeta/probeta.inclina":"vidrio · deslizar","probeta/probeta.asienta":"vidrio · golpe suave","probeta/probeta.rompe":"vidrio · romper","probeta/solido.golpea":"vidrio · golpe","probeta/solido.resbala":"vidrio · golpe suave","probeta/solido.sale":"vidrio · golpe suave","probeta/protector.cambia":"plastico · golpe suave","probeta/error.avisa":"pantalla · aviso","ph/gotero.asienta":"vidrio · golpe suave","ph/gota.cae":"agua · gotear","ph/pipeta.carga":"agua · gotear","ph/envase.abre":"plastico · clic","ph/envase.cierra":"plastico · clic","ph/tira.sale":"papel · golpe suave","ph/tira.sumerge":"agua · chapotear","ph/carta.marca":"papel · golpe suave","ph/mezcla.burbujea":"agua · burbujear","ph/frascos.repone":"vidrio · golpe suave","ph/vaso.lava":"agua · verter","ph/tabla.anota":"pantalla · tocar","ph/error.avisa":"pantalla · aviso","clasifica/ficha.abre":"papel · golpe suave","clasifica/tarjeta.elige":"papel · golpe suave","clasifica/tarjeta.pone":"papel · golpe suave","clasifica/euglena.llega":"papel · golpe suave","clasifica/foto.observa":"pantalla · tocar","clasifica/criterio.cambia":"pantalla · tocar","clasifica/rama.elige":"pantalla · tocar","clasifica/arbol.une":"pantalla · tocar","clasifica/arbol.separa":"pantalla · tocar","clasifica/arbol.compara":"pantalla · tocar","clasifica/vista.cambia":"pantalla · tocar","clasifica/respuesta.bien":"pantalla · tocar","clasifica/respuesta.mal":"pantalla · aviso","clasifica/error.avisa":"pantalla · aviso","vacunas/agente.abre":"papel · golpe suave","vacunas/tarjeta.elige":"papel · golpe suave","vacunas/tarjeta.pone":"papel · golpe suave","vacunas/antibiotico.da":"plastico · sacudir","vacunas/micro.abre":"pantalla · tocar","vacunas/micro.encuentra":"pantalla · tocar","vacunas/electronico.ve":"pantalla · tocar","vacunas/vacunados.cambia":"pantalla · tocar","vacunas/prediccion.elige":"pantalla · tocar","vacunas/brote.suelta":"pantalla · tocar","vacunas/contagio.cuenta":"pantalla · tocar","vacunas/brote.termina":"pantalla · tocar","vacunas/conclusion.anota":"pantalla · tocar","vacunas/vista.cambia":"pantalla · tocar","vacunas/respuesta.bien":"pantalla · tocar","vacunas/respuesta.mal":"pantalla · aviso","vacunas/error.avisa":"pantalla · aviso"};var jE=[["kit/sonidos/anillo-dioptrias","plastico","girar","estereoscopio/dioptrias",2.9],["kit/sonidos/boton-luz","hule","clic","estereoscopio/interruptor",2.9],["kit/sonidos/carro","metal","deslizar","microscopio/carro",2.9],["kit/sonidos/cremallera","plastico","girar","estereoscopio/enfoque",2.9],["kit/sonidos/flama","fuego","arder","mechero/flama",34.1],["kit/sonidos/hervor","agua","burbujear","termometro/hervor",26.4],["kit/sonidos/interruptor-balancin","plastico","clic","microscopio/interruptor",2.5],["kit/sonidos/palanca-diafragma","metal","deslizar","microscopio/diafragma",2.9],["kit/sonidos/perilla-luz","plastico","girar","microscopio/luz",2.5],["kit/sonidos/pinza-platina","metal","golpe","estereoscopio/pinzas",2.9],["kit/sonidos/pinza-resorte","metal","golpe","microscopio/pinza",3.7],["kit/sonidos/placa","plastico","golpe suave","estereoscopio/placa",4.5],["kit/sonidos/revolver","metal","clic","microscopio/revolver",2.9],["kit/sonidos/selector-aumentos","plastico","clic","estereoscopio/selector",4.1],["kit/sonidos/tornillo-macro","metal","girar","microscopio/macro",2.9],["kit/sonidos/tornillo-micro","metal","girar","microscopio/micro",1.5],["kit/sonidos/tubos","plastico","deslizar","estereoscopio/tubos",3.3],["mechero/sonidos/cerillo","cerillo","raspar","mechero/cerillo",11.7],["mechero/sonidos/collarin","metal","girar","mechero/collarin",10.4],["mechero/sonidos/encendido","fuego","encender","mechero/encendido",8.5],["mechero/sonidos/gas","gas","sisear","mechero/gas",31.7],["~/balanza-base-b","madera","golpe","balanza/base",12.3],["~/balanza-base-c","madera","golpe","balanza/base",6.2],["~/balanza-base-d","madera","golpe","balanza/base",6.6],["~/balanza-fiel-tope-b","metal","golpe","balanza/fiel-tope",7.8],["~/balanza-fiel-tope-c","metal","golpe","balanza/fiel-tope",11.5],["~/balanza-fiel-tope-d","metal","golpe","balanza/fiel-tope",2.9],["~/balanza-fiel-tope-e","metal","golpe","balanza/fiel-tope",7.2],["~/balanza-muestra-b","metal","golpe suave","balanza/muestra",9.2],["~/balanza-muestra-c","metal","golpe suave","balanza/muestra",4.3],["~/balanza-muestra-d","metal","golpe suave","balanza/muestra",9.6],["~/balanza-muestra-e","metal","golpe suave","balanza/muestra",10.4],["~/balanza-pesa-desliza-b","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-c","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-d","metal","deslizar","balanza/pesa-desliza",20],["~/balanza-pesa-desliza-e","metal","deslizar","balanza/pesa-desliza",14.9],["~/balanza-pesa-muesca-b","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-c","metal","clic","balanza/pesa-muesca",7.2],["~/balanza-pesa-muesca-d","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-pesa-muesca-e","metal","clic","balanza/pesa-muesca",9.4],["~/balanza-recipiente-b","vidrio","golpe suave","balanza/recipiente",5.6],["~/balanza-recipiente-c","vidrio","golpe suave","balanza/recipiente",2.9],["~/balanza-recipiente-d","vidrio","golpe suave","balanza/recipiente",3.3],["~/balanza-recipiente-e","vidrio","golpe suave","balanza/recipiente",10.9],["~/balanza-tornillo-cero-b","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-c","metal","girar","balanza/tornillo-cero",20],["~/balanza-tornillo-cero-d","metal","girar","balanza/tornillo-cero",20],["~/clasifica-boton-b","pantalla","tocar","clasifica/boton",3.3],["~/clasifica-boton-c","pantalla","tocar","clasifica/boton",2.1],["~/clasifica-boton-d","pantalla","tocar","clasifica/boton",3.7],["~/clasifica-tarjeta-b","papel","golpe suave","clasifica/tarjeta",8.8],["~/clasifica-tarjeta-c","papel","golpe suave","clasifica/tarjeta",2.9],["~/clasifica-tarjeta-d","papel","golpe suave","clasifica/tarjeta",4.5],["~/clasifica-tarjeta-e","papel","golpe suave","clasifica/tarjeta",3.1],["~/dinamometro-cilindro-mesa-b","metal","golpe","dinamometro/cilindro-mesa",3.7],["~/dinamometro-cilindro-mesa-c","metal","golpe","dinamometro/cilindro-mesa",13.1],["~/dinamometro-cilindro-mesa-d","metal","golpe","dinamometro/cilindro-mesa",10.4],["~/dinamometro-cilindro-mesa-e","metal","golpe","dinamometro/cilindro-mesa",10.7],["~/dinamometro-pesa-desliza-b","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-desliza-c","metal","deslizar","dinamometro/pesa-desliza",14.1],["~/dinamometro-pesa-desliza-d","metal","deslizar","dinamometro/pesa-desliza",11.7],["~/dinamometro-pesa-desliza-e","metal","deslizar","dinamometro/pesa-desliza",20],["~/dinamometro-pesa-platillo-b","metal","golpe suave","dinamometro/pesa-platillo",3.3],["~/dinamometro-pesa-platillo-c","metal","golpe suave","dinamometro/pesa-platillo",2.5],["~/dinamometro-pesa-platillo-d","metal","golpe suave","dinamometro/pesa-platillo",6.6],["~/dinamometro-pesa-platillo-e","metal","golpe suave","dinamometro/pesa-platillo",6.4],["~/dinamometro-resorte-b","metal","estirar","dinamometro/resorte",24.3],["~/dinamometro-resorte-c","metal","estirar","dinamometro/resorte",27.4],["~/dinamometro-resorte-d","metal","estirar","dinamometro/resorte",9.6],["~/dinamometro-resorte-e","metal","estirar","dinamometro/resorte",23.5],["~/dinamometro-soltar-b","metal","golpe","dinamometro/soltar",10.7],["~/dinamometro-soltar-c","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-soltar-d","metal","golpe","dinamometro/soltar",20.7],["~/dinamometro-soltar-e","metal","golpe","dinamometro/soltar",7.2],["~/dinamometro-tope-b","plastico","golpe","dinamometro/tope",3.5],["~/dinamometro-tope-c","plastico","golpe","dinamometro/tope",8.4],["~/dinamometro-tope-d","plastico","golpe","dinamometro/tope",3.3],["~/dinamometro-tope-e","plastico","golpe","dinamometro/tope",2.5],["~/dinamometro-tornillo-cero-b","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-c","metal","girar","dinamometro/tornillo-cero",20],["~/dinamometro-tornillo-cero-d","metal","girar","dinamometro/tornillo-cero",19.6],["~/dinamometro-tornillo-cero-e","metal","girar","dinamometro/tornillo-cero",20],["~/estereoscopio-dioptrias-b","plastico","girar","estereoscopio/dioptrias",12.3],["~/estereoscopio-dioptrias-c","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-d","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-dioptrias-e","plastico","girar","estereoscopio/dioptrias",20],["~/estereoscopio-enfoque-b","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-c","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-d","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-enfoque-e","plastico","girar","estereoscopio/enfoque",20],["~/estereoscopio-interruptor-b","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-interruptor-c","hule","clic","estereoscopio/interruptor",7.8],["~/estereoscopio-interruptor-d","hule","clic","estereoscopio/interruptor",7.4],["~/estereoscopio-interruptor-e","hule","clic","estereoscopio/interruptor",7.6],["~/estereoscopio-pinzas-b","metal","golpe","estereoscopio/pinzas",6.8],["~/estereoscopio-pinzas-c","metal","golpe","estereoscopio/pinzas",7.2],["~/estereoscopio-pinzas-d","metal","golpe","estereoscopio/pinzas",7],["~/estereoscopio-pinzas-e","metal","golpe","estereoscopio/pinzas",9.2],["~/estereoscopio-placa-b","plastico","golpe suave","estereoscopio/placa",5.1],["~/estereoscopio-placa-c","plastico","golpe suave","estereoscopio/placa",5.6],["~/estereoscopio-placa-d","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-placa-e","plastico","golpe suave","estereoscopio/placa",2.9],["~/estereoscopio-selector-b","plastico","clic","estereoscopio/selector",10.7],["~/estereoscopio-selector-c","plastico","clic","estereoscopio/selector",14.9],["~/estereoscopio-selector-d","plastico","clic","estereoscopio/selector",24.9],["~/estereoscopio-selector-e","plastico","clic","estereoscopio/selector",8.2],["~/estereoscopio-tubos-b","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-c","plastico","deslizar","estereoscopio/tubos",20],["~/estereoscopio-tubos-d","plastico","deslizar","estereoscopio/tubos",9],["~/estereoscopio-tubos-e","plastico","deslizar","estereoscopio/tubos",20],["~/mechero-borboteo-b","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-c","agua","burbuja","mechero/borboteo",27.4],["~/mechero-borboteo-d","agua","burbuja","mechero/borboteo",27.4],["~/mechero-capsula-b","porcelana","golpe suave","mechero/capsula",15.6],["~/mechero-capsula-c","porcelana","golpe suave","mechero/capsula",2.5],["~/mechero-capsula-d","porcelana","golpe suave","mechero/capsula",3.1],["~/mechero-cerillo-b","cerillo","raspar","mechero/cerillo",2.5],["~/mechero-cerillo-c","cerillo","raspar","mechero/cerillo",8.6],["~/mechero-cerillo-d","cerillo","raspar","mechero/cerillo",4.3],["~/mechero-cerillo-e","cerillo","raspar","mechero/cerillo",27.4],["~/mechero-collarin-b","metal","girar","mechero/collarin",20],["~/mechero-collarin-c","metal","girar","mechero/collarin",20],["~/mechero-collarin-d","metal","girar","mechero/collarin",20],["~/mechero-encendido-b","fuego","encender","mechero/encendido",13.7],["~/mechero-encendido-c","fuego","encender","mechero/encendido",23.1],["~/mechero-encendido-d","fuego","encender","mechero/encendido",10],["~/mechero-encendido-e","fuego","encender","mechero/encendido",4.9],["~/mechero-flama-b","fuego","arder","mechero/flama",20],["~/mechero-flama-c","fuego","arder","mechero/flama",20],["~/mechero-flama-d","fuego","arder","mechero/flama",20],["~/mechero-flama-e","fuego","arder","mechero/flama",20],["~/mechero-gas-b","gas","sisear","mechero/gas",20],["~/mechero-gas-c","gas","sisear","mechero/gas",20],["~/mechero-gas-d","gas","sisear","mechero/gas",20],["~/mechero-gas-e","gas","sisear","mechero/gas",20],["~/mechero-llave-gas-b","metal","girar","mechero/llave-gas",20],["~/mechero-llave-gas-c","metal","girar","mechero/llave-gas",11.9],["~/mechero-llave-gas-d","metal","girar","mechero/llave-gas",20],["~/mechero-manguera-b","hule","golpe suave","mechero/manguera",9],["~/mechero-manguera-c","hule","golpe suave","mechero/manguera",8.8],["~/mechero-manguera-d","hule","golpe suave","mechero/manguera",11.9],["~/mechero-papel-b","papel","frotar","mechero/papel",20],["~/mechero-papel-c","papel","frotar","mechero/papel",20],["~/mechero-papel-d","papel","frotar","mechero/papel",13.9],["~/mechero-pinza-madera-b","madera","golpe","mechero/pinza-madera",7.2],["~/mechero-pinza-madera-c","madera","golpe","mechero/pinza-madera",7],["~/mechero-pinza-madera-d","madera","golpe","mechero/pinza-madera",3.5],["~/mechero-pinzas-crisol-b","metal","golpe","mechero/pinzas-crisol",2.7],["~/mechero-pinzas-crisol-c","metal","golpe","mechero/pinzas-crisol",7.8],["~/mechero-pinzas-crisol-d","metal","golpe","mechero/pinzas-crisol",8],["~/mechero-sonda-b","metal","golpe suave","mechero/sonda",2.9],["~/mechero-sonda-c","metal","golpe suave","mechero/sonda",9],["~/mechero-sonda-d","metal","golpe suave","mechero/sonda",20.7],["~/mechero-sonda-e","metal","golpe suave","mechero/sonda",12.9],["~/mechero-tubo-ensayo-b","vidrio","golpe suave","mechero/tubo-ensayo",2.9],["~/mechero-tubo-ensayo-c","vidrio","golpe suave","mechero/tubo-ensayo",3.5],["~/mechero-tubo-ensayo-d","vidrio","golpe suave","mechero/tubo-ensayo",3.9],["~/microscopio-carro-b","metal","deslizar","microscopio/carro",20],["~/microscopio-carro-c","metal","deslizar","microscopio/carro",19.8],["~/microscopio-carro-d","metal","deslizar","microscopio/carro",13.9],["~/microscopio-carro-e","metal","deslizar","microscopio/carro",20],["~/microscopio-crujido-b","vidrio","crujir","microscopio/crujido",5.8],["~/microscopio-crujido-c","vidrio","crujir","microscopio/crujido",3.7],["~/microscopio-crujido-d","vidrio","crujir","microscopio/crujido",24.5],["~/microscopio-crujido-e","vidrio","crujir","microscopio/crujido",3.5],["~/microscopio-diafragma-b","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-c","metal","deslizar","microscopio/diafragma",20],["~/microscopio-diafragma-d","metal","deslizar","microscopio/diafragma",20],["~/microscopio-interruptor-b","plastico","clic","microscopio/interruptor",7.2],["~/microscopio-interruptor-c","plastico","clic","microscopio/interruptor",5.1],["~/microscopio-interruptor-d","plastico","clic","microscopio/interruptor",4.1],["~/microscopio-interruptor-e","plastico","clic","microscopio/interruptor",4.3],["~/microscopio-laminilla-b","vidrio","golpe suave","microscopio/laminilla",3.9],["~/microscopio-laminilla-c","vidrio","golpe suave","microscopio/laminilla",2.5],["~/microscopio-laminilla-d","vidrio","golpe suave","microscopio/laminilla",8.8],["~/microscopio-laminilla-e","vidrio","golpe suave","microscopio/laminilla",2.9],["~/microscopio-luz-b","plastico","girar","microscopio/luz",20],["~/microscopio-luz-c","plastico","girar","microscopio/luz",20],["~/microscopio-luz-d","plastico","girar","microscopio/luz",20],["~/microscopio-luz-e","plastico","girar","microscopio/luz",20],["~/microscopio-macro-b","metal","girar","microscopio/macro",20],["~/microscopio-macro-c","metal","girar","microscopio/macro",20],["~/microscopio-macro-d","metal","girar","microscopio/macro",20],["~/microscopio-macro-e","metal","girar","microscopio/macro",20],["~/microscopio-micro-b","metal","girar","microscopio/micro",20],["~/microscopio-micro-c","metal","girar","microscopio/micro",20],["~/microscopio-micro-d","metal","girar","microscopio/micro",20],["~/microscopio-micro-e","metal","girar","microscopio/micro",20],["~/microscopio-pinza-b","metal","golpe","microscopio/pinza",7],["~/microscopio-pinza-c","metal","golpe","microscopio/pinza",8.6],["~/microscopio-pinza-d","metal","golpe","microscopio/pinza",2.5],["~/microscopio-pinza-e","metal","golpe","microscopio/pinza",2.3],["~/microscopio-revolver-b","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-c","metal","clic","microscopio/revolver",7.4],["~/microscopio-revolver-d","metal","clic","microscopio/revolver",7.6],["~/microscopio-revolver-e","metal","clic","microscopio/revolver",8.6],["~/ph-carta-b","papel","golpe suave","ph/carta",3.3],["~/ph-carta-c","papel","golpe suave","ph/carta",12.3],["~/ph-carta-d","papel","golpe suave","ph/carta",3.3],["~/ph-carta-e","papel","golpe suave","ph/carta",7.2],["~/ph-efervescencia-b","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-c","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-d","agua","burbujear","ph/efervescencia",20],["~/ph-efervescencia-e","agua","burbujear","ph/efervescencia",20],["~/ph-envase-b","plastico","clic","ph/envase",3.5],["~/ph-envase-c","plastico","clic","ph/envase",7.4],["~/ph-envase-d","plastico","clic","ph/envase",7.2],["~/ph-envase-e","plastico","clic","ph/envase",3.1],["~/ph-gota-b","agua","gotear","ph/gota",2.7],["~/ph-gota-c","agua","gotear","ph/gota",19],["~/ph-gota-d","agua","gotear","ph/gota",27],["~/ph-gotero-frasco-b","vidrio","golpe suave","ph/gotero-frasco",8.8],["~/ph-gotero-frasco-c","vidrio","golpe suave","ph/gotero-frasco",7.8],["~/ph-gotero-frasco-d","vidrio","golpe suave","ph/gotero-frasco",3.7],["~/ph-gotero-frasco-e","vidrio","golpe suave","ph/gotero-frasco",3.3],["~/ph-lavar-b","agua","verter","ph/lavar",20],["~/ph-lavar-c","agua","verter","ph/lavar",18],["~/ph-lavar-d","agua","verter","ph/lavar",20],["~/ph-lavar-e","agua","verter","ph/lavar",20],["~/ph-tira-b","papel","golpe suave","ph/tira",5.3],["~/ph-tira-c","papel","golpe suave","ph/tira",4.5],["~/ph-tira-d","papel","golpe suave","ph/tira",4.3],["~/ph-tira-e","papel","golpe suave","ph/tira",24.3],["~/ph-tira-mojada-b","agua","chapotear","ph/tira-mojada",7.4],["~/ph-tira-mojada-c","agua","chapotear","ph/tira-mojada",2.5],["~/ph-tira-mojada-d","agua","chapotear","ph/tira-mojada",2.7],["~/ph-tira-mojada-e","agua","chapotear","ph/tira-mojada",2.7],["~/prensa-jeringas-abrazadera-b","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-c","metal","clic","prensa-jeringas/abrazadera",20.7],["~/prensa-jeringas-abrazadera-d","metal","clic","prensa-jeringas/abrazadera",2.5],["~/prensa-jeringas-burbuja-b","agua","burbuja","prensa-jeringas/burbuja",12.7],["~/prensa-jeringas-burbuja-c","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-burbuja-d","agua","burbuja","prensa-jeringas/burbuja",20.2],["~/prensa-jeringas-burbuja-e","agua","burbuja","prensa-jeringas/burbuja",27.4],["~/prensa-jeringas-doblez-b","plastico","doblar","prensa-jeringas/doblez",4.5],["~/prensa-jeringas-doblez-c","plastico","doblar","prensa-jeringas/doblez",17.2],["~/prensa-jeringas-doblez-d","plastico","doblar","prensa-jeringas/doblez",4.1],["~/prensa-jeringas-doblez-e","plastico","doblar","prensa-jeringas/doblez",19.6],["~/prensa-jeringas-embolo-b","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-c","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-d","hule","frotar","prensa-jeringas/embolo",20],["~/prensa-jeringas-embolo-e","hule","frotar","prensa-jeringas/embolo",12.3],["~/prensa-jeringas-manguera-b","plastico","golpe suave","prensa-jeringas/manguera",11.1],["~/prensa-jeringas-manguera-c","plastico","golpe suave","prensa-jeringas/manguera",2.5],["~/prensa-jeringas-manguera-d","plastico","golpe suave","prensa-jeringas/manguera",8],["~/prensa-jeringas-manguera-e","plastico","golpe suave","prensa-jeringas/manguera",2.7],["~/prensa-jeringas-pesa-b","metal","golpe suave","prensa-jeringas/pesa",4.3],["~/prensa-jeringas-pesa-c","metal","golpe suave","prensa-jeringas/pesa",9.6],["~/prensa-jeringas-pesa-d","metal","golpe suave","prensa-jeringas/pesa",6],["~/prensa-jeringas-pesa-e","metal","golpe suave","prensa-jeringas/pesa",9.4],["~/prensa-jeringas-regla-b","plastico","golpe suave","prensa-jeringas/regla",9.2],["~/prensa-jeringas-regla-c","plastico","golpe suave","prensa-jeringas/regla",15.3],["~/prensa-jeringas-regla-d","plastico","golpe suave","prensa-jeringas/regla",6],["~/prensa-jeringas-regla-e","plastico","golpe suave","prensa-jeringas/regla",7.8],["~/prensa-jeringas-tope-b","metal","golpe","prensa-jeringas/tope",4.3],["~/prensa-jeringas-tope-c","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-tope-d","metal","golpe","prensa-jeringas/tope",6],["~/prensa-jeringas-tope-e","metal","golpe","prensa-jeringas/tope",7.6],["~/prensa-jeringas-trapo-b","tela","frotar","prensa-jeringas/trapo",10.2],["~/prensa-jeringas-trapo-c","tela","frotar","prensa-jeringas/trapo",20],["~/prensa-jeringas-trapo-d","tela","frotar","prensa-jeringas/trapo",20],["~/probeta-derrame-b","agua","derramar","probeta/derrame",8.6],["~/probeta-derrame-c","agua","derramar","probeta/derrame",16],["~/probeta-derrame-d","agua","derramar","probeta/derrame",27.4],["~/probeta-gota-b","agua","gotear","probeta/gota",2.7],["~/probeta-gota-c","agua","gotear","probeta/gota",3.5],["~/probeta-gota-d","agua","gotear","probeta/gota",7.6],["~/probeta-gota-e","agua","gotear","probeta/gota",3.3],["~/probeta-inclinar-b","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-c","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-d","vidrio","deslizar","probeta/inclinar",20],["~/probeta-inclinar-e","vidrio","deslizar","probeta/inclinar",20],["~/probeta-protector-b","plastico","golpe suave","probeta/protector",7.8],["~/probeta-protector-c","plastico","golpe suave","probeta/protector",4.1],["~/probeta-protector-d","plastico","golpe suave","probeta/protector",10.9],["~/probeta-protector-e","plastico","golpe suave","probeta/protector",8.2],["~/probeta-rotura-b","vidrio","romper","probeta/rotura",27.4],["~/probeta-rotura-c","vidrio","romper","probeta/rotura",6.2],["~/probeta-rotura-d","vidrio","romper","probeta/rotura",10.9],["~/probeta-rotura-e","vidrio","romper","probeta/rotura",4.9],["~/probeta-solido-b","vidrio","golpe","probeta/solido",9.6],["~/probeta-solido-c","vidrio","golpe","probeta/solido",8.2],["~/probeta-solido-d","vidrio","golpe","probeta/solido",15.8],["~/probeta-solido-e","vidrio","golpe","probeta/solido",7.2],["~/probeta-vertido-b","agua","verter","probeta/vertido",20],["~/probeta-vertido-c","agua","verter","probeta/vertido",20],["~/probeta-vertido-d","agua","verter","probeta/vertido",20],["~/probeta-vertido-e","agua","verter","probeta/vertido",20],["~/probeta-vidrio-b","vidrio","golpe suave","probeta/vidrio",4.5],["~/probeta-vidrio-c","vidrio","golpe suave","probeta/vidrio",5.1],["~/probeta-vidrio-d","vidrio","golpe suave","probeta/vidrio",2.7],["~/probeta-vidrio-e","vidrio","golpe suave","probeta/vidrio",8.6],["~/separacion-agitador-b","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-c","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-d","vidrio","frotar","separacion/agitador",20],["~/separacion-agitador-e","vidrio","frotar","separacion/agitador",20],["~/separacion-capsula-b","porcelana","golpe suave","separacion/capsula",9.4],["~/separacion-capsula-c","porcelana","golpe suave","separacion/capsula",5.3],["~/separacion-capsula-d","porcelana","golpe suave","separacion/capsula",9.8],["~/separacion-capsula-e","porcelana","golpe suave","separacion/capsula",8.8],["~/separacion-chisporroteo-b","granos","crujir","separacion/chisporroteo",3.5],["~/separacion-chisporroteo-c","granos","crujir","separacion/chisporroteo",8],["~/separacion-chisporroteo-d","granos","crujir","separacion/chisporroteo",9.6],["~/separacion-chisporroteo-e","granos","crujir","separacion/chisporroteo",13.9],["~/separacion-gota-b","agua","gotear","separacion/gota",10],["~/separacion-gota-c","agua","gotear","separacion/gota",26.2],["~/separacion-gota-d","agua","gotear","separacion/gota",7.2],["~/separacion-gota-e","agua","gotear","separacion/gota",2.3],["~/separacion-hervor-b","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-c","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-d","agua","burbujear","separacion/hervor",20],["~/separacion-hervor-e","agua","burbujear","separacion/hervor",20],["~/separacion-papel-b","papel","doblar","separacion/papel",8.8],["~/separacion-papel-c","papel","doblar","separacion/papel",9.6],["~/separacion-papel-d","papel","doblar","separacion/papel",11.5],["~/separacion-pesa-b","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-c","metal","clic","separacion/pesa",5.6],["~/separacion-pesa-d","metal","clic","separacion/pesa",10.4],["~/separacion-pinzas-b","metal","clic","separacion/pinzas",8],["~/separacion-pinzas-c","metal","clic","separacion/pinzas",7.8],["~/separacion-pinzas-d","metal","clic","separacion/pinzas",2.7],["~/separacion-pinzas-e","metal","clic","separacion/pinzas",7.2],["~/separacion-piseta-b","plastico","apretar","separacion/piseta",14.9],["~/separacion-piseta-c","plastico","apretar","separacion/piseta",14.5],["~/separacion-piseta-d","plastico","apretar","separacion/piseta",13.7],["~/separacion-piseta-e","plastico","apretar","separacion/piseta",27.4],["~/separacion-polvo-b","granos","verter","separacion/polvo",20],["~/separacion-polvo-c","granos","verter","separacion/polvo",11.1],["~/separacion-polvo-d","granos","verter","separacion/polvo",20],["~/separacion-polvo-e","granos","verter","separacion/polvo",20],["~/separacion-rotura-b","porcelana","romper","separacion/rotura",9.8],["~/separacion-rotura-c","porcelana","romper","separacion/rotura",5.3],["~/separacion-rotura-d","porcelana","romper","separacion/rotura",4.3],["~/separacion-rotura-e","porcelana","romper","separacion/rotura",7.8],["~/separacion-tela-b","metal","golpe suave","separacion/tela",13.5],["~/separacion-tela-c","metal","golpe suave","separacion/tela",13.9],["~/separacion-tela-d","metal","golpe suave","separacion/tela",13.3],["~/separacion-verter-b","agua","verter","separacion/verter",20],["~/separacion-verter-c","agua","verter","separacion/verter",20],["~/separacion-verter-d","agua","verter","separacion/verter",20],["~/separacion-verter-e","agua","verter","separacion/verter",20],["~/termometro-bulbo-b","vidrio","golpe suave","termometro/bulbo",9],["~/termometro-bulbo-c","vidrio","golpe suave","termometro/bulbo",6.6],["~/termometro-bulbo-d","vidrio","golpe suave","termometro/bulbo",7.2],["~/termometro-bulbo-e","vidrio","golpe suave","termometro/bulbo",4.7],["~/termometro-hervor-b","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-c","agua","burbujear","termometro/hervor",20],["~/termometro-hervor-d","agua","burbujear","termometro/hervor",20],["~/termometro-minuto-b","plastico","clic","termometro/minuto",8],["~/termometro-minuto-c","plastico","clic","termometro/minuto",7.2],["~/termometro-minuto-d","plastico","clic","termometro/minuto",4.5],["~/termometro-pinza-b","metal","clic","termometro/pinza",12.5],["~/termometro-pinza-c","metal","clic","termometro/pinza",8],["~/termometro-pinza-d","metal","clic","termometro/pinza",9.2],["~/termometro-rotura-b","vidrio","romper","termometro/rotura",3.3],["~/termometro-rotura-c","vidrio","romper","termometro/rotura",8.6],["~/termometro-rotura-d","vidrio","romper","termometro/rotura",5.6],["~/termometro-servir-b","agua","verter","termometro/servir",20],["~/termometro-servir-c","agua","verter","termometro/servir",20],["~/termometro-servir-d","agua","verter","termometro/servir",20],["~/termometro-soporte-b","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-c","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-d","metal","deslizar","termometro/soporte",20],["~/termometro-soporte-e","metal","deslizar","termometro/soporte",20],["~/termometro-vaso-b","vidrio","golpe suave","termometro/vaso",2.9],["~/termometro-vaso-c","vidrio","golpe suave","termometro/vaso",8.8],["~/termometro-vaso-d","vidrio","golpe suave","termometro/vaso",2.7],["~/termometro-vaso-e","vidrio","golpe suave","termometro/vaso",8.4],["~/vacunas-antibiotico-b","plastico","sacudir","vacunas/antibiotico",6.6],["~/vacunas-antibiotico-c","plastico","sacudir","vacunas/antibiotico",10.2],["~/vacunas-antibiotico-d","plastico","sacudir","vacunas/antibiotico",9.2],["~/vacunas-antibiotico-e","plastico","sacudir","vacunas/antibiotico",6.2],["~/vacunas-boton-b","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-boton-c","pantalla","tocar","vacunas/boton",2.9],["~/vacunas-boton-d","pantalla","tocar","vacunas/boton",7.4],["~/vacunas-boton-e","pantalla","tocar","vacunas/boton",2.3],["~/vacunas-contagio-b","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-c","pantalla","aviso","vacunas/contagio",2.5],["~/vacunas-contagio-d","pantalla","aviso","vacunas/contagio",7.8],["~/vacunas-contagio-e","pantalla","aviso","vacunas/contagio",2.7],["~/vacunas-tarjeta-b","papel","golpe suave","vacunas/tarjeta",4.3],["~/vacunas-tarjeta-c","papel","golpe suave","vacunas/tarjeta",8.6],["~/vacunas-tarjeta-d","papel","golpe suave","vacunas/tarjeta",9.4],["~/vacunas-tarjeta-e","papel","golpe suave","vacunas/tarjeta",11.9],["sonidos-piezas/burbuja","agua","burbuja","prensa-jeringas/burbuja",13.2],["sonidos-piezas/embolo","hule","frotar","prensa-jeringas/embolo",8.9],["sonidos-piezas/gotero","agua","gotear","ph/gota",4.1],["sonidos-piezas/manguera","plastico","golpe suave","prensa-jeringas/manguera",2],["sonidos-piezas/papel","papel","doblar","separacion/papel",12.9],["sonidos-piezas/polvo","granos","verter","separacion/polvo",17],["sonidos-piezas/resorte","metal","estirar","dinamometro/resorte",10.6],["sonidos-piezas/termometro","vidrio","golpe suave","termometro/bulbo",5.3],["sonidos-piezas/tira","papel","golpe suave","ph/tira",3.4],["sonidos-piezas/trapo","tela","frotar","prensa-jeringas/trapo",10.6]],$0=jE.map(([i,e,t,n,r])=>({archivo:i.replace("~/","sala-sonidos/candidatos/"),material:e,accion:t,origen:n,kb:r}));var Z0=[];var HE=.6,VE=.04,WE={clic:"interruptor",golpe:"tope","golpe suave":"tope",gotear:"gota",crujir:"crujido"},qE=()=>performance.now()/1e3,Jp=[],Hr={},$p=new Map,Ei=K0({reloj:qE,encendido:pu});function eb(){Hr=Y0($n,$0,[...Z0,...Jp]);for(let i of $p.values())i._declarar()}eb();function tb(i){let e=[...new Set((i||[]).filter(t=>typeof t=="string"))].sort();e.join("|")!==Jp.join("|")&&(Jp=e,eb())}var XE=()=>({...Hr});var nl=[],YE=!1,Zp=!1,bu=0,Q0=0;function nb(i){let e=bu?Math.min(.25,(i-bu)/1e3):0;bu=i;let t=YE||typeof document<"u"&&document.hidden;for(let n of nl){let r=0;if(!t)try{r=n.fuente()}catch{r=0}let a=Hr[n.ev],{accion:o}=jr($n[n.ev]),{nivel:s,golpes:l}=J0(n.estado,r,e,n.curva,n.clase);if(n.clase==="continuo"){let c=Ei.nivel(n.ev,{sonido:a?.archivo||null,accion:o,nivel:s});n.archivo&&n.archivo!==a?.archivo&&fu(n.archivo,!1,0),n.archivo=a?.archivo||null,n.archivo&&fu(n.archivo,c>0,c)}else for(let c=0;c<l;c++)n.S.suena(n.hecho)}nl.length?requestAnimationFrame(nb):(Zp=!1,bu=0)}function ib({pieza:i,paso:e}){e&&(Ei.ponerPaso(e),Q0||(Q0=setInterval(()=>Ei.marcarPaso(),100)));let t=Object.keys($n).filter(o=>o.startsWith(i+"/"));t.length||console.warn(`Caquiztli: la pieza «${i}» no tiene eventos en kit/sonidos/eventos.js`);let n=o=>o.slice(i.length+1),r={_declarar(){let o={};for(let s of t){let l=Hr[s],{accion:c}=jr($n[s]),u=xr[c];o[n(s)]={archivo:l?.archivo,gan:HE,varia:u.clase==="continuo"?0:VE,cada:0,continuo:u.clase==="continuo",respaldo:WE[c]}}j0(i,o)},suena(o,{fuerza:s=1}={}){let l=i+"/"+o;if(!$n[l])return a(l);let c=Hr[l],{accion:u}=jr($n[l]),h=Ei.pedir(l,{sonido:c?.archivo||null,accion:u});return h.sono&&H0(l,s),h.sono},mueve(o,s,l){let c=i+"/"+o;if(!$n[c])return a(c);let u=Hr[c],{accion:h}=jr($n[c]),m=Ei.pedir(c,{sonido:u?.archivo||null,accion:h});return m.sono&&W0(c,s,l),m.sono},seguir(o,s,{curva:l=[0,0,1,1]}={}){let c=i+"/"+o;if(!$n[c])return a(c),()=>{};let u=xr[jr($n[c]).accion].clase,h={S:r,ev:c,hecho:o,fuente:s,curva:l,clase:u,estado:{acum:0},archivo:null};return nl.push(h),!Zp&&typeof requestAnimationFrame<"u"&&(Zp=!0,requestAnimationFrame(nb)),()=>{let m=nl.indexOf(h);m>=0&&nl.splice(m,1);let p=Hr[c];u==="continuo"&&(Ei.nivel(c,{sonido:p?.archivo||null,accion:jr($n[c]).accion,nivel:0}),p?.archivo&&fu(p.archivo,!1,0))}},eventos:()=>t.slice(),eleccion:()=>Object.fromEntries(t.map(o=>[o,Hr[o]?.archivo||null])),registro:Ei.registro,vaciarRegistro:Ei.vaciar,quitar(){$p.delete(i)}};function a(o){return Ei.pedir(o,{sonido:null,accion:"golpe",declarado:!1}),console.warn(`Caquiztli: «${o}» no está declarado en kit/sonidos/eventos.js`),!1}return $p.set(i,r),r._declarar(),r}tb(Ma("sonidosVetados"));Ks(i=>tb(i.valor),"sonidosVetados");window.__caquiztli={registro:Ei.registro,vaciar:Ei.vaciar,eleccion:XE};var rb={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},KE=new Set(["y","o","no"]),ab="A-Za-z_áéíóúñÁÉÍÓÚÑ",Qp=`\\w${ab.slice(7)}`,JE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Qp}])|(?![${Qp}.]))|([${ab}\\d][${Qp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function $E(i){let e=[],t=JE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(KE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function vu(i){if(typeof i!="string")return null;let e=$E(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,f)=>e[t]&&e[t][g]===f;function o(){let g=s();for(;a("p","o");){t++;let f=s(),v=g;g=_=>v(_)||f(_)}return g}function s(){let g=l();for(;a("p","y");){t++;let f=l(),v=g;g=_=>v(_)&&f(_)}return g}function l(){let g=c();if(!a("id","durante"))return g;t++;let f=e[t++],v=f?.id&&/^(\d+(?:\.\d+)?)s$/.exec(f.id);if(v)f={n:+v[1]};else{if(!f||f.n===void 0||!a("id","s"))throw 0;t++}n=!0;let _=null;return x=>{let M=x.__t??globalThis.performance.now();return g(x)?(_??(_=M),M-_>=f.n*1e3):(_=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return f=>!g(f)}return u()}function u(){let g=m(),f=r();if(a("id","entre")){t++;let v=m();if(!a("p","y"))throw 0;t++;let _=m();return x=>{let M=g(x);return M>=v(x)-1e-9&&M<=_(x)+1e-9}}if(f&&["==","!=","<",">","<=",">="].includes(f.op)){t++;let v=m(),_=f.op,x=h();if(x&&(_==="=="||_==="!="))return _==="=="?y=>Math.abs(g(y)-v(y))<=x(y)+1e-9:y=>Math.abs(g(y)-v(y))>x(y)+1e-9;if(x)throw 0;let M=(y,S)=>typeof y=="number"&&typeof S=="number"?Math.abs(y-S)<1e-9:y===S;return{"==":y=>M(g(y),v(y)),"!=":y=>!M(g(y),v(y)),"<":y=>g(y)<v(y)-1e-9,">":y=>g(y)>v(y)+1e-9,"<=":y=>g(y)<=v(y)+1e-9,">=":y=>g(y)>=v(y)-1e-9}[_]}return g}function h(){if(a("op","±"))return t++,m();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=m();if(!a("op",")"))throw 0;return t++,g}return null}function m(){let g=p();for(;a("op","+")||a("op","-");){let f=e[t++].op,v=p(),_=g;g=f==="+"?x=>_(x)+v(x):x=>_(x)-v(x)}return g}function p(){let g=d();for(;a("op","*")||a("op","/");){let f=e[t++].op,v=d(),_=g;g=f==="*"?x=>_(x)*v(x):x=>_(x)/v(x)}return g}function d(){if(a("op","-")){t++;let g=d();return f=>-g(f)}return b()}function b(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let f=o();if(!a("op",")"))throw 0;return t++,f}if(g.id!==void 0){if(a("op","(")&&rb[g.id]){let v=rb[g.id];t++;let _=[];if(!a("op",")"))for(_.push(o());a("op",",");)t++,_.push(o());if(!a("op",")"))throw 0;return t++,x=>v(..._.map(M=>M(x)))}let f=g.id;return f==="verdadero"||f==="true"?()=>!0:f==="falso"||f==="false"?()=>!1:f==="null"||f==="nulo"?()=>null:v=>f in v?v[f]:f}throw 0}try{let g=o();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var em=["secundaria","prepa","examen"],ZE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function sb(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return tT(await t.json(),e)}function ob(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var QE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function eT(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return em.includes(i)?i:"secundaria"}function tT(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=eT()}={}){let a=ZE.filter(S=>!(S in i)),o=[],s=em.indexOf(r),l=S=>em.indexOf(S.nivel||"secundaria")<=s,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),u=(i.derivadas||[]).map(S=>{let P=t[S.id]||vu(S.formula);return!P&&S.la_calcula!=="pagina"&&o.push(`derivada ${S.id}: ${S.formula}`),[S.id,P]});function h(S){let P={...S};for(let[O,C]of u)C&&(P[O]=C(P));return P}let m=(S,P,O,C)=>{if(O)return O;let k=vu(P);if(!k)return o.push(`${C} ${S}: ${P}`),null;let N=U=>!!k(h(U));return N.durante=k.durante,N},p=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),d=(S,P,O)=>{let C=S.id||`${O}${P+1}`,k=m(C,S.se_cumple,e[C],"paso"),N=(S.textos||[]).map((V,z)=>({f:m(`${C}.textos${z+1}`,V.si,null,"texto"),texto:V.texto})).filter(V=>V.f),U=S.pide_respuesta,G=typeof U=="object"&&U?U:{},q=U?{variable:G.variable||"respuesta",unidad:G.unidad??QE(S.se_cumple),etiqueta:G.etiqueta||S.titulo||ob(S.texto),opciones:G.opciones||S.opciones||null,boton:G.boton||null}:null;return{id:C,titulo:S.titulo||ob(S.texto),corto:S.corto,apunta:S.apunta||null,texto:N.length?V=>N.find(z=>z.f(V))?.texto??S.texto:S.texto,control:S.control||(S.apunta?p[S.apunta]||S.apunta:null),hecho:k||(()=>!1),manual:!k,cadaCuadro:!!k?.durante,pide:q}},b=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:m(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(l).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((P,O)=>{let C=typeof P=="string",k=C?P:P.texto,N=!C&&P.se_cumple?m(`${S.id}.${O+1}`,P.se_cumple,null,"reto"):null;return{...C?{}:P,texto:k,f:N,manual:!N}})})),f=(i.guia||[]).map((S,P)=>d(S,P,"paso")),v={antes:(i.cuidado?.antes||[]).map((S,P)=>d(S,P,"antes")),despues:(i.cuidado?.despues||[]).map((S,P)=>d(S,P,"despues")),seguridad:i.cuidado?.seguridad||[]},_=Object.fromEntries([...v.antes,...f,...v.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])_[S]||a.push(`orden_guiame: ${S}`);let{nota:M,...y}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:o,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(P=>[P,S.nodo]))),controles:i.controles||[],controlDe:p,pasos:f,cuidado:v,guiame:x?x.filter(S=>_[S]).map(S=>_[S]):f,arranqueGuia:y,errores:b,resumenErrores:b.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(l).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Zn=i=>document.getElementById(i),nm=()=>innerWidth<600,Vr=i=>!!i&&!i.hidden&&i.getClientRects().length>0,il={guia:0,conocer:0,avisos:0},_u=()=>{let i=Zn("pasos");return Vr(i)&&!i.classList.contains("minimizada")},xu=()=>Vr(Zn("conocer-banda"))||Zn("b-conocer")?.getAttribute("aria-pressed")==="true";function lb(){let i=Zn("pasos");!nm()||!_u()||!Zn("pasos-pastilla")||(i.classList.add("minimizada"),il.guia++)}function nT(){if(!nm()||!xu())return;let i=Zn("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),il.conocer++):Vr(Zn("ficha"))&&(Zn("ficha").hidden=!0,il.conocer++)}var iT="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function tm(i){if(!nm()||!Vr(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(iT)].filter(s=>!i.contains(s)&&!s.closest(".aviso")&&Vr(s)&&!s.closest("[hidden]")).map(s=>s.getBoundingClientRect()).filter(s=>s.width>0&&s.height>0&&s.right>n.left&&s.left<n.right),a=s=>r.some(l=>l.bottom>s-4&&l.top<s+n.height+4);if(!a(n.top))return;let o=t.bottom-n.height-8;for(let s=8;s<=t.height;s+=8)for(let l of[n.top+s,n.top-s])if(!(l<t.top+4||l>o||a(l))){i.style.top=`${Math.round(l-t.top)}px`,il.avisos++;return}}var cb=!1;function rT(){if(cb||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;cb=!0,window.__paneles=il,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=Zn("pasos"),t=Zn("conocer-banda"),n=Zn("ficha"),r={guia:_u(),conocer:xu(),ficha:Vr(n)},a=()=>{let l={guia:_u(),conocer:xu(),ficha:Vr(n)};l.guia&&!r.guia?nT():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&lb(),r={guia:_u(),conocer:xu(),ficha:Vr(n)}},o=new MutationObserver(a);for(let l of[e,t,n,Zn("b-conocer")])l&&o.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let s=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>tm(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),tm(l))};document.querySelectorAll(".aviso").forEach(s),new MutationObserver(l=>{for(let c of l)for(let u of c.addedNodes)u.nodeType===1&&(u.matches?.(".aviso")&&s(u),u.querySelectorAll?.(".aviso").forEach(s))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(tm)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}rT();var aT=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function ub(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let o=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},s=d=>t.includes(d.id),l=[...i].sort((d,b)=>s(b)-s(d)||d.x-b.x||d.y-b.y),c=d=>[d.y+n,d.y-n-d.h,d.y+n+d.h+2,d.y-n-2*d.h-2].map(b=>({x:d.x-d.w/2,y:b})),u=d=>(a||c)(d).map((b,g)=>{let f=Math.min(Math.max(b.x,o.x0),Math.max(o.x0,o.x1-d.w));return{x:f,y:b.y,lugar:g,x0:f,y0:b.y,x1:f+d.w,y1:b.y+d.h}}),h=[],m={},p=!1;for(let d of l){let b=u(d),g=b.filter(v=>v.y0>=o.y0&&v.y1<=o.y1),f=(g.length?g:b).find(v=>h.every(_=>!aT(v,_,r)));if(f)h.push(f),m[d.id]={x:f.x,y:f.y,lugar:f.lugar};else if(s(d)){let v=g[0]||b[0];h.push(v),m[d.id]={x:v.x,y:v.y,lugar:v.lugar},p=!0}else m[d.id]=null,p=!0}if(p)for(let d of i)s(d)||(m[d.id]=null);return m}var hb=!1;function oT({cada:i=120}={}){if(hb||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;hb=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",o=>{t={x:o.clientX,y:o.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(o){if(requestAnimationFrame(a),o-n<i)return;n=o;let s=document.getElementById("rotulos");if(!s||s.hidden||!s.getClientRects().length)return;let l=s.getBoundingClientRect(),c=[],u=new Map,h=0;for(let d of s.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let b=d.getBoundingClientRect();if(!b.width||!b.height)continue;let g=d.__kx||0,f=d.__ky||0,v="r"+h++;c.push({id:v,x:b.left-g+b.width/2,y:b.top-f,w:b.width,h:b.height}),u.set(v,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let m=[];for(let d of c)u.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&m.push(d.id);if(t&&o-t.t<4e3){let d=null,b=90;for(let g of c){let f=Math.hypot(g.x-t.x,g.y-20-t.y);f<b&&(b=f,d=g.id)}d&&!m.includes(d)&&m.push(d)}let p=ub(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:m,margen:2,lugares:d=>[0,1,2,3].map(b=>({x:d.x-d.w/2,y:d.y+b*(d.h+3)}))});for(let d of c){let b=u.get(d.id),g=p[d.id];if(b.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let f=Math.round(g.x-(d.x-d.w/2)),v=Math.round(g.y-d.y);(f||v)&&r.corridos++,(f!==(b.__kx||0)||v!==(b.__ky||0))&&(b.__kx=f,b.__ky=v,b.style.translate=f||v?`${f}px ${v}px`:"")}}requestAnimationFrame(a)}oT();var Wi=i=>document.getElementById(i),db=(i,e,t)=>Math.min(t,Math.max(e,i));function pb(i){Wi("ficha-titulo").textContent=i[0],Wi("ficha-sirve").textContent=i[1],Wi("ficha-uso").textContent=i[2],Wi("ficha-error").textContent=i[3],Wi("ficha").hidden=!1}function mb({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:o,titulo:s,activo:l=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=ya(),m=new Ir({color:h.uniforms.uColor.value}),p=null,d={nombre:null,t:0,i:0,f:.4};function b(x){if(p?.nombre===x)return;g();let M=i[x];if(!M)return;let y=[];M.traverse(C=>{C.isMesh&&C.material.userData?.tipo&&e(C)===x&&y.push(C)});let S=[],P=new Map;for(let C of y){if(C.material.userData.tipo==="vidrio"){let k=new la(new eo(C.geometry,30),m);k.renderOrder=3,C.add(k),S.push(k)}else{let k=xa(C,u,h);k.renderOrder=3,S.push(k)}if(C.material.isShaderMaterial){if(!P.has(C.material)){let k=C.material.clone();k.uniforms.uSol=qs,k.uniforms.uAtenuar={value:0},P.set(C.material,k)}C.userData.materialOriginal=C.material,C.material=P.get(C.material)}}let O=[];M.traverse(C=>{C.userData?.cvJunta&&C.material.uniforms?.uElegida&&e(C)===x&&(C.material.uniforms.uElegida.value=1,O.push(C))}),p={nombre:x,base:y,extras:S,juntas:O},Wi("etiqueta").textContent=s(x),c()}function g(){if(p){for(let x of p.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of p.juntas)x.material.uniforms.uElegida.value=0;for(let x of p.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);p=null,Wi("etiqueta").hidden=!0,Wi("etiqueta-linea").toggleAttribute("hidden",!0)}}function f(x,M){let y=1/0,S=1/0,P=-1/0,O=-1/0;for(let C=0;C<8;C++){let k=new A(C&1?x.max.x:x.min.x,C&2?x.max.y:x.min.y,C&4?x.max.z:x.min.z).project(n),N=(k.x+1)/2*M.width,U=(1-k.y)/2*M.height;y=Math.min(y,N),P=Math.max(P,N),S=Math.min(S,U),O=Math.max(O,U)}return{x0:y,y0:S,x1:P,y1:O}}function v(){let x=new ht;for(let M of p.base)x.expandByObject(M);return x}function _(){let x=Wi("etiqueta"),M=Wi("etiqueta-linea");if(!p||!l()){x.hidden=!0,M.toggleAttribute("hidden",!0);return}let y=v(),S=y.getCenter(new A).project(n),{r:P,arriba:O,abajo:C}=o(),k=a.getBoundingClientRect(),N=(S.x+1)/2*P.width,U=(1-S.y)/2*P.height;if(S.z>1||N<0||N>P.width||U<0||U>P.height){x.hidden=!0,M.toggleAttribute("hidden",!0);return}x.hidden=!1,M.toggleAttribute("hidden",!1);let G=x.offsetWidth,q=x.offsetHeight,V=8,z=26,H=f(y,P),re=(Ne,ne)=>Ne+d.f*(ne-Ne),le=[{lx:H.x1+z+G/2,ly:U,aire:P.width-V-(H.x1+z+G),dx:re(N,H.x1),dy:U},{lx:H.x0-z-G/2,ly:U,aire:H.x0-z-G-V,dx:re(N,H.x0),dy:U},{lx:N,ly:H.y0-z-q/2,aire:H.y0-z-q-O,dx:N,dy:re(U,H.y0)},{lx:N,ly:H.y1+z+q/2,aire:C-(H.y1+z+q),dx:N,dy:re(U,H.y1)}],Me=Ne=>[db(Ne.lx,G/2+V,P.width-G/2-V),db(Ne.ly,O+q/2,Math.max(O+q/2,C-q/2))],K=performance.now();if(d.nombre!==p.nombre||K-d.t>250){let Ne=F=>{let[W,Y]=Me(F);return[-.4,0,.4].every(D=>!t({clientX:P.left+W+D*G,clientY:P.top+Y}))},ne=(F,W)=>W.aire>F.aire?W:F,ce=le.map((F,W)=>({q:F,i:W})).filter(F=>F.q.aire>=0),I=ce.filter(F=>Ne(F.q)),Q=F=>F.find(W=>W.i<2)||(F.length?F.reduce((W,Y)=>ne(W.q,Y.q)===Y.q?Y:W):null),w=Q(I)||Q(ce);d.i=w?w.i:le.indexOf(ne(ne(le[0],le[1]),ne(le[2],le[3])));let E=le[d.i],L=d.i===0?H.x1:d.i===1?H.x0:N,j=d.i<2?U:d.i===2?H.y0:H.y1;d.f=[.4,.6,.2,0,.8].find(F=>t({clientX:P.left+N+F*(L-N),clientY:P.top+U+F*(j-U)})===p.nombre)??.4,d.nombre=p.nombre,d.t=K,le[d.i]={...E,dx:N+d.f*(L-N),dy:U+d.f*(j-U)}}let oe=le[d.i],[ue,he]=Me(oe);x.dataset.lado=String(le.indexOf(oe));let _e=P.left-k.left,pe=P.top-k.top;x.style.left=`${_e+ue}px`,x.style.top=`${pe+he}px`;let Ee=M.querySelector("line"),De=M.querySelector("circle");Ee.setAttribute("x1",String(ue)),Ee.setAttribute("y1",String(he)),Ee.setAttribute("x2",String(oe.dx)),Ee.setAttribute("y2",String(oe.dy)),De.setAttribute("cx",oe.dx),De.setAttribute("cy",oe.dy)}return{seleccionar:b,quitar:g,colocar:_,caja:v,rectPantalla:f,material:h,actual:()=>p}}function sT(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function Wr(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let m=e(h);return typeof m=="string"?r(m):m!==!1&&(r(""),t.reset()),m};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let m of i.opciones){let p=document.createElement("button");p.type="button",p.className="boton",p.textContent=String(m),p.dataset.valor=String(m),p.addEventListener("click",()=>a(m)),h.append(p)}return t.append(h,n),t.addEventListener("submit",m=>m.preventDefault()),t}let o=document.createElement("label");o.className="kit-respuesta-campo";let s=document.createElement("span");s.className="kit-respuesta-etiqueta",s.textContent=i.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",o.append(s,l,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(o,u,n),t.addEventListener("submit",h=>{h.preventDefault();let m=sT(l.value);if(!Number.isFinite(m)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(m)}),t}var qr=i=>document.getElementById(i),fb=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function gb({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:o,aplicar:s}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(p){l.activa=p,l.paso=0,l.marcados=0,l.usado={};let d=qr("paso-acciones");d&&(d.dataset.paso="");for(let b of i)b.reiniciar?.(p);p&&s&&s({...o||{}})}function u(p){if(!l.activa)return;for(;l.paso<i.length&&i[l.paso].hecho(p);)l.paso++;let d=Math.min(l.paso+1,i.length),b=l.paso>=i.length;qr("paso-num").textContent=b?"¡Listo!":`Paso ${d} de ${i.length}`,b&&n?.(),qr("paso-texto").textContent=b?t:fb(i[l.paso],p);let g=b?null:i[l.paso],f=g?.acciones,v=qr("paso-acciones");if(v.dataset.paso!==String(b?-1:l.paso)){v.dataset.paso=String(b?-1:l.paso);let _=(f||[]).map(([M,y])=>{let S=document.createElement("button");return S.type="button",S.className="boton",S.textContent=M,S.addEventListener("click",y),S}),x=g?.responder||a;g?.pide&&x&&_.push(Wr(g.pide,M=>x(g.pide.variable,M,g))),v.replaceChildren(..._),v.hidden=!_.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),qr("pasos-barra-txt").textContent=`${d}/${i.length}`,qr("pasos-relleno").style.width=`${Math.min(l.paso,i.length)/i.length*100}%`,qr("pasos-pastilla").textContent=b?"¡Listo!":`Paso ${d} · ${i[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((_,x)=>{_.dataset.estado=x<l.paso?"hecho":x===l.paso?"actual":"",_.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<l.paso?" (hecho)":""}`)})}function h(p){let d=i[l.paso];return d?{paso:d,n:l.paso+1,de:i.length,texto:fb(d,p),control:typeof d.control=="function"?d.control(p):d.control,sentido:d.sentido?.(p)??0,cadaCuadro:!!d.cadaCuadro}:null}function m(p=qr("pasos-lista")){p.replaceChildren(...i.map((d,b)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(b),g}))}return{G:l,reiniciar:c,evaluar:u,actual:h,llenarLista:m,pasos:i}}var yu=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function bb(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,o){n.examenes.push({bien:a,de:o}),r()},reto(a){n.retos.push(a),r()},anotar(a,o){(n[a]||(n[a]=[])).push(o),r()},poner(a,o){(n.notas||(n.notas={}))[a]=o,r()},leer:(a,o=null)=>n.notas?.[a]??o,guardar:r,reiniciar(){n=t(),r()}}}function vb(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(s=>s.ok),a=r.length?Math.min(...r.map(s=>s.ms)):null,o=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([s,l])=>[l,String(i.errores[s]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,o?`${o.bien} de ${o.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":yu(a)]]}function _b(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),o=document.createElement("dd");return a.textContent=t,o.textContent=n,r.append(a,o),r}))}function xb(i,{sesion:e,alEntrar:t,alSalir:n}={}){let r=i.filter(a=>a.f).map(a=>({e:a,activo:!1}));return{revisar(a){let o=[];for(let s of r){let l=!!s.e.f(a);l&&!s.activo?(s.e.cuenta&&e?.error(s.e.id),o.push(s.e),t?.(s.e,a)):!l&&s.activo&&n?.(s.e,a),s.activo=l}return o},reiniciar(){for(let a of r)a.activo=!1},activos:()=>r.filter(a=>a.activo).map(a=>a.e.id)}}var Ti=i=>document.getElementById(i);function Qn(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function yb({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:o,vibrar:s=()=>{},aplicar:l,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},m={activo:!1,t0:0,reloj:0,i:0},p=t?.length?t:e?[e]:[],d=()=>p[m.i],b=new Proxy({},{get:(U,G)=>d()?.[G]});function g(U=!0,G="preguntas"){Ti("prueba").hidden=!U,U&&(G==="preguntas"&&(h.i=0,h.aciertos=0,f()),Ti("prueba-cerrar").focus())}function f(){let[U,G,q,V]=i[h.i],z=Ti("prueba-cuerpo"),H=document.createElement("p");H.className="prueba-num",H.textContent=`Pregunta ${h.i+1} de ${i.length}`;let re=document.createElement("p");re.className="prueba-pregunta",re.textContent=U,re.id="prueba-q";let le=document.createElement("div");le.className="prueba-ops",le.setAttribute("role","group"),le.setAttribute("aria-labelledby","prueba-q");let Me=document.createElement("p");Me.className="prueba-explica",Me.hidden=!0;let K=document.createElement("div");K.className="prueba-botones";let oe=G.map((ue,he)=>he);if(c)for(let ue=oe.length-1;ue>0;ue--){let he=Math.floor(Math.random()*(ue+1));[oe[ue],oe[he]]=[oe[he],oe[ue]]}oe.forEach(ue=>{let he=G[ue],_e=document.createElement("button");_e.type="button",_e.className="prueba-op",_e.textContent=he,_e.dataset.k=String(ue),_e.addEventListener("click",()=>{let pe=ue===q;pe&&h.aciertos++,n?.pregunta(pe),le.querySelectorAll("button").forEach(De=>{De.disabled=!0,+De.dataset.k===q&&(De.dataset.estado="bien")}),pe||(_e.dataset.estado="mal"),Me.textContent=(pe?"¡Correcto! ":`No: es «${G[q]}». `)+V,Me.hidden=!1;let Ee=h.i===i.length-1;K.replaceChildren(Qn(Ee?"Ver resultado":"Siguiente",()=>{Ee?v():(h.i++,f())},!0)),K.querySelector("button").focus()}),le.appendChild(_e)}),K.append(Qn("Saltar al reto",_)),h.i===0&&r&&K.append(Qn("Resumen de la sesión",()=>{g(!1),r(!0)})),z.replaceChildren(H,re,le,Me,K)}function v(){n?.examen(h.aciertos,i.length);let U=document.createElement("p");U.className="prueba-resultado",U.textContent=`${h.aciertos} de ${i.length} bien`;let G=document.createElement("p");G.className="prueba-explica",G.textContent=h.aciertos===i.length?a:o;let q=document.createElement("div");q.className="prueba-botones",q.append(Qn("Reto práctico",_,!0),Qn("Repetir preguntas",()=>g(!0))),Ti("prueba-cuerpo").replaceChildren(U,G,q)}function _(){let U=document.createElement("p");U.className="prueba-pregunta",U.textContent=b.titulo;let G=document.createElement("p");G.className="prueba-explica",G.textContent=b.texto;let q=document.createElement("div");q.className="prueba-botones",q.append(Qn(b.boton,C,!0));let V=[U,G,q];if(p.length>1){let z=document.createElement("p");z.className="prueba-num",z.textContent=`Reto ${m.i+1} de ${p.length}`,V.unshift(z),q.append(Qn("Otro reto",()=>{O(m.i+1),_()}))}Ti("prueba-cuerpo").replaceChildren(...V)}let x=null,M=null,y=document.documentElement;function S(){M?.disconnect(),M=null,x?.remove(),x=null,y.style.removeProperty("--reto-alto")}function P(){S();let U=d(),G=U?.pide;if(!u||!G)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let q=document.createElement("p");q.className="paso-texto",q.textContent=U.datos?.texto||U.texto;let V=document.createElement("div");V.className="kit-reto-respuesta",V.append(Wr({etiqueta:G.etiqueta,unidad:G.unidad,opciones:G.opciones,boton:G.boton||"Listo"},H=>u.alResponder(G.variable,H,U))),x.append(q,V),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let z=()=>{x&&y.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};z(),typeof ResizeObserver=="function"&&(M=new ResizeObserver(z),M.observe(x))}function O(U){return!m.activo&&p.length&&(m.i=(U%p.length+p.length)%p.length),d()}function C(){g(!1),l&&d().arranque&&l({...d().arranque}),d().empezar?.(d()),Object.assign(m,{activo:!0,t0:performance.now()}),clearInterval(m.reloj);let U=b.limite>0;Ti("reto-reloj").hidden=!U,U&&(m.reloj=setInterval(()=>{let G=b.limite-(performance.now()-m.t0);Ti("reto-reloj").textContent=`Reto · ${yu(Math.max(0,G))}`,Ti("reto-reloj").classList.toggle("poco",G<2e4),G<=0&&N(!1,b.fueraDeTiempo,"tiempo")},250)),P(),d().alEmpezar?.(d())}function k(U,{final:G=!1}={}){if(!m.activo)return null;let q=(d().condiciones||[]).find(V=>V.f&&!V.f(U));return q?G?(N(!1,`Faltó: ${q.texto.charAt(0).toLowerCase()}${q.texto.slice(1)}.`,"condicion"),!1):null:(N(!0),!0)}function N(U,G="",q=U?"logrado":"tiempo"){if(!m.activo)return;let V=performance.now()-m.t0;m.activo=!1,clearInterval(m.reloj),Ti("reto-reloj").hidden=!0,S();let z=d();n?.reto({ok:U,ms:Math.round(V),motivo:q,...z.id?{reto:z.id}:{}});let H=document.createElement("p");H.className="prueba-resultado",H.textContent=U?z.limite>0?`¡Lo lograste en ${yu(V)}!`:"¡Lo lograste!":"Esta vez no";let re=document.createElement("p");re.className="prueba-explica",re.textContent=U?typeof z.bien=="function"?z.bien(V):z.bien:G;let le=document.createElement("div");le.className="prueba-botones",U&&p.length>1?le.append(Qn("Siguiente reto",()=>{O(m.i+1),_()},!0),Qn("Repetir reto",C)):le.append(Qn("Repetir reto",C,!0)),le.append(Qn("Cerrar",()=>g(!1))),n&&r&&le.append(Qn("Resumen de la sesión",()=>{g(!1),r(!0)})),Ti("prueba-cuerpo").replaceChildren(H,re,le),Ti("prueba").hidden=!1,le.querySelector("button").focus(),U&&s(30)}return{abrir:g,mostrarReto:_,empezarReto:C,terminarReto:N,revisar:k,irReto:O,actual:d,retos:p,reto:m,estado:h,campo:()=>x}}function Mb(i,e={}){let t=(i.condiciones||[]).map(n=>n.texto.charAt(0).toLowerCase()+n.texto.slice(1)).join("; ");return{id:i.id,titulo:i.titulo||"Reto",texto:t?`${i.texto} Debes cumplir: ${t}.`:i.texto,boton:i.tiempo_s>0?`Empezar reto (${i.tiempo_s} s)`:"Empezar reto",limite:(i.tiempo_s||0)*1e3,arranque:i.arranque||{},condiciones:i.condiciones||[],pide:i.pide||null,bien:"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo.",datos:i,...e}}function im({frecuencia:i=1,amortiguamiento:e=.2,x:t=0,min:n=-1/0,max:r=1/0,alTope:a}={}){let o=!1,s={x:t,v:0,objetivo:t,paso(l){let c=2*Math.PI*i,u=Math.max(1,Math.ceil(l/.008)),h=l/u;for(let m=0;m<u;m++)if(s.v+=(-c*c*(s.x-s.objetivo)-2*e*c*s.v)*h,s.x+=s.v*h,s.x<n||s.x>r){let p=Math.abs(s.v)/(c*(r-n||1));s.x=Math.min(r,Math.max(n,s.x)),s.v=-s.v*.15,!o&&p>.02&&a?.(Math.min(1,p)),o=!0}else s.x>n+1e-4*(r-n)&&s.x<r-1e-4*(r-n)&&(o=!1);return s.x},quieto:(l=.01)=>Math.abs(s.v)<l*2*Math.PI*i&&Math.abs(s.x-Math.min(r,Math.max(n,s.objetivo)))<l,poner(l){s.x=l,s.v=0,s.objetivo=l}};return s}var Sb=new Set,Eb=window.__avisosError||(window.__avisosError=[]),rm="",yr=null,Ao=null,lT=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,cT=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function ei(i,e=""){let t=cT(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),Sb.has(n)||(Sb.add(n),console.error(`[${rm||"kit"}] ${e}`,i),lT.test(t))?!1:(Eb.push(n),wb(),!0)}function Tb(i=""){if(rm=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&ei(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}ei(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>ei(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>ei("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function wb(){if(!document.body){addEventListener("DOMContentLoaded",wb,{once:!0});return}if(!yr){document.getElementById("aviso-error")?.remove(),yr=document.createElement("div"),yr.id="aviso-error",yr.setAttribute("role","alert"),yr.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",Ao=document.createElement("div"),Ao.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{yr.hidden=!0}),yr.append(e,Ao,t),document.body.append(yr)}Ao.textContent="";for(let e of Eb.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,Ao.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${rm||"instrumento"} · ${uT()}`,Ao.append(i),yr.hidden=!1}function uT(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var Rb="codice-lienzo-seguro",hT=4096,dT=()=>{try{return localStorage.getItem(Rb)==="1"}catch{return!1}},om=new URLSearchParams(location.search).get("seguro");if(om==="0")try{localStorage.removeItem(Rb)}catch{}var pT={activo:om==="1"||om!=="0"&&dT(),porVigia:!1};function Cb(i,e=pT.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var Ab=i=>Math.max(1,Math.min(hT,Math.round(i)));function mT(i,e=i){let t=document.createElement("canvas");return t.width=Ab(i),t.height=Ab(e),Cb(t,!0),t}var am=null;function fT(i,e=.6){try{if(!i||!i.width||!i.height)return null;am||(am=mT(16,16));let t=Cb(am,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,o=0,s=255;for(let l=0;l<r.length;l+=4){let c=(r[l]+r[l+1]+r[l+2])/3;a+=c,c>o&&(o=c),c<s&&(s=c)}return{media:a/256,max:o,min:s}}catch{return null}}var gT=(i,e=14)=>!!i&&i.max<=e;function Pb({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let o=0,s=0,l=!0,c={fallas:0,ultima:null},u=()=>{o=0;let m=!1;try{m=!!t()}catch{return}if(!m||!l)return;let p=e(),d=fT(p);if(c.ultima=d,!gT(d)||(c.fallas=++s,s>2))return;let b="";try{b=n?.()||""}catch{}ei(`${i} quedó en negro${s>1?" también en modo seguro":""}${b?` (${b})`:""}`,s>1?"campo, 2.ª vez":"campo");try{r?.(s)}catch(g){ei(g,"modo seguro")}},h=()=>{clearTimeout(o);try{l=!!t()}catch{l=!1}o=setTimeout(u,a)};return h.ahora=()=>{l=!0,u()},h.estado=c,h.debe=()=>{try{return!!t()}catch{return!1}},h}function Lb({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,o=0,s=!1,l={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),s||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return l;r=u;try{if(!t())return l;let m=e();if(!m||!m.width||m.getBoundingClientRect().width<2)return l;let p=m.getContext("webgl2")||m.getContext("webgl");if(!p||p.isContextLost())return l;let d=[255,255,255,255],b=[0,0,0,0],g=p.drawingBufferWidth,f=p.drawingBufferHeight,v=new Uint8Array(Math.max(g,f)*4),_=M=>{for(let y=0;y<M*4;y++){let S=y&3;v[y]<d[S]&&(d[S]=v[y]),v[y]>b[S]&&(b[S]=v[y])}};for(let M=0;M<12;M++)p.readPixels(0,Math.floor(f*(M+.5)/12),g,1,p.RGBA,p.UNSIGNED_BYTE,v),_(g),p.readPixels(Math.floor(g*(M+.5)/12),0,1,f,p.RGBA,p.UNSIGNED_BYTE,v),_(f);let x=b.every((M,y)=>M-d[y]<=4);if(a++,l.revisiones=a,l.ultima={plano:x,alfa:b[3]},!x)return o=0,l;if(l.planas++,++o>=2){s=!0;let M="";try{M=n?.()||""}catch{}ei(`${i} quedó vacía${M?` (${M})`:""}`,"3D")}}catch{}return l};return c.estado=l,c}var bT=1.25,vT=160;function Ib({holgura:i=1.25,cuadros:e=160}={}){bT=Math.max(1,i),vT=Math.max(8,e|0)}var Mu=["ligera","media","alta"],Su={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},_T=1e3/24,xT=1e3/12,yT=45,MT=250,ST=3e3;function ET(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var TT=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,wT=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function AT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function RT({gl:i,nav:e=globalThis.navigator||{}}={}){let t=ET(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,o="alta",s="equipo con memoria y tarjeta suficientes";return TT.test(t)?(o="ligera",s=`dibujo por software (${t})`):n&&n<=2?(o="ligera",s=`memoria de ${n} GB`):wT.test(t)?(o="ligera",s=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(o="media",s=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:o,razon:s,gpu:t,mem:n??null,nucleos:r}}function Db({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=n||Ma("calidad"),a=Mu.includes(r)?r:!n&&r==="deluxe"?"alta":null,o=RT({gl:i?.getContext?.()||AT()}),s={nivel:a||o.nivel,forzada:!!a,deteccion:o,historia:[{nivel:a||o.nivel,razon:a?new URLSearchParams(t).get("calidad")?"?calidad= en el enlace":"ajustes del aparato":o.razon,t:0}],get p(){return Su[s.nivel]},dpr(b=globalThis.devicePixelRatio||1){return Math.min(b,Su[s.nivel].dpr)},dprCampo(b=globalThis.devicePixelRatio||1){return Math.min(b,Su[s.nivel].dprCampo)},poner:m,bajar:p,cuadro:d,cps:0},l=0,c=[],u=0;function h(b=!1){let g=Su[s.nivel];if(Ib({holgura:g.holgura,cuadros:g.cuadros}),!b)try{e?.(g,s)}catch(f){console.warn("calidad:",f)}}function m(b,g=""){return!Mu.includes(b)||b===s.nivel?!1:(s.nivel=b,s.historia.push({nivel:b,razon:g,t:Math.round(performance.now())}),h(),!0)}function p(b="cuadros lentos"){let g=Mu.indexOf(s.nivel);return g>0?m(Mu[g-1],b):!1}function d(b=performance.now()){let g=b-l;if(l=b,!(g>0)||g>MT||(c.push(g),c.length<yT))return;let f=[...c].sort((_,x)=>_-x),v=f[f.length>>1];s.cps=Math.round(1e3/v),c=[],!(s.forzada||b-u<ST)&&(v>xT&&s.nivel!=="ligera"?(u=b,m("ligera",`${s.cps} cuadros por segundo`)):v>_T&&(u=b,p(`${s.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=s,s}function Nb(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let o=r[a],s=o?.image,l=s?.width||0,c=s?.height||0;if(!l||Math.max(l,c)<=e||o.userData?.cvLimitada)continue;let u=e/Math.max(l,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(l*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(s,0,0,h.width,h.height),o.image=h,o.userData={...o.userData,cvLimitada:!0},o.needsUpdate=!0,t++}}),t}function sm(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let o=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),s=!(e>0&&o<e);n.visible!==s&&(n.visible=s),s||t++}),t}var ai=ib({pieza:"dinamometro"});R0();Tb("dinamometro");var se=i=>document.getElementById(i),wi=(i,e,t)=>Math.min(t,Math.max(e,i)),Wb=i=>i*i*(3-2*i),Ob=Yn.degToRad,hm=new URLSearchParams(location.search).get("captura"),CT=["dinamometro","balanza","soporte"],PT=CT.map(i=>fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})),LT=sb("peso-y-masa.json"),Tn=["aluminio","hierro","laton","pesa_100"],Lo={aluminio:"Aluminio",hierro:"Hierro",laton:"Latón",pesa_100:"Pesa de 100 g"},IT={aluminio:"Aluminio",hierro:"Hierro",laton:"Latón",pesa_100:"100 g"},ul={aluminio:"el aluminio",hierro:"el hierro",laton:"el latón",pesa_100:"la pesa de 100 g"},Pn={x:-.1,z:0},lm=.4,Eu=.016,al={x:.1,z:-.03,giro:Math.PI/2},qb=.135,DT=[-.16,-.12,-.08,-.04],No=.02,Xb=.1-.262,Yb=.65,Oo=1.3,Bn={jinete_500:{nodo:"balanza_jinete_500g",max:500,paso:100},jinete_100:{nodo:"balanza_jinete_100g",max:100,paso:10},jinete_10:{nodo:"balanza_jinete_10g",max:10,paso:.1}},J={modo:"normal",conocer:!1,tabla:{}},Kb=null,Et=null,dm={},Ft={},bt={},Sr=null,ol=null,Jb=null,Yi=null,ii=null,hl=null,pm=null,fl=0,$b=0,vm=.118,Jr=.262,Zb=0,Qb=.16;function Ki(){let i={};for(let e of Object.keys(Et?.inicial||{}))e in J&&(i[e]=J[e]);return Et?Et.derivar(i):i}var qi=im({frecuencia:1.9,amortiguamiento:.2,min:-.2,max:5.4,alTope:i=>{ai.suena("resorte.tope",{fuerza:i}),Vi(25)}}),Kr=im({frecuencia:.85,amortiguamiento:.24,min:-Oo,max:Oo,alTope:i=>{i>.1&&ai.suena("fiel.tope",{fuerza:i*.5})}}),Fb=0,Ub=0,wa=Db({alCambiar:(i,e)=>{Ut.setPixelRatio(e.dpr()),i.contornoMin>0&&Mn.children.length&&sm(Mn,i.contornoMin),Au(),ct()}}),Ut=new Qc({antialias:wa.p.antialias,alpha:!0,preserveDrawingBuffer:hm==="portada"});Ut.setPixelRatio(wa.dpr());Ut.setClearColor(0,0);var Mn=new rs,lt=new zt(30,1,.005,10),NT=new A(-.5,.78,.55).normalize(),hn,dl=null,Io=null,Sn=null,Ji="completa",Er=!1,Mr=!0,ct=()=>{Mr=!0};function ev(i){let e=Yn.degToRad(lt.fov),t=2*Math.atan(Math.tan(e/2)*lt.aspect);return i/Math.sin(Math.min(e,t)/2)*(lt.aspect<1?.72:1.04)}var OT=()=>Jr+fl-No*qi.x;function wu(i){let e=(t,n,r,a)=>{let o=new A(...t);return{p:o.clone().addScaledVector(new A(...n).normalize(),ev(lt.aspect<1&&a||r)),t:o}};if(i==="dinamometro")return J.colgado==="nada"&&J.jalon_N===0?e([Pn.x,Jr+.028,Pn.z],[0,.06,1],.06,.058):e([Pn.x,wi(Jr+fl-No*Ki().lectura_N+.004,Jr-.1,Jr),Pn.z],[0,.04,1],.036,.034);if(i==="balanza"){let t=ii?ii.localToWorld(new A(.15,.012,0)):new A(al.x,.11,al.z);return e(t.toArray(),[1,.42,.1],.12,.112)}return e([0,lt.aspect<1?.25:.17,.02],[.18,.5,1],.24,.225)}function _m(i){lt.position.copy(i.p),hn&&(hn.target.copy(i.t),hn.update()),lt.lookAt(i.t)}function xm(i,e){if(!e){_m(i),Sn=null;return}Sn={t0:performance.now(),dur:e,p0:lt.position.clone(),p1:i.p,q0:hn.target.clone(),q1:i.t}}function oi(i,e=!1){Au(),Er=!1,Ji=i,J.vista=i,se("escena").classList.toggle("de-cerca",i!=="completa"),document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),xm(wu(i),e?0:850),ct()}function Au(){let i=se("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Ut.setSize(e,t,!1),Ut.domElement.style.width=`${e}px`,Ut.domElement.style.height=`${t}px`,lt.aspect=e/t,lt.updateProjectionMatrix(),ct()}var mm={},Du=[],ym=[],Yr={},Po={},$r=[],Mm=null,pl=(i,e,t="toon",n=0)=>lu({name:i,userData:{cv_tipo:t,cv_hex:e,cv_gris:n}}),Ro=(i,e,t,n)=>{let r=new dt(i,new gn({visible:!1}));return n&&r.position.copy(n),r.userData.nombre=e,t.add(r),ym.push(r),r},FT=new Set(["cero","tubo","gancho","brazo","jinete_500","jinete_100","jinete_10","platillo",...Tn.map(i=>`obj_${i}`)]);function UT(i){for(;i;){let e=i.userData?.nombre;if(e&&FT.has(e))return e;i=i.parent}return null}var cm={hierro:["cil_hierro","5E636D",.25],laton:["cil_laton","C9A24A",.35]};function zT(){let i=new mn,e=lu({name:"pesa_laton_crudo",userData:{cv_tipo:"metal",cv_hex:"B08A3E",cv_gris:.35}}),t=new dt(new Un(.0105,.0105,.034,32),e);t.position.y=.017,i.add(t);let n=new dt(new Un(.0085,.0105,.004,32),e);n.position.y=.036,i.add(n);let r=new dt(new Un(.0022,.0022,.006,12),pl("pesa_cuello","C3C4C8","metal",.55));r.position.y=.041,i.add(r);let a=new dt(new ua(.0045,.0011,10,28),pl("pesa_argolla","C3C4C8","metal",.55));return a.position.y=.0485,i.add(a),i}function BT(){let i=new mn,e=pl("gancho_alambre","C3C4C8","metal",.55),t=new dt(new Un(.0011,.0011,Eu*.7,10),e);t.position.y=-Eu*.35,i.add(t);let n=new dt(new ua(.0035,.0011,8,20,Math.PI*1.3),e);return n.position.set(0,-Eu*.7-.0028,0),n.rotation.set(0,Math.PI/2,Math.PI*.85),i.add(n),i}function kT([i,e,t]){for(let u of[i,e,t])u.traverse(h=>{h.name&&(Ft[h.name]=h)});t.position.set(Pn.x,0,Pn.z),Mn.add(t),Ft.soporte_anillo.visible=!1,Ft.soporte_pinza.position.y=lm;let n=BT();n.position.set(Pn.x,lm,Pn.z),Mn.add(n),Sr=Ft.dinamometro_tubo,ol=Ft.dinamometro_indicador,Jb=Ft.dinamometro_resorte,Yi=Ft.dinamometro_cero;let r=Ft.dinamometro_cilindro;i.position.set(Pn.x,0,Pn.z),Mn.add(i),i.updateMatrixWorld(!0);let a=new ht().setFromObject(Ft.dinamometro_argolla);Jr=lm-Eu-(a.max.y-Sr.position.y)+.002,Sr.position.y=Jr,fl=ol.position.y,$b=Yi.position.y,Mn.attach(r),r.position.set(0,0,0),r.rotation.set(0,0,0),r.updateMatrixWorld(!0),Zb=new ht().setFromObject(r).max.y-.0556;let s={aluminio:r,hierro:r.clone(!0),laton:r.clone(!0),pesa_100:zT()};Tn.forEach((u,h)=>{let m=s[u];m.name=`obj_${u}`,m.userData.nombre=`obj_${u}`,m.userData.id=u,m.parent!==Mn&&Mn.add(m),m.updateMatrixWorld(!0);let p=new ht().setFromObject(m);bt[u]={g:m,alto:p.max.y-m.position.y,lugar:"mesa",casa:new A(DT[h],0,qb),anim:null},m.position.copy(bt[u].casa),Ro(new Un(.019,.019,bt[u].alto-.012,10),`obj_${u}`,m,new A(0,(bt[u].alto-.012)/2,0))}),e.position.set(al.x,0,al.z),e.rotation.y=al.giro,Mn.add(e),ii=Ft.balanza_brazo,hl=Ft.balanza_soporte_platillo,pm=Ft.balanza_platillo,vm=hl.position.y,e.updateMatrixWorld(!0),Qb=new ht().setFromObject(pm).max.y;let l=new dt(new qn(.78,.002,.42),pl("mesa_pm","C9CFD8"));l.position.set(.08,-.0011,.02),Mn.add(l),Ro(new Un(.016,.016,.022,12),"cero",Yi,new A(0,.004,0)),Ro(new Un(.02,.02,.15,10),"tubo",Sr,new A(0,-.04,0)),Ro(new ro(.012,12,8),"gancho",ol,new A(0,Xb+.008,0));for(let[u,h]of Object.entries(Bn))Ro(new qn(.016,.02,.014),u,Ft[h.nodo],new A(0,.002,0));Ro(new qn(.26,.035,.06),"brazo",ii,new A(.15,.012,0));let c=[];for(let u of[i,e,t,n,...Tn.map(h=>bt[h].g)])u.traverse(h=>{h.isMesh&&h.material?.visible!==!1&&!c.includes(h)&&c.push(h)});for(let u of c){!u.material.isShaderMaterial&&!u.material.userData?.tipo&&(u.material=lu(u.material));let h=u;for(;h&&!h.userData?.id;)h=h.parent;let m=h?.userData?.id;if(cm[m]&&u.material.userData?.hex==="C9CBD0"&&(u.material=pl(...cm[m].slice(0,2),"metal",cm[m][2])),!Lm(u))continue;Du.push(u);let p=u.material.userData?.tipo;(p==="toon"||p==="metal"||p==="coral")&&xa(u,6e-4)}GT()}function GT(){let i=(t,n,r=()=>!0)=>{Yr[t]||(Yr[t]={material:ya(),mallas:[]});for(let a of n)a.traverse(o=>{if(!o.isMesh||o.material?.visible===!1||o.material?.side===Wt)return;let s=o.material.userData?.tipo;if(s!=="toon"&&s!=="metal"&&s!=="coral"||!r(o))return;let l=xa(o,.0015,Yr[t].material);l.visible=!1,l.renderOrder=2,Yr[t].mallas.push(l)})},e=(t,n,r=[.02,.03,.02])=>{let a=new dt(new qn(...r),new gn({visible:!1}));a.position.copy(n),a.raycast=()=>{};let o=new mn;return o.add(a),t.add(o),a};i("cero",[Yi]),Po.cero=[e(Yi,new A(0,.004,0),[.022,.012,.022])],i("ver_dinamometro",[Sr],t=>{let n=t;for(;n&&n!==ol&&n!==Yi&&n!==Ft.dinamometro_argolla;)n=n.parent;return!n}),Po.ver_dinamometro=[e(Sr,new A(0,-.04,0),[.026,.12,.026])];for(let t of Tn)i(`obj_${t}`,[bt[t].g]),Po[`obj_${t}`]=[e(bt[t].g,new A(0,.03,0),[.026,.05,.026])];for(let[t,n]of Object.entries(Bn))i(t,[Ft[n.nodo]]),Po[t]=[e(Ft[n.nodo],new A(0,.002,0),[.014,.014,.012])];Yr.ver_balanza={material:ya(),mallas:[]},Po.ver_balanza=[e(ii,new A(.12,.012,0),[.2,.02,.05])]}var OP=new A;function Fo(){return new A(Pn.x,Jr+fl+Xb-No*qi.x,Pn.z)}function Ru(){return hl.updateMatrixWorld(!0),pm.getWorldPosition(new A).setY(Qb+(hl.position.y-vm))}function tv(i,e=bt[i].lugar){let t=bt[i];if(e==="gancho"){let n=Fo();return n.setY(n.y-(t.alto-Zb))}return e==="platillo"?Ru():t.casa.clone()}function ti(i,e,{animar:t=!0,sonido:n=!0}={}){let r=bt[i];if(e==="gancho"&&J.colgado!=="nada"&&J.colgado!==i)return"Ya hay algo colgado del gancho: primero regrésalo a la mesa.";if(e==="platillo"&&J.en_platillo!=="nada"&&J.en_platillo!==i)return"El platillo ya tiene algo: primero regrésalo a la mesa.";let a=r.lugar;return a==="gancho"&&(J.colgado="nada",J.masa_colgado_g=0,J.respuesta_peso=null),a==="platillo"&&(J.en_platillo="nada",J.masa_platillo_g=0,J.respuesta_masa=null),r.lugar=e,e==="gancho"&&(J.colgado=i,J.masa_colgado_g=dm[i],J.respuesta_peso=null,J.indicador_quieto=!1),e==="platillo"&&(J.en_platillo=i,J.masa_platillo_g=dm[i],J.respuesta_masa=null,J.fiel_quieto=!1),(a==="gancho"||e==="gancho")&&(J.indicador_quieto=!1),(a==="platillo"||e==="platillo")&&(J.fiel_quieto=!1),r.anim=t?{de:r.g.position.clone(),t0:performance.now(),dur:e==="mesa"?420:300}:null,t||r.g.position.copy(tv(i)),n&&(e==="gancho"?(ai.suena("objeto.cuelga",{fuerza:.7}),Vi(20)):e==="platillo"?(ai.suena("objeto.platillo"),Vi(12)):ai.suena("objeto.mesa")),Ji==="dinamometro"&&!Er&&(a==="gancho"||e==="gancho")&&setTimeout(()=>{Ji==="dinamometro"&&!Er&&xm(wu("dinamometro"),700)},350),ct(),!0}var nv=i=>ti(i,"mesa");function iv(){for(let i of Tn)bt[i].lugar!=="mesa"&&ti(i,"mesa",{sonido:!1});ai.suena("objeto.mesa")}function Cu(i){let e=J.cero_mm;J.cero_mm=Math.round(wi(i,-4,4)*10)/10,Math.floor(e*5)!==Math.floor(J.cero_mm*5)&&(ai.suena("tuerca.diente",{fuerza:.4}),Vi(4)),J.deformado&&Math.abs(J.cero_mm)<.25&&(J.deformado=!1),J.indicador_quieto=!1,ct()}var Pu=!1;function Sm(i){J.jalon_N=wi(i,0,6),J.indicador_quieto=!1,Ki().sobrecarga&&(Pu=!0),ct()}function Em(){J.jalon_N!==0&&(J.jalon_N=0,J.indicador_quieto=!1,Pu&&(Pu=!1,J.deformado=!0,J.cero_mm=Math.round(wi(J.cero_mm+1,-4,4)*10)/10),ai.suena("resorte.suelta"),ct())}function Aa(i,e,t=!0){let n=Bn[i],r=J[i],a=wi(e,0,n.max);(i==="jinete_10"||t)&&(a=Math.round(a/n.paso)*n.paso),a=+a.toFixed(i==="jinete_10"?1:3),J[i]=a,t&&n.paso>=10&&a!==r?(ai.suena("pesa.encaja"),Vi(10)):i==="jinete_10"&&Math.round(a*2)!==Math.round(r*2)&&ai.suena("pesa.diente",{fuerza:.15}),J.fiel_quieto=!1,ct()}function jT(i,e){var r;if(!Sr)return;let t=Ki(),n=Math.min(.05,e/1e3);qi.objetivo=wi(t.lectura_N,-.2,5.4),qi.paso(n),ol.position.y=fl-No*qi.x,Jb.scale.y=Math.max(.3,(.0456+No*qi.x)/.0456),Yi.rotation.y=-J.cero_mm*Math.PI*2,Yi.position.y=$b,qi.quieto(.004)?!J.indicador_quieto&&i-Fb>300&&(J.indicador_quieto=!0,ct()):(Fb=i,J.indicador_quieto&&(J.indicador_quieto=!1)),Kr.objetivo=wi(t.desequilibrio*Yb,-Oo,Oo),Kr.paso(n),ii.rotation.z=Ob(Kr.x),hl.position.y=vm-.075*Math.sin(Ob(Kr.x)),Kr.quieto(.02)?!J.fiel_quieto&&i-Ub>450&&(J.fiel_quieto=!0,ct()):(Ub=i,J.fiel_quieto&&(J.fiel_quieto=!1));for(let[a,o]of Object.entries(Bn)){let s=Ft[o.nodo];s.position.x=.035+.18*(J[a]/o.max),(r=s.userData).y0??(r.y0=s.position.y),s.position.y=s.userData.y0+(je?.control===a&&o.paso>=10?.0013:0)}for(let a of Tn){let o=bt[a];if(je?.control==="obj"&&je.id===a&&je.modo==="mover")continue;let s=tv(a);if(o.anim){let l=Math.min(1,(i-o.anim.t0)/o.anim.dur),c=Wb(l);o.g.position.lerpVectors(o.anim.de,s,c),o.g.position.y+=Math.sin(l*Math.PI)*.02,l>=1&&(o.anim=null)}else o.g.position.copy(s)}}function HT(){return!J.indicador_quieto||!J.fiel_quieto||Tn.some(i=>bt[i].anim)||!!Sn||Math.abs(qi.v)>1e-4||Math.abs(Kr.v)>1e-4}var rv=4500,zb=0;function ri(i,e=rv){se("aviso-texto").textContent=i,se("aviso").hidden=!1,clearTimeout(zb),zb=setTimeout(Tm,e)}function Tm(){se("aviso").hidden=!0}var wm=null,av=[],VT={sobrecarga:()=>"¡Tope! Jalaste más de 5 N: el disco pegó abajo y el resorte se estiró de más. Al soltarlo ya no regresa al 0: vuelve a ponerlo en cero con la tuerca de arriba."},Bb={sin_cero:()=>"Antes de colgar, el disco no estaba en el 0: tu lectura sale corrida. Regresa el objeto a la mesa y gira la tuerca negra de arriba hasta el 0.",escala_equivocada:i=>`Ese número es de la escala de la derecha, la de gramos (${Math.round(i.lectura_g)} g). El peso se lee a la izquierda, en newtons.`,leer_moviendose:()=>"El disco todavía sube y baja: espera a que se quede quieto para leer.",sin_equilibrio:i=>`La aguja no está en la marca: ${i.desequilibrio>0?"está arriba, falta mover pesitas a la derecha":"está abajo, te pasaste: regresa una pesita"}.`,entre_muescas:()=>"Una pesa grande quedó entre dos muescas: deslízala hasta que encaje en una.",fiel_moviendose:()=>"La aguja todavía se mueve: espera a que se quede quieta en la marca."},WT=["sin_cero","escala_equivocada","leer_moviendose","sin_equilibrio","entre_muescas","fiel_moviendose"];function qT(i,e){ri(VT[i.id]?.(e)||i.consecuencia,7e3),Vi(30),ct()}var ni={cero:0,escala:0,jinetes:0},XT={respuesta_peso:"respondio_peso",respuesta_masa:"respondio_masa"};function ml(i,e){var l,c,u,h;if(!Number.isFinite(e))return"Escribe el número, por ejemplo 0.65";let t=!!In?.reto.activo,n=XT[i],r=Et.derivar({...Ki(),[i]:e,...n?{[n]:!0}:{}}),a=n?WT.map(m=>av.find(p=>p.id===m)).filter(m=>m&&m.f(r)):[];for(let m of a)Xi.error(m.id);let o=i==="respuesta_peso"?r.peso_N:i==="respuesta_masa"?t&&In.actual().id==="masa_sin_balanza"?r.masa_colgado_g:r.lectura_balanza:9.8;Xi.anotar("respuestas",{que:i.replace("respuesta_",""),v:e,real:+o.toFixed(3),dif:+(e-o).toFixed(3),obj:i==="respuesta_masa"?J.en_platillo:J.colgado,reto:t?In.actual().id:null});let s=performance.now();if(a.some(m=>m.id==="sin_cero")&&(ni.cero=s+8e3),a.some(m=>m.id==="escala_equivocada")&&(ni.escala=s+8e3),a.some(m=>["sin_equilibrio","entre_muescas"].includes(m.id))&&(ni.jinetes=s+8e3),t)return J[i]=e,!In.revisar(Ki(),{final:!0})&&a.length&&setTimeout(()=>ri(Bb[a[0].id](r),6500),50),gl(),ct(),!0;if(a.length)return Vi(30),ai.suena("error.avisa",{fuerza:.3}),ct(),Bb[a[0].id](r);if(i==="respuesta_peso"){if(J.colgado==="nada")return"Primero cuelga un objeto del gancho.";if(Math.abs(e-r.lectura_N)>.05+1e-9)return ct(),"No coincide: cuenta las rayitas desde el 0 de la escala de la izquierda; cada una vale 0.1 N.";J.respuesta_peso=e,((l=J.tabla)[c=J.colgado]||(l[c]={})).peso=e,ri(`¡Bien! ${ul[J.colgado].replace(/^./,m=>m.toUpperCase())} pesa ${e} N.`,3e3)}else if(i==="respuesta_masa"){if(J.en_platillo==="nada")return"Primero pon un objeto en el platillo.";if(Math.abs(e-r.lectura_balanza)>.2+1e-9)return ct(),"No coincide: suma lo que marca cada pesita (atrás de 10 en 10, en medio de 100 en 100 y la fina con la lupa).";J.respuesta_masa=e,((u=J.tabla)[h=J.en_platillo]||(u[h]={})).masa=e,ri(`¡Bien! La masa ${ul[J.en_platillo].replace(/^el |^la /,m=>m==="el "?"del ":"de la ")} es ${e} g.`,3e3)}else if(i==="respuesta_razon"){if(e<9.3||e>10.3)return ct(),"Revisa: divide el peso (N) entre la masa en kilogramos, por ejemplo 0.65 ÷ 0.0663.";J.respuesta_razon=e,ri(`¡Eso! Cada kilogramo pesa unos ${e} N: por eso 100 g pesan casi 1 N.`,4e3)}return J.objetos_medidos=Tn.filter(m=>J.tabla[m]?.peso!=null&&J.tabla[m]?.masa!=null).length,ai.suena("respuesta.bien"),Vi(10),se("tabla").hidden||_l(!0),ct(),!0}var Bt=null,Ln=null,In=null,Xi=null,Zr=null,sl=0,ov=0;function YT(){let{nota:i,...e}=Et.datos.arranque_usar||{};return{...Kb,...Et.inicial,...e,modo:J.modo,conocer:J.conocer,vista:Ji,tabla:{}}}function Lu(i){let{nota:e,...t}=i||{};for(let r of Tn)bt[r].lugar="mesa",bt[r].anim=null,bt[r].g.position.copy(bt[r].casa);Object.assign(J,YT(),t,{colgado:"nada",en_platillo:"nada",masa_colgado_g:0,masa_platillo_g:0}),t.colgado&&t.colgado!=="nada"&&ti(t.colgado,"gancho",{animar:!1,sonido:!1}),t.en_platillo&&t.en_platillo!=="nada"&&ti(t.en_platillo,"platillo",{animar:!1,sonido:!1}),Pu=!1;let n=Ki();qi.poner(wi(n.lectura_N,-.2,5.4)),Kr.poner(wi(n.desequilibrio*Yb,-Oo,Oo)),J.indicador_quieto=!0,J.fiel_quieto=!0,Object.assign(ni,{cero:0,escala:0,jinetes:0}),wm?.reiniciar(),gl(),ct()}function Tu(i){if(i.en_platillo==="nada")return null;let e=i.masa_platillo_g;if(i.jinete_500!==Math.round(i.jinete_500/100)*100)return"jinete_500";if(i.jinete_100!==Math.round(i.jinete_100/10)*10)return"jinete_100";if(i.jinete_500>e||e-i.jinete_500>=100)return"jinete_500";let t=e-i.jinete_500;return i.jinete_100>t+1e-6||t-i.jinete_100>=10?"jinete_100":i.en_equilibrio?null:"jinete_10"}function fm(i,e){let t=n=>e.colgado!=="nada"&&e.colgado!==n?`obj_${e.colgado}`:e.en_platillo!=="nada"&&e.en_platillo!==n?`obj_${e.en_platillo}`:null;return ni.cero>performance.now()&&!e.cero_ok?e.colgado!=="nada"?`obj_${e.colgado}`:"cero":i==="cero"?e.colgado!=="nada"?`obj_${e.colgado}`:e.en_platillo!=="nada"?null:"cero":i==="colgar"?t("aluminio")||"obj_aluminio":i==="al_platillo"?"obj_aluminio":i==="equilibrar"?Tu(e)||null:i==="leer_masa"||i==="masa_laton"?Tu(e)||"ver_balanza":i==="equilibrar2"?Tu(e)||null:i==="al_platillo2"?"obj_laton":i==="regresar"||i==="quitar"?e.en_platillo!=="nada"?`obj_${e.en_platillo}`:e.colgado!=="nada"?`obj_${e.colgado}`:null:i==="colgar_laton"?e.colgado==="laton"?e.en_platillo!=="nada"?`obj_${e.en_platillo}`:null:t("laton")||"obj_laton":i==="guardar"?e.colgado!=="nada"?`obj_${e.colgado}`:e.en_platillo!=="nada"?`obj_${e.en_platillo}`:["jinete_500","jinete_100","jinete_10"].find(n=>e[n]>0)||null:null}var KT=new Set(["cero","colgar","al_platillo","equilibrar","leer_masa","regresar","colgar_laton","al_platillo2","equilibrar2","masa_laton","quitar","guardar"]),JT={cero_cerca:"completa",cero:"dinamometro",colgar:"completa",ver_cerca:"completa",al_platillo:"completa",equilibrar:"balanza",cerca_balanza:"completa",regresar:"completa",colgar_laton:"completa",ver_cerca2:"completa",al_platillo2:"completa",equilibrar2:"balanza",cerca_balanza2:"completa",quitar:"completa",guardar:"balanza"};function $T(){av=Et.errores.filter(r=>r.al_responder&&r.f);let i=Et.errores.filter(r=>r.f&&r.cuenta).map(r=>r.id);Xi=bb("dinamometro-sesion-v1",i),window.__sesion=Xi,wm=xb(Et.errores.filter(r=>!r.al_responder),{sesion:Xi,alEntrar:qT});for(let r of Et.guiame){let a=r.control;r.control=KT.has(r.id)?o=>fm(r.id,o):()=>ni.cero>performance.now()?fm("cero",Ki()):a}let e=-1;Bt=gb({pasos:Et.guiame,sesion:Xi,arranque:Et.arranqueGuia,aplicar:r=>Lu(r),responder:(r,a)=>ml(r,a),listo:"Mediste como en el laboratorio: el dinamómetro en cero, el peso en newtons, la masa en la balanza y todo de vuelta en cero. Cada 100 g pesan casi 1 N.",alListo:()=>{sl||(ov++,sl=setTimeout(()=>{sl=0,Bt.G.paso>=Et.guiame.length&&Uo(!1)},rv))},alCambiarPaso:r=>{if(r===e)return;e=r;let a=JT[Et.guiame[r]?.id];a&&(a!==Ji||Er)&&setTimeout(()=>{Bt.G.paso===r&&J.modo==="normal"&&!En.activo&&oi(a)},600)}}),Bt.llenarLista(),Ln=mb({partes:mm,parteDe:QT,parteEn:Rm,camara:lt,lienzo:Ut.domElement,escena:se("escena"),zonaLibre:tw,titulo:()=>Mm?.f[0]||"",activo:()=>J.modo==="normal",cambio:ct,grosor:9e-4});let t={peso_hierro:r=>`Pusiste el cero antes de medir y el hierro pesa ${J.respuesta_peso} N (${Math.round(r/1e3)} s).`,masa_sin_balanza:r=>`${J.respuesta_masa} g sin balanza: el peso ÷ 9.8 da los kilogramos (${Math.round(r/1e3)} s).`},n=Et.retos.filter(r=>r.condiciones.length&&r.condiciones.every(a=>a.f)).map(r=>Mb(r,{empezar:()=>{Bt.G.activa&&Uo(!1),oi("completa"),ct()},alEmpezar:a=>{a.datos.pide||ri(`¡Reto! ${a.datos.texto}`),gl(),ct()},bien:t[r.id]||"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo. Recuerda: cero antes de colgar, disco quieto y la escala de la izquierda (N)."}));In=yb({preguntas:Et.preguntas,retos:n,sesion:Xi,abrirResumen:bl,vibrar:Vi,barajar:!0,aplicar:r=>Lu(r),perfecto:"¡Perfecto! Ahora demuéstralo en la mesa.",repaso:"Repasa con «Conocer» o sigue con el reto práctico."})}var um=null;function gl(){let i=In?.reto.activo?In.actual():null,e=i?.datos?.pide;if(se("reto-campo").hidden=!e,se("pista").hidden=!!In?.reto.activo||J.conocer||!!Bt?.G.activa,!e){um=null,document.documentElement.style.setProperty("--reto-alto","0px");return}requestAnimationFrame(()=>document.documentElement.style.setProperty("--reto-alto",`${se("reto-campo").offsetHeight+10}px`)),um!==i.id&&(um=i.id,se("reto-texto").textContent=i.datos.texto,se("reto-respuesta").replaceChildren(Wr({etiqueta:e.etiqueta,unidad:e.unidad,boton:"Listo"},t=>ml(e.variable,t))))}function bl(i=!0){if(se("resumen").hidden=!i,!i)return;let e=Xi.datos(),t=e.respuestas||[],n=vb(e,Et.resumenErrores.filter(([a])=>Et.errores.some(o=>o.id===a&&o.f)),Et.preguntas.length),r=(a,o)=>t.filter(s=>s.que===a&&Math.abs(s.dif)<=o).length;n.push(["Pesos escritos / bien",t.some(a=>a.que==="peso")?`${t.filter(a=>a.que==="peso").length} / ${r("peso",.05)}`:"—"]),n.push(["Masas escritas / bien",t.some(a=>a.que==="masa")?`${t.filter(a=>a.que==="masa").length} / ${r("masa",.2)}`:"—"]),_b(se("resumen-lista"),n),se("resumen-ok").focus()}function Uo(i=!0){i&&J.conocer&&vl(!1),clearTimeout(sl),sl=0,Tm(),Bt.reiniciar(i),se("pasos").hidden=!i,se("b-guia").setAttribute("aria-pressed",String(i)),i?(se("ficha").hidden=!0,se("pista").hidden=!0,Ln.quitar(),oi("completa")):se("pista").hidden=!1,ct()}function ZT(i){let e=Bt.actual(i);return e?{control:e.control,id:e.paso.id,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}var Am=null,gm={balanza_jinete_500g:"balanza_jinete_100g",balanza_jinete_10g:"balanza_jinete_100g",balanza_soporte_platillo:"balanza_platillo",balanza_tornillo_cero:"balanza_brazo",balanza_escala_cero:"balanza_fiel",soporte_pinza_mariposa:"soporte_pinza",soporte_varilla:"soporte_pinza",soporte_base:"soporte_pinza",dinamometro_argolla:"dinamometro_tubo"},sv=i=>$r.some(e=>e.nodo===i);function QT(i){for(;i;){let e=gm[i.name]||i.name;if(sv(e))return e;if(i.userData?.id)return"dinamometro_cilindro";i=i.parent}return null}function Rm(i){ll(i);let e=Do.intersectObjects([...Du,...ym],!1).find(r=>Lm(r.object));if(!e)return null;let t=e.object,n=null;for(;t&&!n;)t.userData?.id?n="dinamometro_cilindro":sv(gm[t.name]||t.name)?n=gm[t.name]||t.name:t.userData?.nombre==="gancho"?n="dinamometro_indicador":t.userData?.nombre==="cero"?n="dinamometro_cero":/^jinete_/.test(t.userData?.nombre||"")&&(n="balanza_jinete_100g"),n||(t=t.parent);return n?(Am=e.object,n):null}function ew(i){if(i!=="dinamometro_cilindro"){mm[i]=Ft[i];return}let e=Am,t=null;for(;e&&!t;)t=e.userData?.id,e=e.parent;mm[i]=bt[t||"aluminio"].g}function Cm(i,e=$r.find(t=>t.nodo===i)){J.modo!=="normal"||!e||(Mm=e,ew(e.nodo),pb(e.f),se("pista").hidden=!0,se("conocer-banda").hidden=!0,Ln.quitar(),Ln.seleccionar(e.nodo),se("etiqueta").textContent=e.f[0])}function vl(i=!J.conocer){i&&Bt.G.activa&&Uo(!1),J.conocer=i,se("b-conocer").setAttribute("aria-pressed",String(i)),se("conocer-banda").hidden=!i,se("pista").hidden=i||Bt.G.activa,i||(cv(!1),se("ficha").hidden=!0,Ln.quitar(),Mm=null)}var En={activo:!1,i:0};function Nu(i){En.i=wi(i,0,$r.length-1);let e=$r[En.i];Am=null,Cm(e.nodo,e),se("rec-num").textContent=`${En.i+1} de ${$r.length}`,se("rec-ant").disabled=En.i===0,se("rec-sig").disabled=En.i===$r.length-1;let t=Ln.caja(),n=t.getCenter(new A),r=Math.min(.2,t.getSize(new A).length());Er=!1,xm({p:n.clone().addScaledVector(new A(.35,.45,1.1).normalize(),Math.max(ev(Math.max(r*.55,.025))*1.35,.12)),t:n},900)}function lv(){J.modo==="normal"&&(J.conocer||vl(!0),En.activo=!0,se("conocer-banda").hidden=!0,se("recorrido").hidden=!1,se("escena").classList.add("enfoque"),Nu(0))}function cv(i=!0){En.activo&&(En.activo=!1,se("recorrido").hidden=!0,se("escena").classList.remove("enfoque"),se("conocer-banda").hidden=!J.conocer,se("ficha").hidden=!0,Ln.quitar(),i&&oi("completa"))}function tw(){let i=Ut.domElement.getBoundingClientRect(),e=0;for(let r of[se("vistas"),document.querySelector(".barra"),se("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return gt.hidden||(n=Math.min(n,gt.getBoundingClientRect().top-i.top-8)),{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var gt=document.createElement("canvas"),uv=Pb({nombre:"la lupa de la balanza",lienzo:()=>gt,debeVerse:()=>!gt.hidden&&gt.getBoundingClientRect().width>0,detalle:()=>`lado ${gt.width}×${gt.height}`}),hv=Lb({nombre:"la vista 3D de el dinamómetro",lienzo:()=>Ut.domElement,debeVerse:()=>se("cargando").hidden});gt.id="lupa";gt.className="lupa";gt.hidden=!0;gt.tabIndex=0;gt.setAttribute("aria-label","Lupa del brazo de adelante de la balanza: cada raya es 0.1 g. Arrastra de lado para mover la pesita fina; con las flechas ← → se mueve 0.1 g");var kb="#1c2333",nw="#d9d7d0",iw="#d9694f",Pm=null;function rw(){let i=gt.getBoundingClientRect(),e=wa.dprCampo(),t=Math.round((i.width||360)*e),n=Math.round((i.height||74)*e);(gt.width!==t||gt.height!==n)&&(gt.width=t,gt.height=n);let r=gt.getContext("2d"),a=n/74;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,t,n);let o=n*.62,s=n*.62,l=6*a,c=t-6*a,u=wi(J.jinete_10,.6,9.4),h=(c-l)/1.2;Pm={ppg:h/e},r.save(),r.beginPath(),r.roundRect(l,o-s/2,c-l,s,10*a),r.fillStyle=nw,r.fill(),r.strokeStyle=kb,r.lineWidth=1.6*a,r.stroke(),r.clip(),r.fillStyle=kb,r.textAlign="center",r.textBaseline="middle",r.font=`700 ${Math.round(14*a)}px system-ui, sans-serif`;for(let p=Math.ceil((u-.6)*10);p<=Math.floor((u+.6)*10+1e-9);p++){let d=l+(p/10-(u-.6))*h,b=p%10===0,g=p%5===0;r.lineWidth=(b?2.2:1.2)*a,r.beginPath(),r.moveTo(d,o+s/2),r.lineTo(d,o+s/2-s*(b?.5:g?.38:.26)),r.stroke(),b&&r.fillText(String(p/10),d,o-s*.2)}let m=l+(J.jinete_10-(u-.6))*h;r.fillStyle=iw,r.beginPath(),r.moveTo(m-7*a,o-s/2),r.lineTo(m+7*a,o-s/2),r.lineTo(m,o-s/2+13*a),r.closePath(),r.fill(),r.stroke(),r.restore(),r.font=`700 ${Math.round(11*a)}px system-ui, sans-serif`,r.fillStyle="#3d4558",r.textAlign="left",r.textBaseline="alphabetic",r.fillText("Lupa del brazo de adelante: cada raya es 0.1 g",l+2*a,12*a)}function aw(){let i=null;gt.addEventListener("pointerdown",t=>{i={x0:t.clientX,g0:J.jinete_10,pid:t.pointerId};try{gt.setPointerCapture(t.pointerId)}catch{}}),gt.addEventListener("pointermove",t=>{!i||t.pointerId!==i.pid||Aa("jinete_10",i.g0-(t.clientX-i.x0)/Pm.ppg,!1)});let e=t=>{i&&t.pointerId===i.pid&&(i=null,ct())};gt.addEventListener("pointerup",e),gt.addEventListener("pointercancel",e),gt.addEventListener("keydown",t=>{(t.key==="ArrowRight"||t.key==="ArrowLeft")&&(t.preventDefault(),Aa("jinete_10",J.jinete_10+(t.key==="ArrowRight"?.1:-.1)))})}var Do=new br,Gb=new ie;function ll(i){let e=Ut.domElement.getBoundingClientRect();Gb.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Do.setFromCamera(Gb,lt)}function Lm(i){for(;i;i=i.parent)if(!i.visible)return!1;return!0}function cl(i){ll(i);for(let e of Do.intersectObjects([...Du,...ym],!1)){if(!Lm(e.object))continue;let t=UT(e.object);if(t)return t.startsWith("obj_")?{control:"obj",id:t.slice(4),punto:e.point}:{control:t,punto:e.point}}return null}function yn(i){let e=Ut.domElement.getBoundingClientRect(),t=i.clone().project(lt);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}var Xr=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);function bm(i){let e=yn(i),t=yn(i.clone().add(new A(0,.01,0)));return Math.max(1,Xr(e,t)*100)}var je=null,rl=new an,Co=new A;function ow(i){let e=lt.position.clone().sub(i).setY(0).normalize();rl.setFromNormalAndCoplanarPoint(e,i)}function sw(){let i=Ut.domElement;i.addEventListener("pointerdown",t=>{if(J.modo!=="normal"||je)return;let n=J.conocer?null:cl(t);if(!n){je={conocer:!0,x0:t.clientX,y0:t.clientY,pid:t.pointerId};return}je={...n,x0:t.clientX,y0:t.clientY,movio:!1,t0:performance.now(),pid:t.pointerId,c0:J.cero_mm},n.control.startsWith("jinete_")&&(je.g0=J[n.control]),hn.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}ct()}),i.addEventListener("pointermove",t=>{if(!je||je.conocer||t.pointerId!==je.pid)return;let n=t.clientX-je.x0,r=t.clientY-je.y0;if(!je.movio&&Math.hypot(n,r)>8){if(je.movio=!0,je.control==="gancho"&&J.colgado!=="nada"&&r<Math.abs(n)&&(je.control="obj",je.id=J.colgado),je.control==="obj"){let a=bt[je.id];je.modo="mover",je.modo==="mover"&&(a.anim=null,ow(a.g.position.clone()),ll(t),Do.ray.intersectPlane(rl,Co),je.desfase=a.g.position.clone().sub(Co),je.de=a.lugar)}je.control==="gancho"&&(je.modo="jalar"),je.modo==="jalar"&&(je.ppm=bm(Fo()))}if(je.movio){if(je.control==="cero")Cu(je.c0-n/45);else if(je.modo==="jalar")Sm(Math.max(0,r)/je.ppm/No);else if(je.control==="obj"&&je.modo==="mover"){if(ll(t),Do.ray.intersectPlane(rl,Co)){let a=bt[je.id];a.g.position.copy(Co.add(je.desfase)),a.g.position.y=Math.max(0,a.g.position.y),ct()}}else if(je.control.startsWith("jinete_")){let a=Ft[Bn[je.control].nodo];a.updateMatrixWorld(!0);let o=a.getWorldPosition(new A);if(rl.setFromNormalAndCoplanarPoint(new A(0,0,1).applyQuaternion(ii.getWorldQuaternion(new jt)),o),ll(t),Do.ray.intersectPlane(rl,Co)){let s=ii.worldToLocal(Co.clone()).x;Aa(je.control,(s-.035)/.18*Bn[je.control].max,!1)}}}});let e=t=>{if(!je||t.pointerId!==je.pid)return;let n=je;if(je=null,hn.enabled=!0,n.modo==="jalar"){Em();return}if(n.control==="obj"&&n.modo==="mover"){lw(n.id,t.clientX,t.clientY);return}if(n.control?.startsWith("jinete_")&&n.movio){Aa(n.control,J[n.control],!0);return}if(ct(),!(n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>8)){if(n.conocer){let r=Rm(t);r&&J.conocer&&Cm(r);return}cw(n)}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{je&&t.pointerId===je.pid&&e(t)})}function lw(i,e,t){let n=bt[i],r={x:e,y:t},a=yn(n.g.position.clone().setY(n.g.position.y+n.alto)),o=yn(Fo()),s=yn(Ru()),l=Math.max(46,bm(Fo())*.03),c=Math.max(54,bm(Ru())*.075),u=null;(Xr(r,o)<l||Xr(a,o)<l)&&n.lugar!=="gancho"?u=ti(i,"gancho"):Xr(r,s)<c&&n.lugar!=="platillo"?u=ti(i,"platillo"):n.lugar==="mesa"||Xr(r,o)>=l&&Xr(r,s)>=c?u=ti(i,n.lugar==="gancho"&&Xr(r,o)<l?"gancho":n.lugar==="platillo"&&Xr(r,s)<c?"platillo":"mesa"):u=ti(i,n.lugar),typeof u=="string"&&(ri(u,3500),ti(i,n.lugar==="mesa"?"mesa":n.lugar,{sonido:!1}))}function cw(i){i.control==="obj"?bt[i.id].lugar!=="mesa"?nv(i.id):ri(`Arrastra ${ul[i.id]} hasta el gancho del dinamómetro o hasta el platillo de la balanza.`,3500):i.control==="tubo"?oi("dinamometro"):i.control==="brazo"||i.control.startsWith("jinete_")?oi("balanza"):i.control==="cero"?ri("La tuerca se gira: arrastra el dedo de lado sobre ella.",3e3):i.control==="gancho"&&ri(J.colgado==="nada"?"Arrastra un objeto hasta aquí para colgarlo, o jala el gancho hacia abajo.":"Jala el gancho hacia abajo para sentir el resorte; para descolgar, toca el objeto.",3e3)}function _l(i=!0){if(se("tabla").hidden=!i,!i)return;let e=d=>{let b=document.createElement("td");return b.textContent=d,b};se("tabla-filas").replaceChildren(...Tn.map(d=>{let b=J.tabla[d]||{},g=document.createElement("tr");g.dataset.objeto=d;let f=b.peso!=null&&b.masa?(b.peso/(b.masa/1e3)).toFixed(1):null;return g.append(e(Lo[d]),e(b.peso!=null?`${b.peso} N`:"—"),e(b.masa!=null?`${b.masa} g`:"—"),e(f?`${f} N/kg`:"—")),g}));let t=J.objetos_medidos;se("tabla-nota").textContent=t===0?"Cuelga un objeto, lee su peso y pésalo en la balanza: aquí se anota. Si no estás en Guíame, escríbelo aquí abajo.":t<2?"Mide otro objeto: ¿el que tiene más masa pesa más?":"Mira la última columna: siempre da casi lo mismo (9.8). Peso = masa (kg) × 9.8.";let n=Tn.map(d=>J.tabla[d]).filter(d=>d?.peso!=null&&d?.masa!=null),r=300,a=170,o=38,s=140,l=(r-o-12)/250,c=(s-14)/2.5,u="http://www.w3.org/2000/svg",h=document.createElementNS(u,"svg");h.setAttribute("viewBox",`0 0 ${r} ${a}`);let m=(d,b,g)=>{let f=document.createElementNS(u,d);for(let[v,_]of Object.entries(b))f.setAttribute(v,_);return g&&(f.textContent=g),h.append(f),f};m("line",{x1:o,y1:s,x2:r-8,y2:s,stroke:"#1c2333"}),m("line",{x1:o,y1:s,x2:o,y2:8,stroke:"#1c2333"});for(let d=0;d<=250;d+=50)m("text",{x:o+d*l,y:s+14,"text-anchor":"middle"},String(d));for(let d=0;d<=2.5;d+=.5)m("text",{x:o-6,y:s-d*c+4,"text-anchor":"end"},String(d));m("text",{x:r-8,y:s+28,"text-anchor":"end"},"masa (g)"),m("text",{x:4,y:12},"peso (N)"),n.length&&m("line",{x1:o,y1:s,x2:o+250*l,y2:s-2.45*c,stroke:"#d9694f","stroke-dasharray":"4 3"});for(let d of n)m("circle",{cx:o+d.masa*l,cy:s-d.peso*c,r:4.5,fill:"#3b4a8c"});se("tabla-grafica").replaceChildren(h);let p=se("tabla-anotar");if(p&&p.remove(),!Bt?.G.activa&&!In?.reto.activo){let d=document.createElement("div");d.id="tabla-anotar",d.className="tabla-anotar",J.colgado!=="nada"&&d.append(Wr({etiqueta:`Peso ${ul[J.colgado].replace(/^el /,"del ").replace(/^la /,"de la ")}`,unidad:"N",boton:"Anotar"},b=>ml("respuesta_peso",b))),J.en_platillo!=="nada"&&d.append(Wr({etiqueta:`Masa ${ul[J.en_platillo].replace(/^el /,"del ").replace(/^la /,"de la ")}`,unidad:"g",boton:"Anotar"},b=>ml("respuesta_masa",b))),d.children.length&&se("tabla-nota").after(d)}}function xl(i=!0){if(se("cajon").hidden=!i,!i)return;let e=(t,n,r,a)=>{let o=document.createElement("button");o.type="button",o.className="laminilla",o.dataset.accion=t;let s=document.createElement("strong");s.textContent=n;let l=document.createElement("span");return l.className="laminilla-ve",l.textContent=r,o.append(s,l),o.addEventListener("click",()=>{let c=a();typeof c=="string"&&ri(c,3500),xl(!1)}),o};se("cajon-lista").replaceChildren(...Tn.map(t=>e(`colgar-${t}`,`Colgar: ${Lo[t].toLowerCase()}`,"Del gancho del dinamómetro.",()=>ti(t,"gancho"))),...Tn.map(t=>e(`platillo-${t}`,`Al platillo: ${Lo[t].toLowerCase()}`,"En el centro del platillo.",()=>ti(t,"platillo"))),e("mesa","Todo a la mesa","Descuelga y vacía el platillo.",iv),e("cero-mas","Tuerca: bajar el disco","Gira la tuerca 0.2 mm.",()=>Cu(J.cero_mm+.2)),e("cero-menos","Tuerca: subir el disco","Gira la tuerca 0.2 mm.",()=>Cu(J.cero_mm-.2)),e("jalar","Jalar el gancho 1 N","Y soltar.",()=>{Sm(1),setTimeout(Em,700)}),...[["jinete_500","500 g",100],["jinete_100","100 g",10],["jinete_10","10 g",.1]].flatMap(([t,n,r])=>[e(`${t}-mas`,`Pesa de ${n}: →`,`Una muesca (${r} g) a la derecha.`,()=>Aa(t,J[t]+r)),e(`${t}-menos`,`Pesa de ${n}: ←`,`Una muesca (${r} g) a la izquierda.`,()=>Aa(t,J[t]-r))])),se("cajon-cerrar").focus()}var Iu=[];function uw(){for(let e of Tn){let t=document.createElement("span");t.className="rotulo",t.textContent=IT[e],se("rotulos").append(t),Iu.push({el:t,id:e})}let i=document.createElement("span");i.className="rotulo escala",i.textContent="Newtons (N) →",se("rotulos").append(i),Iu.push({el:i,id:"escala"})}function hw(i){let e=Ut.domElement.getBoundingClientRect(),t=se("escena").getBoundingClientRect(),n=J.modo==="normal"&&!En.activo;for(let s of Iu){let l=null;s.id==="escala"?ni.escala>i&&(l=new A(Pn.x-.016,OT(),Pn.z+.012)):bt[s.id].lugar==="mesa"&&!bt[s.id].anim&&!(je?.id===s.id&&je.modo==="mover")&&(l=bt[s.id].casa.clone().setZ(qb+.016));let c=l?.clone().project(lt),u=c&&c.z<1&&Math.abs(c.x)<1.05&&Math.abs(c.y)<1.05;if(s.el.hidden=!n||!u||s.id!=="escala"&&Ji!=="completa"&&!Er,!s.el.hidden){let h=e.left-t.left+(c.x+1)/2*e.width,m=e.top-t.top+(1-c.y)/2*e.height;s.x=h,s.y=m,s.el.style.left=`${h}px`,s.el.style.top=`${m}px`,s.id==="escala"&&(s.el.style.transform="translate(-100%, -50%)")}}let r=[],a=se("b-guia").getBoundingClientRect(),o=a.height?a.top-t.top-4:t.height;for(let s of Iu.filter(l=>!l.el.hidden&&l.id!=="escala").sort((l,c)=>l.y-c.y||l.x-c.x)){let l=s.el.offsetWidth||60,c=s.el.offsetHeight||16,u=Math.min(Math.max(s.x,l/2+4),t.width-l/2-4),h=s.y;for(let m=0;m<8;m++){let p=r.find(d=>Math.abs(d.cx-u)<(d.w+l)/2+3&&h<d.y+d.h+2&&h+c>d.y-2);if(!p)break;h=p.y+p.h+3}r.push({cx:u,y:h,w:l,h:c}),s.el.style.left=`${u}px`,s.el.style.top=`${h}px`,h+c>o&&(s.el.hidden=!0)}}function dw(i){if(!Lo[i.colgado]&&i.colgado!=="nada")return"Cargando…";let e=i.colgado==="nada"?"Gancho vacío":`Colgado: ${Lo[i.colgado].toLowerCase()}`,t=i.en_platillo==="nada"?"platillo vacío":`en el platillo: ${Lo[i.en_platillo].toLowerCase()}`;return`${e} · ${t}`}var jb=0;function pw(i){let e=Math.min(100,i-(jb||i));if(jb=i,dl&&J.modo==="normal"&&dl.revisar(i),Sn){let a=Math.min(1,(i-Sn.t0)/Sn.dur),o=Wb(a);lt.position.lerpVectors(Sn.p0,Sn.p1,o);let s=new A().lerpVectors(Sn.q0,Sn.q1,o);hn.target.copy(s),lt.lookAt(s),a>=1&&(Sn=null),Mr=!0}else J.modo==="normal"&&hn?.update()&&(Mr=!0);if(lt.position.y<.01&&(_m({p:lt.position.clone().setY(.01),t:hn.target}),Mr=!0),Et&&(HT()||ni.escala>i||ni.cero>i||ni.jinetes>i)&&(Mr=!0),!Mr)return;if(Mr=!1,jT(i,e),Bt){let a=Ki();wm.revisar(a),Bt.evaluar(a),Zr=Bt.G.activa?ZT(a):null,!Bt.G.activa&&!In.reto.activo&&(ni.cero>i&&!a.cero_ok?Zr={control:fm("cero",a)}:ni.jinetes>i&&(Zr={control:Tu(a)}))}let t=Ki();se("estado").textContent=dw(t);let n=J.modo==="normal"?Zr?.control:null;for(let[a,o]of Object.entries(Yr)){let s=n===a;for(let l of o.mallas)l.visible=s}Io?.apuntar(n&&!En.activo?Po[n]||Yr[n]?.mallas:null),Ln?.actual()&&(Ln.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),zp.value=Ln?.actual()&&J.modo==="normal"?1:0;let r=Ji==="balanza"&&!En.activo&&J.modo==="normal";if(gt.hidden===r&&(gt.hidden=!r,se("escena").classList.toggle("con-lupa",r)),r){try{rw()}catch(a){ei(a,"pintar la lupa")}uv()}lt.updateMatrixWorld(),qs.value.copy(NT).transformDirection(lt.matrixWorldInverse),Ut.render(Mn,lt),wa.cuadro(i),hv(i),Io?.colocar(),Ln?.colocar(),hw(i),Ln?.actual()&&(Mr=!0)}var Hb=!1;function dv(){if(Hb)return;Hb=!0,se("b-sonido").hidden=!1,se("portada").hidden=!0,se("escena").hidden=!1,se("lienzo").appendChild(Ut.domElement),se("escena").append(gt),Au(),new ResizeObserver(()=>{Au(),dl?.limites(),J.modo==="normal"&&!Er&&!Sn&&_m(wu(Ji))}).observe(se("lienzo")),hn=new ou(lt,Ut.domElement),Object.assign(hn,{enableDamping:!0,enablePan:!1,minDistance:.07,maxDistance:3,maxPolarAngle:1.45,rotateSpeed:.8}),hn.addEventListener("start",()=>{Er=!0}),Io=y0({contenedor:se("escena"),camara:lt,lienzo:Ut.domElement}),dl=x0({camara:lt,controles:hn,lienzo:Ut.domElement,mallas:()=>Du,volver:()=>oi("completa"),lejos:()=>{let e=wu("completa");return e.p.distanceTo(e.t)},marco:!0,cambio:ct,activo:()=>J.modo==="normal"&&!Sn&&!je,libre:e=>!cl(e)&&!(J.conocer&&Rm(e))}),oi("completa",!0),sw(),aw();let i=e=>{se("cargando").textContent="No se pudo cargar la mesa.",Vb(e)};Promise.all([Promise.all(PT),LT]).then(([e,t])=>{Et=t,window.__dinamometro.L=Et,dm=Object.fromEntries(Et.datos.constantes.objetos.map(r=>[r.id,r.masa_g])),Kb={...J},$r=Et.datos.partes.map(r=>({key:r.nodo,nodo:r.nodo,f:[r.nombre,r.para_que,r.como,r.error]}));let n=new nu().setMeshoptDecoder(c0);return Promise.all(e.map(r=>new Promise((a,o)=>n.parse(r,"",s=>a(s.scene),o)))).then(r=>{kT(r),uw(),$T(),Lu(null),se("cargando").hidden=!0,oi("completa",!0),ct(),Nb(Mn,wa.p.texturas),wa.p.contornoMin>0&&sm(Mn,wa.p.contornoMin),document.dispatchEvent(new Event("dinamometro-listo")),M0({clave:"dinamometro-bienvenida-v1",tarjetas:[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta a la mesa. Con dos dedos la acercas o la alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se usa con tu mano",texto:"Arrastra un cilindro hasta el gancho del dinamómetro o hasta el platillo de la balanza. Toca el tubo para leerlo de cerca."},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}]})})}).catch(i),Ut.setAnimationLoop(e=>{try{pw(e)}catch(t){Vb(t),Mr=!0}})}function Vb(i){ei(i,"dinamometro")}se("empezar").addEventListener("click",dv);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>oi(i.dataset.vista)));se("b-ocular").addEventListener("click",()=>oi(J.colgado==="nada"&&J.en_platillo!=="nada"||Ji==="dinamometro"?"balanza":"dinamometro"));se("b-tabla").addEventListener("click",()=>_l(!0));se("tabla-cerrar").addEventListener("click",()=>_l(!1));se("b-laminilla").addEventListener("click",()=>xl());se("cajon-cerrar").addEventListener("click",()=>xl(!1));se("b-guia").addEventListener("click",()=>Uo(!Bt.G.activa));se("pasos-cerrar").addEventListener("click",()=>Uo(!1));se("pasos-barra").addEventListener("click",()=>{let i=!se("pasos").classList.contains("desplegada");se("pasos").classList.toggle("desplegada",i),se("pasos-barra").setAttribute("aria-expanded",String(i))});se("pasos-min").addEventListener("click",()=>se("pasos").classList.add("minimizada"));se("pasos-pastilla").addEventListener("click",()=>se("pasos").classList.remove("minimizada"));se("b-conocer").addEventListener("click",()=>vl());se("b-usar").addEventListener("click",()=>vl(!1));se("b-recorrido").addEventListener("click",lv);se("rec-ant").addEventListener("click",()=>Nu(En.i-1));se("rec-sig").addEventListener("click",()=>Nu(En.i+1));se("ficha-cerrar").addEventListener("click",()=>{En.activo?cv():(se("ficha").hidden=!0,Ln.quitar(),se("conocer-banda").hidden=!J.conocer)});se("b-prueba").addEventListener("click",()=>In?.abrir(!0));se("prueba-cerrar").addEventListener("click",()=>{In?.abrir(!1),gl()});se("resumen-ok").addEventListener("click",()=>bl(!1));se("resumen-cerrar").addEventListener("click",()=>bl(!1));se("resumen-nueva").addEventListener("click",()=>{Xi.reiniciar(),bl(!0)});se("aviso-cerrar").addEventListener("click",Tm);se("b-sonido").addEventListener("click",()=>{let i=U0();se("b-sonido").dataset.activo=String(i),se("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(se("tabla").hidden?se("cajon").hidden||xl(!1):_l(!1))});new MutationObserver(()=>gl()).observe(se("reto-reloj"),{attributes:!0,attributeFilter:["hidden"]});window.__dinamometro={sonda3d:()=>(Ut.render(Mn,lt),hv(performance.now(),!0).ultima),campoDebe:()=>uv.debe(),E:J,OB:bt,DISCO:qi,FIEL:Kr,estado:Ki,empezarDe:Lu,ponerEn:ti,aMesa:nv,todoAMesa:iv,moverCero:Cu,jalar:Sm,soltarJalon:Em,moverPesa:Aa,responder:ml,abrirGuia:Uo,abrirTabla:_l,abrirCajon:xl,modoConocer:vl,ficha:Cm,abrirRecorrido:lv,irA:oi,irParte:Nu,abrirResumen:bl,aviso:ri,guia:()=>({activa:Bt?.G.activa,paso:Bt?.G.paso,de:Et?.guiame.length,id:Et?.guiame[Bt?.G.paso]?.id||null,control:Zr?.control||null}),prueba:()=>In,reto:()=>In?.actual()?.id,sesion:()=>JSON.parse(JSON.stringify(Xi.datos())),seleccion:()=>Ln?.actual()?.nombre||null,fichas:()=>$r.length,vista:()=>Ji,guiasListas:()=>ov,viajando:()=>!!Sn,quieto:()=>!Sn&&J.indicador_quieto&&J.fiel_quieto&&!Tn.some(i=>bt[i].anim)&&!je,puntoQue(i,e){for(let t=0;t<=60;t+=3)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Ut.domElement)continue;let o=cl({clientX:r,clientY:a});if(o&&e(o))return{x:r,y:a}}return null},pantalla(i){lt.updateMatrixWorld(),Mn.updateMatrixWorld(!0);let[e,t]=i.split(":");if(e==="obj"){let n=bt[t];return this.puntoQue(yn(n.g.position.clone().setY(n.g.position.y+n.alto*.45)),r=>r.control==="obj"&&r.id===t)}if(e==="cero")return this.puntoQue(yn(Yi.getWorldPosition(new A)),n=>n.control==="cero");if(e==="tubo")return this.puntoQue(yn(Sr.localToWorld(new A(0,-.06,0))),n=>n.control==="tubo");if(e==="gancho")return this.puntoQue(yn(Fo().add(new A(0,.008,0))),n=>n.control==="gancho");if(e.startsWith("jinete_"))return this.puntoQue(yn(Ft[Bn[e].nodo].getWorldPosition(new A)),n=>n.control===e);if(e==="brazo")return this.puntoQue(yn(ii.localToWorld(new A(.1,.012,.022))),n=>n.control==="brazo");if(e==="platillo")return yn(Ru());if(e==="punto_gancho")return yn(Fo());if(e==="pesa_g"){let n=t,r=Ft[Bn[n].nodo];return yn(ii.localToWorld(new A(.035+.18*(J[n]/Bn[n].max),r.position.y,r.position.z)))}if(e==="pesa_en"){let[n,r]=t.split("="),a=Ft[Bn[n].nodo];return yn(ii.localToWorld(new A(.035+.18*(+r/Bn[n].max),a.position.y,a.position.z)))}return null},lupa:()=>gt.hidden?null:{r:gt.getBoundingClientRect().toJSON(),ppg:Pm?.ppg},bajo:(i,e)=>cl({clientX:i,clientY:e}),aLaVista(){let i=J.modo==="normal"?Zr?.control:null;if(!i)return null;let e=i.startsWith("obj_")?i.slice(4):null,t=e?`obj:${e}`:{ver_dinamometro:"tubo",ver_balanza:"brazo"}[i]||i,n=e?bt[e].g:{ver_dinamometro:Sr,ver_balanza:ii,cero:Yi}[i]||Bn[i]&&Ft[Bn[i].nodo];if(!n)return null;let r=this.pantalla(t),a=Ut.domElement.getBoundingClientRect();if(!r)return{id:Zr.id,c:i,dentro:!1,tocable:!1,libre:!1,flecha:null};let o=cl({clientX:r.x,clientY:r.y}),s=r.x>=a.left&&r.x<=a.right&&r.y>=a.top&&r.y<=a.bottom,l=!!o&&(e?o.control==="obj"&&o.id===e:o.control===({ver_dinamometro:"tubo",ver_balanza:"brazo"}[i]||i)),c=document.elementFromPoint(r.x,r.y)===Ut.domElement,u=new ht().setFromObject(n),h=new A,m=1/0,p=-1/0,d=1/0,b=-1/0;lt.updateMatrixWorld();for(let _=0;_<8;_++){h.set(_&1?u.max.x:u.min.x,_&2?u.max.y:u.min.y,_&4?u.max.z:u.min.z).project(lt);let x=a.left+(h.x+1)/2*a.width,M=a.top+(1-h.y)/2*a.height;m=Math.min(m,x),p=Math.max(p,x),d=Math.min(d,M),b=Math.max(b,M)}let g=Io?.el&&!Io.el.hidden?Io.el.getBoundingClientRect():null,f=g&&{x:g.left+g.width/2,y:g.bottom},v=f?f.x>=m-12&&f.x<=p+12&&f.y>=d-40&&f.y<=b:null;return{id:Zr.id,c:i,dentro:s,tocable:l,libre:c,flecha:v,punta:f&&[Math.round(f.x),Math.round(f.y)],pieza:[m,d,p,b].map(Math.round),x:Math.round(r.x),y:Math.round(r.y)}},listo:()=>!!Bt,cambio:ct,sonido:pu,cam:()=>lt.position.toArray().map(i=>+i.toFixed(5)),irPaso(i){Bt.G.paso=i,Bt.G.marcados=i,ct()},camaraKit:()=>dl,ponerCam(i,e){lt.position.set(...i),e&&hn.target.set(...e),hn.update(),Er=!0,ct()},objetivo:()=>hn.target.toArray()};hm&&hm!=="frio"&&dv();
