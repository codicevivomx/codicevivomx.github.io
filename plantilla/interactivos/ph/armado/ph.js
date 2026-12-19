var qr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Um=0,Lh=1,Bm=2;var qo=1,km=2,Ms=3,Ki=0,Qt=1,en=2,Sa=0,Xo=1,Ko=2,Ih=3,Dh=4,zm=5;var Ss=100,Gm=101,Hm=102,Vm=103,jm=104,Wm=200,qm=201,Xm=202,Km=203,Ym=204,Jm=205,$m=206,Zm=207,Qm=208,eg=209,tg=210,ng=211,ig=212,rg=213,ag=214,Nh=0,Oh=1,Fh=2,Hc=3,Uh=4,Bh=5,kh=6,zh=7,sg=0,og=1,lg=2,Yi=0,Gh=1,Hh=2,Vh=3,jh=4,Wh=5,qh=6,Xh=7;var Yo=301,Es=302,Vc=303,jc=304,Ts=1e3,ws=1001,Wc=1002,Ti=1003,qc=1004;var Ea=1005;var _n=1006,As=1007;var wi=1008;var Ai=1009,cg=1010,ug=1011,Jo=1012,Kh=1013,Kr=1014,wr=1015,Ji=1016,Yh=1017,Jh=1018,Ta=1020,hg=35902,dg=35899,pg=1021,fg=1022,Ar=1023,Rs=1026,Yr=1027,mg=1028,$h=1029,wa=1030,Zh=1031;var Qh=1033,Xc=33776,Kc=33777,Yc=33778,Jc=33779,ed=35840,td=35841,nd=35842,id=35843,rd=36196,ad=37492,sd=37496,od=37488,ld=37489,$c=37490,cd=37491,ud=37808,hd=37809,dd=37810,pd=37811,fd=37812,md=37813,gd=37814,vd=37815,_d=37816,bd=37817,xd=37818,yd=37819,Md=37820,Sd=37821,Ed=36492,Td=36494,wd=36495,Ad=36283,Rd=36284,Zc=36285,Cd=36286;var Pd=2300,Qc=2301;var Ld=0,$o=1,Cs=2;var Id=0,gg=1,Aa="",kn="srgb",zn="srgb-linear",Dd="linear",Ct="srgb";var vg=512,_g=513,bg=514,Nd=515,xg=516,yg=517,Od=518,Fd=519;var Ud="300 es",Bd=2e3;function C_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function P_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mg(){let i=es("canvas");return i.style.display="block",i}var Hf={},ts=null;function fo(...i){let e="THREE."+i.shift();ts?ts("log",e,...i):console.log(e,...i)}function Sg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){let e="THREE."+(i=Sg(i)).shift();if(ts)ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){let e="THREE."+(i=Sg(i)).shift();if(ts)ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pa(...i){let e=i.join(" ");e in Hf||(Hf[e]=!0,Ne(...i))}function Eg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var Tg={[Nh]:0,[Fh]:6,[Uh]:4,[Hc]:5,[Oh]:1,[kh]:2,[zh]:7,[Bh]:3},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,Za=Math.PI/180,fa=180/Math.PI;function Ri(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(gn[255&i]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[255&e]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[63&t|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[255&n]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function kd(i,e){return(i%e+e)%e}function L_(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function I_(i,e,t){return i!==e?(t-i)/(e-i):0}function uo(i,e,t){return(1-t)*i+t*e}function D_(i,e,t,n){return uo(i,e,1-Math.exp(-t*n))}function N_(i,e=1){return e-Math.abs(kd(i,2*e)-e)}function O_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function F_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function U_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function B_(i,e){return i+Math.random()*(e-i)}function k_(i){return i*(.5-Math.random())}function z_(i){i!==void 0&&(Vf=i);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function G_(i){return i*Za}function H_(i){return i*fa}function V_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function j_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function W_(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),f=s((e-n)/2),d=a((n-e)/2),p=s((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function eu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gd(i,e){if(e.constructor===Float32Array)return i;let t=eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hd(i,e){if(e.constructor===Float32Array)return i;let t=eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ci={DEG2RAD:Za,RAD2DEG:fa,generateUUID:Ri,clamp:$e,euclideanModulo:kd,mapLinear:L_,inverseLerp:I_,lerp:uo,damp:D_,pingpong:N_,smoothstep:O_,smootherstep:F_,randInt:U_,randFloat:B_,randFloatSpread:k_,seededRandom:z_,degToRad:G_,radToDeg:H_,isPowerOfTwo:V_,ceilPowerOfTwo:j_,floorPowerOfTwo:zd,setQuaternionFromProperEuler:W_,normalize:Hd,denormalize:Gd},Xd=class Xd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xd.prototype.isVector2=!0;var re=Xd,Et=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=a[s+0],d=a[s+1],p=a[s+2],v=a[s+3];if(h!==v||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,l=l*m+f*(o=Math.sin(o*_)/b),c=c*m+d*o,u=u*m+p*o,h=h*m+v*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=a[s],f=a[s+1],d=a[s+2],p=a[s+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(a/2),f=l(n/2),d=l(r/2),p=l(a/2);switch(s){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(a-c)*d,this._z=(s-r)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(a-c)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(s-r)/d,this._x=(a+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-n*c,this._z=a*u+s*c+n*l-r*o,this._w=s*u-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kd=class Kd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),u=2*(o*t-a*r),h=2*(a*n-s*t);return this.x=t+l*c+s*h-o*u,this.y=n+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kd.prototype.isVector3=!0;var T=Kd,Wu=new T,jf=new Et,Yd=class Yd{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=r[0],g=r[3],m=r[6],_=r[1],b=r[4],y=r[7],x=r[2],M=r[5],S=r[8];return a[0]=s*v+o*_+l*x,a[3]=s*g+o*b+l*M,a[6]=s*m+o*y+l*S,a[1]=c*v+u*_+h*x,a[4]=c*g+u*b+h*M,a[7]=c*m+u*y+h*S,a[2]=f*v+d*_+p*x,a[5]=f*g+d*b+p*M,a[8]=f*m+d*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-n*a*u+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,f=o*l-u*a,d=c*a-s*l,p=t*h+n*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(o*n-r*s)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(s*t-n*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return pa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return pa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return pa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yd.prototype.isMatrix3=!0;var He=Yd,qu=new He,Wf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q_(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Qa(r.r),r.g=Qa(r.g),r.b=Qa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Wf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[kn]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Wf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var at=q_();function br(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Qa(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var za,lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{za===void 0&&(za=es("canvas")),za.width=e.width,za.height=e.height;let r=za.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=za}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*br(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*br(t[n]/255)):t[n]=br(t[n]);return{data:t,width:e.width,height:e.height}}return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X_=0,ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Xu(r[s].image)):a.push(Xu(r[s]))}else a=Xu(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var K_=0,Ku=new T,Jt=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=Ri(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ku).x}get height(){return this.source.getSize(Ku).y}get depth(){return this.source.getSize(Ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Ne(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=300,Jt.DEFAULT_ANISOTROPY=1;var Jd=class Jd{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,x=(m+1)/2,M=(u+f)/4,S=(h+v)/4,C=(p+g)/4;return b>y&&b>x?b<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(b),r=M/n,a=S/n):y>x?y<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),n=M/r,a=C/r):x<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(x),n=S/a,r=C/a),this.set(n,r,a,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jd.prototype.isVector4=!0;var yt=Jd,cc=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Jt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mo=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gc=class Gc{constructor(e,t,n,r,a,s,o,l,c,u,h,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,u,h,f,d,p,v,g)}set(e,t,n,r,a,s,o,l,c,u,h,f,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ga.setFromMatrixColumn(e,0).length(),a=1/Ga.setFromMatrixColumn(e,1).length(),s=1/Ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let f=s*u,d=s*h,p=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*o,t[4]=p*o-d,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=d*o-p,t[6]=v+f*o,t[10]=s*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*o,t[4]=-s*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=s*u,t[9]=v-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let f=s*u,d=s*h,p=o*u,v=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,d=s*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=s*l,d=s*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=s*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y_,e,J_)}lookAt(e,t,n){let r=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Fr.crossVectors(n,Wn),Fr.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Fr.crossVectors(n,Wn)),Fr.normalize(),Il.crossVectors(Wn,Fr),r[0]=Fr.x,r[4]=Il.x,r[8]=Wn.x,r[1]=Fr.y,r[5]=Il.y,r[9]=Wn.y,r[2]=Fr.z,r[6]=Il.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],b=n[7],y=n[11],x=n[15],M=r[0],S=r[4],C=r[8],P=r[12],R=r[1],H=r[5],O=r[9],U=r[13],j=r[2],X=r[6],q=r[10],k=r[14],W=r[3],se=r[7],ue=r[11],Me=r[15];return a[0]=s*M+o*R+l*j+c*W,a[4]=s*S+o*H+l*X+c*se,a[8]=s*C+o*O+l*q+c*ue,a[12]=s*P+o*U+l*k+c*Me,a[1]=u*M+h*R+f*j+d*W,a[5]=u*S+h*H+f*X+d*se,a[9]=u*C+h*O+f*q+d*ue,a[13]=u*P+h*U+f*k+d*Me,a[2]=p*M+v*R+g*j+m*W,a[6]=p*S+v*H+g*X+m*se,a[10]=p*C+v*O+g*q+m*ue,a[14]=p*P+v*U+g*k+m*Me,a[3]=_*M+b*R+y*j+x*W,a[7]=_*S+b*H+y*X+x*se,a[11]=_*C+b*O+y*q+x*ue,a[15]=_*P+b*U+y*k+x*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],_=l*d-c*f,b=o*d-c*h,y=o*f-l*h,x=s*d-c*u,M=s*f-l*u,S=s*h-o*u;return t*(v*_-g*b+m*y)-n*(p*_-g*x+m*M)+r*(p*b-v*x+m*S)-a*(p*y-v*M+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-n*(a*u-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=t*o-n*s,b=t*l-r*s,y=t*c-a*s,x=n*l-r*o,M=n*c-a*o,S=r*c-a*l,C=u*v-h*p,P=u*g-f*p,R=u*m-d*p,H=h*g-f*v,O=h*m-d*v,U=f*m-d*g,j=_*U-b*O+y*H+x*R-M*P+S*C;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/j;return e[0]=(o*U-l*O+c*H)*X,e[1]=(r*O-n*U-a*H)*X,e[2]=(v*S-g*M+m*x)*X,e[3]=(f*M-h*S-d*x)*X,e[4]=(l*R-s*U-c*P)*X,e[5]=(t*U-r*R+a*P)*X,e[6]=(g*y-p*S-m*b)*X,e[7]=(u*S-f*y+d*b)*X,e[8]=(s*O-o*R+c*C)*X,e[9]=(n*R-t*O-a*C)*X,e[10]=(p*M-v*y+m*_)*X,e[11]=(h*y-u*M-d*_)*X,e[12]=(o*P-s*H-l*C)*X,e[13]=(t*H-n*P+r*C)*X,e[14]=(v*b-p*x-g*_)*X,e[15]=(u*x-h*b+f*_)*X,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,f=a*c,d=a*u,p=a*h,v=s*u,g=s*h,m=o*h,_=l*c,b=l*u,y=l*h,x=n.x,M=n.y,S=n.z;return r[0]=(1-(v+m))*x,r[1]=(d+y)*x,r[2]=(p-b)*x,r[3]=0,r[4]=(d-y)*M,r[5]=(1-(f+m))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(p+b)*S,r[9]=(g-_)*S,r[10]=(1-(f+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Ga.set(r[0],r[1],r[2]).length(),o=Ga.set(r[4],r[5],r[6]).length(),l=Ga.set(r[8],r[9],r[10]).length();a<0&&(s=-s),yi.copy(this);let c=1/s,u=1/o,h=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),p,v;if(l)p=a/(s-a),v=s*a/(s-a);else if(o===2e3)p=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),v=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),p,v;if(l)p=1/(s-a),v=s/(s-a);else if(o===2e3)p=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(s-a),v=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gc.prototype.isMatrix4=!0;var Oe=Gc,Ga=new T,yi=new Oe,Y_=new T(0,0,0),J_=new T(1,1,1),Fr=new T,Il=new T,Wn=new T,Xf=new Oe,Kf=new Et,Un=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},$_=0,Yf=new T,Ha=new Et,ur=new Oe,Dl=new T,eo=new T,Z_=new T,Q_=new Et,Jf=new T(1,0,0),$f=new T(0,1,0),Zf=new T(0,0,1),Qf={type:"added"},eb={type:"removed"},Va={type:"childadded",child:null},Yu={type:"childremoved",child:null},Ht=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new Un,n=new Et,r=new T(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new He}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ha.setFromAxisAngle(e,t),this.quaternion.multiply(Ha),this}rotateOnWorldAxis(e,t){return Ha.setFromAxisAngle(e,t),this.quaternion.premultiply(Ha),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(eo,Dl,this.up):ur.lookAt(Dl,eo,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),Ha.setFromRotationMatrix(ur),this.quaternion.premultiply(Ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),Va.child=e,this.dispatchEvent(Va),Va.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eb),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),Va.child=e,this.dispatchEvent(Va),Va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Z_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Q_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),d=s(e.animations),p=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new T(0,1,0),Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},tb={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function Ju(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=at.workingColorSpace){if(e=kd(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Ju(s,a,e+1/3),this.g=Ju(s,a,e),this.b=Ju(s,a,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=wg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return at.workingToColorSpace(vn.copy(this),e),65536*Math.round($e(255*vn.r,0,255))+256*Math.round($e(255*vn.g,0,255))+Math.round($e(255*vn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(vn.copy(this),t);let n=vn.r,r=vn.g,a=vn.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case n:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-n)/h+2;break;case a:l=(n-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e="srgb"){at.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,r=vn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Nl);let n=uo(Ur.h,Nl.h,t),r=uo(Ur.s,Nl.s,t),a=uo(Ur.l,Nl.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Pe;Pe.NAMES=wg;var go=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new T,hr=new T,$u=new T,dr=new T,ja=new T,Wa=new T,em=new T,Zu=new T,Qu=new T,eh=new T,th=new yt,nh=new yt,ih=new yt,gr=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Mi.subVectors(e,t),r.cross(Mi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Mi.subVectors(r,t),hr.subVectors(n,t),$u.subVectors(e,t);let s=Mi.dot(Mi),o=Mi.dot(hr),l=Mi.dot($u),c=hr.dot(hr),u=hr.dot($u),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(s*u-o*l)*f;return a.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,dr)!==null&&dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,dr.x),l.addScaledVector(s,dr.y),l.addScaledVector(o,dr.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(th,a.x),s.addScaledVector(nh,a.y),s.addScaledVector(ih,a.z),s}static isFrontFacing(e,t,n,r){return Mi.subVectors(n,t),hr.subVectors(e,t),Mi.cross(hr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),.5*Mi.cross(hr).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;ja.subVectors(r,n),Wa.subVectors(a,n),Zu.subVectors(e,n);let l=ja.dot(Zu),c=Wa.dot(Zu);if(l<=0&&c<=0)return t.copy(n);Qu.subVectors(e,r);let u=ja.dot(Qu),h=Wa.dot(Qu);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(n).addScaledVector(ja,s);eh.subVectors(e,a);let d=ja.dot(eh),p=Wa.dot(eh);if(p>=0&&d<=p)return t.copy(a);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Wa,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return em.subVectors(a,r),o=(h-u)/(h-u+(d-p)),t.copy(r).addScaledVector(em,o);let m=1/(g+v+f);return s=v*m,o=f*m,t.copy(n).addScaledVector(ja,s).addScaledVector(Wa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Si):Si.fromBufferAttribute(a,s),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ol.copy(n.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Fl.subVectors(this.max,to),qa.subVectors(e.a,to),Xa.subVectors(e.b,to),Ka.subVectors(e.c,to),Br.subVectors(Xa,qa),kr.subVectors(Ka,Xa),ca.subVectors(qa,Ka);let t=[0,-Br.z,Br.y,0,-kr.z,kr.y,0,-ca.z,ca.y,Br.z,0,-Br.x,kr.z,0,-kr.x,ca.z,0,-ca.x,-Br.y,Br.x,0,-kr.y,kr.x,0,-ca.y,ca.x,0];return!!rh(t,qa,Xa,Ka,Fl)&&(t=[1,0,0,0,1,0,0,0,1],!!rh(t,qa,Xa,Ka,Fl)&&(Ul.crossVectors(Br,kr),t=[Ul.x,Ul.y,Ul.z],rh(t,qa,Xa,Ka,Fl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Si).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pr=[new T,new T,new T,new T,new T,new T,new T,new T],Si=new T,Ol=new Tt,qa=new T,Xa=new T,Ka=new T,Br=new T,kr=new T,ca=new T,to=new T,Fl=new T,Ul=new T,ua=new T;function rh(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){ua.fromArray(i,a);let o=r.x*Math.abs(ua.x)+r.y*Math.abs(ua.y)+r.z*Math.abs(ua.z),l=e.dot(ua),c=t.dot(ua),u=n.dot(ua);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var eA=nb();function nb(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Xt=new T,Bl=new re,ib=0,un=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ib++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?eu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXY(t,Bl.x,Bl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.array)}};var vo=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _o=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ze=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},rb=new Tt,no=new T,ah=new T,wn=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rb.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(no,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ah)),this.expandByPoint(no.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ab=0,ri=new Oe,sh=new Ht,Ya=new T,qn=new Tt,io=new Tt,ln=new T,_t=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C_(e)?_o:vo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new He().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ya).negate(),this.translate(Ya.x,Ya.y,Ya.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];qn.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];io.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(qn.min,io.min),qn.expandByPoint(ln),ln.addVectors(qn.max,io.max),qn.expandByPoint(ln)):(qn.expandByPoint(io.min),qn.expandByPoint(io.max))}qn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)ln.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(ln));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(Ya.fromBufferAttribute(e,c),ln.add(Ya)),r=Math.max(r,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new T,l[P]=new T;let u=new T,h=new T,f=new T,d=new re,p=new re,v=new re,g=new T,m=new T;function _(P,R,H){c[P]=c[R]=c[H]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,H),d.fromBufferAttribute(a,P),p.fromBufferAttribute(a,R),v.fromBufferAttribute(a,H),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(O),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(O),o[P].add(g),o[R].add(g),o[H].add(g),l[P].add(m),l[R].add(m),l[H].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,R=b.length;P<R;++P){let H=b[P],O=H.start;for(let U=O,j=O+H.count;U<j;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new T,x=new T,M=new T,S=new T;function C(P){M.fromBufferAttribute(r,P),S.copy(M);let R=o[P];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),x.crossVectors(S,R);let H=x.dot(l[P])<0?-1:1;s.setXYZW(P,y.x,y.y,y.z,H)}for(let P=0,R=n.count;P<R;++P)c[P]&&C(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new T,a=new T,s=new T,o=new T,l=new T,c=new T,u=new T,h=new T;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){d=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new un(f,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){let f=e(c[u],n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},as=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new T,ss=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?eu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.data.array)}},oh=new T,sb=new T,ob=new He,Tn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=oh.subVectors(n,t).cross(sb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(oh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ob.getNormalMatrix(e),r=this.coplanarPoint(oh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var lb=0,Bn=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Ne(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var tA=new T,nA=new T,iA=new T,rA=new re,aA=new re,sA=new Oe,oA=new T,lA=new T,cA=new T,uA=new re,hA=new re,dA=new re;var pA=new T,fA=new T;var fr=new T,lh=new T,kl=new T,zl=new T,ji=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lh.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),zl.copy(this.origin).sub(lh);let a=.5*e.distanceTo(t),s=-this.direction.dot(kl),o=zl.dot(this.direction),l=-zl.dot(kl),c=zl.lengthSq(),u=Math.abs(1-s*s),h,f,d,p;if(u>0)if(h=s*l-o,f=s*o-l,p=a*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+s*f+2*o)+f*(s*h+f+2*l)+c}else f=a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;else f=-a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-s*a+o)),f=h>0?-a:Math.min(Math.max(-a,-l),a),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(h=Math.max(0,-(s*a+o)),f=h>0?a:Math.min(Math.max(-a,-l),a),d=-h*h+f*(f+2*l)+c);else f=s>0?-a:a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(lh).addScaledVector(kl,f),d}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);let n=fr.dot(this.direction),r=fr.dot(fr)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-s.x,f=e.y-s.y,d=e.z-s.z,p=t.x-s.x,v=t.y-s.y,g=t.z-s.z,m=n.x-s.x,_=n.y-s.y,b=n.z-s.z,y=Math.abs(l),x=Math.abs(c),M=Math.abs(u),S,C,P,R,H,O,U,j,X,q,k,W;if(y>=x&&y>=M?(P=l,O=h,X=p,W=m,l>=0?(S=c,C=u,R=f,H=d,U=v,j=g,q=_,k=b):(S=u,C=c,R=d,H=f,U=g,j=v,q=b,k=_)):x>=M?(P=c,O=f,X=v,W=_,c>=0?(S=u,C=l,R=d,H=h,U=g,j=p,q=b,k=m):(S=l,C=u,R=h,H=d,U=p,j=g,q=m,k=b)):(P=u,O=d,X=g,W=b,u>=0?(S=l,C=c,R=h,H=f,U=p,j=v,q=m,k=_):(S=c,C=l,R=f,H=h,U=v,j=p,q=_,k=m)),P===0)return null;let se=S/P,ue=C/P,Me=R-se*O,J=H-ue*O,le=U-se*X,fe=j-ue*X,de=q-se*W,ye=k-ue*W,me=de*fe-ye*le,Ae=Me*ye-J*de,Le=le*J-fe*Me;if(r){if(me<0||Ae<0||Le<0)return null}else if((me<0||Ae<0||Le<0)&&(me>0||Ae>0||Le>0))return null;let De=me+Ae+Le;if(De===0)return null;let ee=1/P*(me*O+Ae*X+Le*W);return(De>0?ee<0:ee>0)?null:this.at(ee/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nm=new Oe,ha=new ji,Gl=new wn,im=new T,Hl=new T,Vl=new T,jl=new T,ch=new T,Wl=new T,rm=new T,ql=new T,pt=class extends Ht{constructor(e=new _t,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Wl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],h=a[l];u!==0&&(ch.fromBufferAttribute(h,e),s?Wl.addScaledVector(ch,u):Wl.addScaledVector(ch.sub(t),u))}t.add(Wl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(a),ha.copy(e.ray).recast(e.near),Gl.containsPoint(ha.origin)===!1&&(ha.intersectSphere(Gl,im)===null||ha.origin.distanceToSquared(im)>(e.far-e.near)**2))return;nm.copy(a).invert(),ha.copy(e.ray).applyMatrix4(nm),n.boundingBox!==null&&ha.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ha)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=s[g.materialIndex];for(let _=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));_<b;_+=3)r=Xl(this,m,e,n,c,u,h,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);p<v;p+=3)r=Xl(this,s,e,n,c,u,h,o.getX(p),o.getX(p+1),o.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=s[g.materialIndex];for(let _=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));_<b;_+=3)r=Xl(this,m,e,n,c,u,h,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);p<v;p+=3)r=Xl(this,s,e,n,c,u,h,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}};function cb(i,e,t,n,r,a,s,o){let l;if(l=e.side===1?n.intersectTriangle(s,a,r,!0,o):n.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;ql.copy(o),ql.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ql);return c<t.near||c>t.far?null:{distance:c,point:ql.clone(),object:i}}function Xl(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,Hl),i.getVertexPosition(l,Vl),i.getVertexPosition(c,jl);let u=cb(i,e,t,n,Hl,Vl,jl,rm);if(u){let h=new T;gr.getBarycoord(rm,Hl,Vl,jl,h),r&&(u.uv=gr.getInterpolatedAttribute(r,o,l,c,h,new re)),a&&(u.uv1=gr.getInterpolatedAttribute(a,o,l,c,h,new re)),s&&(u.normal=gr.getInterpolatedAttribute(s,o,l,c,h,new T),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new T,materialIndex:0};gr.getNormal(Hl,Vl,jl,f.normal),u.face=f,u.barycoord=h}return u}var ro=new yt,am=new yt,sm=new yt,ub=new yt,om=new Oe,Kl=new T,uh=new wn,lm=new Oe,hh=new ji,bo=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kl),this.boundingBox.expandByPoint(Kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kl),this.boundingSphere.expandByPoint(Kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(r),e.ray.intersectsSphere(uh)!==!1&&(lm.copy(r).invert(),hh.copy(e.ray).applyMatrix4(lm),this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;am.fromBufferAttribute(r.attributes.skinIndex,e),sm.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ro.copy(t),t.set(0,0,0,0)):(ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),ro.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=sm.getComponent(a);if(s!==0){let o=am.getComponent(a);om.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ub.copy(ro).applyMatrix4(om),s)}}return t.isVector4&&(t.w=ro.w),t.applyMatrix4(this.bindMatrixInverse)}},os=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},ls=class extends Jt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,u=1003,h,f){super(null,s,o,l,c,u,r,a,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cm=new Oe,hb=new Oe,xo=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:hb;cm.multiplyMatrices(o,t[a]),cm.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ls(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Ne("Skeleton: No bone found with UUID:",a),s=new os),this.bones.push(s),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},xr=class extends un{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ja=new Oe,um=new Oe,Yl=[],hm=new Tt,db=new Oe,ao=new pt,so=new wn,ma=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,db)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ja),hm.copy(e.boundingBox).applyMatrix4(Ja),this.boundingBox.union(hm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ja),so.copy(e.boundingSphere).applyMatrix4(Ja),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ja),um.multiplyMatrices(n,Ja),ao.matrixWorld=um,ao.raycast(e,Yl);for(let s=0,o=Yl.length;s<o;s++){let l=Yl[s];l.instanceId=a,l.object=this,t.push(l)}Yl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ls(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},da=new wn,pb=new re(.5,.5),Jl=new T,yr=class{constructor(e=new Tn,t=new Tn,n=new Tn,r=new Tn,a=new Tn,s=new Tn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],f=a[6],d=a[7],p=a[8],v=a[9],g=a[10],m=a[11],_=a[12],b=a[13],y=a[14],x=a[15];if(r[0].setComponents(c-s,d-u,m-p,x-_).normalize(),r[1].setComponents(c+s,d+u,m+p,x+_).normalize(),r[2].setComponents(c+o,d+h,m+v,x+b).normalize(),r[3].setComponents(c-o,d-h,m-v,x-b).normalize(),n)r[4].setComponents(l,f,g,y).normalize(),r[5].setComponents(c-l,d-f,m-g,x-y).normalize();else if(r[4].setComponents(c-l,d-f,m-g,x-y).normalize(),t===2e3)r[5].setComponents(c+l,d+f,m+g,x+y).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,f,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),da.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),da.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(da)}intersectsSprite(e){da.center.set(0,0,0);let t=pb.distanceTo(e.center);return da.radius=.7071067811865476+t,da.applyMatrix4(e.matrixWorld),this.intersectsSphere(da)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Jl.x=r.normal.x>0?e.max.x:e.min.x,Jl.y=r.normal.y>0?e.max.y:e.min.y,Jl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dm=new Oe,yo=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];dm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new yr),n[r].setFromProjectionMatrix(dm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var bh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},mA=new Oe,gA=new Pe(1,1,1),vA=new yr,_A=new yo,bA=new Tt,xA=new wn,yA=new T,MA=new T,SA=new T,EA=new T,TA=new bh,wA=new pt;var Hr=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hc=new T,dc=new T,pm=new Oe,oo=new ji,$l=new wn,dh=new T,fm=new T,ga=class extends Ht{constructor(e=new _t,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)hc.fromBufferAttribute(t,r-1),dc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=hc.distanceTo(dc);e.setAttribute("lineDistance",new ze(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(r),$l.radius+=a,e.ray.intersectsSphere($l)===!1)return;pm.copy(r).invert(),oo.copy(e.ray).applyMatrix4(pm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let p=f,v=d-1;p<v;p+=c){let g=u.getX(p),m=u.getX(p+1),_=Zl(this,e,oo,l,g,m,p);_&&t.push(_)}if(this.isLineLoop){let p=u.getX(d-1),v=u.getX(f),g=Zl(this,e,oo,l,p,v,d-1);g&&t.push(g)}}else{let f=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let p=f,v=d-1;p<v;p+=c){let g=Zl(this,e,oo,l,p,p+1,p);g&&t.push(g)}if(this.isLineLoop){let p=Zl(this,e,oo,l,d-1,f,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Zl(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(hc.fromBufferAttribute(o,r),dc.fromBufferAttribute(o,a),t.distanceSqToSegment(hc,dc,dh,fm)>n)return;dh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(dh);return l<e.near||l>e.far?void 0:{distance:l,point:fm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var mm=new T,gm=new T,va=class extends ga{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)mm.fromBufferAttribute(t,r),gm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+mm.distanceTo(gm);e.setAttribute("lineDistance",new ze(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends ga{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},cs=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vm=new Oe,xh=new ji,Ql=new wn,ec=new T,So=class extends Ht{constructor(e=new _t,t=new cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=a,e.ray.intersectsSphere(Ql)===!1)return;vm.copy(r).invert(),xh.copy(e.ray).applyMatrix4(vm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);h<f;h++){let d=c.getX(h);ec.fromBufferAttribute(u,d),_m(ec,d,l,r,e,t,this)}else for(let h=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);h<f;h++)ec.fromBufferAttribute(u,h),_m(ec,h,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function _m(i,e,t,n,r,a,s){let o=xh.distanceSqToPoint(i);if(o<t){let l=new T;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Eo=class extends Jt{constructor(e=[],t=301,n,r,a,s,o,l,c,u){super(e,t,n,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},us=class extends Jt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mr=class extends Jt{constructor(e,t,n=1014,r,a,s,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},To=class extends Mr{constructor(e,t=1014,n=301,r,a,s=1003,o=1003,l,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wo=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kn=class i extends _t{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=0,d=0;function p(v,g,m,_,b,y,x,M,S,C,P){let R=y/S,H=x/C,O=y/2,U=x/2,j=M/2,X=S+1,q=C+1,k=0,W=0,se=new T;for(let ue=0;ue<q;ue++){let Me=ue*H-U;for(let J=0;J<X;J++){let le=J*R-O;se[v]=le*_,se[g]=Me*b,se[m]=j,c.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[m]=M>0?1:-1,u.push(se.x,se.y,se.z),h.push(J/S),h.push(1-ue/C),k+=1}}for(let ue=0;ue<C;ue++)for(let Me=0;Me<S;Me++){let J=f+Me+X*ue,le=f+Me+X*(ue+1),fe=f+(Me+1)+X*(ue+1),de=f+(Me+1)+X*ue;l.push(J,le,de),l.push(le,fe,de),W+=6}o.addGroup(d,W,P),d+=W,f+=k}p("z","y","x",-1,-1,n,t,e,s,a,0),p("z","y","x",1,-1,n,t,-e,s,a,1),p("x","z","y",1,1,e,n,t,r,s,2),p("x","z","y",1,-1,e,n,-t,r,s,3),p("x","y","z",1,-1,e,t,n,r,a,4),p("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},pc=class i extends _t{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=2*n+a,v=r+1,g=new T,m=new T;for(let _=0;_<=p;_++){let b=0,y=0,x=0,M=0;if(_<=n){let P=_/n,R=P*Math.PI/2;y=-u-e*Math.cos(R),x=e*Math.sin(R),M=-e*Math.cos(R),b=P*h}else if(_<=n+a){let P=(_-n)/a;y=P*t-u,x=e,M=0,b=h+P*f}else{let P=(_-n-a)/n,R=P*Math.PI/2;y=u+e*Math.sin(R),x=e*Math.cos(R),M=e*Math.sin(R),b=h+f+P*h}let S=Math.max(0,Math.min(1,b/d)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let P=0;P<=r;P++){let R=P/r,H=R*Math.PI*2,O=Math.sin(H),U=Math.cos(H);m.x=-x*U,m.y=y,m.z=x*O,o.push(m.x,m.y,m.z),g.set(-x*U,M,x*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+C,S)}if(_>0){let P=(_-1)*v;for(let R=0;R<r;R++){let H=P+R,O=P+R+1,U=_*v+R,j=_*v+R+1;s.push(H,O,U),s.push(O,j,U)}}}this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_a=class i extends _t{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new T,u=new re;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(o,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class i extends _t{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],f=[],d=[],p=0,v=[],g=n/2,m=0;function _(b){let y=p,x=new re,M=new T,S=0,C=b===!0?e:t,P=b===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,g*P,0),f.push(0,P,0),d.push(.5,.5),p++;let R=p;for(let H=0;H<=r;H++){let O=H/r*l+o,U=Math.cos(O),j=Math.sin(O);M.x=C*j,M.y=g*P,M.z=C*U,h.push(M.x,M.y,M.z),f.push(0,P,0),x.x=.5*U+.5,x.y=.5*j*P+.5,d.push(x.x,x.y),p++}for(let H=0;H<r;H++){let O=y+H,U=R+H;b===!0?u.push(U,U+1,O):u.push(U+1,U,O),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}(function(){let b=new T,y=new T,x=0,M=(t-e)/n;for(let S=0;S<=a;S++){let C=[],P=S/a,R=P*(t-e)+e;for(let H=0;H<=r;H++){let O=H/r,U=O*l+o,j=Math.sin(U),X=Math.cos(U);y.x=R*j,y.y=-P*n+g,y.z=R*X,h.push(y.x,y.y,y.z),b.set(j,M,X).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-P),C.push(p++)}v.push(C)}for(let S=0;S<r;S++)for(let C=0;C<a;C++){let P=v[C][S],R=v[C+1][S],H=v[C+1][S+1],O=v[C][S+1];(e>0||C!==0)&&(u.push(P,R,O),x+=3),(t>0||C!==a-1)&&(u.push(R,H,O),x+=3)}c.addGroup(m,x,0),m+=x})(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fc=class i extends Zt{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vr=class i extends _t{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(d,p,v,g){let m=g+1,_=[];for(let b=0;b<=m;b++){_[b]=[];let y=d.clone().lerp(v,b/m),x=p.clone().lerp(v,b/m),M=m-b;for(let S=0;S<=M;S++)_[b][S]=S===0&&b===m?y:y.clone().lerp(x,S/M)}for(let b=0;b<m;b++)for(let y=0;y<2*(m-b)-1;y++){let x=Math.floor(y/2);y%2==0?(l(_[b][x+1]),l(_[b+1][x]),l(_[b][x])):(l(_[b][x+1]),l(_[b+1][x+1]),l(_[b+1][x]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let v=3*d;p.x=e[v+0],p.y=e[v+1],p.z=e[v+2]}function u(d,p,v,g){g<0&&d.x===1&&(s[p]=d.x-1),v.x===0&&v.z===0&&(s[p]=g/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}function f(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let p=new T,v=new T,g=new T;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],v),c(t[m+2],g),o(p,v,g,d)})(r),(function(d){let p=new T;for(let v=0;v<a.length;v+=3)p.x=a[v+0],p.y=a[v+1],p.z=a[v+2],p.normalize().multiplyScalar(d),a[v+0]=p.x,a[v+1]=p.y,a[v+2]=p.z})(n),(function(){let d=new T;for(let p=0;p<a.length;p+=3){d.x=a[p+0],d.y=a[p+1],d.z=a[p+2];let v=h(d)/2/Math.PI+.5,g=f(d)/Math.PI+.5;s.push(v,1-g)}(function(){let p=new T,v=new T,g=new T,m=new T,_=new re,b=new re,y=new re;for(let x=0,M=0;x<a.length;x+=9,M+=6){p.set(a[x+0],a[x+1],a[x+2]),v.set(a[x+3],a[x+4],a[x+5]),g.set(a[x+6],a[x+7],a[x+8]),_.set(s[M+0],s[M+1]),b.set(s[M+2],s[M+3]),y.set(s[M+4],s[M+5]),m.copy(p).add(v).add(g).divideScalar(3);let S=h(m);u(_,M+0,p,S),u(b,M+2,v,S),u(y,M+4,g,S)}})(),(function(){for(let p=0;p<s.length;p+=6){let v=s[p+0],g=s[p+2],m=s[p+4],_=Math.max(v,g,m),b=Math.min(v,g,m);_>.9&&b<.1&&(v<.2&&(s[p+0]+=1),g<.2&&(s[p+2]+=1),m<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(a.slice(),3)),this.setAttribute("uv",new ze(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},mc=class i extends Vr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},tc=new T,nc=new T,ph=new T,ic=new gr,hs=class extends _t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Za*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:m}=ic;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ic.getNormal(ph),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let _=0;_<3;_++){let b=(_+1)%3,y=h[_],x=h[b],M=ic[u[_]],S=ic[u[b]],C=`${y}_${x}`,P=`${x}_${y}`,R=f.get(P);R?(ph.dot(R.normal)<=a&&(d.push(M.x,M.y,M.z),d.push(S.x,S.y,S.z)),f.set(P,null)):f.has(C)||f.set(C,{index0:c[_],index1:c[b],normal:ph.clone()})}}for(let p of f.values())if(p){let{index0:v,index1:g}=p;tc.fromBufferAttribute(o,v),nc.fromBufferAttribute(o,g),d.push(tc.x,tc.y,tc.z),d.push(nc.x,nc.y,nc.z)}this.setAttribute("position",new ze(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new re:new T);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new T,r=[],a=[],s=[],o=new T,l=new Oe;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new T)}a[0]=new T,s[0]=new T;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($e(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,p))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos($e(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ds=class extends Yn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gc=class extends ds{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Vd(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,h){let f=(s-a)/c-(o-a)/(c+u)+(o-s)/u,d=(o-s)/u-(l-s)/(u+h)+(l-o)/h;f*=u,d*=u,r(s,o,f,d)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var bm=new T,xm=new T,fh=new Vd,mh=new Vd,gh=new Vd,Ao=class extends Yn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new T){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?o=r[(c-1)%a]:(xm.subVectors(r[0],r[1]).add(r[0]),o=xm);let h=r[c%a],f=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(bm.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=bm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(l),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),fh.initNonuniformCatmullRom(o.x,h.x,f.x,l.x,p,v,g),mh.initNonuniformCatmullRom(o.y,h.y,f.y,l.y,p,v,g),gh.initNonuniformCatmullRom(o.z,h.z,f.z,l.z,p,v,g)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(o.x,h.x,f.x,l.x,this.tension),mh.initCatmullRom(o.y,h.y,f.y,l.y,this.tension),gh.initCatmullRom(o.z,h.z,f.z,l.z,this.tension));return n.set(fh.calc(u),mh.calc(u),gh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new T().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ym(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function fb(i,e){let t=1-i;return t*t*e}function mb(i,e){return 2*(1-i)*i*e}function gb(i,e){return i*i*e}function ho(i,e,t,n){return fb(i,e)+mb(i,t)+gb(i,n)}function vb(i,e){let t=1-i;return t*t*t*e}function _b(i,e){let t=1-i;return 3*t*t*i*e}function bb(i,e){return 3*(1-i)*i*i*e}function xb(i,e){return i*i*i*e}function po(i,e,t,n,r){return vb(i,e)+_b(i,t)+bb(i,n)+xb(i,r)}var Ro=class extends Yn{constructor(e=new re,t=new re,n=new re,r=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new re){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(po(e,r.x,a.x,s.x,o.x),po(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends Yn{constructor(e=new T,t=new T,n=new T,r=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new T){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(po(e,r.x,a.x,s.x,o.x),po(e,r.y,a.y,s.y,o.y),po(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends Yn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Yn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Yn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ho(e,r.x,a.x,s.x),ho(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Yn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ho(e,r.x,a.x,s.x),ho(e,r.y,a.y,s.y),ho(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(ym(o,l.x,c.x,u.x,h.x),ym(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:Ao,CubicBezierCurve:Ro,CubicBezierCurve3:vc,EllipseCurve:ds,LineCurve:Co,LineCurve3:_c,QuadraticBezierCurve:Po,QuadraticBezierCurve3:Lo,SplineCurve:Io}),xc=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new bc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Do=class extends xc{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Co(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new Po(this.currentPoint.clone(),new re(e,t),new re(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new Ro(this.currentPoint.clone(),new re(e,t),new re(n,r),new re(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Io(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new ds(e,t,n,r,a,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},No=class extends Do{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Do().fromJSON(r))}return this}};function yb(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Ag(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=wb(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<r;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Oo(a,s,t,o,l,c,0),s}function Ag(i,e,t,n,r){let a;if(r===Ub(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Mm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Mm(s/n|0,i[s],i[s+1],a);return a&&ps(a,a.next)&&(Uo(a),a=a.next),a}function ba(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!ps(n,n.next)&&Gt(n.prev,n,n.next)!==0)n=n.next;else{if(Uo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Oo(i,e,t,n,r,a,s){if(!i)return;!s&&a&&Lb(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?Sb(i,n,r,a):Mb(i))e.push(l.i,i.i,c.i),Uo(i),i=c.next,o=c.next;else if((i=c)===o){s?s===1?Oo(i=Eb(ba(i),e),e,t,n,r,a,2):s===2&&Tb(i,e,t,n,r,a):Oo(ba(i),e,t,n,r,a,1);break}}}function Mb(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(o,l,c),f=Math.max(r,a,s),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&lo(r,o,a,l,s,c,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sb(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Gt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,h=a.y,f=s.y,d=Math.min(o,l,c),p=Math.min(u,h,f),v=Math.max(o,l,c),g=Math.max(u,h,f),m=yh(d,p,e,t,n),_=yh(v,g,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==r&&b!==s&&lo(o,u,l,h,c,f,b.x,b.y)&&Gt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==r&&y!==s&&lo(o,u,l,h,c,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==r&&b!==s&&lo(o,u,l,h,c,f,b.x,b.y)&&Gt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==r&&y!==s&&lo(o,u,l,h,c,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Eb(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ps(n,r)&&Cg(n,t,t.next,r)&&Fo(n,r)&&Fo(r,n)&&(e.push(n.i,t.i,r.i),Uo(t),Uo(t.next),t=i=r),t=t.next}while(t!==i);return ba(t)}function Tb(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Nb(s,o)){let l=Pg(s,o);return s=ba(s,s.next),l=ba(l,l.next),Oo(s,e,t,n,r,a,0),void Oo(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function wb(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=Ag(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),r.push(Db(o))}r.sort(Ab);for(let a=0;a<r.length;a++)t=Rb(r[a],t);return t}function Ab(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Rb(i,e){let t=Cb(i,e);if(!t)return e;let n=Pg(t,i);return ba(n,n.next),ba(t,t.next)}function Cb(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(ps(i,t))return t;do{if(ps(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rg(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Fo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Pb(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Pb(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Lb(i,e,t,n){let r=i;do r.z===0&&(r.z=yh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ib(r)}function Ib(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function yh(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Db(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rg(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function lo(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&Rg(i,e,t,n,r,a,s,o)}function Nb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ob(i,e)&&(Fo(i,e)&&Fo(e,i)&&Fb(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||ps(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ps(i,e){return i.x===e.x&&i.y===e.y}function Cg(i,e,t,n){let r=ac(Gt(i,e,t)),a=ac(Gt(i,e,n)),s=ac(Gt(t,n,i)),o=ac(Gt(t,n,e));return r!==a&&s!==o||!(r!==0||!rc(i,t,e))||!(a!==0||!rc(i,n,e))||!(s!==0||!rc(t,i,n))||!(o!==0||!rc(t,e,n))}function rc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ac(i){return i>0?1:i<0?-1:0}function Ob(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fo(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Fb(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pg(i,e){let t=Mh(i.i,i.x,i.y),n=Mh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Mm(i,e,t,n){let r=Mh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ub(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Sh=class{static triangulate(e,t,n=2){return yb(e,t,n)}},Hi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Sm(e),Em(n,e);let s=e.length;t.forEach(Sm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Em(n,t[l]);let o=Sh.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Sm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Em(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var yc=class i extends _t{constructor(e=new No([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Bb,b,y,x,M,S,C=!1;if(m){b=m.getSpacedPoints(u),C=!0,f=!1;let ee=!!m.isCatmullRomCurve3&&m.closed;y=m.computeFrenetFrames(u,ee),x=new T,M=new T,S=new T}f||(g=0,d=0,p=0,v=0);let P=o.extractPoints(c),R=P.shape,H=P.holes;if(!Hi.isClockWise(R)){R=R.reverse();for(let ee=0,pe=H.length;ee<pe;ee++){let I=H[ee];Hi.isClockWise(I)&&(H[ee]=I.reverse())}}function O(ee){let pe=10000000000000001e-36,I=ee[0];for(let Q=1;Q<=ee.length;Q++){let w=Q%ee.length,E=ee[w],L=E.x-I.x,z=E.y-I.y,B=L*L+z*z,K=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(I.x),Math.abs(I.y));B<=pe*K*K?(ee.splice(w,1),Q--):I=E}}O(R),H.forEach(O);let U=H.length,j=R;for(let ee=0;ee<U;ee++){let pe=H[ee];R=R.concat(pe)}function X(ee,pe,I){return pe||je("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(pe,I)}let q=R.length;function k(ee,pe,I){let Q,w,E,L=ee.x-pe.x,z=ee.y-pe.y,B=I.x-ee.x,K=I.y-ee.y,te=L*L+z*z,N=L*K-z*B;if(Math.abs(N)>Number.EPSILON){let ne=Math.sqrt(te),ge=Math.sqrt(B*B+K*K),ve=pe.x-z/ne,oe=pe.y+L/ne,Xe=((I.x-K/ge-ve)*K-(I.y+B/ge-oe)*B)/(L*K-z*B);Q=ve+L*Xe-ee.x,w=oe+z*Xe-ee.y;let Se=Q*Q+w*w;if(Se<=2)return new re(Q,w);E=Math.sqrt(Se/2)}else{let ne=!1;L>Number.EPSILON?B>Number.EPSILON&&(ne=!0):L<-Number.EPSILON?B<-Number.EPSILON&&(ne=!0):Math.sign(z)===Math.sign(K)&&(ne=!0),ne?(Q=-z,w=L,E=Math.sqrt(te)):(Q=L,w=z,E=Math.sqrt(te/2))}return new re(Q/E,w/E)}let W=[];for(let ee=0,pe=j.length,I=pe-1,Q=ee+1;ee<pe;ee++,I++,Q++)I===pe&&(I=0),Q===pe&&(Q=0),W[ee]=k(j[ee],j[I],j[Q]);let se=[],ue,Me,J=W.concat();for(let ee=0,pe=U;ee<pe;ee++){let I=H[ee];ue=[];for(let Q=0,w=I.length,E=w-1,L=Q+1;Q<w;Q++,E++,L++)E===w&&(E=0),L===w&&(L=0),ue[Q]=k(I[Q],I[E],I[L]);se.push(ue),J=J.concat(ue)}if(g===0)Me=Hi.triangulateShape(j,H);else{let ee=[],pe=[];for(let I=0;I<g;I++){let Q=I/g,w=d*Math.cos(Q*Math.PI/2),E=p*Math.sin(Q*Math.PI/2)+v;for(let L=0,z=j.length;L<z;L++){let B=X(j[L],W[L],E);ye(B.x,B.y,-w),Q===0&&ee.push(B)}for(let L=0,z=U;L<z;L++){let B=H[L];ue=se[L];let K=[];for(let te=0,N=B.length;te<N;te++){let ne=X(B[te],ue[te],E);ye(ne.x,ne.y,-w),Q===0&&K.push(ne)}Q===0&&pe.push(K)}}Me=Hi.triangulateShape(ee,pe)}let le=Me.length,fe=p+v;for(let ee=0;ee<q;ee++){let pe=f?X(R[ee],J[ee],fe):R[ee];C?(M.copy(y.normals[0]).multiplyScalar(pe.x),x.copy(y.binormals[0]).multiplyScalar(pe.y),S.copy(b[0]).add(M).add(x),ye(S.x,S.y,S.z)):ye(pe.x,pe.y,0)}for(let ee=1;ee<=u;ee++)for(let pe=0;pe<q;pe++){let I=f?X(R[pe],J[pe],fe):R[pe];C?(M.copy(y.normals[ee]).multiplyScalar(I.x),x.copy(y.binormals[ee]).multiplyScalar(I.y),S.copy(b[ee]).add(M).add(x),ye(S.x,S.y,S.z)):ye(I.x,I.y,h/u*ee)}for(let ee=g-1;ee>=0;ee--){let pe=ee/g,I=d*Math.cos(pe*Math.PI/2),Q=p*Math.sin(pe*Math.PI/2)+v;for(let w=0,E=j.length;w<E;w++){let L=X(j[w],W[w],Q);ye(L.x,L.y,h+I)}for(let w=0,E=H.length;w<E;w++){let L=H[w];ue=se[w];for(let z=0,B=L.length;z<B;z++){let K=X(L[z],ue[z],Q);C?ye(K.x,K.y+b[u-1].y,b[u-1].x+I):ye(K.x,K.y,h+I)}}}function de(ee,pe){let I=ee.length;for(;--I>=0;){let Q=I,w=I-1;w<0&&(w=ee.length-1);for(let E=0,L=u+2*g;E<L;E++){let z=q*E,B=q*(E+1);Ae(pe+Q+z,pe+w+z,pe+w+B,pe+Q+B)}}}function ye(ee,pe,I){l.push(ee),l.push(pe),l.push(I)}function me(ee,pe,I){Le(ee),Le(pe),Le(I);let Q=r.length/3,w=_.generateTopUV(n,r,Q-3,Q-2,Q-1);De(w[0]),De(w[1]),De(w[2])}function Ae(ee,pe,I,Q){Le(ee),Le(pe),Le(Q),Le(pe),Le(I),Le(Q);let w=r.length/3,E=_.generateSideWallUV(n,r,w-6,w-3,w-2,w-1);De(E[0]),De(E[1]),De(E[3]),De(E[1]),De(E[2]),De(E[3])}function Le(ee){r.push(l[3*ee+0]),r.push(l[3*ee+1]),r.push(l[3*ee+2])}function De(ee){a.push(ee.x),a.push(ee.y)}(function(){let ee=r.length/3;if(f){let pe=0,I=q*pe;for(let Q=0;Q<le;Q++){let w=Me[Q];me(w[2]+I,w[1]+I,w[0]+I)}pe=u+2*g,I=q*pe;for(let Q=0;Q<le;Q++){let w=Me[Q];me(w[0]+I,w[1]+I,w[2]+I)}}else{for(let pe=0;pe<le;pe++){let I=Me[pe];me(I[2],I[1],I[0])}for(let pe=0;pe<le;pe++){let I=Me[pe];me(I[0]+q*u,I[1]+q*u,I[2]+q*u)}}n.addGroup(ee,r.length/3-ee,0)})(),(function(){let ee=r.length/3,pe=0;de(j,pe),pe+=j.length;for(let I=0,Q=H.length;I<Q;I++){let w=H[I];de(w,pe),pe+=w.length}n.addGroup(ee,r.length/3-ee,1)})()}this.setAttribute("position",new ze(r,3)),this.setAttribute("uv",new ze(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return kb(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new bc[r.type]().fromJSON(r)),new i(n,e.options)}},Bb={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new re(a,s),new re(o,l),new re(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],f=e[3*r],d=e[3*r+1],p=e[3*r+2],v=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-u)<Math.abs(s-c)?[new re(s,1-l),new re(c,1-h),new re(f,1-p),new re(v,1-m)]:[new re(o,1-l),new re(u,1-h),new re(d,1-p),new re(g,1-m)]}};function kb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mc=class i extends Vr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fs=class i extends _t{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=$e(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],u=1/t,h=new T,f=new re,d=new T,p=new T,v=new T,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=1*m,d.y=-g,d.z=0*m,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=1*m,d.y=-g,d.z=0*m,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let b=n+_*u*r,y=Math.sin(b),x=Math.cos(b);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*y,h.y=e[M].y,h.z=e[M].x*x,s.push(h.x,h.y,h.z),f.x=_/t,f.y=M/(e.length-1),o.push(f.x,f.y);let S=l[3*M+0]*y,C=l[3*M+1],P=l[3*M+0]*x;c.push(S,C,P)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let y=b+_*e.length,x=y,M=y+e.length,S=y+e.length+1,C=y+1;a.push(x,M,C),a.push(S,C,M)}this.setIndex(a),this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(o,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Sc=class i extends Vr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ms=class i extends _t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*f-s;for(let b=0;b<c;b++){let y=b*h-a;p.push(y,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+c*m,y=_+c*(m+1),x=_+1+c*(m+1),M=_+1+c*m;d.push(b,y,M),d.push(y,x,M)}this.setIndex(d),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ec=class i extends _t{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/(r=Math.max(1,r)),d=new T,p=new re;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let m=a+g/n*s;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<r;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,b=_,y=_+n+1,x=_+n+2,M=_+1;o.push(b,y,M),o.push(y,x,M)}}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Tc=class i extends _t{constructor(e=new No([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;Hi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Hi.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=Hi.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],b=_[0]+h,y=_[1]+h,x=_[2]+h;n.push(b,y,x),l+=3}}this.setIndex(n),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return zb(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function zb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var xa=class i extends _t{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new T,f=new T,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,y=s+b*o,x=e*Math.cos(y),M=Math.sqrt(e*e-x*x),S=0;m===0&&s===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){let P=C/t,R=r+P*a;h.x=-M*Math.cos(R),h.y=x,h.z=M*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(P+S,1-b),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=u[m][_+1],y=u[m][_],x=u[m+1][_],M=u[m+1][_+1];(m!==0||s>0)&&d.push(b,y,M),(m!==n-1||l<Math.PI)&&d.push(y,x,M)}this.setIndex(d),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},wc=class i extends Vr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ac=class i extends _t{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],f=new T,d=new T,p=new T;for(let v=0;v<=n;v++){let g=s+v/n*o;for(let m=0;m<=r;m++){let _=m/r*a;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/r),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=r;g++){let m=(r+1)*v+g-1,_=(r+1)*(v-1)+g-1,b=(r+1)*(v-1)+g,y=(r+1)*v+g;l.push(m,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Rc=class i extends _t{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new T,f=new T,d=new T,p=new T,v=new T,g=new T,m=new T;for(let b=0;b<=n;++b){let y=b/n*a*Math.PI*2;_(y,a,s,e,d),_(y+.01,a,s,e,p),g.subVectors(p,d),m.addVectors(p,d),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let x=0;x<=r;++x){let M=x/r*Math.PI*2,S=-t*Math.cos(M),C=t*Math.sin(M);h.x=d.x+(S*m.x+C*v.x),h.y=d.y+(S*m.y+C*v.y),h.z=d.z+(S*m.z+C*v.z),l.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),c.push(f.x,f.y,f.z),u.push(b/n),u.push(x/r)}}for(let b=1;b<=n;b++)for(let y=1;y<=r;y++){let x=(r+1)*(b-1)+(y-1),M=(r+1)*b+(y-1),S=(r+1)*b+y,C=(r+1)*(b-1)+y;o.push(x,M,C),o.push(M,S,C)}function _(b,y,x,M,S){let C=Math.cos(b),P=Math.sin(b),R=x/y*b,H=Math.cos(R);S.x=M*(2+H)*.5*C,S.y=M*(2+H)*P*.5,S.z=M*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Bo=class i extends _t{constructor(e=new Lo(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new T,l=new T,c=new re,u=new T,h=[],f=[],d=[],p=[];function v(g){u=e.getPointAt(g/t,u);let m=s.normals[g],_=s.binormals[g];for(let b=0;b<=r;b++){let y=b/r*Math.PI*2,x=Math.sin(y),M=-Math.cos(y);l.x=M*m.x+x*_.x,l.y=M*m.y+x*_.y,l.z=M*m.z+x*_.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,d.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let _=(r+1)*(g-1)+(m-1),b=(r+1)*g+(m-1),y=(r+1)*g+m,x=(r+1)*(g-1)+m;p.push(_,b,x),p.push(b,y,x)}})()})(),this.setIndex(p),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new bc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Cc=class extends _t{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new T,a=new T;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],f=h.start;for(let d=f,p=f+h.count;d<p;d+=3)for(let v=0;v<3;v++){let g=o.getX(d+v),m=o.getX(d+(v+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),Tm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),Tm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new ze(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Tm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var AA=Object.freeze({__proto__:null,BoxGeometry:Kn,CapsuleGeometry:pc,CircleGeometry:_a,ConeGeometry:fc,CylinderGeometry:Zt,DodecahedronGeometry:mc,EdgesGeometry:hs,ExtrudeGeometry:yc,IcosahedronGeometry:Mc,LatheGeometry:fs,OctahedronGeometry:Sc,PlaneGeometry:ms,PolyhedronGeometry:Vr,RingGeometry:Ec,ShapeGeometry:Tc,SphereGeometry:xa,TetrahedronGeometry:wc,TorusGeometry:Ac,TorusKnotGeometry:Rc,TubeGeometry:Bo,WireframeGeometry:Cc});function Ra(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(wm(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(wm(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Ra(i[t]);for(let r in n)e[r]=n[r]}return e}function wm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Lg={clone:Ra,merge:bn},Hb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hb,this.fragmentShader=Vb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=Gb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[n].value=new re().fromArray(r.value);break;case"v3":this.uniforms[n].value=new T().fromArray(r.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new He().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pc=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ya=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends ya{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Lc=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function jb(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function Am(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function Wb(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Wi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends Wi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-n;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*n-t;break;case 2402:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let x=0;x!==o;++x)a[x]=m*s[u+x]+_*s[c+x]+b*s[l+x]+y*s[h+x];return a}},Nc=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)a[f]=s[c+f]*h+s[l+f]*u;return a}},Oc=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fc=class extends Wi{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(r-t),v=1-p;for(let g=0;g!==o;++g)a[g]=s[c+g]*v+s[l+g]*p;return a}let f=2*o,d=e-1;for(let p=0;p!==o;++p){let v=s[c+p],g=s[l+p],m=d*f+2*p,_=h[m],b=h[m+1],y=e*f+2*p,x=u[y],M=u[y+1],S=Xb(n,t,_,x,r);a[p]=Ig(S,v,b,M,g)}return a}};function Ig(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function qb(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function Xb(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=Ig(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=qb(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Fn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),co(e.settings)&&(n.settings={inTangents:Gr(e.settings.inTangents,Array),outTangents:Gr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;co(this.settings)&&(Rm(this.settings.inTangents,e),Rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;co(this.settings)&&(Cm(this.settings.inTangents,e),Cm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){je("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&P_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,f=u+n;for(let d=0;d!==n;++d){let p=t[u+d];if(p!==t[h+d]||p!==t[f+d]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*n,h=s*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,co(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Rm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Cm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="",Fn.prototype.TimeBufferType=Float32Array,Fn.prototype.ValueBufferType=Float32Array,Fn.prototype.DefaultInterpolation=2301;var vr=class extends Fn{constructor(e,t,n){super(e,t,n)}};vr.prototype.ValueTypeName="bool",vr.prototype.ValueBufferType=Array,vr.prototype.DefaultInterpolation=2300,vr.prototype.InterpolantFactoryMethodLinear=void 0,vr.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};ko.prototype.ValueTypeName="color";var Sr=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};Sr.prototype.ValueTypeName="number";var Uc=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Et.slerpFlat(a,0,s,c-o,s,c,l);return a}},qi=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion",qi.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends Fn{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="string",_r.prototype.ValueBufferType=Array,_r.prototype.DefaultInterpolation=2300,_r.prototype.InterpolantFactoryMethodLinear=void 0,_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Er=class extends Fn{constructor(e,t,n,r){super(e,t,n,r)}};Er.prototype.ValueTypeName="vector";var gs=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Yb(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(Fn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let u=jb(l);l=Am(l,1,u),c=Am(c,1,u),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Sr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(a);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Sr;case"vector":case"vector2":case"vector3":case"vector4":return Er;case"color":return ko;case"quaternion":return qi;case"bool":case"boolean":return vr;case"string":return _r}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Yb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kb(i.type);if(i.times===void 0){let n=[],r=[];Wb(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),co(i.settings)&&(t.settings={inTangents:Gr(i.settings.inTangents,Float32Array),outTangents:Gr(i.settings.outTangents,Float32Array)}),t}var Vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bc=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dg=new Bc,Xi=class{constructor(e){this.manager=e!==void 0?e:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr={},Eh=class extends Error{constructor(e,t){super(e),this.response=t}},vs=class extends Xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Vi.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(mr[e]!==void 0)return void mr[e].push({onLoad:t,onProgress:n,onError:r});mr[e]=[],mr[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=mr[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,g=new ReadableStream({start(m){(function _(){h.read().then(({done:b,value:y})=>{if(b)m.close();else{v+=y.byteLength;let x=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let M=0,S=u.length;M<S;M++){let C=u[M];C.onProgress&&C.onProgress(x)}m.enqueue(y),_()}},b=>{m.error(b)})})()}});return new Response(g)}throw new Eh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(d=>f.decode(d))}}}).then(c=>{Vi.add(`file:${e}`,c);let u=mr[e];delete mr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=mr[e];if(u===void 0)throw this.manager.itemError(e),c;delete mr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $a=new WeakMap,kc=class extends Xi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Vi.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=$a.get(s);h===void 0&&(h=[],$a.set(s,h)),h.push({onLoad:t,onError:r})}return s}let o=es("img");function l(){u(),t&&t(this);let h=$a.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}$a.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),Vi.remove(`image:${e}`);let f=$a.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}$a.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vi.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var zo=class extends Xi{constructor(e){super(e)}load(e,t,n,r){let a=new Jt,s=new kc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},_s=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var vh=new Oe,Lm=new T,Im=new T,bs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lm),Im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Im),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sc=new T,oc=new Et,Gi=new T,xs=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,oc,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,oc,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sc,oc,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,oc,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zr=new T,Dm=new re,Nm=new re,Wt=class extends xs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*fa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Za*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*fa*Math.atan(Math.tan(.5*Za*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,Dm,Nm),t.subVectors(Nm,Dm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Za*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Th=class extends bs{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*fa*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Go=class extends _s{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wh=class extends bs{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},Ho=class extends _s{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new wh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ma=class extends xs{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends bs{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vo=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _h=new WeakMap,jo=class extends Xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Vi.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{_h.has(s)===!0?(r&&r(_h.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),_h.set(l,c),Vi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Vi.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var RA=new Oe,CA=new Oe,PA=new Oe;var ys=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Wt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Wt(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Wt(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new Wt(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Wt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},zc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var LA=new T,IA=new Et,DA=new T,NA=new T,OA=new T;var FA=new T,UA=new Et,BA=new T,kA=new T;var Jb=new RegExp("[\\[\\]\\.:\\/]","g"),Wd="[^\\[\\]\\.:\\/]",$b="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",Wd),Qb=/(WCOD+)?/.source.replace("WCOD",$b),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wd),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wd),nx=new RegExp("^"+Zb+Qb+ex+tx+"$"),ix=["material","materials","bones","map"],Rh=class{constructor(e,t,n){let r=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jb,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);ix.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ne("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void je("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void je("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void je("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void je("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Rh,Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray],Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zA=new Float32Array(1);var Om=new Oe,jr=class{constructor(e,t,n=0,r=1/0){this.ray=new ji(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Om),this}intersectObject(e,t=!0,n=[]){return Ch(e,this,n,t),n.sort(Fm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Ch(e[r],this,n,t);return n.sort(Fm),n}};function Fm(i,e){return i.distance-e.distance}function Ch(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)Ch(a[s],e,t,!0)}}var Wr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $d=class $d{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};$d.prototype.isMatrix2=!0;var Ph=$d,GA=new re;var HA=new T,VA=new T,jA=new T,WA=new T,qA=new T,XA=new T,KA=new T;var YA=new T;var JA=new T,$A=new Oe,ZA=new Oe;var QA=new T,eR=new Pe,tR=new Pe;var nR=new T,iR=new T,rR=new T;var aR=new T,sR=new xs;var oR=new Tt;var lR=new T;var Wo=class extends Ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function qd(i,e,t,n){let r=rx(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rx(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function e0(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function lx(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=i.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=i.SHORT;else if(o instanceof Uint32Array)h=i.UNSIGNED_INT;else if(o instanceof Int32Array)h=i.INT;else if(o instanceof Int8Array)h=i.BYTE;else if(o instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort((h,f)=>h.start-f.start);let u=0;for(let h=1;h<c.length;h++){let f=c[u],d=c[h];d.start<=f.start+f.count+1?f.count=Math.max(f.count,d.start+d.count-f.start):(++u,c[u]=d)}c.length=u+1;for(let h=0,f=c.length;h<f;h++){let d=c[h];i.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ux=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ay=`PhysicalMaterial material;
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
#endif`,sy=`uniform sampler2D dfgLUT;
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
}`,oy=`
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_y=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,My=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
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
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,Iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,By=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xy=`float getShadowMask() {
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
}`,Ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,Jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
}`,N1=`#define TOON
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
}`,O1=`#define TOON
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
}`,F1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,G1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:cx,alphahash_pars_fragment:ux,alphamap_fragment:hx,alphamap_pars_fragment:dx,alphatest_fragment:px,alphatest_pars_fragment:fx,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:vx,batching_vertex:_x,begin_vertex:bx,beginnormal_vertex:xx,bsdfs:yx,iridescence_fragment:Mx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Ax,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Px,color_vertex:Lx,common:Ix,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Nx,displacementmap_vertex:Ox,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ux,colorspace_fragment:Bx,colorspace_pars_fragment:kx,envmap_fragment:zx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Hx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:ey,envmap_vertex:jx,fog_vertex:Wx,fog_pars_vertex:qx,fog_fragment:Xx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Jx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Zx,lights_pars_begin:Qx,lights_toon_fragment:ty,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:ry,lights_physical_fragment:ay,lights_physical_pars_fragment:sy,lights_fragment_begin:oy,lights_fragment_maps:ly,lights_fragment_end:cy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:hy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:fy,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:vy,map_particle_pars_fragment:_y,metalnessmap_fragment:by,metalnessmap_pars_fragment:xy,morphinstance_vertex:yy,morphcolor_vertex:My,morphnormal_vertex:Sy,morphtarget_pars_vertex:Ey,morphtarget_vertex:Ty,normal_fragment_begin:wy,normal_fragment_maps:Ay,normal_pars_fragment:Ry,normal_pars_vertex:Cy,normal_vertex:Py,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:Iy,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Oy,opaque_fragment:Fy,packing:Uy,premultiplied_alpha_fragment:By,project_vertex:ky,dithering_fragment:zy,dithering_pars_fragment:Gy,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Vy,shadowmap_pars_fragment:jy,shadowmap_pars_vertex:Wy,shadowmap_vertex:qy,shadowmask_pars_fragment:Xy,skinbase_vertex:Ky,skinning_pars_vertex:Yy,skinning_vertex:Jy,skinnormal_vertex:$y,specularmap_fragment:Zy,specularmap_pars_fragment:Qy,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:r1,uv_pars_vertex:a1,uv_vertex:s1,worldpos_vertex:o1,background_vert:l1,background_frag:c1,backgroundCube_vert:u1,backgroundCube_frag:h1,cube_vert:d1,cube_frag:p1,depth_vert:f1,depth_frag:m1,distance_vert:g1,distance_frag:v1,equirect_vert:_1,equirect_frag:b1,linedashed_vert:x1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:S1,meshlambert_vert:E1,meshlambert_frag:T1,meshmatcap_vert:w1,meshmatcap_frag:A1,meshnormal_vert:R1,meshnormal_frag:C1,meshphong_vert:P1,meshphong_frag:L1,meshphysical_vert:I1,meshphysical_frag:D1,meshtoon_vert:N1,meshtoon_frag:O1,points_vert:F1,points_frag:U1,shadow_vert:B1,shadow_frag:k1,sprite_vert:z1,sprite_frag:G1},xe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Zi={basic:{uniforms:bn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:bn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:bn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:bn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:bn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:bn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:bn([xe.points,xe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:bn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:bn([xe.common,xe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:bn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:bn([xe.sprite,xe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:bn([xe.common,xe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:bn([xe.lights,xe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Zi.physical={uniforms:bn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var tu={r:0,b:0,g:0},H1=new Oe,t0=new He;function V1(i,e,t,n,r,a){let s=new Pe(0),o,l,c=r===!0?0:1,u=null,h=0,f=null;function d(v){let g=v.isScene===!0?v.background:null;if(g&&g.isTexture){let m=v.backgroundBlurriness>0;g=e.get(g,m)}return g}function p(v,g){v.getRGB(tu,jd(i)),t.buffers.color.setClear(tu.r,tu.g,tu.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(v,g=1){s.set(v),c=g,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(s,c)},render:function(v){let g=!1,m=d(v);m===null?p(s,c):m&&m.isColor&&(p(m,1),g=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,g){let m=d(g);m&&m.isCubeTexture?(l===void 0&&(l=new pt(new Kn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Ra(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(t0),l.material.toneMapped=at.getTransfer(m.colorSpace)!==Ct,u===m&&h===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new pt(new ms(2,2),new hn({name:"BackgroundMaterial",uniforms:Ra(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=at.getTransfer(m.colorSpace)!==Ct,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),u===m&&h===m.version&&f===i.toneMapping||(o.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function j1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let _=[],b=[],y=[];for(let x=0;x<t;x++)_[x]=0,b[x]=0,y[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:b,attributeDivisors:y,object:m,attributes:{},index:null}}function u(){let m=a.newAttributes;for(let _=0,b=m.length;_<b;_++)m[_]=0}function h(m){f(m,0)}function f(m,_){let b=a.newAttributes,y=a.enabledAttributes,x=a.attributeDivisors;b[m]=1,y[m]===0&&(i.enableVertexAttribArray(m),y[m]=1),x[m]!==_&&(i.vertexAttribDivisor(m,_),x[m]=_)}function d(){let m=a.newAttributes,_=a.enabledAttributes;for(let b=0,y=_.length;b<y;b++)_[b]!==m[b]&&(i.disableVertexAttribArray(b),_[b]=0)}function p(m,_,b,y,x,M,S){S===!0?i.vertexAttribIPointer(m,_,b,x,M):i.vertexAttribPointer(m,_,b,y,x,M)}function v(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,_,b,y,x){let M=!1,S=(function(C,P,R,H){let O=H.wireframe===!0,U=n[P.id];U===void 0&&(U={},n[P.id]=U);let j=C.isInstancedMesh===!0?C.id:0,X=U[j];X===void 0&&(X={},U[j]=X);let q=X[R.id];q===void 0&&(q={},X[R.id]=q);let k=q[O];return k===void 0&&(k=c(i.createVertexArray()),q[O]=k),k})(m,y,b,_);a!==S&&(a=S,o(a.object)),M=(function(C,P,R,H){let O=a.attributes,U=P.attributes,j=0,X=R.getAttributes();for(let q in X)if(X[q].location>=0){let k=O[q],W=U[q];if(W===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;j++}return a.attributesNum!==j||a.index!==H})(m,y,b,x),M&&(function(C,P,R,H){let O={},U=P.attributes,j=0,X=R.getAttributes();for(let q in X)if(X[q].location>=0){let k=U[q];k===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(k=C.instanceColor));let W={};W.attribute=k,k&&k.data&&(W.data=k.data),O[q]=W,j++}a.attributes=O,a.attributesNum=j,a.index=H})(m,y,b,x),x!==null&&e.update(x,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(C,P,R,H){u();let O=H.attributes,U=R.getAttributes(),j=P.defaultAttributeValues;for(let X in U){let q=U[X];if(q.location>=0){let k=O[X];if(k===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){let W=k.normalized,se=k.itemSize,ue=e.get(k);if(ue===void 0)continue;let Me=ue.buffer,J=ue.type,le=ue.bytesPerElement,fe=J===i.INT||J===i.UNSIGNED_INT||k.gpuType===Kh;if(k.isInterleavedBufferAttribute){let de=k.data,ye=de.isInterleavedBuffer===!0?de.stride:de.itemSize,me=k.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ae=0;Ae<q.locationSize;Ae++)f(q.location+Ae,de.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ae=0;Ae<q.locationSize;Ae++)h(q.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Ae=0;Ae<q.locationSize;Ae++)p(q.location+Ae,se/q.locationSize,J,W,ye*le,(me+se/q.locationSize*Ae)*le,fe)}else{if(k.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)f(q.location+de,k.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let de=0;de<q.locationSize;de++)h(q.location+de);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let de=0;de<q.locationSize;de++)p(q.location+de,se/q.locationSize,J,W,se*le,se/q.locationSize*de*le,fe)}}else if(j!==void 0){let W=j[X];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(q.location,W);break;case 3:i.vertexAttrib3fv(q.location,W);break;case 4:i.vertexAttrib4fv(q.location,W);break;default:i.vertexAttrib1fv(q.location,W)}}}}d()})(m,_,b,y),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let m in n){let _=n[m];for(let b in _){let y=_[b];for(let x in y){let M=y[x];for(let S in M)l(M[S].object),delete M[S];delete y[x]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let b in _){let y=_[b];for(let x in y){let M=y[x];for(let S in M)l(M[S].object),delete M[S];delete y[x]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let b=n[_],y=m.isInstancedMesh===!0?m.id:0,x=b[y];if(x!==void 0){for(let M in x){let S=x[M];for(let C in S)l(S[C].object),delete S[C];delete x[M]}delete b[y],Object.keys(b).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let b=n[_];for(let y in b){let x=b[y];if(x[m.id]===void 0)continue;let M=x[m.id];for(let S in M)l(M[S].object),delete M[S];delete x[m.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:d}}function W1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,n,1)}}function q1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Ne("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===Ar||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Ai&&u!==wr&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function X1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new Tn,o=new He,l={value:null,needsUpdate:!1};function c(u,h,f,d){let p=u!==null?u.length:0,v=null;if(p!==0){if(v=l.value,d!==!0||v===null){let g=f+4*p,m=h.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<g)&&(v=new Float32Array(g));for(let _=0,b=f;_!==p;++_,b+=4)s.copy(u[_]).applyMatrix4(m,o),s.normal.toArray(v,b),v[b+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||r;return r=h,n=u.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let d=u.clippingPlanes,p=u.clipIntersection,v=u.clipShadows,g=i.get(u);if(!r||d===null||d.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,_=4*m,b=g.clippingState||null;l.value=b,b=c(d,h,_,f);for(let y=0;y!==_;++y)b[y]=t[y];g.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=m}}}t0.set(-1,0,0,0,1,0,0,0,1);var el=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Eo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kn(5,5,5),a=new hn({name:"CubemapFromEquirect",uniforms:Ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Sa});a.uniforms.tEquirect.value=t;let s=new pt(r,a),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=_n),new ys(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var K1=new T,Y1=new Pe,iu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ys(1,10,null),this._boxMesh=new pt(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=K1}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Y1));let g=new ys(n,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,zd(e))}_fromTexture(e,t){e.mapping===Yo||e.mapping===Es?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ng(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ng(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yo||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Og()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J1(),this._integrationMaterial=$1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function Ng(i,e,t){return new el(i,{minFilter:wi,generateMipmaps:e,type:Ji,colorSpace:zn,depthBuffer:t})}function tl(i,e,t){return new hn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Qt,blending:Sa,depthTest:!1,depthWrite:!1})}function J1(){return tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function $1(){return tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function Z1(){return tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Og(){return tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fg(){return tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(o,l){return l===Vc?o.mapping=Yo:l===jc&&(o.mapping=Es),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===Vc||u===jc,f=u===Yo||u===Es;if(h||f){let d=t.get(c),p=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return n===null&&(n=new iu(i)),d=h?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{let v=c.image;return h&&v&&v.height>0||f&&v&&(function(g){let m=0,_=6;for(let b=0;b<_;b++)g[b]!==void 0&&m++;return m===_})(v)?(n===null&&(n=new iu(i)),d=h?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",s),d.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===Vc||u===jc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let f=new el(h.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",a),r(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function eM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&pa("WebGLRenderer: "+n+" extension not supported."),r}}}function tM(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function o(u){l(u.target)}function l(u){u.index!==null&&e.remove(u.index);for(let f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",o),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,f=u.attributes.position,d=0;if(f===void 0)return;let p=h!==null?h.array.length:f.array.length/3-1,v=new(f.count>=65535?_o:vo)(6*Math.ceil(p/3),1),g=v.array;if(h!==null){let _=h.array;d=h.version;for(let b=0,y=0;b<p;b+=3){let x=_[b+0],M=_[b+1],S=_[b+2];g[y++]=x,g[y++]=M,g[y++]=M,g[y++]=S,g[y++]=S,g[y++]=x}}else{d=f.version;for(let _=0,b=0;_<p;_+=3){let y=_+0,x=_+1,M=_+2;g[b++]=y,g[b++]=x,g[b++]=x,g[b++]=M,g[b++]=M,g[b++]=y}}v.version=d;let m=a.get(u);m&&e.remove(m),a.set(u,v)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",o),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&l(h)}}}}function nM(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){i.drawElements(n,o,r,s*a),t.update(o,n,1)},this.renderInstances=function(s,o,l){l!==0&&(i.drawElementsInstanced(n,o,r,s*a,l),t.update(o,n,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,s,0,l);let c=0;for(let u=0;u<l;u++)c+=o[u];t.update(c,n,1)}}function iM(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:je("WebGLInfo: Unknown draw mode:",n)}}}}function rM(i,e,t){let n=new WeakMap,r=new yt;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let f=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],_=0;f===!0&&(_=1),d===!0&&(_=2),p===!0&&(_=3);let b=s.attributes.position.count*_,y=1;b>e.maxTextureSize&&(y=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let x=new Float32Array(b*y*4*u),M=new mo(x,b,y,u);M.type=wr,M.needsUpdate=!0;let S=4*_;for(let C=0;C<u;C++){let P=v[C],R=g[C],H=m[C],O=b*y*4*C;for(let U=0;U<P.count;U++){let j=U*S;f===!0&&(r.fromBufferAttribute(P,U),x[O+j+0]=r.x,x[O+j+1]=r.y,x[O+j+2]=r.z,x[O+j+3]=0),d===!0&&(r.fromBufferAttribute(R,U),x[O+j+4]=r.x,x[O+j+5]=r.y,x[O+j+6]=r.z,x[O+j+7]=0),p===!0&&(r.fromBufferAttribute(H,U),x[O+j+8]=r.x,x[O+j+9]=r.y,x[O+j+10]=r.z,x[O+j+11]=H.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new re(b,y)},n.set(s,h),s.addEventListener("dispose",function C(){M.dispose(),n.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let p=0;p<l.length;p++)f+=l[p];let d=s.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",d),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function aM(i,e,t,n,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,u=e.get(o,c);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let h=o.skeleton;a.get(h)!==l&&(h.update(),a.set(h,l))}return u},dispose:function(){a=new WeakMap}}}var sM={[Gh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function oM(i,e,t,n,r,a){let s=new Xn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new _t;u.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ze([0,2,0,0,2,0],2));let h=new Pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pt(u,h),d=new Ma(-1,1,1,-1,0,1),p,v=null,g=null,m=!1,_=null,b=[],y=!1;this.setSize=function(x,M){s.setSize(x,M),o!==null&&o.setSize(x,M),l!==null&&l.setSize(x,M);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(x,M)}},this.setEffects=function(x){b=x,y=b.length>0&&b[0].isRenderPass===!0;let M=s.width,S=s.height;b.length>0&&o===null&&(o=new Xn(M,S,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(M,S,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&b.some(P=>P.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new Mr(M,S),a===!0&&(c.format=Yr,c.type=Ta)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let P=0;P<b.length;P++){let R=b[P];R.setSize&&R.setSize(M,S),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(x,M){if(m||x.toneMapping===Yi&&b.length===0)return!1;if(_=M,M!==null){let S=M.width,C=M.height;s.width===S&&s.height===C||this.setSize(S,C)}return y===!1&&x.setRenderTarget(s),p=x.toneMapping,x.toneMapping=Yi,!0},this.hasRenderPass=function(){return y},this.end=function(x,M){x.toneMapping=p,m=!0;let S=s,C=o;for(let P=0;P<b.length;P++){let R=b[P];R.enabled!==!1&&(R.render(x,C,S,M),R.needsSwap!==!1&&(S=C,C=C===o?l:o))}if(v!==x.outputColorSpace||g!==x.toneMapping){v=x.outputColorSpace,g=x.toneMapping,h.defines={},at.getTransfer(v)===Ct&&(h.defines.SRGB_TRANSFER="");let P=sM[g];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(_),x.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var n0=new Jt,i0=new Mr(1,1),r0=new To(1),a0=new mo,s0=new uc,o0=new Eo,Ug=[],Bg=[],kg=new Float32Array(16),zg=new Float32Array(9),Gg=new Float32Array(4);function Ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Ug[r];if(a===void 0&&(a=new Float32Array(r),Ug[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=Bg[e];t===void 0&&(t=new Int32Array(e),Bg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function dM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Gg.set(n),i.uniformMatrix2fv(this.addr,!1,Gg),nn(t,n)}}function pM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;zg.set(n),i.uniformMatrix3fv(this.addr,!1,zg),nn(t,n)}}function fM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;kg.set(n),i.uniformMatrix4fv(this.addr,!1,kg),nn(t,n)}}function mM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function vM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function _M(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function bM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function su(i){return i.version===0&&(i.compareFunction=Fd,i.needsUpdate=!0),i}function SM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?su(i0):n0,t.setTexture2D(e||a,r)}function EM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||s0,r)}function TM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?su(r0):o0,t.setTextureCube(e||a,r)}function wM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||a0,r)}function AM(i){switch(i){case 5126:return lM;case 35664:return cM;case 35665:return uM;case 35666:return hM;case 35674:return dM;case 35675:return pM;case 35676:return fM;case 5124:case 35670:return mM;case 35667:case 35671:return gM;case 35668:case 35672:return vM;case 35669:case 35673:return _M;case 5125:return bM;case 36294:return xM;case 36295:return yM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return wM}}function RM(i,e){i.uniform1fv(this.addr,e)}function CM(i,e){let t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function PM(i,e){let t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function LM(i,e){let t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function IM(i,e){let t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function DM(i,e){let t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function NM(i,e){let t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function OM(i,e){i.uniform1iv(this.addr,e)}function FM(i,e){i.uniform2iv(this.addr,e)}function UM(i,e){i.uniform3iv(this.addr,e)}function BM(i,e){i.uniform4iv(this.addr,e)}function kM(i,e){i.uniform1uiv(this.addr,e)}function zM(i,e){i.uniform2uiv(this.addr,e)}function GM(i,e){i.uniform3uiv(this.addr,e)}function HM(i,e){i.uniform4uiv(this.addr,e)}function VM(i,e,t){let n=this.cache,r=e.length,a=au(t,r),s;tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?su(i0):n0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function jM(i,e,t){let n=this.cache,r=e.length,a=au(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||s0,a[s])}function WM(i,e,t){let n=this.cache,r=e.length,a=au(t,r),s;tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?su(r0):o0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function qM(i,e,t){let n=this.cache,r=e.length,a=au(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||a0,a[s])}function XM(i){switch(i){case 5126:return RM;case 35664:return CM;case 35665:return PM;case 35666:return LM;case 35674:return IM;case 35675:return DM;case 35676:return NM;case 5124:case 35670:return OM;case 35667:case 35671:return FM;case 35668:case 35672:return UM;case 35669:case 35673:return BM;case 5125:return kM;case 36294:return zM;case 36295:return GM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return qM}}var ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=AM(t.type)}},tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=XM(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Zd=/(\w+)(\])?(\[|\.)?/g;function Hg(i,e){i.seq.push(e),i.map[e.id]=e}function KM(i,e,t){let n=i.name,r=n.length;for(Zd.lastIndex=0;;){let a=Zd.exec(n),s=Zd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Hg(t,c===void 0?new ep(o,i,e):new tp(o,i,e));break}{let u=t.map[o];u===void 0&&(u=new np(o),Hg(t,u)),t=u}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s);KM(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Vg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var YM=0;function JM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var jg=new He;function $M(i){at._getMatrix(jg,at.workingColorSpace,i);let e=`mat3( ${jg.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Dd:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+JM(i.getShaderSource(e),s)}return r}function ZM(i,e){let t=$M(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QM={[Gh]:"Linear",[Hh]:"Reinhard",[Vh]:"Cineon",[jh]:"ACESFilmic",[qh]:"AgX",[Xh]:"Neutral",[Wh]:"Custom"};function eS(i,e){let t=QM[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nu=new T;function tS(){return at.getLuminanceCoefficients(nu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${nu.x.toFixed(4)}, ${nu.y.toFixed(4)}, ${nu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function iS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Qo(i){return i!==""}function qg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(i){return i.replace(aS,sS)}function sS(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ip(t)}var oS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(i){return i.replace(oS,lS)}function lS(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Yg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var cS={[qo]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function uS(i){return cS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hS={[Es]:"ENVMAP_MODE_REFRACTION"};function dS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pS={[sg]:"ENVMAP_BLENDING_MULTIPLY",[og]:"ENVMAP_BLENDING_MIX",[lg]:"ENVMAP_BLENDING_ADD"};function fS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pS[i.combine]||"ENVMAP_BLENDING_NONE"}function mS(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=uS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dS(t),h=fS(t),f=nS(t),d=iS(a),p=r.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qo).join(`
`),g.length>0&&(g+=`
`)):(v=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),g=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?eS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,ZM("linearToOutputTexel",t.outputColorSpace),tS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qo).join(`
`)),s=ip(s),s=qg(s,t),s=Xg(s,t),o=ip(o),o=qg(o,t),o=Xg(o,t),s=Kg(s),o=Kg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+s,b=m+g+o,y=Vg(r,r.VERTEX_SHADER,_),x=Vg(r,r.FRAGMENT_SHADER,b);function M(R){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(p)||"",O=r.getShaderInfoLog(y)||"",U=r.getShaderInfoLog(x)||"",j=H.trim(),X=O.trim(),q=U.trim(),k=!0,W=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,y,x);else{let se=Wg(r,y,"vertex"),ue=Wg(r,x,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+j+`
`+se+`
`+ue)}else j!==""?Ne("WebGLProgram: Program Info Log:",j):X!==""&&q!==""||(W=!1);W&&(R.diagnostics={runnable:k,programLog:j,vertexShader:{log:X,prefix:v},fragmentShader:{log:q,prefix:g}})}r.deleteShader(y),r.deleteShader(x),S=new Ps(r,p),C=rS(r,p)}let S,C;r.attachShader(p,y),r.attachShader(p,x),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return S===void 0&&M(this),S},this.getAttributes=function(){return C===void 0&&M(this),C};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(p,37297)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=x,this}var gS=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ap(e),t.set(e,n)),n}},ap=class{constructor(e){this.id=gS++,this.code=e,this.usedTimes=0}};function vS(i){return i===wa||i===$c||i===Zc}function _S(i,e,t,n,r,a){let s=new is,o=new rp,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,g,m,_,b){let y=m.fog,x=_.geometry,M=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?m.environment:null,S=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,C=e.get(p.envMap||M,S),P=f[p.type],R=n.precision;p.precision!==null&&(R=n.getMaxPrecision(p.precision),R!==p.precision&&Ne("WebGLProgram.getParameters:",p.precision,"not supported, using",R,"instead."));let H=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,O=H!==void 0?H.length:0,U,j,X,q,k=0;if(x.morphAttributes.position!==void 0&&(k=1),x.morphAttributes.normal!==void 0&&(k=2),x.morphAttributes.color!==void 0&&(k=3),P){let G=Zi[P];U=G.vertexShader,j=G.fragmentShader}else{U=p.vertexShader,j=p.fragmentShader;let G=o.getVertexShaderStage(p),Y=o.getFragmentShaderStage(p);o.update(p,G,Y),X=G.id,q=Y.id}let W=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ue=_.isInstancedMesh===!0,Me=_.isBatchedMesh===!0,J=!!p.map,le=!!p.matcap,fe=!!C,de=fe&&C.isPMREMTexture===!0,ye=!!p.aoMap,me=!!p.lightMap,Ae=!!p.bumpMap&&p.wireframe===!1,Le=!!p.normalMap,De=!!p.displacementMap,ee=!!p.emissiveMap,pe=!!p.metalnessMap,I=!!p.roughnessMap,Q=p.anisotropy>0,w=p.clearcoat>0,E=p.diffuseRoughness>0,L=p.dispersion>0,z=p.retroreflectivity>0,B=p.iridescence>0,K=p.sheen>0,te=p.transmission>0,N=Q&&!!p.anisotropyMap,ne=w&&!!p.clearcoatMap,ge=w&&!!p.clearcoatNormalMap,ve=w&&!!p.clearcoatRoughnessMap,oe=E&&!!p.diffuseRoughnessMap,Xe=B&&!!p.iridescenceMap,Se=B&&!!p.iridescenceThicknessMap,Ee=K&&!!p.sheenColorMap,ft=K&&!!p.sheenRoughnessMap,it=!!p.specularMap,be=!!p.specularColorMap,Be=!!p.specularIntensityMap,Ye=te&&!!p.transmissionMap,Lt=te&&!!p.thicknessMap,xt=!!p.gradientMap,rt=!!p.alphaMap,Qe=p.alphaTest>0,Te=!!p.alphaHash,et=!!p.extensions,Je=Yi;p.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(Je=i.toneMapping));let Yt=de?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,qt={shaderID:P,shaderType:p.type,shaderName:p.name,vertexShader:U,fragmentShader:j,defines:p.defines,customVertexShaderID:X,customFragmentShaderID:q,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:R,batching:Me,batchingColor:Me&&_._colorsTexture!==null,instancing:ue,instancingColor:ue&&_.instanceColor!==null,instancingMorph:ue&&_.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:J,matcap:le,envMap:fe,envMapMode:fe&&C.mapping,envMapPMREM:de,envMapMaxLod:de?Yt.length-1:null,envMapSize:de?Yt[0].width:null,aoMap:ye,lightMap:me,bumpMap:Ae,normalMap:Le,displacementMap:De,emissiveMap:ee,normalMapObjectSpace:Le&&p.normalMapType===gg,normalMapTangentSpace:Le&&p.normalMapType===Id,packedNormalMap:Le&&p.normalMapType===Id&&vS(p.normalMap.format),metalnessMap:pe,roughnessMap:I,anisotropy:Q,anisotropyMap:N,clearcoat:w,clearcoatMap:ne,clearcoatNormalMap:ge,clearcoatRoughnessMap:ve,diffuseRoughness:E,diffuseRoughnessMap:oe,dispersion:L,retroreflection:z,iridescence:B,iridescenceMap:Xe,iridescenceThicknessMap:Se,sheen:K,sheenColorMap:Ee,sheenRoughnessMap:ft,specularMap:it,specularColorMap:be,specularIntensityMap:Be,transmission:te,transmissionMap:Ye,thicknessMap:Lt,gradientMap:xt,opaque:p.transparent===!1&&p.blending===Xo&&p.alphaToCoverage===!1,alphaMap:rt,alphaTest:Qe,alphaHash:Te,combine:p.combine,mapUv:J&&d(p.map.channel),aoMapUv:ye&&d(p.aoMap.channel),lightMapUv:me&&d(p.lightMap.channel),bumpMapUv:Ae&&d(p.bumpMap.channel),normalMapUv:Le&&d(p.normalMap.channel),displacementMapUv:De&&d(p.displacementMap.channel),emissiveMapUv:ee&&d(p.emissiveMap.channel),metalnessMapUv:pe&&d(p.metalnessMap.channel),roughnessMapUv:I&&d(p.roughnessMap.channel),anisotropyMapUv:N&&d(p.anisotropyMap.channel),clearcoatMapUv:ne&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:ge&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Xe&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ft&&d(p.sheenRoughnessMap.channel),specularMapUv:it&&d(p.specularMap.channel),specularColorMapUv:be&&d(p.specularColorMap.channel),specularIntensityMapUv:Be&&d(p.specularIntensityMap.channel),transmissionMapUv:Ye&&d(p.transmissionMap.channel),thicknessMapUv:Lt&&d(p.thicknessMap.channel),alphaMapUv:rt&&d(p.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Le||Q),vertexNormals:!!x.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!x.attributes.uv&&(J||rt),fog:!!y,useFog:p.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||x.attributes.normal===void 0&&Le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:k,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:b.filter(G=>G.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:J&&p.map.isVideoTexture===!0&&at.getTransfer(p.map.colorSpace)===Ct,decodeVideoTextureEmissive:ee&&p.emissiveMap.isVideoTexture===!0&&at.getTransfer(p.emissiveMap.colorSpace)===Ct,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===en,flipSided:p.side===Qt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:et&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&p.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)v.push(g),v.push(p.defines[g]);return p.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(v,p),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=f[p.type],g;if(v){let m=Zi[v];g=Lg.clone(m.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,v){let g=u.get(v);return g!==void 0?++g.usedTimes:(g=new mS(i,v,p,r),c.push(g),u.set(v,g)),g},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function bS(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function xS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $g(){let i=[],e=0,t=[],n=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,u,h,f){let d=i[e];return d===void 0?(d={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:u,renderOrder:o.renderOrder,z:h,group:f},i[e]=d):(d.id=o.id,d.object=o,d.geometry=l,d.material=c,d.materialVariant=a(o),d.groupOrder=u,d.renderOrder=o.renderOrder,d.z=h,d.group=f),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,l,c,u,h,f,d){d.reversedDepth===!0&&(h=-h);let p=s(o,l,c,u,h,f);c.transmission>0?n.push(p):c.transparent===!0?r.push(p):t.push(p)},unshift:function(o,l,c,u,h,f){let d=s(o,l,c,u,h,f);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||xS),n.length>1&&n.sort(l||Jg),r.length>1&&r.sort(l||Jg)}}}function yS(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new $g,i.set(e,[r])):t>=n.length?(r=new $g,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function MS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new Pe};break;case"SpotLight":t={position:new T,direction:new T,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new T,halfWidth:new T,halfHeight:new T}}return i[e.id]=t,t}}}function SS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var ES=0;function TS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wS(i){let e=new MS,t=SS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new T);let r=new T,a=new Oe,s=new Oe;return{setup:function(o){let l=0,c=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,f=0,d=0,p=0,v=0,g=0,m=0,_=0,b=0,y=0,x=0,M=0,S=0,C=0;o.sort(TS);for(let R=0,H=o.length;R<H;R++){let O=o[R],U=O.color,j=O.intensity,X=O.distance,q=null;if(O.shadow&&O.shadow.map&&(q=O.shadow.map.texture.format===wa?O.shadow.map.texture:O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)l+=U.r*j,c+=U.g*j,u+=U.b*j;else if(O.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(O.sh.coefficients[k],j);C++}else if(O.isSunLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,se=t.get(O);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[f]=se,n.sunShadowMap[f]=q;let ue=W.getViewportCount();for(let Me=0;Me<ue;Me++)n.sunShadowMatrix[d+Me]=W.getMatrix(Me),n.sunShadowCascade[d+Me]=W._cascadeData[Me];d+=ue,f++}n.sun[h]=k,h++}else if(O.isDirectionalLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,se=t.get(O);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,n.directionalShadow[p]=se,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=O.shadow.matrix,b++}n.directional[p]=k,p++}else if(O.isSpotLight){let k=e.get(O);k.position.setFromMatrixPosition(O.matrixWorld),k.color.copy(U).multiplyScalar(j),k.distance=X,k.coneCos=Math.cos(O.angle),k.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),k.decay=O.decay,n.spot[g]=k;let W=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,W.updateMatrices(O),O.castShadow&&S++),n.spotLightMatrix[g]=W.matrix,O.castShadow){let se=t.get(O);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,n.spotShadow[g]=se,n.spotShadowMap[g]=q,x++}g++}else if(O.isRectAreaLight){let k=e.get(O);k.color.copy(U).multiplyScalar(j),k.halfWidth.set(.5*O.width,0,0),k.halfHeight.set(0,.5*O.height,0),n.rectArea[m]=k,m++}else if(O.isPointLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),k.distance=O.distance,k.decay=O.decay,O.castShadow){let W=O.shadow,se=t.get(O);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,se.shadowCameraNear=W.camera.near,se.shadowCameraFar=W.camera.far,n.pointShadow[v]=se,n.pointShadowMap[v]=q,n.pointShadowMatrix[v]=O.shadow.matrix,y++}n.point[v]=k,v++}else if(O.isHemisphereLight){let k=e.get(O);k.skyColor.copy(O.color).multiplyScalar(j),k.groundColor.copy(O.groundColor).multiplyScalar(j),n.hemi[_]=k,_++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=u;let P=n.hash;P.sunLength===h&&P.directionalLength===p&&P.pointLength===v&&P.spotLength===g&&P.rectAreaLength===m&&P.hemiLength===_&&P.numSunShadows===f&&P.numDirectionalShadows===b&&P.numPointShadows===y&&P.numSpotShadows===x&&P.numSpotMaps===M&&P.numLightProbes===C||(n.sun.length=h,n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,P.sunLength=h,P.directionalLength=p,P.pointLength=v,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=_,P.numSunShadows=f,P.numDirectionalShadows=b,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=C,n.version=ES++)},setupView:function(o,l){let c=0,u=0,h=0,f=0,d=0,p=0,v=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let _=o[g];if(_.isSunLight){let b=n.sun[c];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(v),c++}else if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(v),u++}else if(_.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let b=n.rectArea[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(v),s.identity(),a.copy(_.matrixWorld),a.premultiply(v),s.extractRotation(a),b.halfWidth.set(.5*_.width,0,0),b.halfHeight.set(0,.5*_.height,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),d++}else if(_.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(v),h++}else if(_.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(v),p++}}},state:n}}function Zg(i){let e=new wS(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function AS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Zg(i),e.set(t,[a])):n>=r.length?(a=new Zg(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var RS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CS=`uniform sampler2D shadow_pass;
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
}`,PS=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],LS=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],Qg=new Oe,Zo=new T,Qd=new T;function IS(i,e,t){let n=new yr,r=new re,a=new re,s=new yt,o=new Lc,l=new Ic,c={},u=t.maxTextureSize,h={[Ki]:Qt,[Qt]:Ki,[en]:en},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:RS,fragmentShader:CS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let m=this.type;function _(M,S){let C=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xn(r.x,r.y,{format:wa,type:Ji}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,C,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,C,d,v,null)}function b(M,S,C,P){let R=null,H=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)R=H;else if(R=C.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=R.uuid,U=S.uuid,j=c[O];j===void 0&&(j={},c[O]=j);let X=j[U];X===void 0&&(X=R.clone(),j[U]=X,S.addEventListener("dispose",x)),R=X}return R.visible=S.visible,R.wireframe=S.wireframe,R.side=P===Ms?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=C),R}function y(M,S,C,P,R,H){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&H===Ms)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let U=e.update(M),j=M.material;if(Array.isArray(j)){let X=U.groups;for(let q=0,k=X.length;q<k;q++){let W=X[q],se=j[W.materialIndex];if(se&&se.visible){let ue=b(M,se,P,H);M.onBeforeShadow(i,M,S,C,U,ue,W),i.renderBufferDirect(C,null,U,ue,M,W),M.onAfterShadow(i,M,S,C,U,ue,W)}}}else if(j.visible){let X=b(M,j,P,H);M.onBeforeShadow(i,M,S,C,U,X,null),i.renderBufferDirect(C,null,U,X,M,null),M.onAfterShadow(i,M,S,C,U,X,null)}}let O=M.children;for(let U=0,j=O.length;U<j;U++)y(O[U],S,C,P,R,H)}function x(M){M.target.removeEventListener("dispose",x);for(let S in c){let C=c[S],P=M.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}this.render=function(M,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===km&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Sa),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=m!==this.type;U&&S.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(X=>X.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,X=M.length;j<X;j++){let q=M[j],k=q.shadow;if(k===void 0){Ne("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let W=k.getFrameExtents();r.multiply(W),a.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/W.x),r.x=a.x*W.x,k.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/W.y),r.y=a.y*W.y,k.mapSize.y=a.y));let se=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=se,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ms){if(q.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Xn(r.x,r.y,{format:wa,type:Ji,minFilter:_n,magFilter:_n,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Mr(r.x,r.y,wr),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Rs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ti,k.map.depthTexture.magFilter=Ti}else q.isPointLight?(k.map=new el(r.x),k.map.depthTexture=new To(r.x,Kr)):(k.map=new Xn(r.x,r.y),k.map.depthTexture=new Mr(r.x,r.y,Kr)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Rs,this.type===qo?(k.map.depthTexture.compareFunction=se?Od:Nd,k.map.depthTexture.minFilter=_n,k.map.depthTexture.magFilter=_n):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ti,k.map.depthTexture.magFilter=Ti);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget===!0||k.map.width===r.x&&k.map.height===r.y||k.map.setSize(r.x,r.y);let ue=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,C);let Me=4294967294&k.camera.layers.mask?k.camera.layers:C.layers;for(let J=0;J<ue;J++){let le=k.getCamera(J);if(q.isPointLight){let fe=k.camera,de=k.matrix,ye=q.distance||fe.far;ye!==fe.far&&(fe.far=ye,fe.updateProjectionMatrix()),Zo.setFromMatrixPosition(q.matrixWorld),fe.position.copy(Zo),Qd.copy(fe.position),Qd.add(PS[J]),fe.up.copy(LS[J]),fe.lookAt(Qd),fe.updateMatrixWorld(),de.makeTranslation(-Zo.x,-Zo.y,-Zo.z),Qg.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Qg,fe.coordinateSystem,fe.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,J),i.clear();else{J===0&&(i.setRenderTarget(k.map),i.clear());let fe=k.getViewport(J);s.set(a.x*fe.x,a.y*fe.y,a.x*fe.z,a.y*fe.w),O.viewport(s)}n=k.getFrustum(J),y(S,C,le,q,Me,this.type)}k.isPointLightShadow!==!0&&this.type===Ms&&_(k,C),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,H)}}function DS(i,e){let t=new function(){let I=!1,Q=new yt,w=null,E=new yt(0,0,0,0);return{setMask:function(L){w===L||I||(i.colorMask(L,L,L,L),w=L)},setLocked:function(L){I=L},setClear:function(L,z,B,K,te){te===!0&&(L*=K,z*=K,B*=K),Q.set(L,z,B,K),E.equals(Q)===!1&&(i.clearColor(L,z,B,K),E.copy(Q))},reset:function(){I=!1,w=null,E.set(-1,0,0,0)}}},n=new function(){let I=!1,Q=!1,w=null,E=null,L=null;return{setReversed:function(z){if(Q!==z){let B=e.get("EXT_clip_control");z?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),Q=z;let K=L;L=null,this.setClear(K)}},getReversed:function(){return Q},setTest:function(z){z?de(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(z){w===z||I||(i.depthMask(z),w=z)},setFunc:function(z){if(Q&&(z=Tg[z]),E!==z){switch(z){case Nh:i.depthFunc(i.NEVER);break;case Oh:i.depthFunc(i.ALWAYS);break;case Fh:i.depthFunc(i.LESS);break;case Hc:i.depthFunc(i.LEQUAL);break;case Uh:i.depthFunc(i.EQUAL);break;case Bh:i.depthFunc(i.GEQUAL);break;case kh:i.depthFunc(i.GREATER);break;case zh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=z}},setLocked:function(z){I=z},setClear:function(z){L!==z&&(L=z,Q&&(z=1-z),i.clearDepth(z))},reset:function(){I=!1,w=null,E=null,L=null,Q=!1}}},r=new function(){let I=!1,Q=null,w=null,E=null,L=null,z=null,B=null,K=null,te=null;return{setTest:function(N){I||(N?de(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(N){Q===N||I||(i.stencilMask(N),Q=N)},setFunc:function(N,ne,ge){w===N&&E===ne&&L===ge||(i.stencilFunc(N,ne,ge),w=N,E=ne,L=ge)},setOp:function(N,ne,ge){z===N&&B===ne&&K===ge||(i.stencilOp(N,ne,ge),z=N,B=ne,K=ge)},setLocked:function(N){I=N},setClear:function(N){te!==N&&(i.clearStencil(N),te=N)},reset:function(){I=!1,Q=null,w=null,E=null,L=null,z=null,B=null,K=null,te=null}}},a={},s=new WeakMap,o={},l={},c={},u=new WeakMap,h=[],f=null,d=!1,p=null,v=null,g=null,m=null,_=null,b=null,y=null,x=new Pe(0,0,0),M=0,S=!1,C=null,P=null,R=null,H=null,O=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,X=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=X>=2);let k=null,W={},se=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),Me=new yt().fromArray(se),J=new yt().fromArray(ue);function le(I,Q,w,E){let L=new Uint8Array(4),z=i.createTexture();i.bindTexture(I,z),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let B=0;B<w;B++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(Q+B,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return z}let fe={};function de(I){o[I]!==!0&&(i.enable(I),o[I]=!0)}function ye(I){o[I]!==!1&&(i.disable(I),o[I]=!1)}fe[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),de(i.DEPTH_TEST),n.setFunc(Hc),De(!1),ee(Lh),de(i.CULL_FACE),Le(Sa);let me={[Ss]:i.FUNC_ADD,[Gm]:i.FUNC_SUBTRACT,[Hm]:i.FUNC_REVERSE_SUBTRACT};me[Vm]=i.MIN,me[jm]=i.MAX;let Ae={[Wm]:i.ZERO,[qm]:i.ONE,[Xm]:i.SRC_COLOR,[Ym]:i.SRC_ALPHA,[tg]:i.SRC_ALPHA_SATURATE,[Qm]:i.DST_COLOR,[$m]:i.DST_ALPHA,[Km]:i.ONE_MINUS_SRC_COLOR,[Jm]:i.ONE_MINUS_SRC_ALPHA,[eg]:i.ONE_MINUS_DST_COLOR,[Zm]:i.ONE_MINUS_DST_ALPHA,[ng]:i.CONSTANT_COLOR,[ig]:i.ONE_MINUS_CONSTANT_COLOR,[rg]:i.CONSTANT_ALPHA,[ag]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(I,Q,w,E,L,z,B,K,te,N){if(I!==Sa){if(d===!1&&(de(i.BLEND),d=!0),I===zm)L=L||Q,z=z||w,B=B||E,Q===v&&L===_||(i.blendEquationSeparate(me[Q],me[L]),v=Q,_=L),w===g&&E===m&&z===b&&B===y||(i.blendFuncSeparate(Ae[w],Ae[E],Ae[z],Ae[B]),g=w,m=E,b=z,y=B),K.equals(x)!==!1&&te===M||(i.blendColor(K.r,K.g,K.b,te),x.copy(K),M=te),p=I,S=!1;else if(I!==p||N!==S){if(v===Ss&&_===Ss||(i.blendEquation(i.FUNC_ADD),v=Ss,_=Ss),N)switch(I){case Xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",I)}else switch(I){case Xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",I)}g=null,m=null,b=null,y=null,x.set(0,0,0),M=0,p=I,S=N}}else d===!0&&(ye(i.BLEND),d=!1)}function De(I){C!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),C=I)}function ee(I){I!==Um?(de(i.CULL_FACE),I!==P&&(I===Lh?i.cullFace(i.BACK):I===Bm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),P=I}function pe(I,Q,w){I?(de(i.POLYGON_OFFSET_FILL),H===Q&&O===w||(H=Q,O=w,n.getReversed()&&(Q=-Q,w=-w),i.polygonOffset(Q,w))):ye(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:de,disable:ye,bindFramebuffer:function(I,Q){return c[I]!==Q&&(i.bindFramebuffer(I,Q),c[I]=Q,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Q),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Q),!0)},drawBuffers:function(I,Q){let w=h,E=!1;if(I){w=u.get(Q),w===void 0&&(w=[],u.set(Q,w));let L=I.textures;if(w.length!==L.length||w[0]!==i.COLOR_ATTACHMENT0){for(let z=0,B=L.length;z<B;z++)w[z]=i.COLOR_ATTACHMENT0+z;w.length=L.length,E=!0}}else w[0]!==i.BACK&&(w[0]=i.BACK,E=!0);E&&i.drawBuffers(w)},useProgram:function(I){return f!==I&&(i.useProgram(I),f=I,!0)},setBlending:Le,setMaterial:function(I,Q){I.side===en?ye(i.CULL_FACE):de(i.CULL_FACE);let w=I.side===Qt;Q&&(w=!w),De(w),I.blending===Xo&&I.transparent===!1?Le(Sa):Le(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let E=I.stencilWrite;r.setTest(E),E&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),pe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:De,setCullFace:ee,setLineWidth:function(I){I!==R&&(j&&i.lineWidth(I),R=I)},setPolygonOffset:pe,setScissorTest:function(I){I?de(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+U-1),k!==I&&(i.activeTexture(I),k=I)},bindTexture:function(I,Q,w){w===void 0&&(w=k===null?i.TEXTURE0+U-1:k);let E=W[w];E===void 0&&(E={type:void 0,texture:void 0},W[w]=E),E.type===I&&E.texture===Q||(k!==w&&(i.activeTexture(w),k=w),i.bindTexture(I,Q||fe[I]),E.type=I,E.texture=Q)},unbindTexture:function(){let I=W[k];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){je("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){je("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){je("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){je("WebGLState:",I)}},pixelStorei:function(I,Q){l[I]!==Q&&(i.pixelStorei(I,Q),l[I]=Q)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,Q){let w=s.get(Q);w===void 0&&(w=new WeakMap,s.set(Q,w));let E=w.get(I);E===void 0&&(E=i.getUniformBlockIndex(Q,I.name),i.uniformBlockBinding(Q,E,E),w.set(I,E))},uniformBlockBinding:function(I,Q,w){let E=s.get(Q).get(I);a[E]!==w&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,w),a[E]=w)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){je("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){je("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){je("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){je("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){je("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){je("WebGLState:",I)}},scissor:function(I){Me.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Me.copy(I))},viewport:function(I){J.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),J.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},k=null,W={},c={},a={},u=new WeakMap,h=[],f=null,d=!1,p=null,v=null,g=null,m=null,_=null,b=null,y=null,x=new Pe(0,0,0),M=0,S=!1,C=null,P=null,R=null,H=null,O=null,Me.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function NS(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,E){return g?new OffscreenCanvas(w,E):es("canvas")}function _(w,E,L){let z=1,B=Q(w);if((B.width>L||B.height>L)&&(z=L/Math.max(B.width,B.height)),z<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let K=Math.floor(z*B.width),te=Math.floor(z*B.height);f===void 0&&(f=m(K,te));let N=E?m(K,te):f;return N.width=K,N.height=te,N.getContext("2d").drawImage(w,0,0,K,te),Ne("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+K+"x"+te+")."),N}return"data"in w&&Ne("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),w}return w}function b(w){return w.generateMipmaps}function y(w){i.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,E,L,z,B,K=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let te;z&&(te=e.get("EXT_texture_norm16"),te||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=E;if(E===i.RED&&(L===i.FLOAT&&(N=i.R32F),L===i.HALF_FLOAT&&(N=i.R16F),L===i.UNSIGNED_BYTE&&(N=i.R8),L===i.UNSIGNED_SHORT&&te&&(N=te.R16_EXT),L===i.SHORT&&te&&(N=te.R16_SNORM_EXT)),E===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(N=i.R8UI),L===i.UNSIGNED_SHORT&&(N=i.R16UI),L===i.UNSIGNED_INT&&(N=i.R32UI),L===i.BYTE&&(N=i.R8I),L===i.SHORT&&(N=i.R16I),L===i.INT&&(N=i.R32I)),E===i.RG&&(L===i.FLOAT&&(N=i.RG32F),L===i.HALF_FLOAT&&(N=i.RG16F),L===i.UNSIGNED_BYTE&&(N=i.RG8),L===i.UNSIGNED_SHORT&&te&&(N=te.RG16_EXT),L===i.SHORT&&te&&(N=te.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(N=i.RG8UI),L===i.UNSIGNED_SHORT&&(N=i.RG16UI),L===i.UNSIGNED_INT&&(N=i.RG32UI),L===i.BYTE&&(N=i.RG8I),L===i.SHORT&&(N=i.RG16I),L===i.INT&&(N=i.RG32I)),E===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(N=i.RGB8UI),L===i.UNSIGNED_SHORT&&(N=i.RGB16UI),L===i.UNSIGNED_INT&&(N=i.RGB32UI),L===i.BYTE&&(N=i.RGB8I),L===i.SHORT&&(N=i.RGB16I),L===i.INT&&(N=i.RGB32I)),E===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),L===i.UNSIGNED_INT&&(N=i.RGBA32UI),L===i.BYTE&&(N=i.RGBA8I),L===i.SHORT&&(N=i.RGBA16I),L===i.INT&&(N=i.RGBA32I)),E===i.RGB&&(L===i.UNSIGNED_SHORT&&te&&(N=te.RGB16_EXT),L===i.SHORT&&te&&(N=te.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),E===i.RGBA){let ne=K?Dd:at.getTransfer(B);L===i.FLOAT&&(N=i.RGBA32F),L===i.HALF_FLOAT&&(N=i.RGBA16F),L===i.UNSIGNED_BYTE&&(N=ne===Ct?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&te&&(N=te.RGBA16_EXT),L===i.SHORT&&te&&(N=te.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return N!==i.R16F&&N!==i.R32F&&N!==i.RG16F&&N!==i.RG32F&&N!==i.RGBA16F&&N!==i.RGBA32F||e.get("EXT_color_buffer_float"),N}function S(w,E){let L;return w?E===null||E===Kr||E===Ta?L=i.DEPTH24_STENCIL8:E===wr?L=i.DEPTH32F_STENCIL8:E===Jo&&(L=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Kr||E===Ta?L=i.DEPTH_COMPONENT24:E===wr?L=i.DEPTH_COMPONENT32F:E===Jo&&(L=i.DEPTH_COMPONENT16),L}function C(w,E){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ti&&w.minFilter!==_n?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function P(w){let E=new WeakRef(w);n.get(w).__ref=E,p.add(E),v.register(w,E,E)}function R(w){let E=n.get(w).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function H(w){U(w.target)}function O(w){j(w.target)}function U(w){w.removeEventListener("dispose",H),R(w),(function(E){let L=n.get(E);if(L.__webglInit===void 0)return;let z=E.source,B=d.get(z);if(B){let K=B[L.__cacheKey];K.usedTimes--,K.usedTimes===0&&X(E),Object.keys(B).length===0&&d.delete(z)}n.remove(E)})(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function j(w){w.removeEventListener("dispose",O),R(w),(function(E){let L=n.get(E);L.__depthDisposeCallback&&L.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&U(z),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(L.__webglFramebuffer[K]))for(let te=0;te<L.__webglFramebuffer[K].length;te++)i.deleteFramebuffer(L.__webglFramebuffer[K][te]);else i.deleteFramebuffer(L.__webglFramebuffer[K]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[K])}else{if(Array.isArray(L.__webglFramebuffer))for(let K=0;K<L.__webglFramebuffer.length;K++)i.deleteFramebuffer(L.__webglFramebuffer[K]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let K=0;K<L.__webglColorRenderbuffer.length;K++)L.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[K]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,te=B.length;K<te;K++){let N=n.get(B[K]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),s.memory.textures--),n.remove(B[K])}n.remove(E)})(w)}function X(w){let E=n.get(w);i.deleteTexture(E.__webglTexture);let L=w.source;delete d.get(L)[E.__cacheKey],s.memory.textures--}let q=0;function k(w,E){let L=n.get(w);if(w.isVideoTexture&&(function(z){let B=s.render.frame;u.get(z)!==B&&(u.set(z,B),z.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&L.__version!==w.version){let z=w.image;if(z===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void de(L,w,E);Ne("WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+E)}function W(w,E){let L=n.get(w);w.version>0&&L.__version!==w.version?(function(z,B,K){if(B.image.length!==6)return;let te=le(z,B),N=B.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+K);let ne=n.get(N);if(N.version!==ne.__version||te===!0){t.activeTexture(i.TEXTURE0+K);let ge=at.getPrimaries(at.workingColorSpace),ve=B.colorSpace===Aa?null:at.getPrimaries(B.colorSpace),oe=B.colorSpace===Aa||ge===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Xe=B.isCompressedTexture||B.image[0].isCompressedTexture,Se=B.image[0]&&B.image[0].isDataTexture,Ee=[];for(let Te=0;Te<6;Te++)Ee[Te]=Xe||Se?Se?B.image[Te].image:B.image[Te]:_(B.image[Te],!0,r.maxCubemapSize),Ee[Te]=I(B,Ee[Te]);let ft=Ee[0],it=a.convert(B.format,B.colorSpace),be=a.convert(B.type),Be=M(B.internalFormat,it,be,B.normalized,B.colorSpace),Ye=B.isVideoTexture!==!0,Lt=ne.__version===void 0||te===!0,xt=N.dataReady,rt,Qe=C(B,ft);if(J(i.TEXTURE_CUBE_MAP,B),B.isDepthTexture){if(Be=S(B.format===Yr,B.type),Lt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,ft.width,ft.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Be,ft.width,ft.height,0,it,be,null)}else if(Xe){Ye&&Lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Be,ft.width,ft.height);for(let Te=0;Te<6;Te++){rt=Ee[Te].mipmaps;for(let et=0;et<rt.length;et++){let Je=rt[et];B.format!==Ar?it!==null?Ye?xt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,0,0,Je.width,Je.height,it,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,Be,Je.width,Je.height,0,Je.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?xt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,0,0,Je.width,Je.height,it,be,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et,Be,Je.width,Je.height,0,it,be,Je.data)}}}else{if(rt=B.mipmaps,Ye&&Lt){rt.length>0&&Qe++;let Te=Q(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Be,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Se){Ye?xt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Ee[Te].width,Ee[Te].height,it,be,Ee[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Be,Ee[Te].width,Ee[Te].height,0,it,be,Ee[Te].data);for(let et=0;et<rt.length;et++){let Je=rt[et].image[Te].image;Ye?xt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,0,0,Je.width,Je.height,it,be,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,Be,Je.width,Je.height,0,it,be,Je.data)}}else{Ye?xt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,it,be,Ee[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Be,it,be,Ee[Te]);for(let et=0;et<rt.length;et++){let Je=rt[et];Ye?xt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,0,0,it,be,Je.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,et+1,Be,it,be,Je.image[Te])}}}b(B)&&B.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ne.__version=N.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version})(L,w,E):t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+E)}let se={[Ts]:i.REPEAT,[ws]:i.CLAMP_TO_EDGE,[Wc]:i.MIRRORED_REPEAT},ue={[Ti]:i.NEAREST,[qc]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[As]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},Me={[vg]:i.NEVER,[Fd]:i.ALWAYS,[_g]:i.LESS,[Nd]:i.LEQUAL,[bg]:i.EQUAL,[Od]:i.GEQUAL,[xg]:i.GREATER,[yg]:i.NOTEQUAL};function J(w,E){if(E.type!==wr||e.has("OES_texture_float_linear")!==!1||E.magFilter!==_n&&E.magFilter!==As&&E.magFilter!==Ea&&E.magFilter!==wi&&E.minFilter!==_n&&E.minFilter!==As&&E.minFilter!==Ea&&E.minFilter!==wi||Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,se[E.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,se[E.wrapT]),w!==i.TEXTURE_3D&&w!==i.TEXTURE_2D_ARRAY||i.texParameteri(w,i.TEXTURE_WRAP_R,se[E.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ue[E.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ti||E.minFilter!==Ea&&E.minFilter!==wi||E.type===wr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function le(w,E){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",H),P(E));let z=E.source,B=d.get(z);B===void 0&&(B={},d.set(z,B));let K=(function(te){let N=[];return N.push(te.wrapS),N.push(te.wrapT),N.push(te.wrapR||0),N.push(te.magFilter),N.push(te.minFilter),N.push(te.anisotropy),N.push(te.internalFormat),N.push(te.format),N.push(te.type),N.push(te.generateMipmaps),N.push(te.mipmapsAutoUpdate),N.push(te.premultiplyAlpha),N.push(te.flipY),N.push(te.unpackAlignment),N.push(te.colorSpace),N.join()})(E);if(K!==w.__cacheKey){B[K]===void 0&&(B[K]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,L=!0),B[K].usedTimes++;let te=B[w.__cacheKey];te!==void 0&&(B[w.__cacheKey].usedTimes--,te.usedTimes===0&&X(E)),w.__cacheKey=K,w.__webglTexture=B[K].texture}return L}function fe(w,E,L){return Math.floor(Math.floor(w/L)/E)}function de(w,E,L){let z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(z=i.TEXTURE_3D);let B=le(w,E),K=E.source;t.bindTexture(z,w.__webglTexture,i.TEXTURE0+L);let te=n.get(K);if(K.version!==te.__version||B===!0){if(t.activeTexture(i.TEXTURE0+L),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let be=at.getPrimaries(at.workingColorSpace),Be=E.colorSpace===Aa?null:at.getPrimaries(E.colorSpace),Ye=E.colorSpace===Aa||be===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let N=_(E.image,!1,r.maxTextureSize);N=I(E,N);let ne=a.convert(E.format,E.colorSpace),ge=a.convert(E.type),ve,oe=M(E.internalFormat,ne,ge,E.normalized,E.colorSpace,E.isVideoTexture);J(z,E);let Xe=E.mipmaps,Se=E.isVideoTexture!==!0,Ee=te.__version===void 0||B===!0,ft=K.dataReady,it=C(E,N);if(E.isDepthTexture)oe=S(E.format===Yr,E.type),Ee&&(Se?t.texStorage2D(i.TEXTURE_2D,1,oe,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,oe,N.width,N.height,0,ne,ge,null));else if(E.isDataTexture)if(Xe.length>0){Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,it,oe,Xe[0].width,Xe[0].height);for(let be=0,Be=Xe.length;be<Be;be++)ve=Xe[be],Se?ft&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ve.width,ve.height,ne,ge,ve.data):t.texImage2D(i.TEXTURE_2D,be,oe,ve.width,ve.height,0,ne,ge,ve.data);E.generateMipmaps=!1}else Se?(Ee&&t.texStorage2D(i.TEXTURE_2D,it,oe,N.width,N.height),ft&&(function(be,Be,Ye,Lt){let xt=be.updateRanges;if(xt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be.width,Be.height,Ye,Lt,Be.data);else{xt.sort((Je,Yt)=>Je.start-Yt.start);let rt=0;for(let Je=1;Je<xt.length;Je++){let Yt=xt[rt],qt=xt[Je],G=Yt.start+Yt.count,Y=fe(qt.start,Be.width,4),he=fe(Yt.start,Be.width,4);qt.start<=G+1&&Y===he&&fe(qt.start+qt.count-1,Be.width,4)===Y?Yt.count=Math.max(Yt.count,qt.start+qt.count-Yt.start):(++rt,xt[rt]=qt)}xt.length=rt+1;let Qe=t.getParameter(i.UNPACK_ROW_LENGTH),Te=t.getParameter(i.UNPACK_SKIP_PIXELS),et=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Be.width);for(let Je=0,Yt=xt.length;Je<Yt;Je++){let qt=xt[Je],G=Math.floor(qt.start/4),Y=Math.ceil(qt.count/4),he=G%Be.width,D=Math.floor(G/Be.width),Fe=Y;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,he,D,Fe,1,Ye,Lt,Be.data)}be.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Qe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,et)}})(E,N,ne,ge)):t.texImage2D(i.TEXTURE_2D,0,oe,N.width,N.height,0,ne,ge,N.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,oe,Xe[0].width,Xe[0].height,N.depth);for(let be=0,Be=Xe.length;be<Be;be++)if(ve=Xe[be],E.format!==Ar)if(ne!==null)if(Se){if(ft)if(E.layerUpdates.size>0){let Ye=qd(ve.width,ve.height,E.format,E.type);for(let Lt of E.layerUpdates){let xt=ve.data.subarray(Lt*Ye/ve.data.BYTES_PER_ELEMENT,(Lt+1)*Ye/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Lt,ve.width,ve.height,1,ne,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ve.width,ve.height,N.depth,ne,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,oe,ve.width,ve.height,N.depth,0,ve.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ft&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ve.width,ve.height,N.depth,ne,ge,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,oe,ve.width,ve.height,N.depth,0,ne,ge,ve.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,it,oe,Xe[0].width,Xe[0].height);for(let be=0,Be=Xe.length;be<Be;be++)ve=Xe[be],E.format!==Ar?ne!==null?Se?ft&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ve.width,ve.height,ne,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,be,oe,ve.width,ve.height,0,ve.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ft&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ve.width,ve.height,ne,ge,ve.data):t.texImage2D(i.TEXTURE_2D,be,oe,ve.width,ve.height,0,ne,ge,ve.data)}else if(E.isDataArrayTexture)if(Se){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,oe,N.width,N.height,N.depth),ft)if(E.layerUpdates.size>0){let be=qd(N.width,N.height,E.format,E.type);for(let Be of E.layerUpdates){let Ye=N.data.subarray(Be*be/N.data.BYTES_PER_ELEMENT,(Be+1)*be/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,N.width,N.height,1,ne,ge,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,ne,ge,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,N.width,N.height,N.depth,0,ne,ge,N.data);else if(E.isData3DTexture)Se?(Ee&&t.texStorage3D(i.TEXTURE_3D,it,oe,N.width,N.height,N.depth),ft&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,ne,ge,N.data)):t.texImage3D(i.TEXTURE_3D,0,oe,N.width,N.height,N.depth,0,ne,ge,N.data);else if(E.isFramebufferTexture){if(Ee)if(Se)t.texStorage2D(i.TEXTURE_2D,it,oe,N.width,N.height);else{let be=N.width,Be=N.height;for(let Ye=0;Ye<it;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,oe,be,Be,0,ne,ge,null),be>>=1,Be>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),N.parentNode!==be)return be.appendChild(N),h.add(E),be.onpaint=Be=>{let Ye=Be.changedElements;for(let Lt of h)Ye.includes(Lt.image)&&(Lt.needsUpdate=!0)},void be.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,N);else{let Ye=i.RGBA,Lt=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,Lt,xt,N)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xe.length>0){if(Se&&Ee){let be=Q(Xe[0]);t.texStorage2D(i.TEXTURE_2D,it,oe,be.width,be.height)}for(let be=0,Be=Xe.length;be<Be;be++)ve=Xe[be],Se?ft&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ne,ge,ve):t.texImage2D(i.TEXTURE_2D,be,oe,ne,ge,ve);E.generateMipmaps=!1}else if(Se){if(Ee){let be=Q(N);t.texStorage2D(i.TEXTURE_2D,it,oe,be.width,be.height)}ft&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne,ge,N)}else t.texImage2D(i.TEXTURE_2D,0,oe,ne,ge,N);b(E)&&E.mipmapsAutoUpdate===!0&&y(z),te.__version=K.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function ye(w,E,L,z,B,K){let te=a.convert(L.format,L.colorSpace),N=a.convert(L.type),ne=M(L.internalFormat,te,N,L.normalized,L.colorSpace),ge=n.get(E),ve=n.get(L);if(ve.__renderTarget=E,!ge.__hasExternalTextures){let oe=Math.max(1,E.width>>K),Xe=Math.max(1,E.height>>K);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,K,ne,oe,Xe,E.depth,0,te,N,null):t.texImage2D(B,K,ne,oe,Xe,0,te,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,B,ve.__webglTexture,0,ee(E)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,B,ve.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(w,E,L){if(i.bindRenderbuffer(i.RENDERBUFFER,w),E.depthBuffer){let z=E.depthTexture,B=z&&z.isDepthTexture?z.type:null,K=S(E.stencilBuffer,B),te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(E),K,E.width,E.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,w)}else{let z=E.textures;for(let B=0;B<z.length;B++){let K=z[B],te=a.convert(K.format,K.colorSpace),N=a.convert(K.type),ne=M(K.internalFormat,te,N,K.normalized,K.colorSpace);pe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(E),ne,E.width,E.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(E),ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ne,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(w,E,L){let z=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=n.get(E.depthTexture);B.__renderTarget=E;let K=z?E.depthTexture.image[0]:E.depthTexture.image;B.__webglTexture&&K.width===E.width&&K.height===E.height||(K.width=E.width,K.height=E.height,E.depthTexture.needsUpdate=!0),z?W(E.depthTexture,0):k(E.depthTexture,0);let te=B.__webglTexture,N=ee(E),ne=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ge=E.depthTexture.format===Yr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Rs)pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ne,te,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ne,te,0);else{if(E.depthTexture.format!==Yr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ne,te,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ne,te,0)}}function Le(w){let E=n.get(w),L=w.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==w.depthTexture){let z=w.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),z){let B=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,z.removeEventListener("dispose",B)};z.addEventListener("dispose",B),E.__depthDisposeCallback=B}E.__boundDepthTexture=z}if(w.depthTexture&&!E.__autoAllocateDepthBuffer)if(L)for(let z=0;z<6;z++)Ae(E.__webglFramebuffer[z],w,z);else w.texture.mipmaps.length>0?Ae(E.__webglFramebuffer[0],w,0):Ae(E.__webglFramebuffer,w,0);else if(L){E.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[z]),E.__webglDepthbuffer[z]===void 0)E.__webglDepthbuffer[z]=i.createRenderbuffer(),me(E.__webglDepthbuffer[z],w,!1);else{let B=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,K)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),me(E.__webglDepthbuffer,w,!1);else{let z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,B)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let De=[];function ee(w){return Math.min(r.maxSamples,w.samples)}function pe(w){let E=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function I(w,E){let L=w.colorSpace,z=w.format,B=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==zn&&L!==Aa&&(at.getTransfer(L)===Ct?z===Ar&&B===Ai||Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",L)),E}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=q;return w>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,w},this.resetTextureUnits=function(){q=0},this.getTextureUnits=function(){return q},this.setTextureUnits=function(w){q=w},this.setTexture2D=k,this.setTexture2DArray=function(w,E){let L=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version?de(L,w,E):(w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(w,E){let L=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version?de(L,w,E):t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=W,this.rebindTextures=function(w,E,L){let z=n.get(w);E!==void 0&&ye(z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Le(w)},this.setupRenderTarget=function(w){let E=w.texture,L=n.get(w),z=n.get(E);w.addEventListener("dispose",O),P(w);let B=w.textures,K=w.isWebGLCubeRenderTarget===!0,te=B.length>1;if(te||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=E.version,s.memory.textures++),K){L.__webglFramebuffer=[];for(let N=0;N<6;N++)if(E.mipmaps.length>0){L.__webglFramebuffer[N]=[];for(let ne=0;ne<E.mipmaps.length;ne++)L.__webglFramebuffer[N][ne]=i.createFramebuffer()}else L.__webglFramebuffer[N]=i.createFramebuffer()}else{if(E.mipmaps.length>0){L.__webglFramebuffer=[];for(let N=0;N<E.mipmaps.length;N++)L.__webglFramebuffer[N]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(te)for(let N=0,ne=B.length;N<ne;N++){let ge=n.get(B[N]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),s.memory.textures++)}if(w.samples>0&&pe(w)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let N=0;N<B.length;N++){let ne=B[N];L.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[N]);let ge=a.convert(ne.format,ne.colorSpace),ve=a.convert(ne.type),oe=M(ne.internalFormat,ge,ve,ne.normalized,ne.colorSpace,w.isXRRenderTarget===!0),Xe=ee(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,L.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),me(L.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let N=0;N<6;N++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)ye(L.__webglFramebuffer[N][ne],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,ne);else ye(L.__webglFramebuffer[N],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);b(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(te){for(let N=0,ne=B.length;N<ne;N++){let ge=B[N],ve=n.get(ge),oe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(oe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ve.__webglTexture),J(oe,ge),ye(L.__webglFramebuffer,w,ge,i.COLOR_ATTACHMENT0+N,oe,0),b(ge)&&y(oe)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,z.__webglTexture),J(N,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)ye(L.__webglFramebuffer[ne],w,E,i.COLOR_ATTACHMENT0,N,ne);else ye(L.__webglFramebuffer,w,E,i.COLOR_ATTACHMENT0,N,0);b(E)?y(N):E.mipmaps.length>0&&i.texParameteri(N,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Le(w)},this.updateRenderTargetMipmap=function(w){let E=w.textures;for(let L=0,z=E.length;L<z;L++){let B=E[L];if(b(B)&&B.mipmapsAutoUpdate===!0){let K=x(w),te=n.get(B).__webglTexture;t.bindTexture(K,te),y(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(pe(w)===!1){let E=w.textures,L=w.width,z=w.height,B=i.COLOR_BUFFER_BIT,K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(w),N=E.length>1;if(N)for(let ne=0;ne<E.length;ne++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ne=0;ne<E.length;ne++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[ne]);let ge=n.get(E[ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,L,z,0,0,L,z,B,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+ne),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&De.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let ne=0;ne<E.length;ne++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,te.__webglColorRenderbuffer[ne]);let ge=n.get(E[ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let E=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=pe,this.dispose=function(){for(let w of p){let E=w.deref();E!==void 0&&(E.isRenderTarget===!0?j(E):U(E))}p.clear(),h.clear()}}function OS(i,e){return{convert:function(t,n=Aa){let r,a=at.getTransfer(n);if(t===Ai)return i.UNSIGNED_BYTE;if(t===Yh)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Jh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===hg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===dg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===cg)return i.BYTE;if(t===ug)return i.SHORT;if(t===Jo)return i.UNSIGNED_SHORT;if(t===Kh)return i.INT;if(t===Kr)return i.UNSIGNED_INT;if(t===wr)return i.FLOAT;if(t===Ji)return i.HALF_FLOAT;if(t===pg)return i.ALPHA;if(t===fg)return i.RGB;if(t===Ar)return i.RGBA;if(t===Rs)return i.DEPTH_COMPONENT;if(t===Yr)return i.DEPTH_STENCIL;if(t===mg)return i.RED;if(t===$h)return i.RED_INTEGER;if(t===wa)return i.RG;if(t===Zh)return i.RG_INTEGER;if(t===Qh)return i.RGBA_INTEGER;if(t===Xc||t===Kc||t===Yc||t===Jc)if(a===Ct){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Kc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Jc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ed||t===td||t===nd||t===id){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===ed)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===td)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===nd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===id)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===rd||t===ad||t===sd||t===od||t===ld||t===$c||t===cd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===rd||t===ad)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===sd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===od)return r.COMPRESSED_R11_EAC;if(t===ld)return r.COMPRESSED_SIGNED_R11_EAC;if(t===$c)return r.COMPRESSED_RG11_EAC;if(t===cd)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===ud||t===hd||t===dd||t===pd||t===fd||t===md||t===gd||t===vd||t===_d||t===bd||t===xd||t===yd||t===Md||t===Sd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===ud)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===hd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===dd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===pd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===fd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===md)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===gd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===vd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===_d)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===bd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===xd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===yd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Md)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Sd)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ed||t===Td||t===wd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ed)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Td)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===wd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ad||t===Rd||t===Zc||t===Cd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ad)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Rd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Cd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ta?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var FS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,US=`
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

}`,sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:FS,fragmentShader:US,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends Ei{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new sp,m={},_=t.getContextAttributes(),b=null,y=null,x=[],M=[],S=new re,C=null,P=null,R=new Wt;R.viewport=new yt;let H=new Wt;H.viewport=new yt;let O=[R,H],U=new zc,j=null,X=null;function q(J){let le=M.indexOf(J.inputSource);if(le===-1)return;let fe=x[le];fe!==void 0&&(fe.update(J.inputSource,J.frame,c||s),fe.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",W);for(let J=0;J<x.length;J++){let le=M[J];le!==null&&(M[J]=null,x[J].disconnect(le))}j=null,X=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(b),d=null,f=null,h=null,r=null,y=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}function W(J){for(let le=0;le<J.removed.length;le++){let fe=J.removed[le],de=M.indexOf(fe);de>=0&&(M[de]=null,x[de].disconnect(fe))}for(let le=0;le<J.added.length;le++){let fe=J.added[le],de=M.indexOf(fe);if(de===-1){for(let me=0;me<x.length;me++){if(me>=M.length){M.push(fe),de=me;break}if(M[me]===null){M[me]=fe,de=me;break}}if(de===-1)break}let ye=x[de];ye&&ye.connect(fe)}}function se(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=x[J];return le===void 0&&(le=new rs,x[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=x[J];return le===void 0&&(le=new rs,x[J]=le),le.getGripSpace()},this.getHand=function(J){let le=x[J];return le===void 0&&(le=new rs,x[J]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",k),r.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,fe=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?Yr:Rs,fe=_.stencil?Ta:Kr);let ye={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};h=this.getBinding(),f=h.createProjectionLayer(ye),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Xn(f.textureWidth,f.textureHeight,{format:Ar,type:Ai,depthTexture:new Mr(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Ar,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(J){if(r===null)return;let le=J.near,fe=J.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),U.near=H.near=R.near=le,U.far=H.far=R.far=fe,j===U.near&&X===U.far||(r.updateRenderState({depthNear:U.near,depthFar:U.far}),j=U.near,X=U.far),U.layers.mask=6|J.layers.mask,R.layers.mask=-5&U.layers.mask,H.layers.mask=-3&U.layers.mask;let de=J.parent,ye=U.cameras;se(U,de);for(let me=0;me<ye.length;me++)se(ye[me],de);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),(function(me,Ae,Le){Le===null?me.matrix.copy(Ae.matrixWorld):(me.matrix.copy(Le.matrixWorld),me.matrix.invert(),me.matrix.multiply(Ae.matrixWorld)),me.matrix.decompose(me.position,me.quaternion,me.scale),me.updateMatrixWorld(!0),me.projectionMatrix.copy(Ae.projectionMatrix),me.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),me.isPerspectiveCamera&&(me.fov=2*fa*Math.atan(1/me.projectionMatrix.elements[5]),me.zoom=1)})(J,U,de)},this.getCamera=function(){return U},this.getFoveation=function(){if(f!==null||d!==null)return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(J){return m[J]};let ue=null,Me=new e0;Me.setAnimationLoop(function(J,le){if(u=le.getViewerPose(c||s),p=le,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let de=!1;fe.length!==U.cameras.length&&(U.cameras.length=0,de=!0);for(let me=0;me<fe.length;me++){let Ae=fe[me],Le=null;if(d!==null)Le=d.getViewport(Ae);else{let ee=h.getViewSubImage(f,Ae);Le=ee.viewport,me===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let De=O[me];De===void 0&&(De=new Wt,De.layers.enable(me),De.viewport=new yt,O[me]=De),De.matrix.fromArray(Ae.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ae.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Le.x,Le.y,Le.width,Le.height),me===0&&(U.matrix.copy(De.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),de===!0&&U.cameras.push(De)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let me=h.getDepthInformation(fe[0]);me&&me.isValid&&me.texture&&g.init(me,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let me=0;me<fe.length;me++){let Ae=fe[me].camera;if(Ae){let Le=m[Ae];Le||(Le=new wo,m[Ae]=Le);let De=h.getCameraImage(Ae);Le.sourceTexture=De}}}}for(let fe=0;fe<x.length;fe++){let de=M[fe],ye=x[fe];de!==null&&ye!==void 0&&ye.update(de,le,c||s)}ue&&ue(J,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}),this.setAnimationLoop=function(J){ue=J},this.dispose=function(){}}},BS=new Oe,l0=new He;function kS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Qt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Qt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(BS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(l0),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,jd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Qt&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,f){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*f,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function zS(i,e,t,n){let r={},a={};function s(h,f,d,p){if((function(v,g,m,_){let b=v.value,y=g+"_"+m;if(Array.isArray(b)){_[y]===void 0&&(_[y]=[]);let x=_[y],M=!1;for(let S=0;S<b.length;S++)l(b[S],x,S)===!0&&(M=!0);return M}return l(b,_,y)})(h,f,d,p)===!0){let v=h.__offset,g=h.value;if(Array.isArray(g)){let m=0;for(let _=0;_<g.length;_++){let b=g[_],y=c(b,!0);o(b,h.__data,m),m+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,h.__data)}}function o(h,f,d){typeof h=="number"||typeof h=="boolean"?f[d]=h:h.isMatrix3?(f[d]=h.elements[0],f[d+1]=h.elements[1],f[d+2]=h.elements[2],f[d+3]=0,f[d+4]=h.elements[3],f[d+5]=h.elements[4],f[d+6]=h.elements[5],f[d+7]=0,f[d+8]=h.elements[6],f[d+9]=h.elements[7],f[d+10]=h.elements[8],f[d+11]=0):ArrayBuffer.isView(h)?f.set(h.subarray(0,f.length-d),d):h.toArray(f,d)}function l(h,f,d){if(f[d]===void 0)return typeof h=="number"||typeof h=="boolean"?f[d]=h:ArrayBuffer.isView(h)?f[d]=h.slice():f[d]=h.clone(),!0;{let p=f[d];if(typeof h=="number"||typeof h=="boolean"){if(p!==h)return f[d]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(p.equals(h)===!1)return p.copy(h),!0}}return!1}function c(h,f){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=16,d.storage=48):h.isMatrix4?(d.boundary=16,d.storage=64):h.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(d.boundary=16,d.storage=h.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",h),f===!0&&(d.boundary=16,d.storage=16*Math.ceil(d.storage/16)),d}function u(h){let f=h.target;f.removeEventListener("dispose",u),i.deleteBuffer(r[f.id]),delete r[f.id],delete a[f.id]}return{bind:function(h,f){let d=f.program;n.uniformBlockBinding(h,d,r[h.id])},update:function(h,f){let d=r[h.id];d===void 0&&((function(g){let m=g.uniforms,_=0,b=16;for(let x=0,M=m.length;x<M;x++){let S=Array.isArray(m[x])?m[x]:[m[x]];for(let C=0,P=S.length;C<P;C++){let R=S[C],H=Array.isArray(R.value)?R.value:[R.value],O=Array.isArray(m[x])||Array.isArray(R.value),U=_;for(let X=0,q=H.length;X<q;X++){let k=c(H[X],O),W=_%b,se=W%k.boundary,ue=W+se;_+=se,ue!==0&&b-ue<k.storage&&(_+=b-ue),X===0&&(U=_),_+=k.storage}let j=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new j((_-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let y=_%b;y>0&&(_+=b-y),g.__size=_,g.__cache={}})(h),d=(function(g){let m=i.createBuffer(),_=g.__size,b=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(h),r[h.id]=d,h.addEventListener("dispose",u));let p=f.program;n.updateUBOMapping(h,p);let v=e.render.frame;a[h.id]!==v&&((function(g){let m=r[g.id],_=g.uniforms,b=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let y=0,x=_.length;y<x;y++){let M=_[y];if(Array.isArray(M))for(let S=0,C=M.length;S<C;S++)s(M[S],y,S,b);else s(M,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=v)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}l0.set(-1,0,0,0,1,0,0,0,1);var GS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function HS(){return $i===null&&($i=new ls(GS,16,16,wa,Ji),$i.name="DFG_LUT",$i.minFilter=_n,$i.magFilter=_n,$i.wrapS=ws,$i.wrapT=ws,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var ru=class{constructor(e={}){let{canvas:t=Mg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ai}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let v=d,g=new Set([Qh,Zh,$h]),m=new Set([Ai,Kr,Jo,Ta,Yh,Jh]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},x=null,M=null,S=[],C=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,H=!1,O=null,U=null,j=null,X=null;this._outputColorSpace=kn;let q=0,k=0,W=null,se=-1,ue=null,Me=new yt,J=new yt,le=null,fe=new Pe(0),de=0,ye=t.width,me=t.height,Ae=1,Le=null,De=null,ee=new yt(0,0,ye,me),pe=new yt(0,0,ye,me),I=!1,Q=new yr,w=new yo,E=!1,L=!1,z=new Oe,B=new T,K=new yt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function ne(){return W===null?Ae:1}let ge,ve,oe,Xe,Se,Ee,ft,it,be,Be,Ye,Lt,xt,rt,Qe,Te,et,Je,Yt,qt,G,Y,he,D=n;function Fe(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",At,!1),t.addEventListener("webglcontextcreationerror",Bt,!1),D===null){let V="webgl2";if(D=Fe(V,A),D===null)throw Fe(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(A){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",Bt,!1),je("WebGLRenderer: "+A.message),A}function Ve(){ge=new eM(D),ge.init(),G=new OS(D,ge),ve=new q1(D,ge,e,G),oe=new DS(D,ge),ve.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),U=D.createFramebuffer(),j=D.createFramebuffer(),X=D.createFramebuffer(),Xe=new iM(D),Se=new bS,Ee=new NS(D,ge,oe,Se,ve,G,Xe),ft=new Q1(R),it=new lx(D),Y=new j1(D,it),be=new tM(D,it,Xe,Y),Be=new aM(D,be,it,Y,Xe),Je=new rM(D,ve,Ee),Qe=new X1(Se),Ye=new _S(R,ft,ge,ve,Y,Qe),Lt=new kS(R,Se),xt=new yS,rt=new AS(ge),et=new V1(R,ft,oe,Be,p,l),Te=new IS(R,Be,ve),he=new zS(D,Xe,ve,oe),Yt=new W1(D,ge,Xe),qt=new nM(D,ge,Xe),Xe.programs=Ye.programs,R.capabilities=ve,R.extensions=ge,R.properties=Se,R.renderLists=xt,R.shadowMap=Te,R.state=oe,R.info=Xe}v!==Ai&&(P=new oM(v,t.width,t.height,o,r,a));let ot=new op(R,D);function vt(A){A.preventDefault(),fo("WebGLRenderer: Context Lost."),H=!0}function At(){fo("WebGLRenderer: Context Restored."),H=!1;let A=Xe.autoReset,V=Te.enabled,$=Te.autoUpdate,ie=Te.needsUpdate,Z=Te.type;Ve(),Xe.autoReset=A,Te.enabled=V,Te.autoUpdate=$,Te.needsUpdate=ie,Te.type=Z}function Bt(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fn(A){let V=A.target;V.removeEventListener("dispose",fn),(function($){(function(ie){let Z=Se.get(ie).programs;Z!==void 0&&(Z.forEach(function(_e){Ye.releaseProgram(_e)}),ie.isShaderMaterial&&Ye.releaseShaderCache(ie))})($),Se.remove($)})(V)}function Sn(A,V,$,ie){O!==null&&A.isNodeMaterial&&O.setObject(ie,A),E===!0&&Qe.setState(A,$,!1),A.transparent===!0&&A.side===en&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,On(A,V,ie),A.side=Ki,A.needsUpdate=!0,On(A,V,ie),A.side=en):On(A,V,ie)}this.xr=ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){A!==void 0&&(Ae=A,this.setSize(ye,me,!1))},this.getSize=function(A){return A.set(ye,me)},this.setSize=function(A,V,$=!0){ot.isPresenting?Ne("WebGLRenderer: Can't change size while VR device is presenting."):(ye=A,me=V,t.width=Math.floor(A*Ae),t.height=Math.floor(V*Ae),$===!0&&(t.style.width=A+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,V))},this.getDrawingBufferSize=function(A){return A.set(ye*Ae,me*Ae).floor()},this.setDrawingBufferSize=function(A,V,$){ye=A,me=V,Ae=$,t.width=Math.floor(A*$),t.height=Math.floor(V*$),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(v!==Ai){if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])}else je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(Me)},this.getViewport=function(A){return A.copy(ee)},this.setViewport=function(A,V,$,ie){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,V,$,ie),oe.viewport(Me.copy(ee).multiplyScalar(ne()).round())},this.getScissor=function(A){return A.copy(pe)},this.setScissor=function(A,V,$,ie){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,V,$,ie),oe.scissor(J.copy(pe).multiplyScalar(ne()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(A){oe.setScissorTest(I=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){De=A},this.getClearColor=function(A){return A.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,$=!0){let ie=0;if(A){let Z=!1;if(W!==null){let _e=W.texture.format;Z=g.has(_e)}if(Z){let _e=W.texture.type,we=m.has(_e),Re=et.getClearColor(),Ce=et.getClearAlpha(),ke=Re.r,dt=Re.g,mt=Re.b;we?(_[0]=ke,_[1]=dt,_[2]=mt,_[3]=Ce,D.clearBufferuiv(D.COLOR,0,_)):(b[0]=ke,b[1]=dt,b[2]=mt,b[3]=Ce,D.clearBufferiv(D.COLOR,0,b))}else ie|=D.COLOR_BUFFER_BIT}V&&(ie|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(ie|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&D.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",At,!1),t.removeEventListener("webglcontextcreationerror",Bt,!1),et.dispose(),xt.dispose(),rt.dispose(),Ee.dispose(),Se.dispose(),ft.dispose(),Be.dispose(),be.dispose(),Y.dispose(),he.dispose(),Ye.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",or),ot.removeEventListener("sessionend",ei),Nn.stop()},this.renderBufferDirect=function(A,V,$,ie,Z,_e){V===null&&(V=te);let we=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Re=(function(ut,Ot,mn,qe,Ke){Ot.isScene!==!0&&(Ot=te),Ee.resetTextureUnits();let _i=Ot.fog,ku=qe.isMeshStandardMaterial||qe.isMeshLambertMaterial||qe.isMeshPhongMaterial?Ot.environment:null,Ys=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:at.workingColorSpace,Js=qe.isMeshStandardMaterial||qe.isMeshLambertMaterial&&!qe.envMap||qe.isMeshPhongMaterial&&!qe.envMap,zi=ft.get(qe.envMap||ku,Js),Ba=qe.vertexColors===!0&&!!mn.attributes.color&&mn.attributes.color.itemSize===4,lr=!!mn.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),zu=!!mn.morphAttributes.position,ka=!!mn.morphAttributes.normal,A_=!!mn.morphAttributes.color,Gu=Yi;qe.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(Gu=R.toneMapping));let Bf=mn.morphAttributes.position||mn.morphAttributes.normal||mn.morphAttributes.color,R_=Bf!==void 0?Bf.length:0,Ze=Se.get(qe),cr=M.state.lights;if(E===!0&&(L===!0||ut!==ue)){let Pt=ut===ue&&qe.id===se;Qe.setState(qe,ut,Pt)}let bi=!1,Hu=!1;qe.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==cr.state.version||Ke.isBatchedMesh&&Ze.batching===!1?bi=!0:Ke.isBatchedMesh||Ze.batching!==!0?Ke.isBatchedMesh&&Ze.batchingColor===!0&&Ke._colorsTexture===null||Ke.isBatchedMesh&&Ze.batchingColor===!1&&Ke._colorsTexture!==null||Ke.isInstancedMesh&&Ze.instancing===!1?bi=!0:Ke.isInstancedMesh||Ze.instancing!==!0?Ke.isSkinnedMesh&&Ze.skinning===!1?bi=!0:Ke.isSkinnedMesh||Ze.skinning!==!0?Ke.isInstancedMesh&&Ze.instancingColor===!0&&Ke.instanceColor===null||Ke.isInstancedMesh&&Ze.instancingColor===!1&&Ke.instanceColor!==null||Ke.isInstancedMesh&&Ze.instancingMorph===!0&&Ke.morphTexture===null||Ke.isInstancedMesh&&Ze.instancingMorph===!1&&Ke.morphTexture!==null||Ze.envMap!==zi||qe.fog===!0&&Ze.fog!==_i?bi=!0:Ze.numClippingPlanes===void 0||Ze.numClippingPlanes===Qe.numPlanes&&Ze.numIntersection===Qe.numIntersection?Ze.vertexAlphas!==Ba||Ze.vertexTangents!==lr||Ze.morphTargets!==zu||Ze.morphNormals!==ka||Ze.morphColors!==A_||Ze.morphTargetsCount!==R_||Ze.numLightProbeGrids!==vi(M.state.lightProbeGridArray)?bi=!0:Ze.outputColorSpace===Ys&&Ze.toneMapping===Gu||(Hu=!0):bi=!0:bi=!0:bi=!0:bi=!0:(bi=!0,Ze.__version=qe.version);let Or=Ze.currentProgram;bi!==!0&&Hu!==!0||(Or=Hu===!0?(function(Pt,ii,xi,Zs,zf){let la=Se.get(Pt),Gf=la.currentProgram.id+","+Zs+","+zf,Qs=la.programVariants.get(Gf);return Qs===void 0?(Qs=On(Pt,ii,xi),la.programVariants.set(Gf,Qs)):(la.currentProgram=Qs,la.uniformsList=null,la.outputColorSpace=Zs,la.toneMapping=zf),Qs})(qe,Ot,Ke,Ys,Gu):On(qe,Ot,Ke),O&&qe.isNodeMaterial&&O.onUpdateProgram(qe,Or,Ze));let kf=!1,$s=!1,Vu=!1,Ft=Or.getUniforms(),ti=Ze.uniforms;if(oe.useProgram(Or.program)&&(kf=!0,$s=!0,Vu=!0),qe.id!==se&&(se=qe.id,$s=!0),kf||ue!==ut){oe.buffers.depth.getReversed()&&ut.reversedDepth!==!0&&(ut._reversedDepth=!0,ut.updateProjectionMatrix()),Ft.setValue(D,"projectionMatrix",ut.projectionMatrix),Ft.setValue(D,"viewMatrix",ut.matrixWorldInverse);let Pt=Ft.map.cameraPosition;Pt!==void 0&&Pt.setValue(D,B.setFromMatrixPosition(ut.matrixWorld)),ve.logarithmicDepthBuffer&&Ft.setValue(D,"logDepthBufFC",2/(Math.log(ut.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&Ft.setValue(D,"isOrthographic",ut.isOrthographicCamera===!0),ue!==ut&&(ue=ut,$s=!0,Vu=!0)}if(Ze.needsLights&&(cr.state.sunShadowMap.length>0&&Ft.setValue(D,"sunShadowMap",cr.state.sunShadowMap,Ee),cr.state.directionalShadowMap.length>0&&Ft.setValue(D,"directionalShadowMap",cr.state.directionalShadowMap,Ee),cr.state.spotShadowMap.length>0&&Ft.setValue(D,"spotShadowMap",cr.state.spotShadowMap,Ee),cr.state.pointShadowMap.length>0&&Ft.setValue(D,"pointShadowMap",cr.state.pointShadowMap,Ee)),Ke.isSkinnedMesh){Ft.setOptional(D,Ke,"bindMatrix"),Ft.setOptional(D,Ke,"bindMatrixInverse");let Pt=Ke.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),Ft.setValue(D,"boneTexture",Pt.boneTexture,Ee))}Ke.isBatchedMesh&&(Ft.setOptional(D,Ke,"batchingTexture"),Ft.setValue(D,"batchingTexture",Ke._matricesTexture,Ee),Ft.setOptional(D,Ke,"batchingIdTexture"),Ft.setValue(D,"batchingIdTexture",Ke._indirectTexture,Ee),Ft.setOptional(D,Ke,"batchingColorTexture"),Ke._colorsTexture!==null&&Ft.setValue(D,"batchingColorTexture",Ke._colorsTexture,Ee));let ju=mn.morphAttributes;if(ju.position===void 0&&ju.normal===void 0&&ju.color===void 0||Je.update(Ke,mn,Or),($s||Ze.receiveShadow!==Ke.receiveShadow)&&(Ze.receiveShadow=Ke.receiveShadow,Ft.setValue(D,"receiveShadow",Ke.receiveShadow)),(qe.isMeshStandardMaterial||qe.isMeshLambertMaterial||qe.isMeshPhongMaterial)&&qe.envMap===null&&Ot.environment!==null&&(ti.envMapIntensity.value=Ot.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=HS()),$s){if(Ft.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ze.needsLights&&(jn=Vu,(ni=ti).ambientLightColor.needsUpdate=jn,ni.lightProbe.needsUpdate=jn,ni.sunLights.needsUpdate=jn,ni.sunLightShadows.needsUpdate=jn,ni.directionalLights.needsUpdate=jn,ni.directionalLightShadows.needsUpdate=jn,ni.pointLights.needsUpdate=jn,ni.pointLightShadows.needsUpdate=jn,ni.spotLights.needsUpdate=jn,ni.spotLightShadows.needsUpdate=jn,ni.rectAreaLights.needsUpdate=jn,ni.hemisphereLights.needsUpdate=jn),_i&&qe.fog===!0&&Lt.refreshFogUniforms(ti,_i),Lt.refreshMaterialUniforms(ti,qe,Ae,me,M.state.transmissionRenderTarget[ut.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Pt=y,ii=0;for(let xi of M.state.lightProbeGridArray)xi.texture!==null&&(Pt.textures[ii]=xi.texture,Pt.min[ii]=xi.boundingBox.min,Pt.max[ii]=xi.boundingBox.max,Pt.resolution[ii]=xi.resolution,ii++);for(let xi in Pt)Pt[xi].length=ii;ti.probesSH.value=Pt.textures,ti.probesMin.value=Pt.min,ti.probesMax.value=Pt.max,ti.probesResolution.value=Pt.resolution}Ps.upload(D,Xs(Ze),ti,Ee)}var ni,jn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(Ps.upload(D,Xs(Ze),ti,Ee),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&Ft.setValue(D,"center",Ke.center),Ft.setValue(D,"modelViewMatrix",Ke.modelViewMatrix),Ft.setValue(D,"normalMatrix",Ke.normalMatrix),Ft.setValue(D,"modelMatrix",Ke.matrixWorld),qe.uniformsGroups!==void 0){let Pt=qe.uniformsGroups;for(let ii=0,xi=Pt.length;ii<xi;ii++){let Zs=Pt[ii];he.update(Zs,Or),he.bind(Zs,Or)}}return Or})(A,V,$,ie,Z);oe.setMaterial(ie,we);let Ce=$.index,ke=1;if(ie.wireframe===!0){if(Ce=be.getWireframeAttribute($),Ce===void 0)return;ke=2}let dt=$.drawRange,mt=$.attributes.position,Ie=dt.start*ke,ct=(dt.start+dt.count)*ke;_e!==null&&(Ie=Math.max(Ie,_e.start*ke),ct=Math.min(ct,(_e.start+_e.count)*ke)),Ce!==null?(Ie=Math.max(Ie,0),ct=Math.min(ct,Ce.count)):mt!=null&&(Ie=Math.max(Ie,0),ct=Math.min(ct,mt.count));let on=ct-Ie;if(on<0||on===1/0)return;let kt;Y.setup(Z,ie,Re,$,Ce);let zt=Yt;if(Ce!==null&&(kt=it.get(Ce),zt=qt,zt.setIndex(kt)),Z.isMesh)ie.wireframe===!0?(oe.setLineWidth(ie.wireframeLinewidth*ne()),zt.setMode(D.LINES)):zt.setMode(D.TRIANGLES);else if(Z.isLine){let ut=ie.linewidth;ut===void 0&&(ut=1),oe.setLineWidth(ut*ne()),Z.isLineSegments?zt.setMode(D.LINES):Z.isLineLoop?zt.setMode(D.LINE_LOOP):zt.setMode(D.LINE_STRIP)}else Z.isPoints?zt.setMode(D.POINTS):Z.isSprite&&zt.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))zt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ut=Z._multiDrawStarts,Ot=Z._multiDrawCounts,mn=Z._multiDrawCount,qe=Ce?it.get(Ce).bytesPerElement:1,Ke=Se.get(ie).currentProgram.getUniforms();for(let _i=0;_i<mn;_i++)Ke.setValue(D,"_gl_DrawID",_i),zt.render(ut[_i]/qe,Ot[_i])}else if(Z.isInstancedMesh)zt.renderInstances(Ie,on,Z.count);else if($.isInstancedBufferGeometry){let ut=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,ut);zt.renderInstances(Ie,on,Ot)}else zt.render(Ie,on)},this.compile=function(A,V,$=null){$===null&&($=A),O!==null&&O.renderStart(A,V,$),M=rt.get($),M.init(V),C.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),A!==$&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),L=this.localClippingEnabled,E=Qe.init(this.clippingPlanes,L),E===!0&&Qe.setGlobalState(this.clippingPlanes,V),O!==null&&Te.render(M.state.shadowsArray,$,V);let ie=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _e=Z.material;if(_e)if(Array.isArray(_e))for(let we=0;we<_e.length;we++){let Re=_e[we];Sn(Re,$,V,Z),ie.add(Re)}else Sn(_e,$,V,Z),ie.add(_e)}),M=C.pop(),O!==null&&O.renderEnd(),ie},this.compileAsync=function(A,V,$=null){let ie=this.compile(A,V,$);return new Promise(Z=>{function _e(){ie.forEach(function(we){let Re=Se.get(we).currentProgram;(Re===void 0||Re.isReady())&&ie.delete(we)}),ie.size!==0?setTimeout(_e,10):Z(A)}ge.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Fa=null;function or(){Nn.stop()}function ei(){Nn.start()}let Nn=new e0;function Ua(A,V,$,ie){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let _e=V.isArrayCamera?w:Q;if(!A.frustumCulled||A.intersectsFrustum(_e)){ie&&K.setFromMatrixPosition(A.matrixWorld).applyMatrix4(z);let we=Be.update(A),Re=A.material;Re.visible&&x.push(A,we,Re,$,K.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let _e=V.isArrayCamera?w:Q;if(!A.frustumCulled||A.intersectsFrustum(_e)){let we=Be.update(A),Re=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),K.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),K.copy(we.boundingSphere.center)),K.applyMatrix4(A.matrixWorld).applyMatrix4(z)),Array.isArray(Re)){let Ce=we.groups;for(let ke=0,dt=Ce.length;ke<dt;ke++){let mt=Ce[ke],Ie=Re[mt.materialIndex];Ie&&Ie.visible&&x.push(A,we,Ie,$,K.z,mt,V)}}else Re.visible&&x.push(A,we,Re,$,K.z,null,V)}}}let Z=A.children;for(let _e=0,we=Z.length;_e<we;_e++)Ua(Z[_e],V,$,ie)}function ki(A,V,$,ie){let{opaque:Z,transmissive:_e,transparent:we}=A;M.setupLightsView($),E===!0&&Qe.setGlobalState(R.clippingPlanes,$),ie&&oe.viewport(Me.copy(ie)),Z.length>0&&mi(Z,V,$),_e.length>0&&mi(_e,V,$),we.length>0&&mi(we,V,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function fi(A,V,$,ie){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let mt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new Xn(1,1,{generateMipmaps:!0,type:mt?Ji:Ai,minFilter:wi,samples:Math.max(4,ve.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Z=M.state.transmissionRenderTarget[ie.id],_e=ie.viewport||Me;Z.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let we=R.getRenderTarget(),Re=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(Z),R.getClearColor(fe),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),N&&et.render($);let ke=R.toneMapping;R.toneMapping=Yi;let dt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),E===!0&&Qe.setGlobalState(R.clippingPlanes,ie),mi(A,$,ie),Ee.updateMultisampleRenderTarget(Z),Ee.updateRenderTargetMipmap(Z),ge.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Ie=0,ct=V.length;Ie<ct;Ie++){let on=V[Ie],{object:kt,geometry:zt,material:ut,group:Ot}=on;if(ut.side===en&&kt.layers.test(ie.layers)){let mn=ut.side;ut.side=Qt,ut.needsUpdate=!0,gi(kt,$,ie,zt,ut,Ot),ut.side=mn,ut.needsUpdate=!0,mt=!0}}mt===!0&&(Ee.updateMultisampleRenderTarget(Z),Ee.updateRenderTargetMipmap(Z))}R.setRenderTarget(we,Re,Ce),R.setClearColor(fe,de),dt!==void 0&&(ie.viewport=dt),R.toneMapping=ke}function mi(A,V,$){let ie=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,_e=A.length;Z<_e;Z++){let we=A[Z],{object:Re,geometry:Ce,group:ke}=we,dt=we.material;dt.allowOverride===!0&&ie!==null&&(dt=ie),Re.layers.test($.layers)&&gi(Re,V,$,Ce,dt,ke)}}function gi(A,V,$,ie,Z,_e){O!==null&&Z.isNodeMaterial&&O.setObject(A,Z),A.onBeforeRender(R,V,$,ie,Z,_e),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,V,$,ie,A,_e),Z.transparent===!0&&Z.side===en&&Z.forceSinglePass===!1?(Z.side=Qt,Z.needsUpdate=!0,R.renderBufferDirect($,V,ie,Z,A,_e),Z.side=Ki,Z.needsUpdate=!0,R.renderBufferDirect($,V,ie,Z,A,_e),Z.side=en):R.renderBufferDirect($,V,ie,Z,A,_e),A.onAfterRender(R,V,$,ie,Z,_e)}function vi(A){let V=0;for(let $ of A)$.texture!==null&&V++;return V}function On(A,V,$){V.isScene!==!0&&(V=te);let ie=Se.get(A),Z=M.state.lights,_e=M.state.shadowsArray,we=Z.state.version,Re=Ye.getParameters(A,Z.state,_e,V,$,M.state.lightProbeGridArray),Ce=Ye.getProgramCacheKey(Re),ke=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,ie.fog=V.fog;let dt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=ft.get(A.envMap||ie.environment,dt),ie.envMapRotation=ie.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",fn),ke=new Map,ie.programs=ke,ie.programVariants=new Map);let mt=ke.get(Ce);if(mt!==void 0){if(ie.currentProgram===mt&&ie.lightsStateVersion===we)return Ks(A,Re),mt}else Re.uniforms=Ye.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,$,Re),A.onBeforeCompile(Re,R),mt=Ye.acquireProgram(Re,Ce),ke.set(Ce,mt),ie.uniforms=Re.uniforms;let Ie=ie.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ie.clippingPlanes=Qe.uniform),Ks(A,Re),ie.needsLights=(function(ct){return ct.isMeshLambertMaterial||ct.isMeshToonMaterial||ct.isMeshPhongMaterial||ct.isMeshStandardMaterial||ct.isShadowMaterial||ct.isShaderMaterial&&ct.lights===!0})(A),ie.lightsStateVersion=we,ie.needsLights&&(Ie.ambientLightColor.value=Z.state.ambient,Ie.lightProbe.value=Z.state.probe,Ie.sunLights.value=Z.state.sun,Ie.sunLightShadows.value=Z.state.sunShadow,Ie.directionalLights.value=Z.state.directional,Ie.directionalLightShadows.value=Z.state.directionalShadow,Ie.spotLights.value=Z.state.spot,Ie.spotLightShadows.value=Z.state.spotShadow,Ie.rectAreaLights.value=Z.state.rectArea,Ie.ltc_1.value=Z.state.rectAreaLTC1,Ie.ltc_2.value=Z.state.rectAreaLTC2,Ie.pointLights.value=Z.state.point,Ie.pointLightShadows.value=Z.state.pointShadow,Ie.hemisphereLights.value=Z.state.hemi,Ie.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ie.sunShadowCascade.value=Z.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Z.state.spotLightMatrix,Ie.spotLightMap.value=Z.state.spotLightMap,Ie.pointShadowMatrix.value=Z.state.pointShadowMatrix),ie.numLightProbeGrids=vi(M.state.lightProbeGridArray),ie.currentProgram=mt,ie.uniformsList=null,mt}function Xs(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Ks(A,V){let $=Se.get(A);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Ll(A){let V=Se.get(A);return V.__readFormat===A.format&&V.__readType===A.type||(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ve.textureFormatReadable(A.format),V.__typeReadable=ve.textureTypeReadable(A.type)),V}Nn.setAnimationLoop(function(A){Fa&&Fa(A)}),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(A){Fa=A,ot.setAnimationLoop(A),A===null?Nn.stop():Nn.start()},ot.addEventListener("sessionstart",or),ot.addEventListener("sessionend",ei),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0)return void je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(H===!0)return;O!==null&&O.renderStart(A,V);let $=ot.enabled===!0&&ot.isPresenting===!0,ie=P!==null&&(W===null||$)&&P.begin(R,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ot.enabled!==!0||ot.isPresenting!==!0||P!==null&&P.isCompositing()!==!1||(ot.cameraAutoUpdate===!0&&ot.updateCamera(V),V=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,V,W),M=rt.get(A,C.length),M.init(V),M.state.textureUnits=Ee.getTextureUnits(),C.push(M),z.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?w.setFromArrayCamera(V):Q.setFromProjectionMatrix(z,Bd,V.reversedDepth),L=this.localClippingEnabled,E=Qe.init(this.clippingPlanes,L),x=xt.get(A,S.length),x.init(),S.push(x),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&Ua(_e,V,-1/0,R.sortObjects)}Ua(A,V,0,R.sortObjects),x.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&x.sort(Le,De),N=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,N&&et.addToRenderList(x,A),this.info.autoReset===!0&&this.info.reset(),E===!0&&Qe.beginShadows();let Z=M.state.shadowsArray;if(Te.render(Z,A,V),E===!0&&Qe.endShadows(),(ie&&P.hasRenderPass())===!1){let _e=x.opaque,we=x.transmissive;if(M.setupLights(),V.isArrayCamera){let Re=V.cameras;if(we.length>0)for(let Ce=0,ke=Re.length;Ce<ke;Ce++)fi(_e,we,A,Re[Ce]);N&&et.render(A);for(let Ce=0,ke=Re.length;Ce<ke;Ce++){let dt=Re[Ce];ki(x,A,dt,dt.viewport)}}else we.length>0&&fi(_e,we,A,V),N&&et.render(A),ki(x,A,V)}W!==null&&k===0&&(Ee.updateMultisampleRenderTarget(W),Ee.updateRenderTargetMipmap(W)),ie&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,V),Y.resetDefaultState(),se=-1,ue=null,C.pop(),C.length>0?(M=C[C.length-1],Ee.setTextureUnits(M.state.textureUnits),E===!0&&Qe.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),x=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,V,$){let ie=Se.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=V,Se.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:$,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let $=Se.get(A);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,$=0){W=A,q=V,k=$;let ie=null,Z=!1,_e=!1;if(A){let we=Se.get(A);if(we.__useDefaultFramebuffer!==void 0)return oe.bindFramebuffer(D.FRAMEBUFFER,we.__webglFramebuffer),Me.copy(A.viewport),J.copy(A.scissor),le=A.scissorTest,oe.viewport(Me),oe.scissor(J),oe.setScissorTest(le),void(se=-1);if(we.__webglFramebuffer===void 0)Ee.setupRenderTarget(A);else if(we.__hasExternalTextures)Ee.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(we.__boundDepthTexture!==ke){if(ke!==null&&Se.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(A)}}let Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(_e=!0);let Ce=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ie=Array.isArray(Ce[V])?Ce[V][$]:Ce[V],Z=!0):ie=A.samples>0&&Ee.useMultisampledRTT(A)===!1?Se.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[$]:Ce,Me.copy(A.viewport),J.copy(A.scissor),le=A.scissorTest}else Me.copy(ee).multiplyScalar(Ae).floor(),J.copy(pe).multiplyScalar(Ae).floor(),le=I;if($!==0&&(ie=U),oe.bindFramebuffer(D.FRAMEBUFFER,ie)&&oe.drawBuffers(A,ie),oe.viewport(Me),oe.scissor(J),oe.setScissorTest(le),Z){let we=Se.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,$)}else if(_e){let we=V;for(let Re=0;Re<A.textures.length;Re++){let Ce=Se.get(A.textures[Re]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Re,Ce.__webglTexture,$,we)}}else if(A!==null&&$!==0){let we=Se.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,$)}se=-1},this.readRenderTargetPixels=function(A,V,$,ie,Z,_e,we,Re=0){if(!A||!A.isWebGLRenderTarget)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){oe.bindFramebuffer(D.FRAMEBUFFER,Ce);try{let ke=A.textures[Re],dt=ke.format,mt=ke.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re);let Ie=Ll(ke);if(Ie.__formatReadable===!1)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=A.width-ie&&$>=0&&$<=A.height-Z&&D.readPixels(V,$,ie,Z,G.convert(dt),G.convert(mt),_e)}finally{let ke=W!==null?Se.get(W).__webglFramebuffer:null;oe.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,V,$,ie,Z,_e,we,Re=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){if(V>=0&&V<=A.width-ie&&$>=0&&$<=A.height-Z){oe.bindFramebuffer(D.FRAMEBUFFER,Ce);let ke=A.textures[Re],dt=ke.format,mt=ke.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re);let Ie=Ll(ke);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(V,$,ie,Z,G.convert(dt),G.convert(mt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let on=W!==null?Se.get(W).__webglFramebuffer:null;oe.bindFramebuffer(D.FRAMEBUFFER,on);let kt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Eg(D,kt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ct),D.deleteSync(kt),_e}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,$=0){let ie=Math.pow(2,-$),Z=Math.floor(A.image.width*ie),_e=Math.floor(A.image.height*ie),we=V!==null?V.x:0,Re=V!==null?V.y:0;Ee.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,we,Re,Z,_e),oe.unbindTexture()},this.copyTextureToTexture=function(A,V,$=null,ie=null,Z=0,_e=0){let we,Re,Ce,ke,dt,mt,Ie,ct,on,kt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if($!==null)we=$.max.x-$.min.x,Re=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,dt=$.min.y,mt=$.isBox3?$.min.z:0;else{let zi=Math.pow(2,-Z);we=Math.floor(kt.width*zi),Re=Math.floor(kt.height*zi),Ce=A.isDataArrayTexture?kt.depth:A.isData3DTexture?Math.floor(kt.depth*zi):1,ke=0,dt=0,mt=0}ie!==null?(Ie=ie.x,ct=ie.y,on=ie.z):(Ie=0,ct=0,on=0);let zt=G.convert(V.format),ut=G.convert(V.type),Ot;V.isData3DTexture?(Ee.setTexture3D(V,0),Ot=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ee.setTexture2DArray(V,0),Ot=D.TEXTURE_2D_ARRAY):(Ee.setTexture2D(V,0),Ot=D.TEXTURE_2D),oe.activeTexture(D.TEXTURE0),oe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),oe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),oe.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let mn=oe.getParameter(D.UNPACK_ROW_LENGTH),qe=oe.getParameter(D.UNPACK_IMAGE_HEIGHT),Ke=oe.getParameter(D.UNPACK_SKIP_PIXELS),_i=oe.getParameter(D.UNPACK_SKIP_ROWS),ku=oe.getParameter(D.UNPACK_SKIP_IMAGES);oe.pixelStorei(D.UNPACK_ROW_LENGTH,kt.width),oe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt.height),oe.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),oe.pixelStorei(D.UNPACK_SKIP_ROWS,dt),oe.pixelStorei(D.UNPACK_SKIP_IMAGES,mt);let Ys=A.isDataArrayTexture||A.isData3DTexture,Js=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let zi=Se.get(A),Ba=Se.get(V),lr=Se.get(zi.__renderTarget),zu=Se.get(Ba.__renderTarget);oe.bindFramebuffer(D.READ_FRAMEBUFFER,lr.__webglFramebuffer),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,zu.__webglFramebuffer);for(let ka=0;ka<Ce;ka++)Ys&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,Z,mt+ka),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(V).__webglTexture,_e,on+ka)),D.blitFramebuffer(ke,dt,ke+we,dt+Re,Ie,ct,Ie+we,ct+Re,D.DEPTH_BUFFER_BIT,D.NEAREST);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Se.has(A)){let zi=Se.get(A),Ba=Se.get(V);oe.bindFramebuffer(D.READ_FRAMEBUFFER,j),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,X);for(let lr=0;lr<Ce;lr++)Ys?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zi.__webglTexture,Z,mt+lr):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,zi.__webglTexture,Z),Js?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ba.__webglTexture,_e,on+lr):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ba.__webglTexture,_e),Z!==0?D.blitFramebuffer(ke,dt,ke+we,dt+Re,Ie,ct,Ie+we,ct+Re,D.COLOR_BUFFER_BIT,D.NEAREST):Js?D.copyTexSubImage3D(Ot,_e,Ie,ct,on+lr,ke,dt,we,Re):D.copyTexSubImage2D(Ot,_e,Ie,ct,ke,dt,we,Re);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Js?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ot,_e,Ie,ct,on,we,Re,Ce,zt,ut,kt.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Ot,_e,Ie,ct,on,we,Re,Ce,zt,kt.data):D.texSubImage3D(Ot,_e,Ie,ct,on,we,Re,Ce,zt,ut,kt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_e,Ie,ct,we,Re,zt,ut,kt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_e,Ie,ct,kt.width,kt.height,zt,kt.data):D.texSubImage2D(D.TEXTURE_2D,_e,Ie,ct,we,Re,zt,ut,kt);oe.pixelStorei(D.UNPACK_ROW_LENGTH,mn),oe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qe),oe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ke),oe.pixelStorei(D.UNPACK_SKIP_ROWS,_i),oe.pixelStorei(D.UNPACK_SKIP_IMAGES,ku),_e===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&D.generateMipmap(Ot),oe.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&Ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ee.setTextureCube(A,0):A.isData3DTexture?Ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ee.setTexture2DArray(A,0):Ee.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){q=0,k=0,W=null,oe.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function lp(i,e){if(e===Ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Cs||e===$o){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Cs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function c0(i){let e=new Map,t=new Map,n=i.clone();return u0(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function u0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)u0(i.children[n],e.children[n],t)}var ou=class extends Xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new lu(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lu(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cp(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Tr.extractUrlBase(e);s=Tr.resolveURL(c,this.path)}else s=Tr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new vs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===m0){try{s[st.KHR_BINARY_GLTF]=new Pp(e)}catch(h){r&&r(h);return}a=JSON.parse(s[st.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Up(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],f=a.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:s[h]=new pp;break;case st.KHR_DRACO_MESH_COMPRESSION:s[h]=new Lp(a,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:s[h]=new Ip;break;case st.KHR_MESH_QUANTIZATION:s[h]=new Dp;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function VS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Vt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dp=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Pe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],zn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ho(u),c.distance=h;break;case"spot":c=new Go(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},pp=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,n){let r=[];e.color=new Pe(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],zn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,kn))}return Promise.all(r)}},fp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(a,a)}return Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(a[0],a[1],a[2],zn),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(a[0],a[1],a[2],zn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kn)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Tp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Ap=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},Rp=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},lu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Cp=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let v=new Oe,g=new T,m=new Et,_=new T(1,1,1),b=new ma(p.geometry,p.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&_.fromBufferAttribute(l.SCALE,x),b.setMatrixAt(x,v.compose(g,m,_));let y=null;for(let x in l)if(x==="_COLOR_0"){let M=l[x];b.instanceColor=new xr(M.array,M.itemSize,M.normalized)}else if(x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"){if(y===null){let S=b.geometry;y=new _t,y.name=S.name;for(let C in S.attributes)y.setAttribute(C,S.attributes[C]);for(let C in S.morphAttributes)y.morphAttributes[C]=S.morphAttributes[C];S.index!==null&&y.setIndex(S.index),y.morphTargetsRelative=S.morphTargetsRelative;for(let C of S.groups)y.addGroup(C.start,C.count,C.materialIndex);S.boundingBox!==null&&(y.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(y.boundingSphere=S.boundingSphere.clone()),y.drawRange.start=S.drawRange.start,y.drawRange.count=S.drawRange.count,y.userData=Object.assign({},S.userData),b.geometry=y}let M=l[x];y.setAttribute(x,new xr(M.array,M.itemSize,M.normalized))}Ht.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},m0="glTF",nl=12,h0={JSON:1313821514,BIN:5130562},Pp=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,nl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==m0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-nl,a=new DataView(e,nl),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===h0.JSON){let c=new Uint8Array(e,nl+s,o);this.content=n.decode(c)}else if(l===h0.BIN){let c=nl+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let u in s){let h=Op[u]||u.toLowerCase();o[h]=s[u]}for(let u in e.attributes){let h=Op[u]||u.toLowerCase();if(s[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Ds[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let p in d.attributes){let v=d.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}h(d)},o,c,zn,f)})})}},Ip=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Dp=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},cu=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,v=p-c,g=-2*d+3*f,m=d-f,_=1-g,b=m-f+h;for(let y=0;y!==o;y++){let x=s[v+y+o],M=s[v+y+l]*u,S=s[p+y+o],C=s[p+y]*u;a[y]=_*x+b*M+g*S+m*C}return a}},jS=new Et,Np=class extends cu{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return jS.fromArray(a).normalize().toArray(a),a}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},d0={9728:Ti,9729:_n,9984:qc,9985:As,9986:Ea,9987:wi},p0={33071:ws,33648:Wc,10497:Ts},cp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Op={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Jr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},WS={CUBICSPLINE:void 0,LINEAR:Qc,STEP:Pd},up={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ya({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),i.DefaultMaterial}function Ca(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function XS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(a){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function KS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function YS(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hp(t.attributes):e=i.indices+":"+hp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+hp(i.targets[n]);return e}function hp(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Fp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function JS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $S=new Oe,Up=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new VS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new zo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return Ca(a,o,r),Qi(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,u]of s.children.entries())a(u,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(Tr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=cp[r.type],o=Ds[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new un(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=cp[r.type],c=Ds[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,v,g;if(d&&d!==h){let m=Math.floor(f/d),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,b=t.cache.get(_);b||(v=new c(o,m*d,r.count*d/u),b=new as(v,d/u),t.cache.add(_,b)),g=new ss(b,l,f%d/u,p)}else o===null?v=new c(r.count*l):v=new c(o,f,r.count*l),g=new un(v,l,p);if(r.sparse!==void 0){let m=cp.SCALAR,_=Ds[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,x=new _(s[1],b,r.sparse.count*m),M=new c(s[2],y,r.sparse.count*l);o!==null&&(g=new un(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,C=x.length;S<C;S++){let P=x[S];if(g.setX(P,M[S*l]),l>=2&&g.setY(P,M[S*l+1]),l>=3&&g.setZ(P,M[S*l+2]),l>=4&&g.setW(P,M[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(a.samplers||{})[s.sampler]||{};return u.magFilter=d0[f.magFilter]||_n,u.minFilter=d0[f.minFilter]||wi,u.wrapS=p0[f.wrapS]||Ts,u.wrapT=p0[f.wrapT]||Ts,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ti&&u.minFilter!==_n,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=n.getDependency("bufferView",s.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let m=new Jt(g);m.needsUpdate=!0,d(m)}),t.load(Tr.resolveURL(f,a.path),v,void 0,p)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),Qi(f,s),f.userData.mimeType=s.mimeType||JS(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new cs,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Hr,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ya}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let h=r[st.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{let h=a.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],zn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,kn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=en);let u=a.alphaMode||up.OPAQUE;if(u===up.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===up.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==$t&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new re(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==$t&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==$t){let h=a.emissiveFactor;o.emissive=new Pe().setRGB(h[0],h[1],h[2],zn)}return a.emissiveTexture!==void 0&&s!==$t&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,kn)),Promise.all(c).then(function(){let h=new s(o);return a.name&&(h.name=a.name),Qi(h,a),t.associations.set(h,{materials:e}),a.extensions&&Ca(r,h,a),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return f0(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=YS(c),h=r[u];if(h)s.push(h.promise);else{let f;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=f0(new _t,c,t),c.mode===ai.TRIANGLE_STRIP?f=f.then(d=>lp(d,$o)):c.mode===ai.TRIANGLE_FAN&&(f=f.then(d=>lp(d,Cs))),r[u]={primitive:c,promise:f},s.push(f)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let u=s[l].material===void 0?qS(this.cache):this.getDependency("material",s[l].material);o.push(u)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let v=u[d],g=s[d],m,_=c[d];if(g.mode===ai.TRIANGLES||g.mode===ai.TRIANGLE_STRIP||g.mode===ai.TRIANGLE_FAN||g.mode===void 0){let b=a.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");b&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&y?new bo(v,_):new pt(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ai.LINES)m=new va(v,_);else if(g.mode===ai.LINE_STRIP)m=new ga(v,_);else if(g.mode===ai.LINE_LOOP)m=new Mo(v,_);else if(g.mode===ai.POINTS)m=new So(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&KS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Qi(m,a),g.extensions&&Ca(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return a.extensions&&Ca(r,h[0],a),h[0];let f=new cn;a.extensions&&Ca(r,f,a),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(Ci.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ma(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){o.push(h);let f=new Oe;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xo(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],p=r.samplers[d.sampler],v=d.target,g=v.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,_=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],v=h[3],g=h[4],m=[];for(let b=0,y=f.length;b<y;b++){let x=f[b],M=d[b],S=p[b],C=v[b],P=g[b];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let R=n._createAnimationTracks(x,M,S,C,P);if(R)for(let H=0;H<R.length;H++)m.push(R[H])}let _=new gs(a,void 0,m);return Qi(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$S)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new T().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new os:c.length>1?u=new cn:c.length===1?u=c[0]:u=new Ht,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),Qi(u,a),a.extensions&&Ca(n,u,a),a.matrix!==void 0){let h=new Oe;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new cn;n.name&&(a.name=r.createUniqueName(n.name)),Qi(a,n),n.extensions&&Ca(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?a.add(c0(f)):a.add(f)}let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Bn||f instanceof Jt)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Jr[a.path]===Jr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Jr[a.path]){case Jr.weights:u=Sr;break;case Jr.rotation:u=qi;break;case Jr.translation:case Jr.scale:u=Er;break;default:n.itemSize===1?u=Sr:u=Er;break}let h=r.interpolation!==void 0?WS[r.interpolation]:Qc,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let v=new u(l[d]+"."+Jr[a.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),s.push(v)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof qi?Np:cu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ZS(i,e,t){let n=e.attributes,r=new Tt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),o.normalized){let u=Fp(Ds[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new T,l=new T;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=Fp(Ds[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new wn;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function f0(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=Op[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return at.workingColorSpace!==zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Qi(i,e),ZS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?XS(i,e.targets,t):i})}var g0={type:"change"},kp={type:"start"},_0={type:"end"},uu=new ji,v0=new Tn,QS=Math.cos(70*Ci.DEG2RAD),rn=new T,Gn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bp=1e-6,hu=class extends Wo{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qr.ROTATE,MIDDLE:qr.DOLLY,RIGHT:qr.PAN},this.touches={ONE:Xr.ROTATE,TWO:Xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Et,this._lastTargetPosition=new T,this._quat=new Et().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wr,this._sphericalDelta=new Wr,this._scale=1,this._panOffset=new T,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new T,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tE.bind(this),this._onPointerDown=eE.bind(this),this._onPointerUp=nE.bind(this),this._onContextMenu=cE.bind(this),this._onMouseWheel=aE.bind(this),this._onKeyDown=sE.bind(this),this._onTouchStart=oE.bind(this),this._onTouchMove=lE.bind(this),this._onMouseDown=iE.bind(this),this._onMouseMove=rE.bind(this),this._interceptControlDown=uE.bind(this),this._interceptControlUp=hE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(g0),this.update(),this.state=gt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),r<-Math.PI?r+=Gn:r>Math.PI&&(r-=Gn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=rn.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new T(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(uu.origin.copy(this.object.position),uu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uu.direction))<QS?this.object.lookAt(this.target):(v0.setFromNormalAndCoplanarPoint(this.object.up,this.target),uu.intersectPlane(v0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Bp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bp||this._lastTargetPosition.distanceToSquared(this.target)>Bp?(this.dispatchEvent(g0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;rn.copy(r).sub(this.target);let a=rn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,o=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function eE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function tE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function nE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_0),this.state=gt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function iE(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case qr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case qr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case qr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(kp)}function rE(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function aE(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(kp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_0))}function sE(i){this.enabled!==!1&&this._handleKeyDown(i)}function oE(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xr.ROTATE:if(this.enableRotate===!1){this.state=gt.NONE;break}this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case Xr.PAN:if(this.enablePan===!1){this.state=gt.NONE;break}this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case Xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(kp)}function lE(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function cE(i){this.enabled!==!1&&i.preventDefault()}function uE(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hE(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var b0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),b=0;b<m.length;++b){var y=m.charCodeAt(b);_[b]=y>96?y-97:y>64?y-39:y+4}for(var x=0,b=0;b<m.length;++b)_[x++]=_[b]<60?n[_[b]]:(_[b]-60)*64+_[++b];return _.buffer.slice(0,x)}function l(m,_,b,y,x,M,S){var C=m.exports.sbrk,P=y+3&-4,R=C(P*x),H=C(M.length),O=new Uint8Array(m.exports.memory.buffer);O.set(M,H);var U=_(R,y,x,H,M.length);if(U==0&&S&&S(R,P,x),b.set(O.subarray(R,R+y*x)),C(R-C(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(b){var y=b.data;_.pending-=y.count,_.requests[y.id][y.action](y.value),delete _.requests[y.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),b=new Blob([_],{type:"text/javascript"}),y=URL.createObjectURL(b),x=h.length;x<m;++x)h[x]=d(y);for(var x=m;x<h.length;++x)h[x].object.postMessage({});h.length=m,URL.revokeObjectURL(y)}function v(m,_,b,y,x){for(var M=h[0],S=1;S<h.length;++S)h[S].pending<M.pending&&(M=h[S]);return new Promise(function(C,P){var R=new Uint8Array(b),H=++f;M.pending+=m,M.requests[H]={resolve:C,reject:P},M.object.postMessage({id:H,count:m,size:_,source:R,mode:y,filter:x},[R.buffer])})}function g(m){var _=m.data;self.ready.then(function(b){if(!_.id)return self.close();try{var y=new Uint8Array(_.count*_.size);l(b,b.exports[_.mode],y,_.count,_.size,_.source,b.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:y},[y.buffer])}catch(x){self.postMessage({id:_.id,count:_.count,action:"reject",value:x})}})}return{ready:s,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,b,y,x){l(a,a.exports.meshopt_decodeVertexBuffer,m,_,b,y,a.exports[c[x]])},decodeIndexBuffer:function(m,_,b,y){l(a,a.exports.meshopt_decodeIndexBuffer,m,_,b,y)},decodeIndexSequence:function(m,_,b,y){l(a,a.exports.meshopt_decodeIndexSequence,m,_,b,y)},decodeGltfBuffer:function(m,_,b,y,x,M){l(a,a.exports[u[x]],m,_,b,y,a.exports[c[M]])},decodeGltfBufferAsync:function(m,_,b,y,x){return h.length>0?v(m,_,b,u[y],c[x]):s.then(function(){var M=new Uint8Array(m*_);return l(a,a.exports[u[y]],M,m,_,b,a.exports[c[x]]),M})}}})();var dE=`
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
}`,pE=`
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
}`,y0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,M0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var fE=`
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
}`,mE=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,gE={value:0},$r={value:new T},Ns={value:0},zp=new Map,tP=new Pe("#fff3c4"),vE=new Pe("#c9c2ae"),_E={led:null};function bE(i){let e=new Pe("#"+i),t={};return e.getHSL(t,kn),new Pe().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,kn)}var x0=!1;var xE={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function Gp(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(zp.has(i.name))return zp.get(i.name);let r;if(t==="flama"||t==="luz")r=new hn({vertexShader:fE,fragmentShader:mE,transparent:!0,depthWrite:!1,blending:Ko,side:en,uniforms:{uColor:{value:new Pe("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:gE,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new $t({color:"#"+n}),t==="led"&&(_E.led=r,r.color.copy(vE));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new hn({vertexShader:dE,fragmentShader:pE,uniforms:{uColor:{value:new Pe("#"+n)},uSol:$r,uSombra:{value:new T(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Ns,...x0?{uPapel:{value:t==="toon"?xE[n]??.2:0}}:{}},...x0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:en})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,zp.set(i.name,r),r}function Zr(i,e,t=null){let n=new pt(i.geometry,t||new hn({vertexShader:y0,fragmentShader:M0,side:Qt,uniforms:{uGrosor:{value:e},uColor:{value:bE(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function Pa(i="#a8323e"){return new hn({vertexShader:y0,fragmentShader:M0,side:Qt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Pe(i)}}})}var S0=i=>typeof i=="number"&&Number.isFinite(i);var il=1e-6;function E0(i,e,t,n){let r=!1;S0(n)&&i[1]<n+e&&(i[1]=n+e,r=!0);for(let a=0;a<2;a++){let s=!1;for(let o=0;o<t.length;o++){let l=t[o];if(!l)continue;let c=l.y+l.alto+e-i[1],u=i[1]-(l.y-e);if(!(c>il)||!(u>il))continue;let h=i[0]-l.x,f=i[2]-l.z,d,p=0,v=0;if(l.tipo===0){let m=l.hx+e-Math.abs(h),_=l.hz+e-Math.abs(f);if(!(m>il)||!(_>il))continue;m<_?(d=m,p=h<0?-1:1):(d=_,v=f<0?-1:1)}else{let m=Math.sqrt(h*h+f*f);if(d=l.r+e-m,!(d>il))continue;m>1e-9?(p=h/m,v=f/m):p=1}let g=!S0(n)||l.y-e>=n+e;c<=d&&(c<=u||!g)?i[1]+=c:g&&u<d&&u<c?i[1]-=u:(i[0]+=p*d,i[2]+=v*d),s=r=!0}if(!s)break}return r}var yE=[new T(0,1,0),new T(1,.35,0).normalize(),new T(-.3,.4,1).normalize()],ME=["#vistas",".barra","#pasos","#b-sonido"],SE=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],T0=["#pasos"];function w0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{}}){let f={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function d(){let G=t.getBoundingClientRect();if(!G.width||!G.height)return null;let Y=ot=>{let vt=document.querySelector(ot);if(!vt||vt.hidden||vt.closest("[hidden]"))return null;let At=vt.getBoundingClientRect(),Bt=G.left+G.width*.3,fn=G.right-G.width*.3;return At.width&&At.height&&At.right>Bt&&At.left<fn&&At.bottom>G.top&&At.top<G.bottom?At:null},he=G.top+G.height*.5,D=ot=>(ot.top+ot.bottom)/2,Fe=ot=>{let vt=0,At=G.height;for(let Bt of ME){let fn=T0.includes(Bt);if(fn&&!ot)continue;let Sn=Y(Bt);Sn&&(fn?D(Sn)<he:Sn.top-G.top<G.height*.5)&&(vt=Math.max(vt,Sn.bottom-G.top+6))}for(let Bt of SE){let fn=T0.includes(Bt);if(fn&&!ot)continue;let Sn=Y(Bt);Sn&&(fn?D(Sn)>=he:Sn.bottom-G.top>G.height*.5)&&(At=Math.min(At,Sn.top-G.top-6))}return{a:vt,b:At}},Ve=Fe(!0);return Ve.b-Ve.a<G.height*.3&&(Ve=Fe(!1)),Ve.b-Ve.a<G.height*.3?{a:0,b:G.height}:Ve}function p(){let G=t.clientWidth,Y=t.clientHeight;if(!(!G||!Y)){if(f.a<=.5&&Math.abs(f.b-Y)<=.5)i.clearViewOffset(),i.aspect=G/Y,f.puesto=!1;else{let he=Math.max(1,f.b-f.a);i.aspect=G/he,i.setViewOffset(G,he,0,-f.a,G,Y),f.puesto=!0}f.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function v(G){if(G-f.t>160){f.t=G;let Fe=d();Fe&&(f.b||(f.a=Fe.a,f.b=Fe.b),f.ta=Fe.a,f.tb=Fe.b)}let Y=(Fe,Ve)=>Math.abs(Fe-Ve)<.5,he=Y(f.a,f.ta)?f.ta:f.a+(f.ta-f.a)*.22,D=Y(f.b,f.tb)?f.tb:f.b+(f.tb-f.b)*.22;(he!==f.a||D!==f.b||Math.abs(i.aspect-f.aspecto)>1e-6)&&(f.a=he,f.b=D,p())}function g(){f.a=0,f.b=0,f.t=-1e9,f.puesto&&(i.clearViewOffset(),f.puesto=!1)}let m=new jr,_=new T,b=new T,y=new T,x=new Tt,M={rescates:0,sacadas:0,cajasRotas:0,dobles:0,encuadres:0,agarres:0,selecciones:0},S=!1,C=0,P=0,R=-1e9,H=null,O=null,U=-1/0,j=1/0,X=-1e9,q=null,k=-1/0,W=[0,0,0];e.zoomToCursor=!0,t.addEventListener("pointerdown",G=>{e.enablePan=G.pointerType==="mouse"},{capture:!0});let se=new T(1e9,0,0);function ue(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function Me(G,Y,he){b.subVectors(Y,G);let D=b.length();return m.set(G,b.divideScalar(D)),m.near=0,m.far=D,m.intersectObjects(he,!1).length}function J(G=n(),Y=i.position){if(!G.length)return!1;for(let he of yE)if(_.copy(Y).addScaledVector(he,4),Me(_,Y,G)<=Me(Y,_,G))return!1;return!0}function le(G=n()){return G.length?(i.getWorldDirection(b),m.set(i.position,b),m.near=0,m.far=c,m.intersectObjects(G,!1).length>0):!1}function fe(){let G=n(),Y=new Tt,he=new T,D=new jr,Fe={dentro:null,pegada:null};for(let Ve of G){if(Y.setFromObject(Ve),Y.isEmpty())continue;let ot=Y.max.x-Y.min.x>.03&&Y.max.z-Y.min.z>.03;Y.getCenter(he),D.set(he.clone().setY(Y.max.y+.05),new T(0,-1,0));let vt=D.intersectObject(Ve,!1)[0];D.set(he.clone().setY(Y.min.y-.05),new T(0,1,0));let At=D.intersectObject(Ve,!1)[0];if(vt){if(!Fe.pegada&&ot&&(Fe.pegada={p:[vt.point.x+5e-4,vt.point.y+.012,vt.point.z],t:[vt.point.x,vt.point.y-.2,vt.point.z]}),!Fe.dentro&&At&&vt.point.y-At.point.y>.004){let Bt=vt.point.clone().lerp(At.point,.5);J(G,Bt)&&(Fe.dentro={p:Bt.toArray(),t:[Bt.x+.1,Bt.y-.08,Bt.z+.08]})}if(Fe.dentro&&Fe.pegada)break}}return Fe}let de=(G,Y)=>!!o({clientX:G,clientY:Y}),ye=()=>i.position.distanceTo(e.target);function me(G){if(u&&v(G),H){Be(G);return}if(!S&&G-X>600&&Number.isFinite(e.target.y)&&(j=Math.min(j,e.target.y)),G-R>2e3){R=G,x.makeEmpty();for(let he of n())x.expandByObject(he);x.isEmpty()?U=-1/0:(U=x.min.y,x.expandByScalar(x.getSize(_).length()*.1))}if(!x.isEmpty()&&!(Number.isFinite(x.min.lengthSq())&&Number.isFinite(x.max.lengthSq()))&&(x.makeEmpty(),U=-1/0,M.cajasRotas++),x.isEmpty()||(y.copy(x.min),y.y=Math.max(y.y,Math.min(U,j)),e.target.clamp(y,x.max)),q){let he=null;try{he=q()}catch{}Array.isArray(he)&&(W[0]=i.position.x,W[1]=i.position.y,W[2]=i.position.z,E0(W,Math.max(.012,(i.near||.01)*1.5),he,k)&&(i.position.set(W[0],W[1],W[2]),i.lookAt(e.target),M.sacadas++,h()))}if(S||!s()||G-C<220||(C=G,se.distanceToSquared(i.position)<1e-10&&!P))return;se.copy(i.position);let Y=n();Ae()||J(Y)||le(Y)?++P>=2&&(P=0,M.rescates++,a()):P=0}let Ae=()=>i.position.y<U-1e-4;e.addEventListener("start",()=>{S=!0,H=null,X=performance.now()}),e.addEventListener("end",()=>{S=!1,se.set(1e9,0,0),X=performance.now()});let Le=new Set,De=null,ee=null;t.addEventListener("pointerdown",G=>{Le.add(G.pointerId),De=Le.size===1?{x:G.clientX,y:G.clientY,t:performance.now(),id:G.pointerId}:null,Le.size>1&&(ee=null)});let pe=G=>{Le.delete(G.pointerId),De?.id===G.pointerId&&(De=null)};t.addEventListener("pointercancel",pe),t.addEventListener("pointerup",G=>{let Y=De;pe(G);let he=performance.now();if(!Y||Y.id!==G.pointerId||he-Y.t>300||Math.hypot(G.clientX-Y.x,G.clientY-Y.y)>10){ee=null;return}let D=G.pointerType==="mouse";if(ee&&he-ee.t<380&&Math.hypot(G.clientX-ee.x,G.clientY-ee.y)<36){if(ee=null,O?.ocupada())return;if(!D&&B){ve();return}if(!D&&L(G.clientX,G.clientY)){oe(G.clientX,G.clientY);return}let Fe=D?be(G.clientX,G.clientY):null;(Fe||o(G))&&setTimeout(()=>{s()!==!1&&(Fe?Ye(Fe):(M.dobles++,a()))},0);return}ee={x:G.clientX,y:G.clientY,t:he}});let I=20,Q=Pa("#2f7fd0"),w=()=>document.getElementById("b-conocer")?.getAttribute("aria-pressed")==="true",E=(G,Y)=>document.elementFromPoint(G,Y)===t,L=(G,Y)=>!w()&&!de(G,Y),z=null,B=null,K=new Set;function te(G,Y){for(let he=5;he<=I;he+=5)for(let D=0;D<12;D++){let Fe=G+he*Math.cos(D*Math.PI/6),Ve=Y+he*Math.sin(D*Math.PI/6);if(E(Fe,Ve)&&L(Fe,Ve))return[Fe,Ve]}return null}function N(G,Y,he,D,Fe=Y.timeStamp){let Ve=new PointerEvent(G,{pointerId:Y.pointerId,pointerType:Y.pointerType,isPrimary:Y.isPrimary,clientX:he,clientY:D,button:Y.button,buttons:G==="pointerup"||G==="pointercancel"?0:1,pressure:Y.pressure,width:Y.width,height:Y.height,bubbles:!0,cancelable:!0,composed:!0});Object.defineProperty(Ve,"timeStamp",{value:Fe}),t.dispatchEvent(Ve)}let ne=G=>{G.stopImmediatePropagation(),G.cancelable&&G.preventDefault()},ge=G=>G.isTrusted&&G.pointerType!=="mouse";function ve(){if(B){for(let G of B.hulls)G.removeFromParent();B=null,h()}}function oe(G,Y){let he=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new re((G-he.left)/he.width*2-1,-(Y-he.top)/he.height*2+1),i);let D=m.intersectObjects(n(),!1)[0];if(!D)return;ve();let Fe=it(D.object);B={o:Fe,malla:D.object,local:D.object.worldToLocal(D.point.clone()),hulls:[]},Fe.traverse(Ve=>{Ve.isMesh&&Ve.visible&&Ve.material?.visible!==!1&&Ve.raycast===pt.prototype.raycast&&B.hulls.push(Zr(Ve,.0018,Q))});for(let Ve of B.hulls)Ve.renderOrder=3;M.selecciones++,h()}function Xe(){let G=B.malla.localToWorld(B.local.clone()).project(i),Y=t.getBoundingClientRect();return G.z>1?null:[Y.left+(G.x+1)/2*Y.width,Y.top+(1-G.y)/2*Y.height]}addEventListener("pointerdown",G=>{if(!ge(G)||(K.add(G.pointerId),G.target!==t)||O?.atiende(G))return;if(K.size>1){if(z&&!z.espera&&!z.movio&&N("pointercancel",z.ev0,z.ev0.clientX+z.dx,z.ev0.clientY+z.dy),z&&(z.espera||!z.movio)){let Fe=z;z=null,N("pointerdown",Fe.ev0,Fe.ev0.clientX,Fe.ev0.clientY)}return}let Y=G.clientX,he=G.clientY;if(L(Y,he))return;let D=te(Y,he);if(D){ne(G),M.agarres++,z={ev0:G,dx:D[0]-Y,dy:D[1]-he,espera:!1},N("pointerdown",G,D[0],D[1]);return}B&&(ne(G),z={ev0:G,dx:0,dy:0,espera:!0})},!0),addEventListener("pointermove",G=>{if(!(!z||!ge(G)||G.pointerId!==z.ev0.pointerId)){if(ne(G),!z.movio&&Math.hypot(G.clientX-z.ev0.clientX,G.clientY-z.ev0.clientY)>6&&(z.movio=!0),z.espera){if(Math.hypot(G.clientX-z.ev0.clientX,G.clientY-z.ev0.clientY)<=6)return;let Y=B&&Xe();if(!Y){z=null;return}z.espera=!1,z.dx=Y[0]-z.ev0.clientX,z.dy=Y[1]-z.ev0.clientY,M.agarres++,N("pointerdown",z.ev0,Y[0],Y[1],G.timeStamp)}N("pointermove",G,G.clientX+z.dx,G.clientY+z.dy)}},!0);let Se=G=>{if(!ge(G)||(K.delete(G.pointerId),!z||G.pointerId!==z.ev0.pointerId))return;ne(G);let Y=z;if(z=null,Y.espera){G.type==="pointerup"&&ve();return}N(G.type,G,G.clientX+Y.dx,G.clientY+Y.dy)};addEventListener("pointerup",Se,!0),addEventListener("pointercancel",Se,!0);let Ee=new Tt,ft=G=>Ee.setFromObject(G).isEmpty()?0:Ee.getSize(_).length();function it(G){Ee.makeEmpty();for(let D of n())Ee.expandByObject(D);let Y=Ee.isEmpty()?0:Ee.getSize(_).length(),he=G;for(;he.parent&&!he.parent.isScene;)he=he.parent;if(Y&&ft(he)>Y*.6)for(he=G;he.parent&&!he.parent.isScene&&ft(he.parent)<Y*.3;)he=he.parent;return he}function be(G,Y){let he=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new re((G-he.left)/he.width*2-1,-(Y-he.top)/he.height*2+1),i);let D=m.intersectObjects(n(),!1)[0];return D?it(D.object):null}function Be(G){let Y=H;Y.inicio==null&&(Y.inicio=G);let he=Y.dur?Math.min(1,(G-Y.inicio)/Y.dur):1,D=1-Math.pow(1-he,3);i.position.lerpVectors(Y.p0,Y.p,D),e.target.lerpVectors(Y.t0,Y.t,D),i.lookAt(e.target),he>=1&&(H=null,EE(e)),h()}function Ye(G){let Y=Yt({objetos:[G],margen:.8});if(!Y)return;let he=Math.max(Y.d,e.minDistance*1.02),D=i.position.clone().sub(e.target).normalize();M.encuadres++,Lt({p:Y.t.clone().addScaledVector(D,he),t:Y.t})}function Lt(G,Y=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),H={p0:i.position.clone(),t0:e.target.clone(),p:G.p.clone(),t:G.t.clone(),inicio:null,dur:Y},h()}function xt(G){let Y=t.getBoundingClientRect(),he=1/0,D=1/0,Fe=-1/0,Ve=-1/0;i.updateMatrixWorld();for(let ot of Je([G])){Qe.copy(ot).project(i);let vt=Y.left+(Qe.x+1)/2*Y.width,At=Y.top+(1-Qe.y)/2*Y.height;he=Math.min(he,vt),Fe=Math.max(Fe,vt),D=Math.min(D,At),Ve=Math.max(Ve,At)}return[he,D,Fe,Ve]}let rt=new Wt,Qe=new T,Te=new Tt;function et(G=[]){let Y=t.getBoundingClientRect(),he=d()||{a:0,b:Y.height};for(let D of G)for(let Fe of document.querySelectorAll(D)){if(Fe.hidden||Fe.closest("[hidden]"))continue;let Ve=Fe.getBoundingClientRect();!Ve.width||!Ve.height||Ve.bottom<=Y.top||Ve.top>=Y.bottom||((Ve.top+Ve.bottom)/2<Y.top+Y.height/2?he.a=Math.max(he.a,Ve.bottom-Y.top+6):he.b=Math.min(he.b,Ve.top-Y.top-6))}return he.b-he.a<Y.height*.3?{a:0,b:Y.height}:he}let Je=G=>{let Y=[];for(let he of G)if(he&&(Te.setFromObject(he),!Te.isEmpty()))for(let D=0;D<8;D++)Y.push(new T(D&1?Te.max.x:Te.min.x,D&2?Te.max.y:Te.min.y,D&4?Te.max.z:Te.min.z));return Y};function Yt({objetos:G=n(),dir:Y=null,margen:he=.92,evitar:D=[]}={}){let Fe=Je(G);if(!Fe.length)return null;let Ve=new Tt().setFromPoints(Fe),ot=Ve.getCenter(new T),vt=Y?new T(...Y).normalize():i.position.clone().sub(e.target).normalize(),At=t.clientWidth,Bt=t.clientHeight,fn=et(D),Sn=Math.max(1,fn.b-fn.a);rt.fov=i.fov,rt.aspect=At/Sn,rt.near=.005,rt.far=50,rt.updateProjectionMatrix();let Fa=ki=>{let fi=vi=>(rt.position.copy(ki).addScaledVector(vt,vi),rt.lookAt(ki),rt.updateMatrixWorld(),Fe.every(On=>(Qe.copy(On).project(rt),Qe.z<1&&Math.abs(Qe.x)<=he&&Math.abs(Qe.y)<=he))),mi=.02,gi=20;for(let vi=0;vi<36;vi++){let On=(mi+gi)/2;fi(On)?gi=On:mi=On}return fi(gi),gi},or=ot.clone(),ei=Fa(or);for(let ki=0;ki<4;ki++){let fi=1/0,mi=-1/0,gi=1/0,vi=-1/0;for(let V of Fe)Qe.copy(V).project(rt),fi=Math.min(fi,Qe.x),mi=Math.max(mi,Qe.x),gi=Math.min(gi,Qe.y),vi=Math.max(vi,Qe.y);let On=(fi+mi)/2,Xs=(gi+vi)/2;if(Math.abs(On)<.01&&Math.abs(Xs)<.01)break;let Ks=2*Math.tan(Ci.degToRad(rt.fov)/2)*ei,Ll=new T().setFromMatrixColumn(rt.matrixWorld,0),A=new T().setFromMatrixColumn(rt.matrixWorld,1);or.addScaledVector(Ll,On*Ks*rt.aspect/2).addScaledVector(A,Xs*Ks/2),ei=Fa(or)}let Nn=u?d()||{a:0,b:Bt}:{a:0,b:Bt},Ua=Math.max(1,Nn.b-Nn.a);if(Math.abs(fn.a-Nn.a)>.5||Math.abs(fn.b-Nn.b)>.5){ei=ei*Ua/Sn;let ki=new T().setFromMatrixColumn(rt.matrixWorld,1),fi=2*Math.tan(Ci.degToRad(i.fov)/2)*ei;or.addScaledVector(ki,((fn.a+fn.b)/2-(Nn.a+Nn.b)/2)/Ua*fi)}return ei*1.02>e.maxDistance&&(e.maxDistance=ei*1.05),{p:or.clone().addScaledVector(vt,ei),t:or,d:ei}}function qt({objetos:G=n(),evitar:Y=[],holgura:he=2}={}){let D=t.getBoundingClientRect(),Fe=et(Y),Ve=[];i.updateMatrixWorld();for(let ot of G)if(ot)for(let vt of Je([ot])){Qe.copy(vt).project(i);let At=(Qe.x+1)/2*D.width,Bt=(1-Qe.y)/2*D.height;if(Qe.z>1||At<-he||At>D.width+he||Bt<Fe.a-he||Bt>Fe.b+he){Ve.push(ot.name||"(sin nombre)");break}}return Ve}return ue(),Object.assign(M,{limites:ue,revisar:me,sinMarco:g,dentro:J,pegada:le,bajoLaMesa:Ae,suelo:()=>U,posesDePrueba:fe,libreEn:de,distancia:ye,marco:()=>({a:f.a,b:f.b}),medirMarco:d,verTodo:Yt,cortadas:qt,mallas:n,objetoDe:it,objetoEn:be,pantallaDe:xt,ir:Lt,viajando:()=>!!H,seleccion:()=>B?.o.name??null,soltarSeleccion:ve,conMano:G=>{O=G},conSolidos:(G,Y)=>{q=typeof G=="function"?G:null,k=typeof Y=="number"?Y:-1/0}})}var sP=new Wr,oP=new T;function EE(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var lP=new Wt;function A0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new T,a=[],s=[],o=null,l=null,c=0;function u(v){l=null,cancelAnimationFrame(c),delete n.dataset.viaja,o=v&&v.length?v:null,o||(n.hidden=!0)}function h(v){let g=typeof v=="function"?v():v;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function f(v,{hacia:g=null,ciclo:m=1700}={}){if(o=null,cancelAnimationFrame(c),l=v?{que:v,hacia:g,ciclo:m,t0:performance.now()}:null,!l){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let _=()=>{l&&(d(),c=requestAnimationFrame(_))};_()}function d(v=performance.now()){let g=h(l.que),m=l.hacia?h(l.hacia):null;if(!g){n.hidden=!0;return}let _=g.x,b=g.y-6;if(m){let M=(v-l.t0)%l.ciclo/l.ciclo,S=Math.min(1,Math.max(0,(M-.15)/.6)),C=S*S*(3-2*S);_=g.x+(m.x-g.x)*C,b=g.y-6+(m.y-g.y)*C}let y=(n.parentElement||i).getBoundingClientRect(),x=22;_=Math.min(y.right-x,Math.max(y.left+x,_)),b=Math.min(y.bottom-4,Math.max(y.top+50,b)),n.hidden=!1,n.style.left=`${_-y.left}px`,n.style.top=`${b-y.top}px`,n.style.setProperty("--giro","0deg")}function p(){if(l){d();return}if(!o||!e||!t){n.hidden=!0;return}a.length=0;for(let R of o)R.traverse(H=>{var j;let O=H.geometry;if(!O?.attributes?.position)return;O.boundingBox||O.computeBoundingBox();let U=O.boundingBox;if(!U.isEmpty()){H.updateWorldMatrix(!0,!1);for(let X=0;X<8;X++){let q=s[j=a.length]||(s[j]=new T);a.push(q.set(X&1?U.max.x:U.min.x,X&2?U.max.y:U.min.y,X&4?U.max.z:U.min.z).applyMatrix4(H.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let v=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!v.width||!v.height){n.hidden=!0;return}let m=1/0,_=-1/0,b=1/0,y=-1/0,x=0;for(let R of a){if(r.copy(R).project(e),r.z>1){x++;continue}let H=(r.x+1)/2*v.width,O=(1-r.y)/2*v.height;m=Math.min(m,H),_=Math.max(_,H),b=Math.min(b,O),y=Math.max(y,O)}if(x===a.length){n.hidden=!0;return}let M=(m+_)/2,S=Math.max(b-10,(b+y)/2-24),C=0,P=30;if(M<P||M>v.width-P||S<P+26||S>v.height-P){let R=v.width/2,H=v.height/2,O=Math.min(v.width-P,Math.max(P,M)),U=Math.min(v.height-P,Math.max(P+26,S));(O!==M||U!==S+0)&&(C=Math.atan2(S-H,M-R)*180/Math.PI-90),M=O,S=U}n.hidden=!1,n.style.left=`${v.left-g.left+M}px`,n.style.top=`${v.top-g.top+S}px`,n.style.setProperty("--giro",`${C}deg`)}return{apuntar:u,apuntar2D:f,colocar:p,el:n,en2D:()=>!!l}}var TE={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function R0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],o=document.createElement("section");o.className="kit-bienvenida",o.id="bienvenida",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","bienvenida-titulo"),o.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(o);let l=f=>o.querySelector("#"+f),c=0,u=()=>{let f=s[c];l("bienvenida-dibujo").innerHTML=TE[f.dibujo]||"",l("bienvenida-num").textContent=`${c+1} de ${s.length}`,l("bienvenida-titulo").textContent=f.titulo,l("bienvenida-texto").textContent=f.texto,l("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",l("bienvenida-saltar").hidden=c===s.length-1},h=f=>{o.remove();try{localStorage.setItem(i,"1")}catch{}n?.(f)};return l("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?h(!0):(c++,u())}),l("bienvenida-saltar").addEventListener("click",()=>h(!1)),o.addEventListener("keydown",f=>{f.key==="Escape"&&h(!1)}),u(),l("bienvenida-sig").focus(),{cerrar:h,el:o}}var Vp="codice-ajustes",du=(...i)=>e=>i.includes(e),pu=i=>typeof i=="boolean",rl={estiloMano:{grupo:"mano",omision:"holograma",valida:du("suave","cristal","holograma"),texto:"suave | cristal | holograma"},vibracion:{grupo:"sonido",omision:!0,valida:pu,texto:"true | false · vibración corta del cel al tocar, encajar y topar"},volumen:{grupo:"sonido",omision:.6,valida:i=>typeof i=="number"&&i>=0&&i<=1,texto:"número de 0 a 1"},sonidosVetados:{grupo:"sonido",avanzado:!0,omision:[],valida:i=>Array.isArray(i)&&i.length<=200&&i.every(e=>typeof e=="string"&&/^[a-z0-9~][a-z0-9/_.~-]{0,119}$/i.test(e)),texto:"lista (hasta 200) de archivos de sonido, desde interactivos/ y sin .mp3"},calidad:{grupo:"vista",avanzado:!0,omision:"auto",valida:du("auto","ligera","media","alta"),texto:"auto | ligera | media | alta · «Forzar calidad» (solo en Avanzadas, regla del 9 dic)"},ciudad:{grupo:"lugar",omision:null,valida:i=>i===null||typeof i=="string"&&/^[a-z0-9-]{1,60}$/.test(i),texto:"null o el id de un lugar de la tabla de lugares del motor de física (solo se recuerda en el aparato)"},altitud:{grupo:"lugar",omision:null,valida:i=>i===null||typeof i=="number"&&i>=-100&&i<=5e3,texto:"null (la de la ciudad) o metros de −100 a 5000 escritos a mano"},letraGrande:{grupo:"vista",omision:!1,valida:pu,texto:"true | false"},altoContraste:{grupo:"vista",omision:!1,valida:pu,texto:"true | false"},colores:{grupo:"vista",omision:"normal",valida:du("normal","rojo-verde","azul-amarillo"),texto:"normal | rojo-verde | azul-amarillo (qué colores se confunden; los que son contenido, como el pH o la flama, no cambian)"},reducirMovimiento:{grupo:"vista",omision:"auto",valida:du("auto","si","no"),texto:"auto (el del sistema) | si | no"},modoClase:{grupo:"clase",omision:!1,valida:pu,texto:"true | false · «Modo clase / Preparar para proyector»: entre otras cosas quita la mano"}},fu={volumen:"codice-volumen",estiloMano:"cv-manos-estilo"},C0=()=>{try{return typeof localStorage<"u"?localStorage:null}catch{return null}},Os=i=>Array.isArray(i)?i.slice():i,P0=(i,e)=>JSON.stringify(i)===JSON.stringify(e);function L0(){let i={},e={},t=C0();try{e=JSON.parse(t?.getItem(Vp)||"{}")||{}}catch{e={}}for(let[n,r]of Object.entries(rl)){let a=e[n];if(n==="modoClase"&&a===void 0&&e.proyector!==void 0&&(a=e.proyector),(a===void 0||!r.valida(a))&&fu[n]&&t)try{let s=t.getItem(fu[n]);s!==null&&(a=n==="volumen"?parseFloat(s):s)}catch{}i[n]=a!==void 0&&r.valida(a)?Os(a):Os(r.omision)}return i}var er=L0(),Hp=new Set;function wE(){let i=C0();if(i)try{i.setItem(Vp,JSON.stringify({v:1,...er})),i.setItem(fu.volumen,String(er.volumen)),i.setItem(fu.estiloMano,er.estiloMano)}catch{}}function I0(i,e){for(let t of i)for(let n of Hp)if(!n.clave||n.clave===t.clave)try{n.fn({...t,de:e})}catch(r){console.error("ajustes: un oyente falló",r)}}function al(i){if(!rl[i])throw new Error(`ajustes: no existe «${i}». Hay: ${Object.keys(rl).join(", ")}`);return Os(er[i])}function AE(i){let e=[];for(let[t,n]of Object.entries(i||{})){let r=rl[t];if(!r){console.warn(`ajustes: no existe «${t}»`);continue}if(!r.valida(n)){console.warn(`ajustes: «${t}» no acepta ${JSON.stringify(n)} (${r.texto})`);continue}P0(er[t],n)||(e.push({clave:t,valor:Os(n),antes:er[t]}),er[t]=Os(n))}return e.length&&(wE(),I0(e,"aqui")),e.map(t=>t.clave)}var D0=(i,e)=>AE({[i]:e}).length>0;function N0(i,e){let t={fn:i,clave:e};return Hp.add(t),()=>Hp.delete(t)}typeof window<"u"&&window.addEventListener&&window.addEventListener("storage",i=>{if(i.key!==Vp)return;let e=L0(),t=[];for(let n of Object.keys(rl))P0(e[n],er[n])||t.push({clave:n,valor:Os(e[n]),antes:er[n]});er=e,t.length&&I0(t,"otra-pestana")});var Ue=null,Pi=null,ll=null,z0=null,sl=null,Jn=!1,CE=!1,Qr=al("volumen"),G0=()=>Qr,H0=i=>i*i*1.1;function V0(i){Qr=Math.min(1,Math.max(0,i)),ll&&ll.gain.setTargetAtTime(H0(Qr),Ue.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Qr*100)&&(e.value=String(Math.round(Qr*100)))}function PE(i){V0(i),D0("volumen",Qr)}N0(i=>V0(i.valor),"volumen");var gu=()=>Jn;function j0(){if(!Ue){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Ue=new i,Pi=Ue.createGain(),Pi.gain.value=0;let e=Ue.createBiquadFilter(),t=Ue.createBiquadFilter(),n=Ue.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,ll=Ue.createGain(),ll.gain.value=H0(Qr),Pi.connect(e).connect(t).connect(n).connect(ll).connect(Ue.destination);let r=Ue.sampleRate,a=Ue.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;z0=a}Jn=!Jn,Jn&&(Ue.resume?.(),HE()),Pi.gain.setTargetAtTime(Jn?1:0,Ue.currentTime,.015),jE();for(let i of Object.keys(qp))Y0(i);return Jn}var W0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),LE=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],cl={},qp={},mu={},IE=.2;function DE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,IE/n):1}var q0={},ol={};function NE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let f=0;f<r;f++){let d=0;for(let p=f*n;p<(f+1)*n;p++)d+=e[p]*e[p];a[f]=Math.sqrt(d/n),s=Math.max(s,a[f])}let o=s*.02,l=18,c=[],u=-1,h=0;for(let f=0;f<=r;f++)if(f<r&&a[f]>o)u<0&&(u=f),h=0;else if(u>=0&&(++h>=l||f===r)){let p=f-h+1;(p-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(p-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function OE(i){let e=q0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(ol[i]??-1)&&ol[i]!==void 0&&t++,ol[i]=t%e.length,e[ol[i]]}var FE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),UE="codice-sonidos-elegidos",X0={},BE=i=>i.includes("/")?new URL(i+".mp3",FE):new URL(i+".mp3",W0),kE=i=>X0[i]||K0[i]?.archivo;function zE(){let i={};try{i=JSON.parse(localStorage.getItem(UE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",W0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{X0={...e.elecciones||{},...i}})}var O0=!1,GE=null;function F0(i){return!i||cl[i]||jp[i]?jp[i]:jp[i]=fetch(BE(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Ue.decodeAudioData(e,t,n))).then(e=>{cl[i]=e,mu[i]=DE(e);let t=NE(e);t&&(q0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(qp))Y0(n)}).catch(()=>{})}var jp={};function HE(){if(!(O0||!Ue)){O0=!0;for(let i of LE)F0(i);(GE=zE()).then(()=>{for(let i of Object.keys(K0))F0(kE(i))})}}var K0={};function Rr(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=cl[i];if(!o)return!1;if(ea>=J0)return!0;e*=mu[i]||1;let l=Ue.currentTime+a,c=Ue.createBufferSource(),u=Ue.createGain();c.buffer=o,c.playbackRate.value=t,ea++,c.onended=()=>{ea--};let h=s?OE(i):null;if(h){let f=h[1]/t;return u.gain.setValueAtTime(e,l),u.gain.setValueAtTime(e,l+Math.max(0,f-.012)),u.gain.linearRampToValueAtTime(1e-4,l+f),c.connect(u).connect(Pi),c.start(l,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${ol[i]}`),!0}return r?(u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(e,l+.04),u.gain.setValueAtTime(e,l+r-.08),u.gain.linearRampToValueAtTime(1e-4,l+r)):u.gain.value=e,c.connect(u).connect(Pi),r?c.start(l,n,r+.02):c.start(l,n),!0}function Y0(i){let e=qp[i];if(!e||!Ue)return;let t=Jn&&e.on&&cl[i];if(t&&!e.nodo){let n=Ue.createBufferSource(),r=Ue.createGain(),a=cl[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Ue.currentTime),r.gain.setTargetAtTime(e.vol*.6*(mu[i]||1),Ue.currentTime,.12),n.connect(r).connect(Pi),n.start(0,.15),e.nodo={f:n,g:r},Rn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(mu[i]||1),Ue.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Ue.currentTime,.08),n.stop(Ue.currentTime+.5)}}function Rn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var J0=8,U0={},ea=0;function VE(i,e){let t=performance.now();return t-(U0[i]??-1e9)<e?!1:(U0[i]=t,!0)}function xn(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Ue.createBufferSource(),o=Ue.createBiquadFilter(),l=Ue.createGain();s.buffer=z0,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(o).connect(l).connect(Pi),ea++,s.onended=()=>{ea--},s.start(i,Math.random()*.5,n+.02)}function La(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Ue.createOscillator(),s=Ue.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(Pi),ea++,a.onended=()=>{ea--},a.start(i),a.stop(i+t+.02)}var Hn=(i,e=90)=>Jn&&Ue&&Ue.state!=="closed"&&ea<J0&&VE(i,e),yn={revolver(){if(!Hn("revolver",150)||(Rn("revolver"),Rr("clic",{gan:.8,tono:.8})))return;let i=Ue.currentTime;xn(i,{f:2600,q:5,dur:.025,gan:.55}),La(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),xn(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!Hn("trinquete",45)||(Rn("trinquete"),Rr("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Ue.currentTime;xn(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!Hn("interruptor",90)||(Rn("interruptor"),Rr("interruptor",{gan:.8})))return;let i=Ue.currentTime;xn(i,{f:1800,q:2,dur:.02,gan:.5}),La(i,{f:180,dur:.05,gan:.25}),xn(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!Hn("pinza",120)||(Rn("pinza"),Rr("clic",{gan:.6,tono:1.15})))return;let i=Ue.currentTime;xn(i,{f:3e3,q:4,dur:.02,gan:.5}),La(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),xn(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!Hn("vidrio",200)||(Rn("vidrio"),Rr("vidrio",{gan:.6})))return;let i=Ue.currentTime;xn(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])La(i+.003,{f:e,dur:n,gan:t});xn(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!Hn("crujido",500))return;Rn("crujido");let i=Ue.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;xn(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}La(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!Hn("pesa",90)||(Rn("pesa"),Rr("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Ue.currentTime;xn(i,{f:1500,q:4,dur:.018,gan:.45}),La(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!Hn("tope",120))return;Rn("tope");let e=Ue.currentTime;xn(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),La(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!Hn("gota",70))return;Rn("gota");let e=Ue.currentTime,t=Ue.createOscillator(),n=Ue.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(Pi),t.start(e),t.stop(e+.09)},verter(i=.5){if(!Hn("verter",100)||(Rn("verter"),Rr("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Ue.currentTime,t=Math.min(1,i);xn(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!Hn("hervor",250))return;Rn("hervor");let i=Ue.currentTime;for(let e=0;e<3;e++)xn(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(Hn("servir",1200)&&(Rn("servir"),!Rr("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)xn(Ue.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!Hn("vertido",400))return;Rn("vertido");let i=Ue.currentTime;xn(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function jE(){if(!Ue)return;let i=Jn&&CE;if(i&&!sl){let e=Ue.createOscillator(),t=Ue.createOscillator(),n=Ue.createBiquadFilter(),r=Ue.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Ue.currentTime),r.gain.linearRampToValueAtTime(.012,Ue.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(Pi),e.start(),t.start(),sl={o:e,o2:t,g:r},Rn("zumbido")}else if(!i&&sl){let e=sl,t=Ue.currentTime;sl=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function Li(i=10){if(al("vibracion")!==!1){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}}var Fs=!1,B0=0;function Ia(i){Fs=i,clearTimeout(B0),i&&(B0=setTimeout(()=>Ia(!1),6e3)),Wp()}function Wp(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=Jn&&Fs&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function k0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(Qr*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{PE(+n.value/100),Ia(!0)}),n.addEventListener("change",()=>{Hn("prueba-volumen",250)&&Rr("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(Jn&&!Fs){a.stopImmediatePropagation(),a.preventDefault(),Ia(!0);return}if(Jn&&Fs){Ia(!1);return}setTimeout(()=>Ia(Jn),0)},!0),addEventListener("pointerdown",a=>{let s=a.target;Fs&&!e.contains(s)&&!i.contains(s)&&Ia(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&Fs&&Ia(!1)}),new MutationObserver(Wp).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Wp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",k0):k0());var WE=new URL("./",new URL("../../sonidos-piezas/sonidos.js",import.meta.url).href),qE=.2,$n=null,ul=null,$0=new Set,Kp=new Set,Xp={},Q0={},Z0={},XE=i=>i*i*1.1;function KE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,qE/n):1}function YE(){for(let i of Kp)$0.has(i)||($0.add(i),fetch(new URL(i+".mp3",WE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>$n.decodeAudioData(e,t,n))).then(e=>{Xp[i]=e,Q0[i]=KE(e),(window.__sonidosPiezas||(window.__sonidosPiezas=[])).push(i)}).catch(()=>{}))}function ev(){if(!gu())return!1;if(!$n){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;$n=new i;let e=$n.createBiquadFilter(),t=$n.createBiquadFilter(),n=$n.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,ul=$n.createGain(),e.connect(t).connect(n).connect(ul).connect($n.destination),ul.entrada=e}return $n.state==="suspended"&&$n.resume?.(),ul.gain.setTargetAtTime(XE(G0()),$n.currentTime,.03),YE(),!0}function tv(i){for(let t of i)Kp.add(t);let e=()=>{ev()&&removeEventListener("pointerdown",e,!0)};addEventListener("pointerdown",e,!0)}function hl(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(Z0[i]??-1e9)<n||(Z0[i]=r,(window.__sonidos||(window.__sonidos=[])).push("pieza:"+i),Kp.add(i),!ev()||!Xp[i]))return;let a=$n.createBufferSource(),s=$n.createGain();a.buffer=Xp[i],a.playbackRate.value=t,s.gain.value=e*(Q0[i]||1),a.connect(s).connect(ul.entrada),a.start()}var nv={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},JE=new Set(["y","o","no"]),iv="A-Za-z_áéíóúñÁÉÍÓÚÑ",Yp=`\\w${iv.slice(7)}`,$E=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Yp}])|(?![${Yp}.]))|([${iv}\\d][${Yp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function ZE(i){let e=[],t=$E,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(JE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Jp(i){if(typeof i!="string")return null;let e=ZE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=o();for(;a("p","o");){t++;let m=o(),_=g;g=b=>_(b)||m(b)}return g}function o(){let g=l();for(;a("p","y");){t++;let m=l(),_=g;g=b=>_(b)&&m(b)}return g}function l(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],_=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(_)m={n:+_[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let b=null;return y=>{let x=y.__t??globalThis.performance.now();return g(y)?(b??(b=x),x-b>=m.n*1e3):(b=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return u()}function u(){let g=f(),m=r();if(a("id","entre")){t++;let _=f();if(!a("p","y"))throw 0;t++;let b=f();return y=>{let x=g(y);return x>=_(y)-1e-9&&x<=b(y)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let _=f(),b=m.op,y=h();if(y&&(b==="=="||b==="!="))return b==="=="?M=>Math.abs(g(M)-_(M))<=y(M)+1e-9:M=>Math.abs(g(M)-_(M))>y(M)+1e-9;if(y)throw 0;let x=(M,S)=>typeof M=="number"&&typeof S=="number"?Math.abs(M-S)<1e-9:M===S;return{"==":M=>x(g(M),_(M)),"!=":M=>!x(g(M),_(M)),"<":M=>g(M)<_(M)-1e-9,">":M=>g(M)>_(M)+1e-9,"<=":M=>g(M)<=_(M)+1e-9,">=":M=>g(M)>=_(M)-1e-9}[b]}return g}function h(){if(a("op","±"))return t++,f();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=f();if(!a("op",")"))throw 0;return t++,g}return null}function f(){let g=d();for(;a("op","+")||a("op","-");){let m=e[t++].op,_=d(),b=g;g=m==="+"?y=>b(y)+_(y):y=>b(y)-_(y)}return g}function d(){let g=p();for(;a("op","*")||a("op","/");){let m=e[t++].op,_=p(),b=g;g=m==="*"?y=>b(y)*_(y):y=>b(y)/_(y)}return g}function p(){if(a("op","-")){t++;let g=p();return m=>-g(m)}return v()}function v(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&nv[g.id]){let _=nv[g.id];t++;let b=[];if(!a("op",")"))for(b.push(s());a("op",",");)t++,b.push(s());if(!a("op",")"))throw 0;return t++,y=>_(...b.map(x=>x(y)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:_=>m in _?_[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var $p=["secundaria","prepa","examen"],QE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function av(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return nT(await t.json(),e)}function rv(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var eT=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function tT(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return $p.includes(i)?i:"secundaria"}function nT(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=tT()}={}){let a=QE.filter(S=>!(S in i)),s=[],o=$p.indexOf(r),l=S=>$p.indexOf(S.nivel||"secundaria")<=o,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),u=(i.derivadas||[]).map(S=>{let C=t[S.id]||Jp(S.formula);return!C&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,C]});function h(S){let C={...S};for(let[P,R]of u)R&&(C[P]=R(C));return C}let f=(S,C,P,R)=>{if(P)return P;let H=Jp(C);if(!H)return s.push(`${R} ${S}: ${C}`),null;let O=U=>!!H(h(U));return O.durante=H.durante,O},d=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),p=(S,C,P)=>{let R=S.id||`${P}${C+1}`,H=f(R,S.se_cumple,e[R],"paso"),O=(S.textos||[]).map((q,k)=>({f:f(`${R}.textos${k+1}`,q.si,null,"texto"),texto:q.texto})).filter(q=>q.f),U=S.pide_respuesta,j=typeof U=="object"&&U?U:{},X=U?{variable:j.variable||"respuesta",unidad:j.unidad??eT(S.se_cumple),etiqueta:j.etiqueta||S.titulo||rv(S.texto),opciones:j.opciones||S.opciones||null,boton:j.boton||null}:null;return{id:R,titulo:S.titulo||rv(S.texto),corto:S.corto,apunta:S.apunta||null,texto:O.length?q=>O.find(k=>k.f(q))?.texto??S.texto:S.texto,control:S.control||(S.apunta?d[S.apunta]||S.apunta:null),hecho:H||(()=>!1),manual:!H,cadaCuadro:!!H?.durante,pide:X}},v=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:f(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(l).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((C,P)=>{let R=typeof C=="string",H=R?C:C.texto,O=!R&&C.se_cumple?f(`${S.id}.${P+1}`,C.se_cumple,null,"reto"):null;return{...R?{}:C,texto:H,f:O,manual:!O}})})),m=(i.guia||[]).map((S,C)=>p(S,C,"paso")),_={antes:(i.cuidado?.antes||[]).map((S,C)=>p(S,C,"antes")),despues:(i.cuidado?.despues||[]).map((S,C)=>p(S,C,"despues")),seguridad:i.cuidado?.seguridad||[]},b=Object.fromEntries([..._.antes,...m,..._.despues].map(S=>[S.id,S])),y=i.orden_guiame||null;for(let S of y||[])b[S]||a.push(`orden_guiame: ${S}`);let{nota:x,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(C=>[C,S.nodo]))),controles:i.controles||[],controlDe:d,pasos:m,cuidado:_,guiame:y?y.filter(S=>b[S]).map(S=>b[S]):m,arranqueGuia:M,errores:v,resumenErrores:v.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(l).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var si=i=>document.getElementById(i),Qp=()=>innerWidth<600,ta=i=>!!i&&!i.hidden&&i.getClientRects().length>0,dl={guia:0,conocer:0,avisos:0},vu=()=>{let i=si("pasos");return ta(i)&&!i.classList.contains("minimizada")},_u=()=>ta(si("conocer-banda"))||si("b-conocer")?.getAttribute("aria-pressed")==="true";function sv(){let i=si("pasos");!Qp()||!vu()||!si("pasos-pastilla")||(i.classList.add("minimizada"),dl.guia++)}function iT(){if(!Qp()||!_u())return;let i=si("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),dl.conocer++):ta(si("ficha"))&&(si("ficha").hidden=!0,dl.conocer++)}var rT="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function Zp(i){if(!Qp()||!ta(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(rT)].filter(o=>!i.contains(o)&&!o.closest(".aviso")&&ta(o)&&!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0&&o.right>n.left&&o.left<n.right),a=o=>r.some(l=>l.bottom>o-4&&l.top<o+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let o=8;o<=t.height;o+=8)for(let l of[n.top+o,n.top-o])if(!(l<t.top+4||l>s||a(l))){i.style.top=`${Math.round(l-t.top)}px`,dl.avisos++;return}}var ov=!1;function aT(){if(ov||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;ov=!0,window.__paneles=dl,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=si("pasos"),t=si("conocer-banda"),n=si("ficha"),r={guia:vu(),conocer:_u(),ficha:ta(n)},a=()=>{let l={guia:vu(),conocer:_u(),ficha:ta(n)};l.guia&&!r.guia?iT():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&sv(),r={guia:vu(),conocer:_u(),ficha:ta(n)}},s=new MutationObserver(a);for(let l of[e,t,n,si("b-conocer")])l&&s.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let o=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>Zp(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),Zp(l))};document.querySelectorAll(".aviso").forEach(o),new MutationObserver(l=>{for(let c of l)for(let u of c.addedNodes)u.nodeType===1&&(u.matches?.(".aviso")&&o(u),u.querySelectorAll?.(".aviso").forEach(o))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(Zp)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}aT();var sT=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function lv(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},o=p=>t.includes(p.id),l=[...i].sort((p,v)=>o(v)-o(p)||p.x-v.x||p.y-v.y),c=p=>[p.y+n,p.y-n-p.h,p.y+n+p.h+2,p.y-n-2*p.h-2].map(v=>({x:p.x-p.w/2,y:v})),u=p=>(a||c)(p).map((v,g)=>{let m=Math.min(Math.max(v.x,s.x0),Math.max(s.x0,s.x1-p.w));return{x:m,y:v.y,lugar:g,x0:m,y0:v.y,x1:m+p.w,y1:v.y+p.h}}),h=[],f={},d=!1;for(let p of l){let v=u(p),g=v.filter(_=>_.y0>=s.y0&&_.y1<=s.y1),m=(g.length?g:v).find(_=>h.every(b=>!sT(_,b,r)));if(m)h.push(m),f[p.id]={x:m.x,y:m.y,lugar:m.lugar};else if(o(p)){let _=g[0]||v[0];h.push(_),f[p.id]={x:_.x,y:_.y,lugar:_.lugar},d=!0}else f[p.id]=null,d=!0}if(d)for(let p of i)o(p)||(f[p.id]=null);return f}var cv=!1;function oT({cada:i=120}={}){if(cv||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;cv=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let o=document.getElementById("rotulos");if(!o||o.hidden||!o.getClientRects().length)return;let l=o.getBoundingClientRect(),c=[],u=new Map,h=0;for(let p of o.querySelectorAll(".rotulo")){if(p.hidden||p.style.display==="none"){p.classList.remove("kit-encimado");continue}let v=p.getBoundingClientRect();if(!v.width||!v.height)continue;let g=p.__kx||0,m=p.__ky||0,_="r"+h++;c.push({id:_,x:v.left-g+v.width/2,y:v.top-m,w:v.width,h:v.height}),u.set(_,p)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let f=[];for(let p of c)u.get(p.id).matches(".elegida, .del-paso, [data-elegida]")&&f.push(p.id);if(t&&s-t.t<4e3){let p=null,v=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<v&&(v=m,p=g.id)}p&&!f.includes(p)&&f.push(p)}let d=lv(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:f,margen:2,lugares:p=>[0,1,2,3].map(v=>({x:p.x-p.w/2,y:p.y+v*(p.h+3)}))});for(let p of c){let v=u.get(p.id),g=d[p.id];if(v.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(p.x-p.w/2)),_=Math.round(g.y-p.y);(m||_)&&r.corridos++,(m!==(v.__kx||0)||_!==(v.__ky||0))&&(v.__kx=m,v.__ky=_,v.style.translate=m||_?`${m}px ${_}px`:"")}}requestAnimationFrame(a)}oT();var tr=i=>document.getElementById(i),uv=(i,e,t)=>Math.min(t,Math.max(e,i));function hv(i){tr("ficha-titulo").textContent=i[0],tr("ficha-sirve").textContent=i[1],tr("ficha-uso").textContent=i[2],tr("ficha-error").textContent=i[3],tr("ficha").hidden=!1}function dv({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=Pa(),f=new Hr({color:h.uniforms.uColor.value}),d=null,p={nombre:null,t:0,i:0,f:.4};function v(y){if(d?.nombre===y)return;g();let x=i[y];if(!x)return;let M=[];x.traverse(R=>{R.isMesh&&R.material.userData?.tipo&&e(R)===y&&M.push(R)});let S=[],C=new Map;for(let R of M){if(R.material.userData.tipo==="vidrio"){let H=new va(new hs(R.geometry,30),f);H.renderOrder=3,R.add(H),S.push(H)}else{let H=Zr(R,u,h);H.renderOrder=3,S.push(H)}if(R.material.isShaderMaterial){if(!C.has(R.material)){let H=R.material.clone();H.uniforms.uSol=$r,H.uniforms.uAtenuar={value:0},C.set(R.material,H)}R.userData.materialOriginal=R.material,R.material=C.get(R.material)}}let P=[];x.traverse(R=>{R.userData?.cvJunta&&R.material.uniforms?.uElegida&&e(R)===y&&(R.material.uniforms.uElegida.value=1,P.push(R))}),d={nombre:y,base:M,extras:S,juntas:P},tr("etiqueta").textContent=o(y),c()}function g(){if(d){for(let y of d.extras)y.parent?.remove(y),y.isLineSegments&&y.geometry.dispose();for(let y of d.juntas)y.material.uniforms.uElegida.value=0;for(let y of d.base)y.userData.materialOriginal&&(y.material.dispose(),y.material=y.userData.materialOriginal,delete y.userData.materialOriginal);d=null,tr("etiqueta").hidden=!0,tr("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(y,x){let M=1/0,S=1/0,C=-1/0,P=-1/0;for(let R=0;R<8;R++){let H=new T(R&1?y.max.x:y.min.x,R&2?y.max.y:y.min.y,R&4?y.max.z:y.min.z).project(n),O=(H.x+1)/2*x.width,U=(1-H.y)/2*x.height;M=Math.min(M,O),C=Math.max(C,O),S=Math.min(S,U),P=Math.max(P,U)}return{x0:M,y0:S,x1:C,y1:P}}function _(){let y=new Tt;for(let x of d.base)y.expandByObject(x);return y}function b(){let y=tr("etiqueta"),x=tr("etiqueta-linea");if(!d||!l()){y.hidden=!0,x.toggleAttribute("hidden",!0);return}let M=_(),S=M.getCenter(new T).project(n),{r:C,arriba:P,abajo:R}=s(),H=a.getBoundingClientRect(),O=(S.x+1)/2*C.width,U=(1-S.y)/2*C.height;if(S.z>1||O<0||O>C.width||U<0||U>C.height){y.hidden=!0,x.toggleAttribute("hidden",!0);return}y.hidden=!1,x.toggleAttribute("hidden",!1);let j=y.offsetWidth,X=y.offsetHeight,q=8,k=26,W=m(M,C),se=(De,ee)=>De+p.f*(ee-De),ue=[{lx:W.x1+k+j/2,ly:U,aire:C.width-q-(W.x1+k+j),dx:se(O,W.x1),dy:U},{lx:W.x0-k-j/2,ly:U,aire:W.x0-k-j-q,dx:se(O,W.x0),dy:U},{lx:O,ly:W.y0-k-X/2,aire:W.y0-k-X-P,dx:O,dy:se(U,W.y0)},{lx:O,ly:W.y1+k+X/2,aire:R-(W.y1+k+X),dx:O,dy:se(U,W.y1)}],Me=De=>[uv(De.lx,j/2+q,C.width-j/2-q),uv(De.ly,P+X/2,Math.max(P+X/2,R-X/2))],J=performance.now();if(p.nombre!==d.nombre||J-p.t>250){let De=B=>{let[K,te]=Me(B);return[-.4,0,.4].every(N=>!t({clientX:C.left+K+N*j,clientY:C.top+te}))},ee=(B,K)=>K.aire>B.aire?K:B,pe=ue.map((B,K)=>({q:B,i:K})).filter(B=>B.q.aire>=0),I=pe.filter(B=>De(B.q)),Q=B=>B.find(K=>K.i<2)||(B.length?B.reduce((K,te)=>ee(K.q,te.q)===te.q?te:K):null),w=Q(I)||Q(pe);p.i=w?w.i:ue.indexOf(ee(ee(ue[0],ue[1]),ee(ue[2],ue[3])));let E=ue[p.i],L=p.i===0?W.x1:p.i===1?W.x0:O,z=p.i<2?U:p.i===2?W.y0:W.y1;p.f=[.4,.6,.2,0,.8].find(B=>t({clientX:C.left+O+B*(L-O),clientY:C.top+U+B*(z-U)})===d.nombre)??.4,p.nombre=d.nombre,p.t=J,ue[p.i]={...E,dx:O+p.f*(L-O),dy:U+p.f*(z-U)}}let le=ue[p.i],[fe,de]=Me(le);y.dataset.lado=String(ue.indexOf(le));let ye=C.left-H.left,me=C.top-H.top;y.style.left=`${ye+fe}px`,y.style.top=`${me+de}px`;let Ae=x.querySelector("line"),Le=x.querySelector("circle");Ae.setAttribute("x1",String(fe)),Ae.setAttribute("y1",String(de)),Ae.setAttribute("x2",String(le.dx)),Ae.setAttribute("y2",String(le.dy)),Le.setAttribute("cx",le.dx),Le.setAttribute("cy",le.dy)}return{seleccionar:v,quitar:g,colocar:b,caja:_,rectPantalla:m,material:h,actual:()=>d}}function lT(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function bu(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let f=e(h);return typeof f=="string"?r(f):f!==!1&&(r(""),t.reset()),f};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let f of i.opciones){let d=document.createElement("button");d.type="button",d.className="boton",d.textContent=String(f),d.dataset.valor=String(f),d.addEventListener("click",()=>a(f)),h.append(d)}return t.append(h,n),t.addEventListener("submit",f=>f.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=i.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(o,l,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(s,u,n),t.addEventListener("submit",h=>{h.preventDefault();let f=lT(l.value);if(!Number.isFinite(f)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(f)}),t}var na=i=>document.getElementById(i),pv=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function fv({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(d){l.activa=d,l.paso=0,l.marcados=0,l.usado={};let p=na("paso-acciones");p&&(p.dataset.paso=""),d&&o&&o({...s||{}})}function u(d){if(!l.activa)return;for(;l.paso<i.length&&i[l.paso].hecho(d);)l.paso++;let p=Math.min(l.paso+1,i.length),v=l.paso>=i.length;na("paso-num").textContent=v?"¡Listo!":`Paso ${p} de ${i.length}`,v&&n?.(),na("paso-texto").textContent=v?t:pv(i[l.paso],d);let g=v?null:i[l.paso],m=g?.acciones,_=na("paso-acciones");if(_.dataset.paso!==String(v?-1:l.paso)){_.dataset.paso=String(v?-1:l.paso);let b=(m||[]).map(([y,x])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=y,M.addEventListener("click",x),M});g?.pide&&a&&b.push(bu(g.pide,y=>a(g.pide.variable,y,g))),_.replaceChildren(...b),_.hidden=!b.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),na("pasos-barra-txt").textContent=`${p}/${i.length}`,na("pasos-relleno").style.width=`${Math.min(l.paso,i.length)/i.length*100}%`,na("pasos-pastilla").textContent=v?"¡Listo!":`Paso ${p} · ${i[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((b,y)=>{b.dataset.estado=y<l.paso?"hecho":y===l.paso?"actual":"",b.setAttribute("aria-label",`${y+1}. ${i[y].titulo}${y<l.paso?" (hecho)":""}`)})}function h(d){let p=i[l.paso];return p?{paso:p,n:l.paso+1,de:i.length,texto:pv(p,d),control:typeof p.control=="function"?p.control(d):p.control,sentido:p.sentido?.(d)??0,cadaCuadro:!!p.cadaCuadro}:null}function f(d=na("pasos-lista")){d.replaceChildren(...i.map((p,v)=>{let g=document.createElement("li");return g.textContent=p.titulo,g.dataset.corto=p.corto||p.titulo,g.dataset.k=String(v),g}))}return{G:l,reiniciar:c,evaluar:u,actual:h,llenarLista:f,pasos:i}}var xu=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function mv(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function gv(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([o,l])=>[l,String(i.errores[o]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":xu(a)]]}function vv(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}function _v(i,{sesion:e,alEntrar:t,alSalir:n}={}){let r=i.filter(a=>a.f).map(a=>({e:a,activo:!1}));return{revisar(a){let s=[];for(let o of r){let l=!!o.e.f(a);l&&!o.activo?(o.e.cuenta&&e?.error(o.e.id),s.push(o.e),t?.(o.e,a)):!l&&o.activo&&n?.(o.e,a),o.activo=l}return s},reiniciar(){for(let a of r)a.activo=!1},activos:()=>r.filter(a=>a.activo).map(a=>a.e.id)}}var Ii=i=>document.getElementById(i);function oi(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function bv({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},f={activo:!1,t0:0,reloj:0,i:0},d=t?.length?t:e?[e]:[],p=()=>d[f.i],v=new Proxy({},{get:(U,j)=>p()?.[j]});function g(U=!0,j="preguntas"){Ii("prueba").hidden=!U,U&&(j==="preguntas"&&(h.i=0,h.aciertos=0,m()),Ii("prueba-cerrar").focus())}function m(){let[U,j,X,q]=i[h.i],k=Ii("prueba-cuerpo"),W=document.createElement("p");W.className="prueba-num",W.textContent=`Pregunta ${h.i+1} de ${i.length}`;let se=document.createElement("p");se.className="prueba-pregunta",se.textContent=U,se.id="prueba-q";let ue=document.createElement("div");ue.className="prueba-ops",ue.setAttribute("role","group"),ue.setAttribute("aria-labelledby","prueba-q");let Me=document.createElement("p");Me.className="prueba-explica",Me.hidden=!0;let J=document.createElement("div");J.className="prueba-botones";let le=j.map((fe,de)=>de);if(c)for(let fe=le.length-1;fe>0;fe--){let de=Math.floor(Math.random()*(fe+1));[le[fe],le[de]]=[le[de],le[fe]]}le.forEach(fe=>{let de=j[fe],ye=document.createElement("button");ye.type="button",ye.className="prueba-op",ye.textContent=de,ye.dataset.k=String(fe),ye.addEventListener("click",()=>{let me=fe===X;me&&h.aciertos++,n?.pregunta(me),ue.querySelectorAll("button").forEach(Le=>{Le.disabled=!0,+Le.dataset.k===X&&(Le.dataset.estado="bien")}),me||(ye.dataset.estado="mal"),Me.textContent=(me?"¡Correcto! ":`No: es «${j[X]}». `)+q,Me.hidden=!1;let Ae=h.i===i.length-1;J.replaceChildren(oi(Ae?"Ver resultado":"Siguiente",()=>{Ae?_():(h.i++,m())},!0)),J.querySelector("button").focus()}),ue.appendChild(ye)}),J.append(oi("Saltar al reto",b)),h.i===0&&r&&J.append(oi("Resumen de la sesión",()=>{g(!1),r(!0)})),k.replaceChildren(W,se,ue,Me,J)}function _(){n?.examen(h.aciertos,i.length);let U=document.createElement("p");U.className="prueba-resultado",U.textContent=`${h.aciertos} de ${i.length} bien`;let j=document.createElement("p");j.className="prueba-explica",j.textContent=h.aciertos===i.length?a:s;let X=document.createElement("div");X.className="prueba-botones",X.append(oi("Reto práctico",b,!0),oi("Repetir preguntas",()=>g(!0))),Ii("prueba-cuerpo").replaceChildren(U,j,X)}function b(){let U=document.createElement("p");U.className="prueba-pregunta",U.textContent=v.titulo;let j=document.createElement("p");j.className="prueba-explica",j.textContent=v.texto;let X=document.createElement("div");X.className="prueba-botones",X.append(oi(v.boton,R,!0));let q=[U,j,X];if(d.length>1){let k=document.createElement("p");k.className="prueba-num",k.textContent=`Reto ${f.i+1} de ${d.length}`,q.unshift(k),X.append(oi("Otro reto",()=>{P(f.i+1),b()}))}Ii("prueba-cuerpo").replaceChildren(...q)}let y=null,x=null,M=document.documentElement;function S(){x?.disconnect(),x=null,y?.remove(),y=null,M.style.removeProperty("--reto-alto")}function C(){S();let U=p(),j=U?.pide;if(!u||!j)return;y=document.createElement("section"),y.id="kit-reto-campo",y.className="kit-reto-campo",y.setAttribute("aria-label","Respuesta del reto");let X=document.createElement("p");X.className="paso-texto",X.textContent=U.datos?.texto||U.texto;let q=document.createElement("div");q.className="kit-reto-respuesta",q.append(bu({etiqueta:j.etiqueta,unidad:j.unidad,opciones:j.opciones,boton:j.boton||"Listo"},W=>u.alResponder(j.variable,W,U))),y.append(X,q),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(y);let k=()=>{y&&M.style.setProperty("--reto-alto",`${y.offsetHeight+10}px`)};k(),typeof ResizeObserver=="function"&&(x=new ResizeObserver(k),x.observe(y))}function P(U){return!f.activo&&d.length&&(f.i=(U%d.length+d.length)%d.length),p()}function R(){g(!1),l&&p().arranque&&l({...p().arranque}),p().empezar?.(p()),Object.assign(f,{activo:!0,t0:performance.now()}),Ii("reto-reloj").hidden=!1,clearInterval(f.reloj),f.reloj=setInterval(()=>{let U=v.limite-(performance.now()-f.t0);Ii("reto-reloj").textContent=`Reto · ${xu(Math.max(0,U))}`,Ii("reto-reloj").classList.toggle("poco",U<2e4),U<=0&&O(!1,v.fueraDeTiempo,"tiempo")},250),C(),p().alEmpezar?.(p())}function H(U,{final:j=!1}={}){if(!f.activo)return null;let X=(p().condiciones||[]).find(q=>q.f&&!q.f(U));return X?j?(O(!1,`Faltó: ${X.texto.charAt(0).toLowerCase()}${X.texto.slice(1)}.`,"condicion"),!1):null:(O(!0),!0)}function O(U,j="",X=U?"logrado":"tiempo"){if(!f.activo)return;let q=performance.now()-f.t0;f.activo=!1,clearInterval(f.reloj),Ii("reto-reloj").hidden=!0,S();let k=p();n?.reto({ok:U,ms:Math.round(q),motivo:X,...k.id?{reto:k.id}:{}});let W=document.createElement("p");W.className="prueba-resultado",W.textContent=U?`¡Lo lograste en ${xu(q)}!`:"Esta vez no";let se=document.createElement("p");se.className="prueba-explica",se.textContent=U?typeof k.bien=="function"?k.bien(q):k.bien:j;let ue=document.createElement("div");ue.className="prueba-botones",U&&d.length>1?ue.append(oi("Siguiente reto",()=>{P(f.i+1),b()},!0),oi("Repetir reto",R)):ue.append(oi("Repetir reto",R,!0)),ue.append(oi("Cerrar",()=>g(!1))),n&&r&&ue.append(oi("Resumen de la sesión",()=>{g(!1),r(!0)})),Ii("prueba-cuerpo").replaceChildren(W,se,ue),Ii("prueba").hidden=!1,ue.querySelector("button").focus(),U&&o(30)}return{abrir:g,mostrarReto:b,empezarReto:R,terminarReto:O,revisar:H,irReto:P,actual:p,retos:d,reto:f,estado:h,campo:()=>y}}function xv(i,e={}){let t=(i.condiciones||[]).map(n=>n.texto.charAt(0).toLowerCase()+n.texto.slice(1)).join("; ");return{id:i.id,titulo:i.titulo||"Reto",texto:t?`${i.texto} Debes cumplir: ${t}.`:i.texto,boton:`Empezar reto (${i.tiempo_s} s)`,limite:i.tiempo_s*1e3,arranque:i.arranque||{},condiciones:i.condiciones||[],pide:i.pide||null,bien:"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo.",datos:i,...e}}var cT=1e6,ef=1e6,uT=`
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,hT=`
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
}`;function dT({color:i="8CC4EC",opacidad:e=.55}={}){let t={uColor:{value:new Pe("#"+i)},uOpacidad:{value:e},uNivel:{value:ef},uSol:$r,uAtenuar:Ns},n=r=>{let a=new hn({vertexShader:uT,fragmentShader:hT,transparent:!0,depthWrite:!1,side:r?Qt:Ki,uniforms:{...t,uFondo:{value:r?1:0}}});return a.userData.tipo="liquido",a.userData.hex=i,a};return{frente:n(!1),fondo:n(!0),uniforms:t}}function yv(i,e){e?.color&&(i.uColor.value.set("#"+e.color),i.uOpacidad.value=Math.min(1,e.opacidad??.55))}function pT(i){let e=i.attributes.position,t=i.index,n=new T,r=t?t.count:e.count,a=new Float32Array(r*3);for(let s=0;s<r;s++)n.fromBufferAttribute(e,t?t.getX(s):s),a[s*3]=n.x,a[s*3+1]=n.y,a[s*3+2]=n.z;return a}function fT(i,e,t,n){let r=0,a=[[0,0,0],[0,0,0],[0,0,0]],s=[];for(let o=0;o<i.length;o+=9){for(let l=0;l<3;l++)a[l][0]=i[o+l*3]-t,a[l][1]=i[o+l*3+1]-e,a[l][2]=i[o+l*3+2]-n;if(!(a[0][1]>=0&&a[1][1]>=0&&a[2][1]>=0)){s.length=0;for(let l=0;l<3;l++){let c=a[l],u=a[(l+1)%3];if(c[1]<=0&&s.push(c),c[1]<=0!=u[1]<=0){let h=c[1]/(c[1]-u[1]);s.push([c[0]+(u[0]-c[0])*h,0,c[2]+(u[2]-c[2])*h])}}for(let l=1;l+1<s.length;l++){let c=s[0],u=s[l],h=s[l+1];r+=c[0]*(u[1]*h[2]-u[2]*h[1])-c[1]*(u[0]*h[2]-u[2]*h[0])+c[2]*(u[0]*h[1]-u[1]*h[0])}}}return r/6}function tf(i,{contenido:e=null,tabla:t=null,raiz:n=null}={}){let r=i.isMesh?i:null;if(r||i.traverse(x=>{!r&&x.isMesh&&(r=x)}),!r)throw new Error(`${i.name}: no tiene malla`);r.updateWorldMatrix(!0,!1);let a=dT();r.material=a.frente,r.renderOrder=-1;let s=new pt(r.geometry,a.fondo);s.renderOrder=-2,s.raycast=()=>{},r.add(s);let o=pT(r.geometry),l=new Float32Array(o.length),c=-1/0;for(let x=1;x<o.length;x+=3)c=Math.max(c,o[x]);let u=[];for(let x=0;x<o.length;x+=3)o[x+1]>c-2e-4&&u.push(new T(o[x],o[x+1],o[x+2]));let h=new Oe().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),f=1,d={nodo:i,malla:r,contenido:e,tabla:t,uniforms:a.uniforms,nivel:ef,total:0,cap:0,pico:new T,centro:new T,eje:new T(0,1,0),radio:0,calibracion:1,bocaY:0,inclinacion:0,_v:-1,get volumen(){return e?e.volumen:d._manual??0},set volumen(x){if(e)throw new Error("con contenido, el volumen cambia con agregar/sacar");d._manual=x},actualizar(x=!1){r.updateWorldMatrix(!0,!1);let M=r.matrixWorld,S=x||!M.equals(h);S&&(h.copy(M),_());let C=d.volumen;return(S||Math.abs(C-d._v)>1e-6)&&(d._v=C,d.nivel=y(C),a.uniforms.uNivel.value=d.nivel),r.visible=C>.005,e?.apariencia&&yv(a.uniforms,e.apariencia()),d},capacidad:()=>d.cap,exceso:()=>Math.max(0,d.volumen-d.cap),alturaDe:x=>y(x),pintar:x=>yv(a.uniforms,x)},p=0,v=0,g=0,m=0;function _(){let x=r.matrixWorld.elements;p=1/0,v=-1/0,g=0,m=0;for(let P=0;P<o.length;P+=3){let R=o[P],H=o[P+1],O=o[P+2],U=x[0]*R+x[4]*H+x[8]*O+x[12],j=x[1]*R+x[5]*H+x[9]*O+x[13],X=x[2]*R+x[6]*H+x[10]*O+x[14];l[P]=U,l[P+1]=j,l[P+2]=X,g+=U,m+=X,j<p&&(p=j),j>v&&(v=j)}g/=o.length/3,m/=o.length/3,d.total=b(v+1),d.centro.set(0,0,0);let M=1/0,S=new T;for(let P of u)S.copy(P).applyMatrix4(r.matrixWorld),d.centro.add(S),S.y<M&&(M=S.y,d.pico.copy(S));d.centro.divideScalar(u.length||1),d.radio=0;for(let P of u)S.copy(P).applyMatrix4(r.matrixWorld),d.radio=Math.max(d.radio,Math.hypot(S.x-d.centro.x,S.z-d.centro.z));d.bocaY=d.centro.y,d.fondoY=p;let C=new T(0,1,0).applyMatrix3(new He().setFromMatrix4(r.matrixWorld)).normalize();d.inclinacion=Math.acos(Math.min(1,Math.max(-1,C.y))),d.cap=Math.min(d.total,b(M)),d.eje.set(0,1,0).applyMatrix3(new He().setFromMatrix4(r.matrixWorld)).normalize()}function b(x){return Math.abs(fT(l,x,g,m))*cT*f}function y(x){if(!(x>0))return-ef;if(x>=d.total)return v+1e-4;let M=p,S=v;for(let C=0;C<32;C++){let P=(M+S)/2;b(P)<x?M=P:S=P}return(M+S)/2}if(d.actualizar(!0),t?.length>1&&d.inclinacion<.02){if(!n){let P=i.name.replace(/_liquido$/,"");for(let R=i.parent;R&&!n;R=R.parent)R.name===P&&(n=R)}n||(n=i.parent);let[x,M]=t[Math.round((t.length-1)*.6)],S=n.localToWorld(new T(0,M,0)).y,C=b(S);C>0&&x>0&&(f=x/C,d.calibracion=f,d.actualizar(!0))}return d}var mT=`
varying vec3 vN; varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,gT=`
uniform vec3 uSeco, uMojado, uCentro, uSol; uniform float uRadio, uAtenuar;
varying vec3 vN; varying vec3 vW;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float d = distance(vW, uCentro);
  float k = 1.0 - smoothstep(uRadio * 0.8, uRadio, d);          // el color avanza desde donde cayó la gota
  vec3 c = mix(uSeco, uMojado, k);
  float l = dot(n, uSol) * 0.5 + 0.5;
  c = mix(c * vec3(0.62, 0.64, 0.8), c, smoothstep(0.26, 0.31, l));
  float gris = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, mix(mix(c, vec3(gris), 0.7), vec3(0.42), 0.4), uAtenuar);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;function nf(i="E6BE4A"){let e=new hn({vertexShader:mT,fragmentShader:gT,side:en,uniforms:{uSeco:{value:new Pe("#"+i)},uMojado:{value:new Pe("#"+i)},uCentro:{value:new T},uRadio:{value:0},uSol:$r,uAtenuar:Ns}});return e.userData.tipo="mancha",e.userData.hex=i,e.userData.anim=null,e}function Us(i,e,t,{radio:n=.012,dur:r=1.5}={}){let a=i.uniforms;a.uMojado.value.set("#"+t),a.uCentro.value.copy(e),a.uRadio.value=0,i.userData.anim={t:0,dur:r,radio:n}}function rf(i,e){let t=i.userData.anim;if(!t)return!1;t.t+=e;let n=Math.min(1,t.t/t.dur);return i.uniforms.uRadio.value=t.radio*(1-(1-n)**2),n>=1&&(i.userData.anim=null),!0}function pl(i){i.uniforms.uRadio.value=0,i.userData.anim=null}var vT=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,_T=i=>i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055,bT=i=>{let e=parseInt(String(i).replace("#",""),16);return[e>>16&255,e>>8&255,e&255].map(t=>vT(t/255))},xT=i=>i.map(e=>Math.round(Math.min(1,Math.max(0,_T(e)))*255).toString(16).padStart(2,"0")).join("").toUpperCase();function Mv(i){let e=0,t=[0,0,0];for(let[n,r]of i){if(!(r>0)||!n)continue;let a=bT(n);for(let s=0;s<3;s++)t[s]+=a[s]*r;e+=r}return e?xT(t.map(n=>n/e)):null}function af(i,e){let t=Object.keys(e?.colores||{}).map(Number).sort((r,a)=>r-a);if(!t.length||i==null)return e?.papel_seco||null;let n=t.reduce((r,a)=>Math.abs(a-i)<Math.abs(r-i)?a:r,t[0]);return e.colores[String(n)]}function Sv(i){let e=Array.isArray(i)?i:i?.sustancias||[];return Object.fromEntries(e.map(t=>[t.id,t]))}var Ev=44668359215096343e-23,yT=10**-10.33,Tv=.033,MT=1.2;function wv(i,e,t){let n=10**-i,r=1e-14/n;return t?e*n/(r-n)-n:n*(n-r)/(e-n+r)}var ST=(i,e)=>i/(i+e);function sf(i){let e=i*i,t=Ev*i,n=Ev*yT,r=e+t+n;return[e/r,t/r,n/r]}function Av(i){let e={};for(let[r,a]of Object.entries(i)){let s=a.acido_neto_mol_L;r==="bicarbonato"?e[r]={tipo:"bicarbonato",C:-s}:s>0?e[r]={tipo:"acido",C:s,Ka:wv(a.ph,s,!1)}:s<0?e[r]={tipo:"sal",C:-s,Ka:wv(a.ph,-s,!0)}:e[r]={tipo:"nada",C:0}}function t(r,a,s,o){if(!(o>0))return null;let l=h=>{let f=10**h,[,d,p]=sf(f),v=1e-14/f+s/o*(d+2*p);for(let[g,m]of r)v+=g/o*ST(m,f);return f+a/o-v},c=-14.5,u=.5;for(let h=0;h<60;h++){let f=(c+u)/2;l(f)>0?u=f:c=f}return 10**((c+u)/2)}function n(r={}){let a={mL:{},co2:0,burbujas:0,get volumen(){let s=0;for(let o in this.mL)s+=this.mL[o];return s},agregar(s,o){return o>0&&e[s]&&(this.mL[s]=(this.mL[s]||0)+o),this},sumar(s,o){let l=s.volumen;if(!(l>0)||!(o>0))return this;let c=Math.min(1,o/l);for(let u in s.mL)this.mL[u]=(this.mL[u]||0)+s.mL[u]*c;return this.co2+=s.co2*c,this},vaciar(){return this.mL={},this.co2=0,this.burbujas=0,this},sacar(s){let o=this.volumen,l=n();if(!(o>0)||!(s>0))return l;let c=Math.min(1,s/o);for(let h in this.mL){let f=this.mL[h]*c;l.mL[h]=f,this.mL[h]-=f,this.mL[h]<1e-9&&delete this.mL[h]}let u=this.co2*c;return l.co2=u,this.co2-=u,l},composicion(){let s=[],o=0,l=-this.co2;for(let[c,u]of Object.entries(this.mL)){let h=e[c],f=h.C*u/1e3;h.tipo==="acido"?s.push([f,h.Ka]):h.tipo==="sal"?(s.push([f,h.Ka]),o+=f):h.tipo==="bicarbonato"&&(o+=f,l+=f)}return{debiles:s,na:o,carb:Math.max(0,l),V:this.volumen/1e3}},h(){let s=this.composicion();return t(s.debiles,s.na,s.carb,s.V)},ph(){let s=this.h();return s?-Math.log10(s):null},paso(s){let o=this.composicion();if(!(o.V>0)||!(o.carb>0))return this.burbujas=0,0;let l=t(o.debiles,o.na,o.carb,o.V),c=o.carb/o.V*sf(l)[0],h=Math.max(0,c-Tv)*o.V*(1-Math.exp(-s/MT));return this.co2+=h,this.burbujas=s>0?h/s:0,this.burbujas},efervescente(){let s=this.composicion();if(!(s.V>0)||!(s.carb>0))return!1;let o=t(s.debiles,s.na,s.carb,s.V);return s.carb/s.V*sf(o)[0]>Tv*1.02},principal(){let s=null;for(let o in this.mL)(!s||this.mL[o]>this.mL[s])&&(s=o);return s},mezclada(){return Object.values(this.mL).filter(s=>s>1e-9).length>1},clonar(){let s=n();return s.mL={...this.mL},s.co2=this.co2,s}};for(let[s,o]of Object.entries(r))a.agregar(s,o);return a}return{mezcla:n,especies:e}}var of=i=>i==null?null:Math.min(14,Math.max(1,Math.round(i)));var Iv={1:"rojo",2:"rojo",3:"rojo anaranjado",4:"naranja",5:"amarillo anaranjado",6:"amarillo",7:"verde",8:"verde azulado",9:"azul",10:"azul",11:"azul violeta",12:"violeta",13:"violeta",14:"morado"},Rv="#1d2433",lf="#5b6576",ET="#f6f3ea",fl="#e2554f",Dv="#3f51b5",Cv=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,TT=i=>i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055;function Di(i,e,t){let n=parseInt(i,16),r=parseInt(e,16),a=[n>>16&255,n>>8&255,n&255],s=[r>>16&255,r>>8&255,r&255];return a.map((o,l)=>Math.round(TT(Cv(o/255)*(1-t)+Cv(s[l]/255)*t)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}function wT(i,e){let t=Math.round(i*.045),n=i-2*t,r=n/7,a=Math.min(r*.62,e*.13),s=Math.max(13,r*.3),o=Math.min(a*1.55,e*.19),l=t+s*1.6,c=l+a+o+s*1.5,u=[l,c],h=[];for(let d=1;d<=14;d++){let p=d<=7?0:1,v=(d-1)%7,g=t+v*r;h.push({n:d,x0:g+r*.06,x1:g+r*.94,y0:u[p],y1:u[p]+a,cx:g+r/2,rielY:u[p]+a})}let f=c+a+o+s*.4;return{m:t,fw:r,fh:a,num:s,riel:o,filas:u,campos:h,espera:{cx:i/2,y:f},alto:e}}function cf(i,e){let t=i.fw*.5;if(e>=1&&e<=14){let n=i.campos[e-1];return{x:n.cx-t/2,y:n.rielY+i.fh*.08,ancho:t}}return{x:i.espera.cx-t/2,y:i.espera.y,ancho:t}}function Nv(i,e,t,n){let r=wT(e,t);i.clearRect(0,0,e,t),i.fillStyle=ET,uf(i,r.m*.4,r.m*.4,e-r.m*.8,r.filas[1]+r.fh+r.riel+r.num*.6-r.m*.4,14),i.fill(),i.strokeStyle="rgba(29,36,51,.18)",i.lineWidth=1.5,i.stroke(),i.textAlign="center",i.textBaseline="alphabetic";for(let c of r.campos)i.fillStyle="#"+n.colores[String(c.n)],uf(i,c.x0,c.y0,c.x1-c.x0,c.y1-c.y0,4),i.fill(),i.fillStyle=Rv,i.font=`700 ${Math.round(r.num)}px system-ui, sans-serif`,i.fillText(String(c.n),c.cx,c.y0-r.num*.35);let a=(c,u,h,f,d)=>{let p=r.campos[c-1],v=r.campos[u-1],g=r.filas[f]+r.fh+r.riel-r.num*.25;i.strokeStyle=d?fl:"rgba(29,36,51,.35)",i.lineWidth=d?3:1.2,i.beginPath(),i.moveTo(p.x0+2,g-r.num*.9),i.lineTo(p.x0+2,g-r.num*.6),i.lineTo(v.x1-2,g-r.num*.6),i.lineTo(v.x1-2,g-r.num*.9),i.stroke(),i.fillStyle=d?fl:lf,i.font=`${d?800:600} ${Math.round(r.num*.82)}px system-ui, sans-serif`,i.fillText(h,(p.x0+v.x1)/2,g+r.num*.25)};if(a(1,6,"ácido (menos de 7)",0,n.escala),a(7,7,"neutro",0,n.escala),a(8,14,"básico (más de 7)",1,n.escala),n.pos>=1&&!n.arrastre){let c=r.campos[n.pos-1];i.strokeStyle=Rv,i.lineWidth=3,uf(i,c.x0-3,c.y0-3,c.x1-c.x0+6,c.y1-c.y0+6,6),i.stroke()}if(n.fantasma>=1){let c=cf(r,n.fantasma);if(i.save(),i.globalAlpha=.9,Pv(i,c.x,c.y,c.ancho,r.fh*1.25,n.tira,n.papel,!0),i.restore(),Lv(i,"Aquí va",c.x+c.ancho/2,c.y+r.fh*1.25+r.num*.9,r.num*.8,Dv),n.pos>=1&&!n.arrastre){let u=cf(r,n.pos);Lv(i,"Elegiste",u.x+u.ancho/2,u.y+r.fh*1.25+r.num*.9,r.num*.8,fl)}}let s=cf(r,n.pos);n.arrastre&&(s={...s,x:n.arrastre.x-s.ancho/2,y:n.arrastre.y-r.fh*.3});let o=n.pos>=1&&!n.arrastre?r.fh*1.25:r.fh*1.9;if(Pv(i,s.x,s.y,s.ancho,o,n.tira,n.papel,!1),n.pos===0&&!n.arrastre&&(i.fillStyle=lf,i.font=`600 ${Math.round(r.num*.85)}px system-ui, sans-serif`,i.textAlign="left",i.fillText("Tu tira: arrástrala",s.x+s.ancho+r.num*.6,s.y+r.num*.9),i.fillText("junto a su color",s.x+s.ancho+r.num*.6,s.y+r.num*2),i.textAlign="center"),n.guia&&!n.arrastre){let c=.5+.5*Math.sin((n.t||0)/220),u=s.x+s.ancho/2,h=s.y-r.num*(.4+.35*c);i.fillStyle=fl,i.beginPath(),i.moveTo(u,h),i.lineTo(u-r.num*.6,h-r.num*.9),i.lineTo(u+r.num*.6,h-r.num*.9),i.closePath(),i.fill()}if(n.segundos!=null&&!n.tira.seca){let c=n.segundos>30;i.textAlign="right",i.fillStyle=c?fl:lf,i.font=`${c?800:600} ${Math.round(r.num*.85)}px system-ui, sans-serif`,i.textBaseline="bottom",i.fillText(c?"Más de 30 s: ya se corrió":`Mojada hace ${Math.floor(n.segundos)} s`,e-r.m,t-r.m*.5),i.textBaseline="alphabetic",i.textAlign="center"}let l={x0:s.x-r.fw*.25,x1:s.x+s.ancho+r.fw*.25,y0:s.y-r.fh*.3,y1:s.y+o+r.fh*.2};return{...r,tira:l}}function Pv(i,e,t,n,r,a,s,o){let l=Math.min(r*.45,n*1.3);i.fillStyle="#"+(a.deslavado?Di(s,"F4F1E6",.35):s),i.fillRect(e,t,n,r);let c=a.hex||s;if(a.deslavado&&(c=Di(c,"F4F1E6",Math.min(.55,a.deslavado))),a.hex2?(i.fillStyle="#"+c,i.fillRect(e,t,n/2,l),i.fillStyle="#"+a.hex2,i.fillRect(e+n/2,t,n/2,l),i.fillStyle="#"+Di(c,a.hex2,.5),i.fillRect(e+n*.3,t,n*.4,l)):(i.fillStyle="#"+c,i.fillRect(e,t,n,l)),a.corrido){let u=i.createLinearGradient(0,t+l,0,t+l+r*.5*Math.min(1,a.corrido));u.addColorStop(0,"#"+c),u.addColorStop(1,"#"+s),i.fillStyle=u,i.fillRect(e,t+l,n,r*.5*Math.min(1,a.corrido))}a.mancha&&(i.fillStyle="#E8852C",i.beginPath(),i.ellipse(e+n*.55,t+l*.55,n*.32,l*.3,.4,0,Math.PI*2),i.fill()),i.lineWidth=o?2:1.4,i.strokeStyle=o?Dv:"rgba(29,36,51,.55)",o&&i.setLineDash([5,4]),i.strokeRect(e,t,n,r),i.setLineDash([])}function Lv(i,e,t,n,r,a){i.fillStyle=a,i.font=`800 ${Math.round(r)}px system-ui, sans-serif`,i.fillText(e,t,n)}function uf(i,e,t,n,r,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Ov(i,e,t){if(t>i.filas[1]+i.fh+i.riel+i.num*.6)return 0;let n=0,r=1/0;for(let a of i.campos){let s=Math.hypot(e-a.cx,(t-(a.y0+a.y1)/2)*.8);s<r&&(r=s,n=a.n)}return n}var Fv=new Set,Uv=window.__avisosError||(window.__avisosError=[]),hf="",Cr=null,Bs=null,AT=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,RT=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function li(i,e=""){let t=RT(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),Fv.has(n)||(Fv.add(n),console.error(`[${hf||"kit"}] ${e}`,i),AT.test(t))?!1:(Uv.push(n),kv(),!0)}function Bv(i=""){if(hf=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&li(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}li(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>li(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>li("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function kv(){if(!document.body){addEventListener("DOMContentLoaded",kv,{once:!0});return}if(!Cr){document.getElementById("aviso-error")?.remove(),Cr=document.createElement("div"),Cr.id="aviso-error",Cr.setAttribute("role","alert"),Cr.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",Bs=document.createElement("div"),Bs.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{Cr.hidden=!0}),Cr.append(e,Bs,t),document.body.append(Cr)}Bs.textContent="";for(let e of Uv.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,Bs.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${hf||"instrumento"} · ${CT()}`,Bs.append(i),Cr.hidden=!1}function CT(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var Gv="codice-lienzo-seguro",PT=4096,LT=()=>{try{return localStorage.getItem(Gv)==="1"}catch{return!1}},pf=new URLSearchParams(location.search).get("seguro");if(pf==="0")try{localStorage.removeItem(Gv)}catch{}var IT={activo:pf==="1"||pf!=="0"&&LT(),porVigia:!1};function Hv(i,e=IT.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var zv=i=>Math.max(1,Math.min(PT,Math.round(i)));function DT(i,e=i){let t=document.createElement("canvas");return t.width=zv(i),t.height=zv(e),Hv(t,!0),t}var df=null;function NT(i,e=.6){try{if(!i||!i.width||!i.height)return null;df||(df=DT(16,16));let t=Hv(df,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,o=255;for(let l=0;l<r.length;l+=4){let c=(r[l]+r[l+1]+r[l+2])/3;a+=c,c>s&&(s=c),c<o&&(o=c)}return{media:a/256,max:s,min:o}}catch{return null}}var OT=(i,e=14)=>!!i&&i.max<=e;function Vv({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,o=0,l=!0,c={fallas:0,ultima:null},u=()=>{s=0;let f=!1;try{f=!!t()}catch{return}if(!f||!l)return;let d=e(),p=NT(d);if(c.ultima=p,!OT(p)||(c.fallas=++o,o>2))return;let v="";try{v=n?.()||""}catch{}li(`${i} quedó en negro${o>1?" también en modo seguro":""}${v?` (${v})`:""}`,o>1?"campo, 2.ª vez":"campo");try{r?.(o)}catch(g){li(g,"modo seguro")}},h=()=>{clearTimeout(s);try{l=!!t()}catch{l=!1}s=setTimeout(u,a)};return h.ahora=()=>{l=!0,u()},h.estado=c,h.debe=()=>{try{return!!t()}catch{return!1}},h}function jv({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,o=!1,l={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),o||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return l;r=u;try{if(!t())return l;let f=e();if(!f||!f.width||f.getBoundingClientRect().width<2)return l;let d=f.getContext("webgl2")||f.getContext("webgl");if(!d||d.isContextLost())return l;let p=[255,255,255,255],v=[0,0,0,0],g=d.drawingBufferWidth,m=d.drawingBufferHeight,_=new Uint8Array(Math.max(g,m)*4),b=x=>{for(let M=0;M<x*4;M++){let S=M&3;_[M]<p[S]&&(p[S]=_[M]),_[M]>v[S]&&(v[S]=_[M])}};for(let x=0;x<12;x++)d.readPixels(0,Math.floor(m*(x+.5)/12),g,1,d.RGBA,d.UNSIGNED_BYTE,_),b(g),d.readPixels(Math.floor(g*(x+.5)/12),0,1,m,d.RGBA,d.UNSIGNED_BYTE,_),b(m);let y=v.every((x,M)=>x-p[M]<=4);if(a++,l.revisiones=a,l.ultima={plano:y,alfa:v[3]},!y)return s=0,l;if(l.planas++,++s>=2){o=!0;let x="";try{x=n?.()||""}catch{}li(`${i} quedó vacía${x?` (${x})`:""}`,"3D")}}catch{}return l};return c.estado=l,c}var FT=1.25,UT=160;function Wv({holgura:i=1.25,cuadros:e=160}={}){FT=Math.max(1,i),UT=Math.max(8,e|0)}var yu=["ligera","media","alta"],Mu={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},BT=1e3/24,kT=1e3/12,zT=45,GT=250,HT=3e3;function VT(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var jT=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,WT=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function qT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function XT({gl:i,nav:e=globalThis.navigator||{}}={}){let t=VT(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return jT.test(t)?(s="ligera",o=`dibujo por software (${t})`):n&&n<=2?(s="ligera",o=`memoria de ${n} GB`):WT.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:n??null,nucleos:r}}function qv({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad")||al("calidad"),r=yu.includes(n)?n:null,a=XT({gl:i?.getContext?.()||qT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?new URLSearchParams(t).get("calidad")?"?calidad= en el enlace":"ajustes del aparato":a.razon,t:0}],get p(){return Mu[s.nivel]},dpr(p=globalThis.devicePixelRatio||1){return Math.min(p,Mu[s.nivel].dpr)},dprCampo(p=globalThis.devicePixelRatio||1){return Math.min(p,Mu[s.nivel].dprCampo)},poner:h,bajar:f,cuadro:d,cps:0},o=0,l=[],c=0;function u(p=!1){let v=Mu[s.nivel];if(Wv({holgura:v.holgura,cuadros:v.cuadros}),!p)try{e?.(v,s)}catch(g){console.warn("calidad:",g)}}function h(p,v=""){return!yu.includes(p)||p===s.nivel?!1:(s.nivel=p,s.historia.push({nivel:p,razon:v,t:Math.round(performance.now())}),u(),!0)}function f(p="cuadros lentos"){let v=yu.indexOf(s.nivel);return v>0?h(yu[v-1],p):!1}function d(p=performance.now()){let v=p-o;if(o=p,!(v>0)||v>GT||(l.push(v),l.length<zT))return;let g=[...l].sort((_,b)=>_-b),m=g[g.length>>1];s.cps=Math.round(1e3/m),l=[],!(s.forzada||p-c<HT)&&(m>kT&&s.nivel!=="ligera"?(c=p,h("ligera",`${s.cps} cuadros por segundo`)):m>BT&&(c=p,f(`${s.cps} cuadros por segundo`)))}return u(!0),globalThis.__calidad=s,s}function Xv(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let u=e/Math.max(l,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(l*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(o,0,0,h.width,h.height),s.image=h,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function ff(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);n.visible!==o&&(n.visible=o),o||t++}),t}tv(["gotero","tira"]);Bv("ph");var ce=i=>document.getElementById(i),r_=(i,e,t)=>Math.min(t,Math.max(e,i)),Da=i=>i*i*(3-2*i),mf=new URLSearchParams(location.search).get("captura"),KT=["tiras-ph","gotero"],YT=KT.map(i=>fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})),JT=av("ph.json"),$T=fetch("sustancias.json").then(i=>i.json()),ZT=fetch("tiras-ph.json").then(i=>i.json()),sn=["vinagre","limon","agua","agua_jabonosa","bicarbonato"],rr={vinagre:"Vinagre",limon:"Limón",agua:"Agua",agua_jabonosa:"Agua con jabón",bicarbonato:"Bicarbonato",mezcla:"Vaso chico"},xl={vinagre:"el vinagre",limon:"el limón",agua:"el agua",agua_jabonosa:"el agua con jabón",bicarbonato:"el bicarbonato",mezcla:"la mezcla del vaso chico"},QT={vinagre:["VINAGRE"],limon:["JUGO DE","LIMÓN"],agua:["AGUA"],agua_jabonosa:["AGUA CON","JABÓN"],bicarbonato:["AGUA CON","BICARBO-","NATO"]},Tu=.05,Kv=[-.1,-.05,0,.05,.1],aa=-.06,yf=20,Oi={x:0,z:.035,lado:.09,alto:.006},Ut={x:.108,z:.03,r:.0125,alto:.07},Mt={x:-.108,z:.068,r:.0125,alto:.04},It={x:-.14,z:.12,r:.019,alto:.034},Yv={x:.03,z:.125},ks=30,F={modo:"normal",conocer:!1,tabla:{},orden:[],fantasma:0,escala:0,gotas_desde_lectura:0},a_=null,Nt=null,Vs={},wu=null,Vn=null,lt={},St={m:null,liq:null},Ge={muestra:null,hex:null,hex2:null,mancha:!1,tMojada:0,gotas:0};function js(){let i={};for(let e of Object.keys(Nt?.inicial||{}))e in F&&(i[e]=F[e]);return Nt?Nt.derivar(i):i}var Na=qv({alCambiar:(i,e)=>{jt.setPixelRatio(e.dpr()),i.contornoMin>0&&Kt.children.length&&ff(Kt,i.contornoMin),Ml(),We()}}),jt=new ru({antialias:Na.p.antialias,alpha:!0,preserveDrawingBuffer:mf==="portada"});jt.setPixelRatio(Na.dpr());jt.setClearColor(0,0);var Kt=new go,wt=new Wt(30,1,.005,10),ew=new T(-.5,.78,.55).normalize(),In,yl=null,Gs=null,Cn=null,Iu="completa",Ws=!1,Ni=!0,We=()=>{Ni=!0};function s_(i){let e=Ci.degToRad(wt.fov),t=2*Math.atan(Math.tan(e/2)*wt.aspect);return i/Math.sin(Math.min(e,t)/2)*(wt.aspect<1?.72:1.04)}function gf(i){let e=(t,n,r,a)=>{let s=new T(...t);return{p:s.clone().addScaledVector(new T(...n).normalize(),s_(wt.aspect<1&&a||r)),t:s}};return i==="frascos"?e([0,.045,-.055],[0,.42,1],.115,.105):i==="tira"?e([.01,.005,.06],[0,1.25,1],.085,.08):e([0,wt.aspect<1?.012:.02,.03],[0,.95,1],.17,.142)}function o_(i){wt.position.copy(i.p),In&&(In.target.copy(i.t),In.update()),wt.lookAt(i.t)}function l_(i,e){if(!e){o_(i),Cn=null;return}Cn={t0:performance.now(),dur:e,p0:wt.position.clone(),p1:i.p,q0:In.target.clone(),q1:i.t}}function Dr(i,e=!1){Ml(),Ws=!1,Iu=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),l_(gf(i),e?0:850)}function Ml(){let i=ce("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;jt.setSize(e,t,!1),jt.domElement.style.width=`${e}px`,jt.domElement.style.height=`${t}px`,wt.aspect=e/t,wt.updateProjectionMatrix(),We()}var ir={},Du=[],Mf=[],nr={},Pr={},ui=[],Sf=null,ht=null,tw=null,nw=[],pi=null,sa=null,Bi=.07,Nr=.008,Hs=null,ar=null,vl=null,Au=[],zs=null,Dn=null,Ir=null,Lr=null,Zn=null,Ui=(i,e,t="toon")=>Gp({name:i,userData:{cv_tipo:t,cv_hex:e}});function ia(i,e,t=6e-4){let n=new pt(i,e);return t&&Zr(n,t),n}var vf=(i,e=28)=>new fs(i.map(([t,n])=>new re(t,n)),e),ra=(i,e,t,n)=>{let r=new pt(i,new $t({visible:!1}));return n&&r.position.copy(n),r.userData.nombre=e,t.add(r),Mf.push(r),r};var iw=new Set(["tira","envase","envase_tapa","pipeta","carta","vaso_chico","bote","azulejo"]),rw=i=>iw.has(i)||sn.some(e=>i===`frasco_${e}`||i===`gotero_${e}`);function aw(i){for(;i;){let e=i.userData?.nombre;if(e&&rw(e))return e;i=i.parent}return null}function sw(i){let e=document.createElement("canvas");e.width=256,e.height=200;let t=e.getContext("2d");t.fillStyle="#f6f3ea",t.fillRect(0,0,256,200),t.fillStyle="#1d2433",t.textAlign="center",t.textBaseline="middle";let n=i.length>2?46:54;t.font=`800 ${n}px system-ui, sans-serif`,i.forEach((a,s)=>t.fillText(a,128,100+(s-(i.length-1)/2)*n*1.08,236));let r=new us(e);return r.colorSpace=kn,r.anisotropy=4,r}function ow(){let i=new cn;i.name="envase",i.userData.nombre="envase";let e=ia(new Zt(Ut.r,Ut.r,Ut.alto,28),Ui("envase_blanco","F1EFE8"));e.position.y=Ut.alto/2,i.add(e);let t=ia(new Zt(Ut.r+3e-4,Ut.r+3e-4,.012,28,1,!0),Ui("envase_franja","6DB64A"),0);t.position.y=Ut.alto*.45,i.add(t);let n=new cn;n.userData.nombre="envase_tapa";let r=ia(new Zt(Ut.r+.0012,Ut.r+.0012,.012,28),Ui("envase_tapa","E2554F"));return r.position.y=.006,n.add(r),n.position.y=Ut.alto,i.add(n),ra(new Zt(.019,.019,.018,10),"envase_tapa",n,new T(0,.006,0)),ra(new Zt(.02,.02,Ut.alto+.02,10),"envase",i,new T(0,Ut.alto/2,0)),i.position.set(Ut.x,0,Ut.z),{g:i,tapa:n}}function lw(){let i=new cn;i.name="bote",i.userData.nombre="bote";let e=Ui("bote","8E9AA8"),t=ia(new Zt(It.r,It.r*.85,It.alto,28,1,!0),e);t.position.y=It.alto/2,t.material=t.material.clone(),t.material.side=en,i.add(t);let n=ia(new _a(It.r*.85,28),Ui("bote_fondo","6F7B89"),0);return n.rotation.x=-Math.PI/2,n.position.y=.001,i.add(n),ra(new Zt(It.r*1.15,It.r*1.15,It.alto,10),"bote",i,new T(0,It.alto/2,0)),i.position.set(It.x,0,It.z),i}function cw(){let i=new cn;i.name="vaso_chico",i.userData.nombre="vaso_chico";let e=new pt(vf([[0,0],[Mt.r,0],[Mt.r+4e-4,Mt.alto],[Mt.r-.0011,Mt.alto],[Mt.r-.0013,.0016],[0,.0016]],32),Ui("vaso_chico_vidrio","D6EAF7","vidrio"));i.add(e);let t=new pt(vf([[0,.0017],[Mt.r-.0014,.0017],[Mt.r-.0012,Mt.alto-5e-4],[0,Mt.alto-5e-4]],32));return t.name="vaso_chico_liquido",i.add(t),ra(new Zt(Mt.r*1.4,Mt.r*1.4,Mt.alto,10),"vaso_chico",i,new T(0,Mt.alto/2,0)),i.position.set(Mt.x,0,Mt.z),{g:i,interior:t}}function uw(){let i=new cn;i.name="pipeta",i.userData.nombre="pipeta";let e=Ui("pipeta_plastico","EEF1F3");i.add(ia(vf([[7e-4,0],[.0011,0],[.0029,.014],[.0029,.112],[.0055,.118],[.0075,.13],[.0072,.145],[.004,.152],[0,.153]]),e));for(let t=1;t<=3;t++){let n=ia(new Zt(.00295,.00295,5e-4,16),Ui("pipeta_raya","7D8796"),0);n.position.y=.03+t*.012,i.add(n)}return ra(new Zt(.012,.012,.16,10),"pipeta",i,new T(0,.08,0)),i}function hw([i,e]){i.traverse(c=>{/^tiras_ph/.test(c.name)&&(ir[c.name]=c)});let t=ir.tiras_ph_carta;i.position.set(Yv.x-t.position.x,0,Yv.z-t.position.z),Kt.add(i),i.updateMatrixWorld(!0),ht=ir.tiras_ph_tira,Kt.attach(ht),ht.userData.nombre="tira",t.userData.nombre="carta",ht.rotation.set(0,0,0),ht.position.set(0,0,0),ht.updateMatrixWorld(!0);let n=new Tt().setFromObject(ht),r=new Tt().setFromObject(ir.tiras_ph_zona);Bi=n.max.x-n.min.x,Nr=Math.max(.004,r.max.x-r.min.x),pi=nf(Vn.papel_seco),sa=nf(Vn.papel_seco),ht.traverse(c=>{if(!c.isMesh||c.parent?.isMesh&&c.geometry===c.parent.geometry)return;let u=c,h=!1;for(;u;)u===ir.tiras_ph_zona&&(h=!0),u=u.parent;c.material=h?pi:sa,h?tw=c:nw.push(c)}),ra(new Kn(Bi+.012,.01,.026),"tira",ht,new T((n.min.x+n.max.x)/2,.004,0)),sn.forEach((c,u)=>{let h=u===0?e:e.clone(!0),f={};h.traverse(d=>{/^gotero/.test(d.name)&&(f[d.name]=d)}),h.position.set(Kv[u],0,aa),h.userData.nombre=`frasco_${c}`,h.userData.id=c,f.gotero_tapa.userData.nombre=`gotero_${c}`,Kt.add(h),lt[c]={m:wu.mezcla({[c]:yf}),raiz:h,tapa:f.gotero_tapa,bulbo:f.gotero_bulbo,gota:f.gotero_gota,liquido:f.gotero_liquido,x:Kv[u],contaminado:!1,tinte:null,tapa0:f.gotero_tapa.position.clone(),punta:-f.gotero_gota.position.y,nodos:f},ra(new Zt(.021,.021,.085,10),`frasco_${c}`,h,new T(0,.0425,0)),ra(new Zt(.011,.011,.05,10),`gotero_${c}`,f.gotero_tapa,new T(0,.012,0))});let a=ia(new Kn(Oi.lado,Oi.alto,Oi.lado),Ui("azulejo","FBFBF8"));a.position.set(Oi.x,Oi.alto/2,Oi.z),a.userData.nombre="azulejo",Kt.add(a);let s=new pt(new Kn(.42,.002,.3),Ui("mesa_ph","C9CFD8"));s.position.set(0,-.0011,.035),Kt.add(s),{g:Hs,tapa:ar}=ow(),Kt.add(Hs),vl=lw(),Kt.add(vl);let o=cw();zs=o.g,Kt.add(zs),Dn=uw(),Kt.add(Dn),Ir=new pt(new xa(.0019,12,8),new $t({color:"#6aa7d8"})),Ir.visible=!1,Ir.raycast=()=>{},Kt.add(Ir),Zn=new pt(new _a(.012,24),new $t({color:"#c9b46a",transparent:!0,opacity:.45,depthWrite:!1})),Zn.rotation.x=-Math.PI/2,Zn.visible=!1,Zn.raycast=()=>{},Kt.add(Zn),Lr=new ma(new xa(8e-4,8,6),new $t({color:"#ffffff",transparent:!0,opacity:.85}),28),Lr.count=0,Lr.raycast=()=>{},Lr.renderOrder=2,zs.add(Lr);let l=[];for(let c of[i,ht,...sn.map(u=>lt[u].raiz),Hs,vl,zs,Dn])c.traverse(u=>{u.isMesh&&u.material?.visible!==!1&&!l.includes(u)&&l.push(u)});for(let c of l){if(c.parent?.isMesh&&c.geometry===c.parent.geometry||c===Lr)continue;!c.material.isShaderMaterial&&!c.material.userData?.tipo&&(c.material=Gp(c.material));let u=c.material.userData?.tipo;u==="liquido"||c.name==="vaso_chico_liquido"||(Du.push(c),u==="toon"&&!c.children.some(h=>h.isMesh&&h.geometry===c.geometry)&&Zr(c,6e-4))}for(let c of sn){let u=lt[c],h=[];u.raiz.traverse(_=>{_.isMesh&&_.material?.name==="etiqueta"&&h.push(_)}),u.raiz.updateMatrixWorld(!0);let f=new Tt;h.forEach(_=>f.expandByObject(_));let d=f.isEmpty()?.024:(f.max.y-f.min.y)*.92,p=f.isEmpty()?.03:(f.max.y+f.min.y)/2,v=f.isEmpty()?.0168:(f.max.z-f.min.z)/2+4e-4,g=new Zt(v,v,d,24,1,!0,-.62,1.24),m=new pt(g,new $t({map:sw(QT[c]),transparent:!1}));m.position.set(0,p,0),m.rotation.y=0,m.raycast=()=>{},u.raiz.add(m),u.rotulo=m}for(let c of sn){let u=lt[c];u.liq=tf(u.liquido,{tabla:Nt.datos.tabla_gotero||dw})}St.liq=tf(o.interior,{}),pw()}var dw=[[0,.0025],[5,.01074],[10,.01831],[15,.02588],[20,.03345],[25,.04102],[30,.04859]];function pw(){let i=(t,n,r=()=>!0)=>{nr[t]||(nr[t]={material:Pa(),mallas:[]});for(let a of n)a.traverse(s=>{if(!s.isMesh||s.parent?.isMesh&&s.geometry===s.parent.geometry||s.material?.visible===!1)return;let o=s.material.userData?.tipo;if(o!=="toon"&&o!=="metal"&&o!=="mancha"||!r(s))return;let l=Zr(s,.0015,nr[t].material);l.visible=!1,l.renderOrder=2,nr[t].mallas.push(l)})},e=(t,n,r=[.02,.03,.02])=>{let a=new pt(new Kn(...r),new $t({visible:!1}));a.position.copy(n),a.raycast=()=>{};let s=new cn;return s.add(a),t.add(s),a};i("envase",[Hs],t=>{let n=t;for(;n&&n!==ar;)n=n.parent;return!n}),i("tapa",[ar]),Pr.tapa=[e(ar,new T(0,.006,0),[.03,.012,.03])],Pr.envase=[e(Hs,new T(0,Ut.alto*.6,0))],i("tira",[ht]),Pr.tira=[e(ht,new T(Bi*.55,.004,0),[Bi*.6,.006,.012])],i("pipeta",[Dn]),Pr.pipeta=[e(Dn,new T(0,.13,0))],i("bote",[vl]),nr.vaso={material:Pa(),mallas:[]},Pr.vaso=[e(zs,new T(0,Mt.alto*.6,0))];for(let t of sn){let n=lt[t];i(`frasco_${t}`,[n.raiz],r=>r.material.name==="etiqueta"),Pr[`frasco_${t}`]=[e(n.raiz,new T(0,.03,0))],i(`gotero_${t}`,[n.tapa]),Pr[`gotero_${t}`]=[e(n.tapa,new T(0,.03,0),[.015,.03,.015])]}}var ae={id:null,pose:"cerrado",k:1,de:null,a:null,t0:0,dur:450,activo:!1,pend:0,tSig:0,tHold:0,gota:null,sucio:null,otro:null},g3=new T;function hi(){return ht.updateMatrixWorld(!0),ht.localToWorld(new T(Nr*.5,4e-4,0))}var Ef=()=>new T(Mt.x+.003,Mt.alto,Mt.z),Nu=()=>St.liq?.nivel>0&&St.m.volumen>.004?St.liq.nivel:.0017;function c_(i,e){let t=lt[i];return new T(e.x-t.x,e.y+t.punta,e.z-aa)}function u_(i,e,t){let n=lt[i];if(e==="cerrado")return n.tapa0.clone();if(e==="otro"){let a=lt[ae.otro];return new T(a.x-n.x,n.tapa0.y+.006,0)}let r=t==="la_tira"?hi():Ef();return e==="bajo"?r.y=t==="la_tira"?Oi.alto+.0012:Nu()-.004:r.y+=.022,c_(i,r)}function sr(i,e,t=F.gotero_sobre,n=450){let r=lt[i];ae.id=i,ae.de=r.tapa.position.clone(),ae.a=u_(i,e,t),ae.pose=e,ae.k=0,ae.t0=performance.now(),ae.dur=n,e!=="cerrado"&&(F.gotero_sobre=t),We()}function fw(i,e,t){let n=Math.max(i.y,e.y,.142);if(Math.abs(i.x-e.x)+Math.abs(i.z-e.z)<.002)return new T().lerpVectors(i,e,Da(t));if(t<.3){let a=Da(t/.3);return new T(i.x,i.y+(n-i.y)*a,i.z)}if(t<.72){let a=Da((t-.3)/.42);return new T(i.x+(e.x-i.x)*a,n,i.z+(e.z-i.z)*a)}let r=Da((t-.72)/.28);return new T(e.x,n+(e.y-n)*r,e.z)}var Ou=()=>ae.id&&ae.k>=1&&ae.pose==="fuera";function Tf(i,e=!1){if(F.gotero_fuera!=="nada"&&F.gotero_fuera!==i){if(!e){Qn(`Primero regresa el gotero ${xl[F.gotero_fuera].replace(/^el /,"del ").replace(/^la /,"de la ")} a su frasco: toca ese frasco.`);return}wl(F.gotero_fuera,!0)}if(ae.de&&ae.k<1&&ae.pose!=="cerrado")return;let t=F.tira==="seca"||F.tira==="mojada"&&Ge.muestra&&F.tira_de===i?"la_tira":"el_vaso";F.gotero_fuera=i,yn.vidrio(),Li(6),sr(i,"fuera",t)}function wl(i=ae.id,e=!1){if(!i)return;let t=lt[i];ae.sucio&&(t.m.sumar(ae.sucio,.1),t.contaminado=!0,t.tinte=ae.sucio.tinte||t.tinte,ae.sucio=null,Al()),e?(t.tapa.position.copy(t.tapa0),ae.k=1,ae.pose="cerrado",ae.de=null,ae.id=null):sr(i,"cerrado"),ae.activo=!1,ae.pend=0,ae.gota=null,F.gotero_fuera="nada",F.gotero_sobre="nada",F.punta_toco=!1,F.gotero_cambiado=!1,yn.vidrio(),We()}function mw(i=performance.now()){Ou()&&(ae.activo=!0,ae.pend=Math.max(ae.pend,1),ae.tHold=i,ae.tSig=i)}function gw(){ae.activo=!1,We()}function vw(){ae.gota&&ae.gota.fase==="crece"&&(ae.gota=null,lt[ae.id].gota.visible=!1),ae.activo=!1,ae.pend=0}function Jv(i){if(!(!Ou()&&ae.pose!=="bajo"))if(i){sr(ae.id,"bajo",F.gotero_sobre,260),F.punta_toco=!0;let e=F.gotero_sobre;e==="el_vaso"&&St.m.volumen>0?(ae.sucio=St.m.clonar(),ae.sucio=ae.sucio.sacar(.1)):e==="la_tira"&&(Ge.muestra&&(ae.sucio=Ge.muestra.clonar()),ae.sucio||(ae.sucio=wu.mezcla({agua:.01})),ae.sucio.tinte=Ge.hex||Vn.papel_seco,Uu(F.gotero_fuera,1)),Li(20)}else sr(ae.id,"fuera",F.gotero_sobre,260)}function _w(i){let e=ae.id,t=lt[i];ae.otro=i,sr(e,"otro",F.gotero_sobre,500),setTimeout(()=>{t.m.sumar(lt[e].m.clonar(),.3),t.contaminado=!0,Al(),F.gotero_cambiado=!0,yn.vidrio(),We(),setTimeout(()=>{ae.id===e&&ae.pose==="otro"&&(F.gotero_cambiado=!1,sr(e,"cerrado"),F.gotero_fuera="nada",F.gotero_sobre="nada")},2600)},520)}function Al(){F.frascos_contaminados=sn.filter(i=>lt[i].contaminado).length}function h_(i,e,t,n,r){ae.gota={fase:"cae",t0:performance.now(),de:e.clone(),a:t.clone(),dur:Math.max(160,900*Math.sqrt(Math.max(.001,e.y-t.y))),alLlegar:n},Ir.material.color.set("#"+Di(r||"8CC4EC","4F86C6",.35))}function bw(i){let e=lt[i];e.tapa.updateMatrixWorld(!0);let t=e.gota.getWorldPosition(new T),n=F.gotero_sobre,r=n==="la_tira"?hi():new T(t.x,Nu(),t.z);h_(i,t,r,()=>{let a=e.m.sacar(Tu);n==="la_tira"?(Uu(i,1,a),hl("gotero")):(St.m.sumar(a,Tu),i==="vinagre"?F.vaso_vinagre_gotas++:i==="bicarbonato"&&(F.vaso_bicarbonato_gotas++,F.gotas_desde_lectura++),hl("gotero",{gan:.7})),Li(4),F.respondio=!1,We()},If(e.m))}var nt={pose:"envase",de:null,t0:0,dur:600,arr:null,a:null};function wf(i){return i==="envase"?{p:new T(Ut.x,Ut.alto-.01,Ut.z),q:new Et().setFromEuler(new Un(0,0,Math.PI/2))}:i==="bote"?{p:new T(It.x-.02,.012+Au.length*6e-4,It.z),q:new Et().setFromEuler(new Un(0,.4,.15))}:{p:new T(Oi.x-Bi/2,Oi.alto+3e-4,Oi.z),q:new Et}}function Fu(i,e=600,t=null){nt.de=t||{p:ht.position.clone(),q:ht.quaternion.clone()},nt.a=i,nt.pose=i,nt.t0=performance.now(),nt.dur=e,We()}function Af(){if(F.tira!=="ninguna"){Qn(F.tira==="seca"?"Ya hay una tira nueva en el azulejo: ponle una gota.":"Primero tira la usada al bote: arrástrala hasta el bote, al frente a la izquierda.");return}F.envase_cerrado=!1,yn.pinza(),Object.assign(Ge,{muestra:null,hex:null,hex2:null,mancha:!1,tMojada:0,gotas:0}),Object.assign(F,{tira:"seca",tira_de:"nada",gotas_en_la_tira:0,tiempo_mojada_s:0,ph_de_la_tira:0,posicion_en_la_carta:0,sumergio:!1,tira_reusada:!1,zona_tocada:!1,respondio:!1,respuesta:"nada"}),F.fantasma=0,F.escala=0,pl(pi),pl(sa),Ru(pi,Vn.papel_seco),Ru(sa,Vn.papel_seco),Zn.visible=!1,ht.visible=!0,Fu("azulejo",650,wf("envase")),We()}function d_(){F.envase_cerrado||(F.envase_cerrado=!0,yn.pinza(),Li(6),We())}function Ru(i,e){i.uniforms.uSeco.value.set("#"+e),i.userData.hex=e}function Uu(i,e=1,t=null){if(F.tira==="ninguna")return;let n=t||lt[i]?.m.clonar()||St.m.clonar(),r=i==="mezcla"?"mezcla":i,a=n.ph(),s=af(a,Vn);Ge.muestra&&F.tira_de!==r?(Ge.hex2=s,F.tira_reusada=!0,F.tiras_reusadas++,Us(pi,hi(),Di(Ge.hex,s,.5),{radio:Nr*1.3,dur:1.2})):Ge.muestra||(Ge.muestra=n,Ge.hex=s,Ge.tMojada=performance.now(),F.tira_de=r,F.tira="mojada",r==="mezcla"&&F.tiras_vaso++,Us(pi,hi(),s,{radio:Nr*1.05,dur:1.5})),Ge.gotas+=e,F.gotas_en_la_tira=Ge.gotas,Ge.gotas>3&&!F.tira_reusada&&(Us(sa,hi(),s,{radio:Math.min(Bi*.6,.006*(Ge.gotas-2)),dur:1.2}),Zn.visible=!0,Zn.position.copy(hi()).setY(Oi.alto+2e-4),Zn.position.z+=.008,Zn.material.color.set("#"+Di(s,"FFFFFF",.4)),Zn.scale.setScalar(.6+Math.min(1.4,Ge.gotas*.12))),Rf()}function Rf(){let i=Ge.muestra?.ph();F.ph_de_la_tira=!Ge.muestra||F.tira_reusada||Ge.gotas>3||Ge.mancha?0:of(i)}function Cf(){F.tira!=="ninguna"&&(F.modo==="ocular"&&oa(),Fu("bote",550),setTimeout(()=>{let i=new pt(new Kn(.007,Bi*.8,4e-4),Ui("tira_usada",Ge.hex||Vn.papel_seco)),e=Math.random()*Math.PI*2;i.position.set(It.x+Math.cos(e)*It.r*.35,Bi*.36,It.z+Math.sin(e)*It.r*.35),i.rotation.set(0,-e,.28),i.raycast=()=>{},Kt.add(i),Au.push(i),ht.visible=!1},560),Object.assign(F,{tira:"ninguna",tira_de:"nada",gotas_en_la_tira:0,tiempo_mojada_s:0,ph_de_la_tira:0,posicion_en_la_carta:0,sumergio:!1,tira_reusada:!1,zona_tocada:!1,respondio:!1}),F.fantasma=0,F.escala=0,Zn.visible=!1,Object.assign(Ge,{muestra:null,hex:null,hex2:null,mancha:!1,gotas:0}),ae.id&&F.gotero_sobre==="la_tira"&&F.gotero_fuera!=="nada"&&sr(ae.id,"fuera","el_vaso"),hl("tira"),We())}function xw(i){let e=lt[i];nt.pose="frasco",nt.de={p:ht.position.clone(),q:ht.quaternion.clone()},nt.a={p:new T(e.x-.003,.02,aa),q:new Et().setFromEuler(new Un(0,0,-Math.PI/2))},nt.t0=performance.now(),nt.dur=450,nt.espera=!0,setTimeout(()=>{e.contaminado=!0,e.tinte=Ge.hex||"D98A3A",Al(),F.sumergio=!0,Ge.muestra&&F.tira_de!==i?(Ge.hex2=af(e.m.ph(),Vn),Us(pi,hi(),Di(Ge.hex,Ge.hex2,.5),{radio:Nr*1.3,dur:1.2}),Rf()):Uu(i,2),yn.gota(.3),Li(25),setTimeout(()=>{nt.espera=!1,Fu("azulejo",500)},700),We()},460)}function yw(i){F.zona_tocada=!0,Ge.mancha=!0,Ge.muestra||Us(pi,i||hi(),"E8852C",{radio:Nr*.6,dur:.8}),Rf(),We()}var Dt={fase:"casa",t0:0,dur:0,de:null,a:null,cola:[]};function p_(i){let e=new T(Mt.x-.004,.0035,Mt.z-.002),t=new Et().setFromEuler(new Un(.12,0,.16));if(i==="casa")return{p:e,q:t};if(i==="arriba")return{p:new T(Mt.x,Mt.alto+.03,Mt.z),q:new Et};if(i==="carga")return{p:new T(Mt.x,Math.max(.0035,Nu()-.006),Mt.z),q:new Et};let n=hi();return n.y+=.02,{p:n,q:new Et}}function Pf(){if(Dt.fase==="casa"){if(St.m.volumen<.04){Qn("El vaso chico está vacío: primero pon gotas de vinagre (toca el frasco del vinagre).");return}if(F.tira==="ninguna"){Qn("Primero saca una tira nueva: toca el envase de tiras, al frente a la derecha.");return}Dt.cola=["arriba","carga","arriba","tira","gota","arriba","casa"],Lf()}}function Lf(){let i=Dt.cola.shift();if(!i){Dt.fase="casa",We();return}if(i==="gota"){Dn.updateMatrixWorld(!0);let e=Dn.localToWorld(new T(0,-.001,0));Dt.fase="gota",h_("pipeta",e,hi(),()=>{Uu("mezcla",1,St.m.sacar(Tu)),hl("gotero"),Li(4),Lf(),We()},If(St.m));return}Dt.de={p:Dn.position.clone(),q:Dn.quaternion.clone()},Dt.a=p_(i),Dt.fase=i,Dt.t0=performance.now(),Dt.dur=i==="tira"?520:i==="casa"?420:300,i==="carga"&&yn.gota(.2),We()}function If(i){return Mv(Object.entries(i.mL).map(([e,t])=>[Vs[e]?.color||"8CC4EC",t]))||"8CC4EC"}function $v(i,e){let t=i.volumen;if(!(t>0))return{color:"8CC4EC",opacidad:.55};let n=If(i);e&&(n=Di(n,e,.55));let r=Object.entries(i.mL).reduce((a,[s,o])=>a+(Vs[s]?.opacidad??.55)*o,0)/t;return{color:n,opacidad:Math.min(.85,r+.12)}}var Zv=0;function Mw(i,e){if(!ht)return;let t=e/1e3;for(let s of sn){let o=lt[s];ae.id===s&&ae.de&&ae.k<=1&&(ae.k=Math.min(1,(i-ae.t0)/ae.dur),o.tapa.position.copy(fw(ae.de,ae.a,ae.k)),ae.pose==="fuera"&&ae.k>=1&&o.tapa.position.copy(u_(s,"fuera",F.gotero_sobre)),ae.k>=1&&ae.pose==="cerrado"&&(ae.de=null,ae.id=null));let l=ae.id===s&&ae.gota?.fase==="crece"?1-.4*Math.sin(Math.min(1,(i-ae.gota.t0)/140)*Math.PI):1;o.bulbo.scale.set(l,1,l),o.liq.volumen=o.m.volumen,o.liq.actualizar(),o.liq.pintar($v(o.m,o.tinte))}let n=ae.gota;if(n?.fase==="crece"){let s=lt[ae.id];s.gota.visible=!0;let o=Math.min(1,(i-n.t0)/140);s.gota.scale.setScalar(.3+.7*o),o>=1&&(s.gota.visible=!1,bw(ae.id))}else ae.id&&(lt[ae.id].gota.visible=!1);if(ae.gota?.fase==="cae"){let s=Math.min(1,(i-ae.gota.t0)/ae.gota.dur);if(Ir.visible=!0,Ir.position.lerpVectors(ae.gota.de,ae.gota.a,s*s),s>=1){let o=ae.gota.alLlegar;ae.gota=null,Ir.visible=!1,o?.()}}if(!nt.arr&&nt.de){let s=Math.min(1,(i-nt.t0)/nt.dur),o=Da(s),l=typeof nt.a=="string"?wf(nt.a):nt.a;ht.position.lerpVectors(nt.de.p,l.p,o),ht.position.y+=Math.sin(s*Math.PI)*.03,ht.quaternion.slerpQuaternions(nt.de.q,l.q,o),s>=1&&(nt.de=null)}if(ht.visible=F.tira!=="ninguna"||nt.pose==="bote"&&!!nt.de||Ln.activo,rf(pi,t)|rf(sa,t)&&(Ni=!0),Ge.muestra&&F.tiempo_mojada_s>ks){let s=Math.min(.55,(F.tiempo_mojada_s-ks)/40);pi.uniforms.uMojado.value.set("#"+Di(Ge.hex2?Di(Ge.hex,Ge.hex2,.5):Ge.hex,"F4F1E6",s))}if(F.envase_cerrado?(ar.position.set(0,Ut.alto,0),ar.rotation.set(0,0,0)):(ar.position.set(.027,.012,.006),ar.rotation.set(Math.PI,0,0)),Dt.de&&Dt.fase!=="gota"){let s=Math.min(1,(i-Dt.t0)/Dt.dur),o=Da(s);Dn.position.lerpVectors(Dt.de.p,Dt.a.p,o),Dn.quaternion.slerpQuaternions(Dt.de.q,Dt.a.q,o),s>=1&&(Dt.de=null,Lf())}else if(Dt.fase==="casa"&&!Dt.de){let s=p_("casa");Dn.position.copy(s.p),Dn.quaternion.copy(s.q)}St.liq.volumen=St.m.volumen,St.liq.actualizar(),St.liq.pintar($v(St.m));let r=St.m.burbujas,a=Math.min(28,Math.round(r*4e6));if(Lr.count=a,a){let s=Math.max(.003,Nu()),o=new Oe;for(let l=0;l<a;l++){let c=(i/900+l*.137)%1,u=l*2.39996,h=.0035+l%5*.0014;o.makeTranslation(Math.cos(u)*h,.002+(s-.003)*c,Math.sin(u)*h),Lr.setMatrixAt(l,o)}Lr.instanceMatrix.needsUpdate=!0,i-Zv>280&&(yn.hervor(),Zv=i)}}function Sw(i,e){let t=!1;if(Ge.muestra&&F.tira!=="ninguna"&&(F.tiempo_mojada_s=(e-Ge.tMojada)/1e3,t=!0),Ou()&&!ae.gota&&(ae.pend>0||ae.activo&&e>=ae.tSig)){ae.pend>0&&ae.pend--;let n=Math.max(100,330-230*Math.min(1,(e-ae.tHold)/2e3));ae.tSig=e+n,ae.gota={fase:"crece",t0:e}}return(ae.gota||ae.de&&ae.k<1||ae.activo)&&(t=!0),St.m.volumen>0&&(St.m.paso(i/1e3),St.m.burbujas>0&&(t=!0)),(nt.de||nt.arr||Dt.fase!=="casa"||Cn)&&(t=!0),F.fantasma&&e>F.fantasmaHasta&&(F.fantasma=0,t=!0),F.escala&&e>F.escalaHasta&&(F.escala=0,t=!0),t}var f_=4500,Cu=0;function Qn(i,e=f_){let t=F.modo==="ocular"?ce("o-aviso"):ce("aviso");F.modo==="ocular"?t.textContent=i:ce("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(Cu),Cu=setTimeout(qs,e)}function qs(){ce("aviso").hidden=!0,ce("o-aviso").hidden=!0}var Df=null,m_=[],Ew={sumergir:()=>"¡Metiste la tira al frasco! El tinte se soltó y el líquido quedó pintado: ese frasco ya no sirve. Pide frascos nuevos en «Material».",reusar:()=>"Esa tira ya tenía otra sustancia: los dos colores se mezclaron y no coinciden con ningún campo. Tírala al bote y usa una nueva.",chorro:()=>"¡Chorro! La tira se empapó y el color se corrió por el papel: ya no se puede leer. Un solo toque al gotero es una gota.",dedos:()=>"Tocaste con el dedo la punta que se moja: quedó una mancha naranja. Esa tira ya no sirve; tómala de la punta seca.",tocar_con_la_punta:()=>"La punta del gotero tocó lo de abajo: se lleva esa sustancia a su frasco. Deja caer la gota desde arriba.",gotero_cambiado:()=>"Ese gotero no es de ese frasco: las dos sustancias se mezclaron y ese frasco ya marca otro pH. Cada gotero a su frasco."},Tw={leer_tarde:()=>"Pasaron más de 30 segundos: el color se deslavó y se corrió. Esa lectura no vale: usa una tira nueva y compara enseguida.",color_equivocado:()=>"Ese color no es el de tu tira: mira las dos lado a lado. Busca el campo que más se parece.",clasificar_mal:i=>`Tu tira marca ${i.ph_de_la_tira}: ${i.ph_de_la_tira<7?"menos de 7 es ácido":i.ph_de_la_tira>7?"más de 7 es básico":"el 7 es neutro"}. Mira la escala iluminada.`},ww=["leer_tarde","color_equivocado","clasificar_mal"];function Aw(i,e){Qn(Ew[i.id]?.(e)||i.consecuencia,6500),Li(30),yn.tope(.4),We()}function g_(i){if(F.tira==="ninguna"||!Ge.muestra)return"Primero moja una tira con una gota.";if(F.tira==="anotada")return"Esta tira ya está anotada. Tírala al bote y usa una nueva para la siguiente.";if(!(F.posicion_en_la_carta>=1))return"Primero arrastra la tira junto al color que más se le parece.";let e=!!di?.reto.activo,t=Nt.derivar({...js(),respuesta:i,respondio:!0});if(t.ph_de_la_tira===0)return yn.tope(.4),Ge.mancha?"La tira tiene la mancha del dedo: no se puede leer. Usa una nueva.":F.tira_reusada?"La tira tiene dos sustancias: no coincide con ningún campo. Usa una nueva.":"La tira está empapada y corrida: no se puede leer. Usa una nueva con una sola gota.";let n=ww.map(o=>m_.find(l=>l.id===o)).filter(o=>o&&o.f(t));for(let o of n)Fi.error(o.id);let r=Ge.muestra.ph();if(Fi.anotar("lecturas",{sustancia:F.tira_de,leido:F.posicion_en_la_carta,real:+r.toFixed(2),dif:F.posicion_en_la_carta-of(r),clas:i,reto:e?di.actual().id:null}),n.some(o=>o.id==="color_equivocado")&&(F.fantasma=t.ph_de_la_tira,F.fantasmaHasta=performance.now()+9e3),n.some(o=>o.id==="clasificar_mal")&&(F.escala=1,F.escalaHasta=performance.now()+7e3),n.length)return Li(30),yn.tope(.4),We(),Tw[n[0].id](t);if(F.posicion_en_la_carta!==t.ph_de_la_tira)return We(),"Casi: compara con los campos de junto, ¿cuál se parece más?";F.respuesta=i,F.respondio=!0,F.tira="anotada";let a={ph:F.posicion_en_la_carta,clas:i,contaminado:F.tira_de!=="mezcla"&&lt[F.tira_de]?.contaminado};F.tira_de==="mezcla"?(F.lectura_vaso=a.ph,F.gotas_desde_lectura=0,F.tabla.mezcla={...a,bic:F.vaso_bicarbonato_gotas}):(F.tabla[F.tira_de]=a,F[`medido_${F.tira_de}`]=!0,F.sustancias_medidas=sn.filter(o=>F[`medido_${o}`]).length);let s={acido:"ácido",neutro:"neutro",basico:"básico"}[i];return Qn(F.tira_de==="mezcla"?a.ph===7?`¡Marca 7: neutralizaste el vinagre! (${F.vaso_bicarbonato_gotas} gotas de bicarbonato)`:`Anotado: la mezcla marca ${a.ph}, ${s}. ${a.ph<7?"Agrega más bicarbonato.":""}`:`Anotado: ${xl[F.tira_de]} marca ${a.ph}, ${s}.`,3500),yn.revolver?.(),Li(10),e&&di.actual().id==="neutralizar"&&a.ph>=7&&F.tira_de==="mezcla"&&di.revisar(js(),{final:!0}),We(),!0}var pn=null,Pn=null,di=null,Fi=null,dn=null,_l=0,gl=0,_f=new Set(["comparar","anotar","comparar2","jabon_anotar","comparar3","leer_vaso","hasta_7"]),Rw=new Set(["comparar","comparar2","comparar3"]);function Cw(){let{nota:i,...e}=Nt.datos.arranque_usar||{};return{...a_,...Nt.inicial,...e,modo:F.modo,conocer:F.conocer,tabla:{},orden:[],fantasma:0,escala:0,gotas_desde_lectura:0}}function Pu(i){let{nota:e,frascos_nuevos:t,...n}=i||{};F.modo==="ocular"&&oa(),Object.assign(F,Cw(),n);for(let r of sn){let a=lt[r];a.m.vaciar().agregar(r,yf),a.contaminado=!1,a.tinte=null,a.tapa.position.copy(a.tapa0),a.gota.visible=!1,a.bulbo.scale.set(1,1,1)}Object.assign(ae,{id:null,pose:"cerrado",k:1,de:null,activo:!1,pend:0,gota:null,sucio:null,otro:null}),St.m.vaciar(),F.vaso_vinagre_gotas>0&&St.m.agregar("vinagre",F.vaso_vinagre_gotas*Tu),Object.assign(Ge,{muestra:null,hex:null,hex2:null,mancha:!1,tMojada:0,gotas:0}),pl(pi),pl(sa),Ru(pi,Vn.papel_seco),Ru(sa,Vn.papel_seco),nt.de=null,nt.arr=null,nt.espera=!1,nt.pose="envase",ht.visible=!1,Zn.visible=!1;for(let r of Au)Kt.remove(r);Au.length=0,Object.assign(Dt,{fase:"casa",de:null,cola:[]}),Ir.visible=!1,Al(),Df?.reiniciar(),We()}function Pw(i,e){let t=e.gotero_fuera,n=a=>t!=="nada"&&t!==a?`frasco_${t}`:null,r=a=>e.tira==="ninguna"?"envase":e.tira==="seca"?null:e.tira_de!==a||e.tira==="anotada"?"tira":null;if(i==="jabon"){if(n("agua_jabonosa"))return n("agua_jabonosa");let a=r("agua_jabonosa");return a&&!(e.tira==="mojada"&&e.tira_de==="agua_jabonosa")?a:e.tira==="mojada"&&e.tira_de==="agua_jabonosa"?t==="agua_jabonosa"?"frasco_agua_jabonosa":"tira":t==="agua_jabonosa"?"gotero":"frasco_agua_jabonosa"}return i==="vinagre_al_vaso"?e.tira!=="ninguna"?"tira":n("vinagre")?n("vinagre"):t==="vinagre"&&e.gotero_sobre==="el_vaso"?"gotero":"frasco_vinagre":i==="bicarbonato_al_vaso"?n("bicarbonato")?n("bicarbonato"):t==="bicarbonato"?"gotero":"frasco_bicarbonato":i==="medir_vaso"?t!=="nada"?`frasco_${t}`:e.tira==="ninguna"?"envase":e.tira!=="seca"?"tira":"pipeta":i==="hasta_7"?t!=="nada"&&t!=="bicarbonato"?`frasco_${t}`:t==="bicarbonato"?F.gotas_desde_lectura<3?"gotero":"frasco_bicarbonato":e.tira==="anotada"||e.tira==="mojada"&&e.tira_de!=="mezcla"?"tira":e.tira==="ninguna"?F.gotas_desde_lectura===0?"frasco_bicarbonato":"envase":e.tira==="seca"?"pipeta":"tira":i==="limpiar"?e.tira!=="ninguna"?"tira":t!=="nada"?`frasco_${t}`:"tapa":i==="anotar"||i==="jabon_anotar"||i==="leer_vaso"?"tira":null}function Lw(i){let e=i.gotero_fuera;return i.lectura_vaso===7?"¡Marca 7! La mezcla quedó neutra.":e!=="nada"&&e!=="bicarbonato"?"Toca el frasco del gotero que quedó fuera para regresarlo.":e==="bicarbonato"?F.gotas_desde_lectura<3?"Aún no marca 7: mantén el dedo en la perilla del gotero para echar unas gotas más de bicarbonato al vaso.":"Toca el frasco del bicarbonato para regresar su gotero.":i.tira==="anotada"||i.tira==="mojada"&&i.tira_de!=="mezcla"?"Aún no marca 7: arrastra la tira usada al bote.":i.tira==="ninguna"?F.gotas_desde_lectura===0?"Toca el frasco del bicarbonato: su gotero queda sobre el vaso chico.":"Toca el envase de tiras: sale una tira nueva para medir otra vez.":i.tira==="seca"?"Toca el gotero de plástico, junto al vaso chico: una gota de la mezcla en la tira.":i.de_cerca?i.posicion_en_la_carta!==i.ph_de_la_tira?"Arrastra la tira junto al color de la carta que más se le parece.":"Toca tu respuesta abajo de la carta para anotarla.":"Toca la tira para verla de cerca, junto a la carta."}var Iw=(i,e)=>i==="gotero"?e.gotero_fuera!=="nada"?`gotero_${e.gotero_fuera}`:null:i;function Dw(){m_=Nt.errores.filter(n=>n.al_responder&&n.f);let i=Nt.errores.filter(n=>n.f&&n.cuenta).map(n=>n.id);Fi=mv("ph-sesion-v1",i),window.__sesion=Fi,Df=_v(Nt.errores.filter(n=>!n.al_responder),{sesion:Fi,alEntrar:Aw});for(let n of Nt.guiame){let r=n.control;["hasta_7","limpiar","anotar","jabon_anotar","leer_vaso"].includes(n.id)?n.control=a=>Pw(n.id,a):n.control=()=>r,n.id==="hasta_7"&&(n.texto=Lw)}pn=fv({pasos:Nt.guiame,sesion:Fi,arranque:Nt.arranqueGuia,aplicar:n=>Pu(n),listo:"Mediste como en el laboratorio: una tira nueva para cada sustancia, una sola gota y comparando enseguida. Y neutralizaste el vinagre con bicarbonato.",alListo:()=>{_l||(_l=setTimeout(()=>{_l=0,pn.G.paso>=Nt.guiame.length&&Sl(!1)},f_))}}),pn.llenarLista(),Pn=dv({partes:ir,parteDe:Fw,parteEn:Of,camara:wt,lienzo:jt.domElement,escena:ce("escena"),zonaLibre:Bw,titulo:()=>Sf?.f[0]||"",activo:()=>F.modo==="normal",cambio:We,grosor:9e-4});let e={cinco:n=>`Las cinco medidas y en orden: limón, vinagre, agua, bicarbonato y jabón (${Math.round(n/1e3)} s).`,neutralizar:n=>`El vinagre quedó neutro: el bicarbonato se llevó su acidez y salió CO₂ en burbujas (${Math.round(n/1e3)} s).`},t=Nt.retos.filter(n=>n.condiciones.length&&n.condiciones.every(r=>r.f)).map(n=>xv(n,{empezar:()=>{pn.G.activa&&Sl(!1),F.modo==="ocular"&&oa(),Dr("completa"),We()},alEmpezar:r=>{Qn(`¡Reto! ${r.datos.texto}`),We()},bien:e[n.id]||"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo. Recuerda: una tira nueva para cada medida, una sola gota y comparar enseguida."}));di=bv({preguntas:Nt.preguntas,retos:t,sesion:Fi,abrirResumen:Rl,vibrar:Li,barajar:!0,aplicar:n=>Pu(n),perfecto:"¡Perfecto! Ahora demuéstralo en la mesa.",repaso:"Repasa con «Conocer» o sigue con el reto práctico."})}function Rl(i=!0){if(ce("resumen").hidden=!i,!i)return;let e=Fi.datos(),t=e.lecturas||[],n=gv(e,Nt.resumenErrores.filter(([r])=>Nt.errores.some(a=>a.id===r&&a.f)),Nt.preguntas.length);n.push(["Lecturas anotadas / bien al primer intento",t.length?`${t.length} / ${t.filter(r=>r.dif===0).length}`:"—"]),vv(ce("resumen-lista"),n),ce("resumen-ok").focus()}function Sl(i=!0){clearTimeout(_l),_l=0,qs(),i&&F.modo==="ocular"&&oa(),pn.reiniciar(i),ce("pasos").hidden=!i,ce("b-guia").setAttribute("aria-pressed",String(i)),i?(ce("ficha").hidden=!0,ce("pista").hidden=!0,Pn.quitar(),F.modo==="normal"&&Dr("completa")):ce("pista").hidden=!1,We()}function Nw(i){let e=pn.actual(i);return e?{control:Iw(e.control,i),id:e.paso.id,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}var Qv="";function Ow(){let i=dn?`${F.modo}:${pn.G.paso}`:"";i!==Qv&&(Qv=i,dn&&F.modo==="normal"&&!Ln.activo&&(Iu!=="completa"||Ws)&&Dr("completa"))}var Nf=null;function Fw(i){for(;i;){if(ui.some(e=>e.nodo===i.name)||i.userData?.nombre&&ui.some(e=>e.nodo===i.userData.nombre))return ui.some(e=>e.nodo===i.name)?i.name:i.userData.nombre;i=i.parent}return null}function Of(i){Lu(i);let e=El.intersectObjects([...Du,...Mf],!1).find(r=>b_(r.object));if(!e)return null;let t=e.object,n=null;for(;t&&!n;)ui.some(r=>r.nodo===t.name)?n=t.name:/^frasco_/.test(t.userData?.nombre||"")?n="gotero_frasco":/^gotero_/.test(t.userData?.nombre||"")?n="gotero_tapa":ui.some(r=>r.nodo===t.userData?.nombre)?n=t.userData.nombre:t.userData?.nombre==="tira"?n="tiras_ph_tira":t.userData?.nombre==="carta"&&(n="tiras_ph_carta"),n||(t=t.parent);return n?(Nf=e.object,n):null}function Uw(i){if(i==="gotero_frasco"||i==="gotero_tapa"){let e=Nf,t=null;for(;e&&!t;)t=e.userData?.id||/^gotero_(.+)$/.exec(e.userData?.nombre||"")?.[1],e=e.parent;let n=lt[t&&lt[t]?t:"vinagre"];ir[i]=i==="gotero_frasco"?n.nodos.gotero_frasco:n.tapa}else i==="envase"?ir.envase=Hs:i==="vaso_chico"?ir.vaso_chico=zs:i==="bote"&&(ir.bote=vl)}function Ff(i,e=ui.find(t=>t.nodo===i)){F.modo!=="normal"||!e||(Sf=e,Uw(e.nodo),hv(e.f),ce("pista").hidden=!0,Pn.quitar(),Pn.seleccionar(e.nodo),ce("etiqueta").textContent=e.f[0])}function Cl(i=!F.conocer){F.conocer=i,ce("b-conocer").setAttribute("aria-pressed",String(i)),ce("conocer-banda").hidden=!i,ce("pista").hidden=i||pn.G.activa,i||(__(!1),ce("ficha").hidden=!0,Pn.quitar(),Sf=null)}var Ln={activo:!1,i:0};function Bu(i){Ln.i=r_(i,0,ui.length-1);let e=ui[Ln.i];if((e.nodo==="tiras_ph_tira"||e.nodo==="tiras_ph_zona")&&F.tira==="ninguna"){ht.visible=!0,nt.pose="azulejo";let a=wf("azulejo");ht.position.copy(a.p),ht.quaternion.copy(a.q)}Nf=null,Ff(e.nodo,e),ce("rec-num").textContent=`${Ln.i+1} de ${ui.length}`,ce("rec-ant").disabled=Ln.i===0,ce("rec-sig").disabled=Ln.i===ui.length-1;let t=Pn.caja(),n=t.getCenter(new T),r=Math.min(.12,t.getSize(new T).length());Ws=!1,l_({p:n.clone().addScaledVector(new T(.35,.55,1.1).normalize(),Math.max(s_(Math.max(r*.55,.025))*1.35,.11)),t:n},900)}function v_(){F.modo==="normal"&&(F.conocer||Cl(!0),Ln.activo=!0,ce("conocer-banda").hidden=!0,ce("recorrido").hidden=!1,ce("escena").classList.add("enfoque"),Bu(0))}function __(i=!0){Ln.activo&&(Ln.activo=!1,ce("recorrido").hidden=!0,ce("escena").classList.remove("enfoque"),ce("conocer-banda").hidden=!F.conocer,ce("ficha").hidden=!0,Pn.quitar(),F.tira==="ninguna"&&(ht.visible=!1),i&&Dr("completa"))}function Bw(){let i=jt.domElement.getBoundingClientRect(),e=0;for(let r of[ce("vistas"),document.querySelector(".barra"),ce("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var El=new jr,e_=new re;function Lu(i){let e=jt.domElement.getBoundingClientRect();e_.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),El.setFromCamera(e_,wt)}var b_=i=>{for(;i;i=i.parent)if(!i.visible)return!1;return!0};function bl(i){Lu(i);for(let e of El.intersectObjects([...Du,...Mf],!1)){if(!b_(e.object))continue;let t=aw(e.object);if(!t)continue;let n;if(n=/^gotero_(.+)$/.exec(t))return F.gotero_fuera===n[1]?{control:"gotero",id:n[1],punto:e.point}:{control:"frasco",id:n[1],punto:e.point};if(n=/^frasco_(.+)$/.exec(t))return{control:"frasco",id:n[1],punto:e.point};if(t==="tira"&&F.tira!=="ninguna")return{control:"tira",punto:e.point};if(t==="envase_tapa")return{control:F.envase_cerrado?"envase":"tapa",punto:e.point};if(t==="envase"||t==="pipeta"||t==="carta")return{control:t,punto:e.point};if(t==="vaso_chico")return{control:"vaso",punto:e.point};if(t==="bote"||t==="azulejo")return null}return null}function Mn(i){let e=jt.domElement.getBoundingClientRect(),t=i.clone().project(wt);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}var Tl=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);function x_(i,e,t=42){let n=null,r=t;for(let a of sn){let s=Math.min(Tl({x:i,y:e},Mn(new T(lt[a].x,.08,aa))),Tl({x:i,y:e},Mn(new T(lt[a].x,.04,aa))));s<r&&(r=s,n=a)}return n}var bt=null,Su=new Tn,ml=new T;function kw(){let i=jt.domElement;i.addEventListener("pointerdown",t=>{if(F.modo!=="normal"||bt)return;let n=F.conocer?null:bl(t);if(!n){bt={conocer:!0,x0:t.clientX,y0:t.clientY,pid:t.pointerId};return}if(bt={...n,x0:t.clientX,y0:t.clientY,movio:!1,t0:performance.now(),pid:t.pointerId},n.control==="gotero"&&mw(),n.control==="tira"&&!nt.de){ht.updateMatrixWorld(!0);let r=ht.worldToLocal(n.punto.clone());bt.zona=r.x<Nr*1.6}In.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}We()}),i.addEventListener("pointermove",t=>{if(!bt||bt.conocer||t.pointerId!==bt.pid)return;let n=t.clientX-bt.x0,r=t.clientY-bt.y0;!bt.movio&&Math.hypot(n,r)>9&&(bt.movio=!0,bt.control==="gotero"&&(vw(),bt.modo=r>0&&Math.abs(r)>1.4*Math.abs(n)?"bajar":"mover",bt.modo==="bajar"?Jv(!0):(Su.set(new T(0,1,0),-.1),ae.de=null)),bt.control==="tira"&&F.tira!=="ninguna"&&!nt.de&&(bt.zona&&yw(bt.punto),Su.set(new T(0,1,0),-.025),nt.arr=!0)),bt.movio&&(bt.control==="gotero"&&bt.modo==="mover"?(Lu(t),El.ray.intersectPlane(Su,ml)&&(lt[bt.id].tapa.position.copy(c_(bt.id,ml.clone().setY(.1))),We())):bt.control==="tira"&&nt.arr&&(Lu(t),El.ray.intersectPlane(Su,ml)&&(ht.position.set(ml.x-Bi*.5,.025,ml.z),ht.quaternion.identity(),We())))});let e=t=>{if(!bt||t.pointerId!==bt.pid)return;let n=bt;if(bt=null,In.enabled=!0,n.control==="gotero"){if(n.modo==="bajar"){Jv(!1),We();return}if(n.modo==="mover"){Gw(t.clientX,t.clientY),We();return}gw()}if(n.control==="tira"&&nt.arr){nt.arr=null,Hw(t.clientX,t.clientY,n.zona),We();return}if(We(),!(n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>9)){if(n.conocer){let r=Of(t);r&&F.conocer&&Ff(r);return}zw(n)}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{bt&&t.pointerId===bt.pid&&e(t)})}function zw(i){if(i.control==="frasco")if(F.gotero_fuera===i.id)wl(i.id);else{if(ae.de&&ae.id&&ae.pose==="otro")return;Tf(i.id)}else i.control==="envase"?Af():i.control==="tapa"?d_():i.control==="pipeta"?Pf():i.control==="tira"||i.control==="carta"?F.tira==="mojada"||F.tira==="anotada"?Uf():Qn(F.tira==="seca"?"La tira todavía está seca: toca un frasco para sacar su gotero y ponle una gota.":"Primero saca una tira: toca el envase de tiras, al frente a la derecha."):i.control==="vaso"&&Qn(Vw())}function Gw(i,e){let t=ae.id;if(!t)return;let n=x_(i,e);if(n===t){wl(t);return}if(n){_w(n);return}if(F.tira!=="ninguna"&&Tl({x:i,y:e},Mn(hi()))<60){sr(t,"fuera","la_tira",300);return}if(Tl({x:i,y:e},Mn(Ef()))<55){sr(t,"fuera","el_vaso",300);return}sr(t,"fuera",F.gotero_sobre,300),Qn("Suelta el gotero sobre la tira, sobre el vaso chico o en su frasco.",2500)}function Hw(i,e,t=!1){let n=Mn(new T(It.x,It.alto,It.z));if(Tl({x:i,y:e},n)<58){Cf();return}let r=x_(i,e,38);if(r){xw(r);return}Fu("azulejo",350),!t&&(F.tira==="mojada"||F.tira==="anotada")&&Qn("Para tirarla, suéltala sobre el bote, al frente a la izquierda.",2500)}var Vw=()=>St.m.volumen<.01?"El vaso chico está vacío.":`Vaso chico: ${F.vaso_vinagre_gotas} gotas de vinagre y ${F.vaso_bicarbonato_gotas} de bicarbonato${St.m.burbujas>0?" (todavía hace burbujas)":""}.`,an=ce("campo"),jw=an.getContext("2d"),y_=Vv({nombre:"la carta de colores de cerca",lienzo:()=>an,debeVerse:()=>F.modo==="ocular"&&an.getBoundingClientRect().width>0,detalle:()=>`lado ${an.width}×${an.height}`}),M_=jv({nombre:"la vista 3D de el pH",lienzo:()=>jt.domElement,debeVerse:()=>ce("cargando").hidden}),ci=null,bf=null,S_=0;function Ww(i){let e=(Ge.hex2,Ge.hex);return{colores:Vn.colores,papel:Vn.papel_seco,pos:F.posicion_en_la_carta,arrastre:bf,fantasma:F.fantasma,escala:!!F.escala,tira:{hex:e,hex2:Ge.hex2,corrido:Ge.gotas>3?1:F.tiempo_mojada_s>ks?Math.min(1,(F.tiempo_mojada_s-ks)/30):0,deslavado:F.tiempo_mojada_s>ks?(F.tiempo_mojada_s-ks)/40:0,mancha:Ge.mancha,seca:!Ge.muestra},guia:!!dn&&(Rw.has(dn.id)||_f.has(dn.id)&&F.posicion_en_la_carta===0),segundos:Ge.muestra?F.tiempo_mojada_s:null,t:i}}function qw(i){let e=an.getBoundingClientRect(),t=Na.dprCampo(),n=Math.round((e.width||640)*t),r=Math.round((e.height||440)*t);(an.width!==n||an.height!==r)&&(an.width=n,an.height=r),ci=Nv(jw,n,r,Ww(i)),ci.dpr=n/(e.width||640);let a=F.posicion_en_la_carta;ce("ocular-info").textContent=a>=1?`La tira de ${xl[F.tira_de]||"la sustancia"} está junto al ${a} (${Iv[a]}).`:`La tira de ${xl[F.tira_de]||"la sustancia"} está abajo de la carta: arrástrala junto a un color.`}function Xw(){let i=n=>{let r=an.getBoundingClientRect();return{x:(n.clientX-r.left)*ci.dpr,y:(n.clientY-r.top)*ci.dpr}},e=null;an.addEventListener("pointerdown",n=>{if(!ci||F.tira==="ninguna")return;let r=i(n),a=ci.tira;e={id:n.pointerId,x0:n.clientX,y0:n.clientY,tira:r.x>=a.x0&&r.x<=a.x1&&r.y>=a.y0&&r.y<=a.y1,movio:!1};try{an.setPointerCapture(n.pointerId)}catch{}}),an.addEventListener("pointermove",n=>{!e||n.pointerId!==e.id||(!e.movio&&Math.hypot(n.clientX-e.x0,n.clientY-e.y0)>6&&(e.movio=!0),e.movio&&e.tira&&F.tira!=="anotada"&&(bf=i(n),We()))});let t=n=>{if(!e||n.pointerId!==e.id)return;let r=i(n);if(F.tira!=="anotada"&&(e.movio&&e.tira||!e.movio)){let a=Ov(ci,r.x,r.y);(e.movio||a>=1)&&xf(a)}bf=null,e=null,We()};an.addEventListener("pointerup",t),an.addEventListener("pointercancel",t),an.addEventListener("keydown",n=>{(n.key==="ArrowRight"||n.key==="ArrowLeft")&&(n.preventDefault(),xf(r_((F.posicion_en_la_carta||(n.key==="ArrowRight"?0:15))+(n.key==="ArrowRight"?1:-1),1,14)))})}function xf(i){F.tira==="anotada"||i===F.posicion_en_la_carta||(F.posicion_en_la_carta=i,F.respondio=!1,F.fantasma=0,i>=1&&yn.pinza(),We())}function Uf(){if(F.modo!=="ocular"){if(!(F.tira==="mojada"||F.tira==="anotada")){Qn("Primero moja una tira con una gota.");return}S_=performance.now(),F.modo="ocular",F.de_cerca=!0,qs(),F.conocer&&Cl(!1),Pn?.quitar(),ce("escena").hidden=!0,ce("ocular").hidden=!1,We()}}function oa(){F.modo==="ocular"&&(F.modo="normal",F.de_cerca=!1,qs(),gl=0,ce("ocular").hidden=!0,ce("escena").hidden=!1,Ml(),We())}function Kw(i){let e=g_(i);typeof e=="string"&&(ce("o-aviso").textContent=e,ce("o-aviso").hidden=!1,clearTimeout(Cu),Cu=setTimeout(qs,6500))}function Oa(i=!0){if(ce("tabla").hidden=!i,!i)return;let e=[...sn,"mezcla"].map(r=>{let a=F.tabla[r],s=document.createElement("tr"),o=l=>{let c=document.createElement("td");return c.textContent=l,c};return s.append(o(r==="mezcla"?a?`Vaso chico (vinagre + ${a.bic} gotas de bicarbonato)`:"Vaso chico (mezcla)":rr[r]),o(a?String(a.ph):"—"),o(a?{acido:"ácido",neutro:"neutro",basico:"básico"}[a.clas]:"—")),a?.contaminado&&s.classList.add("contaminada"),s.dataset.sustancia=r,s});ce("tabla-filas").replaceChildren(...e);let t=ce("tabla-escala");t.replaceChildren();for(let r=1;r<=14;r++){let a=document.createElement("div");a.className="esc-campo",a.style.setProperty("--c","#"+Vn.colores[String(r)]);let s=document.createElement("b");s.textContent=String(r),a.append(s);for(let o of[...sn,"mezcla"])if(F.tabla[o]?.ph===r){let l=document.createElement("small");l.textContent=o==="mezcla"?"Vaso":rr[o].replace("Agua con ",""),a.append(l)}t.append(a)}let n=ce("tabla-orden");n.replaceChildren();for(let r of sn){let a=document.createElement("button");a.type="button",a.className="boton",a.dataset.sustancia=r;let s=F.orden.indexOf(r);a.textContent=s>=0?`${s+1}. ${rr[r]}`:rr[r],a.setAttribute("aria-pressed",String(s>=0)),a.disabled=!F.tabla[r],a.addEventListener("click",()=>E_(r)),n.append(a)}ce("tabla-orden-nota").textContent=F.sustancias_medidas<5?`Mide y anota las cinco para ordenarlas (llevas ${F.sustancias_medidas}).`:F.orden.length<5?"Toca las sustancias de la más ácida a la más básica.":F.orden_correcto?"¡Orden correcto!":"Revisa el orden: del número más chico al más grande."}function E_(i){if(!(F.orden.includes(i)||F.sustancias_medidas<5)){if(F.orden.push(i),F.orden.length===5){let e=[...sn].sort((t,n)=>Vs[t].ph-Vs[n].ph);if(F.orden_correcto=F.orden.every((t,n)=>t===e[n]),Fi.anotar("orden",{bien:F.orden_correcto,orden:[...F.orden]}),di?.reto.activo&&di.actual().id==="cinco"){Oa(!1),di.revisar(js(),{final:!0}),We();return}}Oa(!0),We()}}function Pl(i=!0){if(ce("cajon").hidden=!i,!i)return;let e=(n,r,a,s)=>{let o=document.createElement("button");o.type="button",o.className="laminilla",o.dataset.accion=n;let l=document.createElement("strong");l.textContent=r;let c=document.createElement("span");return c.className="laminilla-ve",c.textContent=a,o.append(l,c),o.addEventListener("click",()=>{s(),Pl(!1)}),o},t=()=>F.tira==="seca"||F.tira==="mojada"?"en la tira":"en el vaso chico";ce("cajon-lista").replaceChildren(e("tira","Tira nueva",F.tira==="ninguna"?"Sale del envase al azulejo.":"Primero tira la que está en el azulejo.",Af),...sn.map(n=>e(`gota-${n}`,`Una gota de ${rr[n].toLowerCase()}`,t(),()=>T_(n))),e("gota-vaso","Una gota del vaso chico","En la tira, con el gotero de plástico.",Pf),e("tirar","Tirar la tira al bote","Cada sustancia lleva una tira nueva.",Cf),e("cerrar","Cerrar el envase de tiras",F.envase_cerrado?"Ya está cerrado.":"Que no les entre humedad.",d_),e("frascos","Frascos nuevos",F.frascos_contaminados?`${F.frascos_contaminados} contaminado(s): avisa a tu maestra o maestro.`:"Los cinco, limpios y llenos.",()=>{for(let n of sn)lt[n].m.vaciar().agregar(n,yf),lt[n].contaminado=!1,lt[n].tinte=null;Al(),yn.vidrio(),We()}),e("lavar","Lavar el vaso chico","Lo deja vacío y limpio.",()=>{St.m.vaciar(),F.vaso_vinagre_gotas=0,F.vaso_bicarbonato_gotas=0,F.gotas_desde_lectura=0,yn.servir(),We()})),ce("cajon-cerrar").focus()}function T_(i){F.gotero_fuera!==i&&Tf(i,!0);let e=()=>{if(ae.pend>0||ae.gota){setTimeout(e,80);return}F.gotero_fuera===i&&wl(i)},t=()=>{if(!Ou()){setTimeout(t,80);return}ae.pend=1,ae.activo=!1,ae.tHold=performance.now(),setTimeout(e,120)};t()}var Eu=[];function Yw(){let i=[...sn.map(e=>[rr[e],new T(lt[e].x,0,aa+.026)]),["Vaso chico",new T(Mt.x,0,Mt.z+.021)],["Tiras",new T(Ut.x,0,Ut.z+.022)],["Bote",new T(It.x,0,It.z+.03)]];for(let[e,t]of i){let n=document.createElement("span");n.className="rotulo",n.textContent=e,n.setAttribute("aria-hidden","true"),ce("rotulos").append(n),Eu.push({el:n,p:t})}}function Jw(){let i=jt.domElement.getBoundingClientRect(),e=ce("escena").getBoundingClientRect(),t=F.modo==="normal"&&!Ln.activo;sn.forEach((r,a)=>{let s=Eu[a],o=!!lt[r]?.contaminado;s&&s.c!==o&&(s.c=o,s.el.classList.toggle("contaminado",o),s.el.textContent=o?`${rr[r]} · contaminado`:rr[r])});for(let r of Eu){let a=r.p.clone().project(wt),s=a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05;r.el.hidden=!t||!s,r.el.hidden||(r.x=i.left-e.left+(a.x+1)/2*i.width,r.y=i.top-e.top+(1-a.y)/2*i.height)}let n=[];for(let r of Eu.filter(a=>!a.el.hidden).sort((a,s)=>a.y-s.y||a.x-s.x)){let a=r.el.offsetWidth||60,s=r.el.offsetHeight||16,o=Math.min(Math.max(r.x,a/2+4),e.width-a/2-4),l=r.y;for(let c=0;c<8;c++){let u=n.find(h=>Math.abs(h.cx-o)<(h.w+a)/2+3&&l<h.y+h.h+2&&l+s>h.y-2);if(!u)break;l=u.y+u.h+3}n.push({cx:o,y:l,w:a,h:s}),r.el.style.left=`${o}px`,r.el.style.top=`${l}px`}}function $w(i){let e={ninguna:"Sin tira",seca:"Tira nueva, seca",mojada:`Tira con ${xl[i.tira_de]||"una gota"}`,anotada:"Tira anotada"}[i.tira],t=rr[i.gotero_fuera]?` · gotero de ${rr[i.gotero_fuera].toLowerCase()} fuera`:"";return`${e}${t}`}function Zw(i){return F.tira==="anotada"?"Anotada. Vuelve a la mesa y arrastra la tira al bote.":i.posicion_en_la_carta>=1?`Tu tira está junto al ${i.posicion_en_la_carta}. ¿Es ácido, neutro o básico? Toca tu respuesta.`:"Arrastra la tira junto al color de la carta que más se le parece."}var t_=0;function Qw(i){let e=Math.min(100,i-(t_||i));if(t_=i,yl&&F.modo==="normal"&&yl.revisar(i),Cn){let a=Math.min(1,(i-Cn.t0)/Cn.dur),s=Da(a);wt.position.lerpVectors(Cn.p0,Cn.p1,s);let o=new T().lerpVectors(Cn.q0,Cn.q1,s);In.target.copy(o),wt.lookAt(o),a>=1&&(Cn=null),Ni=!0}else F.modo==="normal"&&In?.update()&&(Ni=!0);if(Nt&&Sw(e,i)&&(Ni=!0),!Ni)return;if(Ni=!1,pn){let a=js();Df.revisar(a),pn.evaluar(a),dn=pn.G.activa?Nw(a):null,Ow()}let t=js();ce("estado").textContent=$w(t),Mw(i,e);let n=dn&&!(_f.has(dn.id)&&F.tira==="mojada");F.modo==="ocular"&&n?(gl?i>=gl&&oa():gl=i+1800,Ni=!0):gl=0;let r=F.modo==="normal"?dn?.control:null;for(let[a,s]of Object.entries(nr)){let o=r===a;for(let l of s.mallas)l.visible=o}if(Gs?.apuntar(r&&!Ln.activo?Pr[r]||nr[r]?.mallas:null),document.querySelectorAll(".guiada").forEach(a=>a.classList.remove("guiada")),F.modo==="ocular"&&dn&&_f.has(dn.id)&&F.posicion_en_la_carta>=1&&F.tira==="mojada"&&document.querySelectorAll(".o-anotar").forEach(a=>a.classList.add("guiada")),ce("o-pista-guia").textContent=dn?dn.texto:Zw(t),Pn?.actual()&&(Pn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),Ns.value=Pn?.actual()&&F.modo==="normal"?1:0,F.modo==="ocular"){try{qw(i)}catch(a){li(a,"pintar la carta")}y_(),(dn||Ge.muestra)&&(Ni=!0)}else wt.updateMatrixWorld(),$r.value.copy(ew).transformDirection(wt.matrixWorldInverse),jt.render(Kt,wt),Na.cuadro(i),M_(i),Gs?.colocar(),Pn?.colocar(),Jw(),Pn?.actual()&&(Ni=!0)}var n_=!1;function w_(){if(n_)return;n_=!0,ce("b-sonido").hidden=!1,ce("portada").hidden=!0,ce("escena").hidden=!1,ce("lienzo").appendChild(jt.domElement),Ml(),new ResizeObserver(()=>{Ml(),yl?.limites(),F.modo==="normal"&&!Ws&&!Cn&&o_(gf(Iu))}).observe(ce("lienzo")),new ResizeObserver(We).observe(an),In=new hu(wt,jt.domElement),Object.assign(In,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.45,rotateSpeed:.8}),In.addEventListener("start",()=>{Ws=!0}),Gs=A0({contenedor:ce("escena"),camara:wt,lienzo:jt.domElement}),yl=w0({camara:wt,controles:In,lienzo:jt.domElement,mallas:()=>Du,volver:()=>Dr("completa"),lejos:()=>Math.max(...["completa","frascos"].map(e=>{let t=gf(e);return t.p.distanceTo(t.t)})),marco:!0,cambio:We,activo:()=>F.modo==="normal"&&!Cn&&!bt,libre:e=>!bl(e)&&!(F.conocer&&Of(e))}),Dr("completa",!0),kw(),Xw();let i=e=>{ce("cargando").textContent="No se pudo cargar la mesa.",i_(e)};Promise.all([Promise.all(YT),JT,$T,ZT]).then(([e,t,n,r])=>{Nt=t,Vs=Sv(n),wu=Av(Vs),Vn=r.carta_de_colores,window.__ph.L=Nt,a_={...F},ui=Nt.datos.partes.map(s=>({key:s.nodo,nodo:s.nodo,f:[s.nombre,s.para_que,s.como,s.error]})),St.m=wu.mezcla();let a=new ou().setMeshoptDecoder(b0);return Promise.all(e.map(s=>new Promise((o,l)=>a.parse(s,"",c=>o(c.scene),l)))).then(s=>{hw(s),Yw(),Dw(),Pu(null),ce("cargando").hidden=!0,Dr("completa",!0),We(),Xv(Kt,Na.p.texturas),Na.p.contornoMin>0&&ff(Kt,Na.p.contornoMin),document.dispatchEvent(new Event("ph-listo")),R0({clave:"ph-bienvenida-v1",tarjetas:[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta a la mesa. Con dos dedos la acercas o la alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se usa con tu mano",texto:"Toca el envase blanco para sacar una tira. Toca un frasco para sacar su gotero y tócalo para dejar caer una gota."},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}]})})}).catch(i),jt.setAnimationLoop(e=>{try{Qw(e)}catch(t){i_(t),Ni=!0}})}function i_(i){li(i,"ph")}ce("empezar").addEventListener("click",w_);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>Dr(i.dataset.vista)));ce("b-ocular").addEventListener("click",Uf);ce("o-volver").addEventListener("click",oa);ce("ocular").addEventListener("click",i=>{performance.now()-S_<450&&(i.stopPropagation(),i.preventDefault())},!0);document.querySelectorAll(".o-anotar").forEach(i=>i.addEventListener("click",()=>Kw(i.dataset.clas)));ce("b-tabla").addEventListener("click",()=>Oa(!0));ce("tabla-cerrar").addEventListener("click",()=>Oa(!1));ce("tabla-borrar").addEventListener("click",()=>{F.orden=[],F.orden_correcto=!1,Oa(!0),We()});ce("b-laminilla").addEventListener("click",()=>Pl());ce("cajon-cerrar").addEventListener("click",()=>Pl(!1));ce("b-guia").addEventListener("click",()=>Sl(!pn.G.activa));ce("pasos-cerrar").addEventListener("click",()=>Sl(!1));ce("pasos-barra").addEventListener("click",()=>{let i=!ce("pasos").classList.contains("desplegada");ce("pasos").classList.toggle("desplegada",i),ce("pasos-barra").setAttribute("aria-expanded",String(i))});ce("pasos-min").addEventListener("click",()=>ce("pasos").classList.add("minimizada"));ce("pasos-pastilla").addEventListener("click",()=>ce("pasos").classList.remove("minimizada"));ce("b-conocer").addEventListener("click",()=>Cl());ce("b-usar").addEventListener("click",()=>Cl(!1));ce("b-recorrido").addEventListener("click",v_);ce("rec-ant").addEventListener("click",()=>Bu(Ln.i-1));ce("rec-sig").addEventListener("click",()=>Bu(Ln.i+1));ce("ficha-cerrar").addEventListener("click",()=>{Ln.activo?__():(ce("ficha").hidden=!0,Pn.quitar())});ce("b-prueba").addEventListener("click",()=>di?.abrir(!0));ce("prueba-cerrar").addEventListener("click",()=>di?.abrir(!1));ce("resumen-ok").addEventListener("click",()=>Rl(!1));ce("resumen-cerrar").addEventListener("click",()=>Rl(!1));ce("resumen-nueva").addEventListener("click",()=>{Fi.reiniciar(),Rl(!0)});ce("aviso-cerrar").addEventListener("click",qs);ce("b-sonido").addEventListener("click",()=>{let i=j0();ce("b-sonido").dataset.activo=String(i),ce("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(ce("tabla").hidden?ce("cajon").hidden?F.modo==="ocular"&&oa():Pl(!1):Oa(!1))});window.__ph={sonda3d:()=>(jt.render(Kt,wt),M_(performance.now(),!0).ultima),campoDebe:()=>y_.debe(),E:F,G:ae,T:nt,P:Dt,TIRA:Ge,FR:lt,VC:St,estado:js,empezarDe:Pu,abrirCerca:Uf,cerrarCerca:oa,anotar:g_,nuevaTira:Af,tirarTira:Cf,sacarGotero:Tf,regresarGotero:wl,medirVaso:Pf,unaGotaDe:T_,ponerEnCarta:xf,abrirGuia:Sl,abrirTabla:Oa,abrirCajon:Pl,modoConocer:Cl,ficha:Ff,abrirRecorrido:v_,irA:Dr,irParte:Bu,abrirResumen:Rl,aviso:Qn,ordenar:E_,guia:()=>({activa:pn?.G.activa,paso:pn?.G.paso,de:Nt?.guiame.length,id:Nt?.guiame[pn?.G.paso]?.id||null,control:dn?.control||null}),prueba:()=>di,reto:()=>di?.actual()?.id,sesion:()=>JSON.parse(JSON.stringify(Fi.datos())),seleccion:()=>Pn?.actual()?.nombre||null,fichas:()=>ui.length,ph:i=>i==="mezcla"?St.m.ph():lt[i].m.ph(),puntoQue(i,e){for(let t=0;t<=60;t+=3)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==jt.domElement)continue;let s=bl({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return null},pantalla(i){wt.updateMatrixWorld(),Kt.updateMatrixWorld(!0);let[e,t]=i.split(":");if(e==="frasco")return this.puntoQue(Mn(new T(lt[t].x,.035,aa)),n=>n.control==="frasco"&&n.id===t);if(e==="gotero"){let n=lt[F.gotero_fuera];return n&&this.puntoQue(Mn(n.bulbo.getWorldPosition(new T)),r=>r.control==="gotero")}return e==="envase"?this.puntoQue(Mn(new T(Ut.x,Ut.alto*.5,Ut.z)),n=>n.control==="envase"):e==="tira"?this.puntoQue(Mn(ht.localToWorld(new T(Bi*.7,.002,0))),n=>n.control==="tira"):e==="zona"?this.puntoQue(Mn(ht.localToWorld(new T(Nr*.4,.002,0))),n=>n.control==="tira"):e==="pipeta"?(Dn.updateMatrixWorld(!0),this.puntoQue(Mn(Dn.localToWorld(new T(0,.12,0))),n=>n.control==="pipeta")):e==="tapa"?(ar.updateMatrixWorld(!0),this.puntoQue(Mn(ar.localToWorld(new T(0,.006,0))),n=>n.control==="tapa")):e==="vaso"?Mn(Ef()):e==="bote"?Mn(new T(It.x,It.alto,It.z)):e==="boca"?Mn(new T(lt[t].x,.08,aa)):e==="punto_tira"?Mn(hi()):null},aLaVista(){let i=F.modo==="normal"?dn?.control:null;if(!i)return null;let e=/^(frasco|gotero)_(.+)$/.exec(i),t=e?e[1]==="frasco"?`frasco:${e[2]}`:"gotero":i,n=b=>e?e[1]==="frasco"?b.control==="frasco"&&b.id===e[2]:b.control==="gotero":b.control===i,r=this.pantalla(t);if(!r)return{id:dn.id,c:i,dentro:!1,tocable:!1,libre:!1,flecha:null};let a=jt.domElement.getBoundingClientRect(),s=bl({clientX:r.x,clientY:r.y}),o=r.x>=a.left&&r.x<=a.right&&r.y>=a.top&&r.y<=a.bottom,l=!!s&&n(s),c=document.elementFromPoint(r.x,r.y)===jt.domElement,u=new Tt;for(let b of nr[i]?.mallas?.length?nr[i].mallas:Pr[i]||[])u.expandByObject(b);let h=1/0,f=-1/0,d=1/0,p=-1/0,v=new T;if(wt.updateMatrixWorld(),!u.isEmpty())for(let b=0;b<8;b++){v.set(b&1?u.max.x:u.min.x,b&2?u.max.y:u.min.y,b&4?u.max.z:u.min.z).project(wt);let y=a.left+(v.x+1)/2*a.width,x=a.top+(1-v.y)/2*a.height;h=Math.min(h,y),f=Math.max(f,y),d=Math.min(d,x),p=Math.max(p,x)}let g=Gs?.el&&!Gs.el.hidden?Gs.el.getBoundingClientRect():null,m=g&&{x:g.left+g.width/2,y:g.bottom},_=m?m.x>=h-12&&m.x<=f+12&&m.y>=d-40&&m.y<=p:null;return{id:dn.id,c:i,dentro:o,tocable:l,libre:c,flecha:_,punta:m&&[Math.round(m.x),Math.round(m.y)],pieza:[h,d,f,p].map(Math.round),x:Math.round(r.x),y:Math.round(r.y)}},pantallaCarta(i){if(!ci)return null;let e=an.getBoundingClientRect(),t=ci.dpr;if(i==="tira"){let r=ci.tira;return{x:e.left+(r.x0+r.x1)/2/t,y:e.top+(r.y0+(r.y1-r.y0)*.35)/t}}let n=ci.campos[i-1];return{x:e.left+n.cx/t,y:e.top+(n.rielY+ci.fh*.5)/t}},bajo:(i,e)=>bl({clientX:i,clientY:e}),listo:()=>!!pn,cambio:We,sonido:gu,cam:()=>wt.position.toArray().map(i=>+i.toFixed(5)),irPaso(i){pn.G.paso=i,pn.G.marcados=i,We()},camaraKit:()=>yl,ponerCam(i,e){wt.position.set(...i),e&&In.target.set(...e),In.update(),Ws=!0,We()},objetivo:()=>In.target.toArray(),viajando:()=>!!Cn,vista:()=>Iu,quieto:()=>!Cn&&!ae.gota&&ae.k>=1&&!nt.de&&!nt.espera&&Dt.fase==="casa",medidas:()=>({TIRA_LARGO:Bi,ZONA_LARGO:Nr,vaso:St.liq?.total,frasco:lt.agua?.liq.total})};mf&&mf!=="frio"&&w_();
