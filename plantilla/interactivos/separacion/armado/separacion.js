var Sr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dm=0,ih=1,pm=2;var Ro=1,fm=2,rs=3,Ri=0,en=1,tn=2,Zr=0,Co=1,Ci=2,rh=3,ah=4,mm=5;var as=100,gm=101,_m=102,vm=103,bm=104,xm=200,ym=201,Mm=202,Sm=203,Em=204,Tm=205,wm=206,Am=207,Rm=208,Cm=209,Pm=210,Lm=211,Im=212,Dm=213,Nm=214,sh=0,oh=1,lh=2,fc=3,ch=4,uh=5,hh=6,dh=7,Om=0,Fm=1,Um=2,Pi=0,ph=1,fh=2,mh=3,gh=4,_h=5,vh=6,bh=7;var Po=301,ss=302,mc=303,gc=304,os=1e3,ls=1001,_c=1002,ui=1003,vc=1004;var Qr=1005;var vn=1006,cs=1007;var hi=1008;var di=1009,Bm=1010,zm=1011,Lo=1012,xh=1013,Tr=1014,or=1015,Li=1016,yh=1017,Mh=1018,ea=1020,km=35902,Gm=35899,Hm=1021,Vm=1022,lr=1023,us=1026,wr=1027,jm=1028,Sh=1029,ta=1030,Eh=1031;var Th=1033,bc=33776,xc=33777,yc=33778,Mc=33779,wh=35840,Ah=35841,Rh=35842,Ch=35843,Ph=36196,Lh=37492,Ih=37496,Dh=37488,Nh=37489,Sc=37490,Oh=37491,Fh=37808,Uh=37809,Bh=37810,zh=37811,kh=37812,Gh=37813,Hh=37814,Vh=37815,jh=37816,Wh=37817,qh=37818,Xh=37819,Kh=37820,Yh=37821,Jh=36492,$h=36494,Zh=36495,Qh=36283,ed=36284,Ec=36285,td=36286;var nd=2300,Tc=2301;var id=0,Io=1,hs=2;var rd=0,Wm=1,na="",Ln="srgb",In="srgb-linear",ad="linear",Et="srgb";var qm=512,Xm=513,Km=514,sd=515,Ym=516,Jm=517,od=518,ld=519;var cd="300 es",ud=2e3;function iv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $m(){let i=Fa("canvas");return i.style.display="block",i}var mf={},Ua=null;function Js(...i){let e="THREE."+i.shift();Ua?Ua("log",e,...i):console.log(e,...i)}function Zm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){let e="THREE."+(i=Zm(i)).shift();if(Ua)Ua("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){let e="THREE."+(i=Zm(i)).shift();if(Ua)Ua("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hr(...i){let e=i.join(" ");e in mf||(mf[e]=!0,Oe(...i))}function Qm(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var eg={[sh]:0,[lh]:6,[ch]:4,[fc]:5,[oh]:1,[hh]:2,[dh]:7,[uh]:3},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=1234567,Na=Math.PI/180,Vr=180/Math.PI;function pi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(gn[255&i]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[255&e]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[63&t|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[255&n]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function hd(i,e){return(i%e+e)%e}function av(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function sv(i,e,t){return i!==e?(t-i)/(e-i):0}function Xs(i,e,t){return(1-t)*i+t*e}function ov(i,e,t,n){return Xs(i,e,1-Math.exp(-t*n))}function lv(i,e=1){return e-Math.abs(hd(i,2*e)-e)}function cv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function uv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function hv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dv(i,e){return i+Math.random()*(e-i)}function pv(i){return i*(.5-Math.random())}function fv(i){i!==void 0&&(gf=i);let e=gf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function mv(i){return i*Na}function gv(i){return i*Vr}function _v(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bv(i,e,t,n,r){let a=Math.cos,s=Math.sin,l=a(t/2),o=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),f=s((e-n)/2),d=a((n-e)/2),p=s((n-e)/2);switch(r){case"XYX":i.set(l*u,o*h,o*f,l*c);break;case"YZY":i.set(o*f,l*u,o*h,l*c);break;case"ZXZ":i.set(o*h,o*f,l*u,l*c);break;case"XZX":i.set(l*u,o*p,o*d,l*c);break;case"YXY":i.set(o*d,l*u,o*p,l*c);break;case"ZYZ":i.set(o*p,o*d,l*u,l*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pd(i,e){if(e.constructor===Float32Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function fd(i,e){if(e.constructor===Float32Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kn={DEG2RAD:Na,RAD2DEG:Vr,generateUUID:pi,clamp:et,euclideanModulo:hd,mapLinear:av,inverseLerp:sv,lerp:Xs,damp:ov,pingpong:lv,smoothstep:cv,smootherstep:uv,randInt:hv,randFloat:dv,randFloatSpread:pv,seededRandom:fv,degToRad:mv,radToDeg:gv,isPowerOfTwo:_v,ceilPowerOfTwo:vv,floorPowerOfTwo:dd,setQuaternionFromProperEuler:bv,normalize:fd,denormalize:pd},bd=class bd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bd.prototype.isVector2=!0;var oe=bd,St=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,l){let o=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=a[s+0],d=a[s+1],p=a[s+2],b=a[s+3];if(h!==b||o!==f||c!==d||u!==p){let g=o*f+c*d+u*p+h*b;g<0&&(f=-f,d=-d,p=-p,b=-b,g=-g);let m=1-l;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,o=o*m+f*(l=Math.sin(l*_)/v),c=c*m+d*l,u=u*m+p*l,h=h*m+b*l}else{o=o*m+f*l,c=c*m+d*l,u=u*m+p*l,h=h*m+b*l;let _=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=_,c*=_,u*=_,h*=_}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let l=n[r],o=n[r+1],c=n[r+2],u=n[r+3],h=a[s],f=a[s+1],d=a[s+2],p=a[s+3];return e[t]=l*p+u*h+o*d-c*f,e[t+1]=o*p+u*f+c*h-l*d,e[t+2]=c*p+u*d+l*f-o*h,e[t+3]=u*p-l*h-o*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(r/2),h=l(a/2),f=o(n/2),d=o(r/2),p=o(a/2);switch(s){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],f=n+l+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-o)*d,this._y=(a-c)*d,this._z=(s-r)*d}else if(n>l&&n>h){let d=2*Math.sqrt(1+n-l-h);this._w=(u-o)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+c)/d}else if(l>h){let d=2*Math.sqrt(1+l-n-h);this._w=(a-c)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(o+u)/d}else{let d=2*Math.sqrt(1+h-n-l);this._w=(s-r)/d,this._x=(a+c)/d,this._y=(o+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+s*l+r*c-a*o,this._y=r*u+s*o+a*l-n*c,this._z=a*u+s*c+n*o-r*l,this._w=s*u-n*l-r*o-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,a=-a,s=-s,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xd=class xd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,l=e.z,o=e.w,c=2*(s*r-l*n),u=2*(l*t-a*r),h=2*(a*n-s*t);return this.x=t+o*c+s*h-l*u,this.y=n+o*u+l*c-a*h,this.z=r+o*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,l=t.y,o=t.z;return this.x=r*o-a*l,this.y=a*s-n*o,this.z=n*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gu.copy(this).projectOnVector(e),this.sub(gu)}reflect(e){return this.sub(gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xd.prototype.isVector3=!0;var C=xd,gu=new C,_f=new St,yd=class yd{constructor(e,t,n,r,a,s,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c)}set(e,t,n,r,a,s,l,o,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=a,u[5]=o,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],b=r[0],g=r[3],m=r[6],_=r[1],v=r[4],x=r[7],y=r[2],M=r[5],S=r[8];return a[0]=s*b+l*_+o*y,a[3]=s*g+l*v+o*M,a[6]=s*m+l*x+o*S,a[1]=c*b+u*_+h*y,a[4]=c*g+u*v+h*M,a[7]=c*m+u*x+h*S,a[2]=f*b+d*_+p*y,a[5]=f*g+d*v+p*M,a[8]=f*m+d*x+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*s*u-t*l*c-n*a*u+n*l*o+r*a*c-r*s*o}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*s-l*c,f=l*o-u*a,d=c*a-s*o,p=t*h+n*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(r*c-u*n)*b,e[2]=(l*n-r*s)*b,e[3]=f*b,e[4]=(u*t-r*o)*b,e[5]=(r*a-l*t)*b,e[6]=d*b,e[7]=(n*o-c*t)*b,e[8]=(s*t-n*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,l){let o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*s+c*l)+s+e,-r*c,r*o,-r*(-c*s+o*l)+l+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yd.prototype.isMatrix3=!0;var We=yd,_u=new We,vf=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xv(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Oa(r.r),r.g=Oa(r.g),r.b=Oa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:vf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Ln]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:vf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var rt=xv();function $i(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Oa(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var va,Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{va===void 0&&(va=Fa("canvas")),va.width=e.width,va.height=e.height;let r=va.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=va}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*$i(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*$i(t[n]/255)):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yv=0,Ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(vu(r[s].image)):a.push(vu(r[s]))}else a=vu(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function vu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Mv=0,bu=new C,Qt=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,l=1023,o=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=pi(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bu).x}get height(){return this.source.getSize(bu).y}get depth(){return this.source.getSize(bu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Oe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null,Qt.DEFAULT_MAPPING=300,Qt.DEFAULT_ANISOTROPY=1;var Md=class Md{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,o=e.elements,c=o[0],u=o[4],h=o[8],f=o[1],d=o[5],p=o[9],b=o[2],g=o[6],m=o[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(d+1)/2,y=(m+1)/2,M=(u+f)/4,S=(h+b)/4,R=(p+g)/4;return v>x&&v>y?v<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(v),r=M/n,a=S/n):x>y?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=M/r,a=R/r):y<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),n=S/a,r=R/a),this.set(n,r,a,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-b)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Md.prototype.isVector4=!0;var vt=Md,Fl=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Qt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ba(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$s=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pc=class pc{constructor(e,t,n,r,a,s,l,o,c,u,h,f,d,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c,u,h,f,d,p,b,g)}set(e,t,n,r,a,s,l,o,c,u,h,f,d,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=l,m[13]=o,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ba.setFromMatrixColumn(e,0).length(),a=1/ba.setFromMatrixColumn(e,1).length(),s=1/ba.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),l=Math.sin(n),o=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let f=s*u,d=s*h,p=l*u,b=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=d+p*c,t[5]=f-b*c,t[9]=-l*o,t[2]=b-f*c,t[6]=p+d*c,t[10]=s*o}else if(e.order==="YXZ"){let f=o*u,d=o*h,p=c*u,b=c*h;t[0]=f+b*l,t[4]=p*l-d,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-l,t[2]=d*l-p,t[6]=b+f*l,t[10]=s*o}else if(e.order==="ZXY"){let f=o*u,d=o*h,p=c*u,b=c*h;t[0]=f-b*l,t[4]=-s*h,t[8]=p+d*l,t[1]=d+p*l,t[5]=s*u,t[9]=b-f*l,t[2]=-s*c,t[6]=l,t[10]=s*o}else if(e.order==="ZYX"){let f=s*u,d=s*h,p=l*u,b=l*h;t[0]=o*u,t[4]=p*c-d,t[8]=f*c+b,t[1]=o*h,t[5]=b*c+f,t[9]=d*c-p,t[2]=-c,t[6]=l*o,t[10]=s*o}else if(e.order==="YZX"){let f=s*o,d=s*c,p=l*o,b=l*c;t[0]=o*u,t[4]=b-f*h,t[8]=p*h+d,t[1]=h,t[5]=s*u,t[9]=-l*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-b*h}else if(e.order==="XZY"){let f=s*o,d=s*c,p=l*o,b=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=f*h+b,t[5]=s*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=l*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sv,e,Ev)}lookAt(e,t,n){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),fr.crossVectors(n,Fn),fr.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),fr.crossVectors(n,Fn)),fr.normalize(),nl.crossVectors(Fn,fr),r[0]=fr.x,r[4]=nl.x,r[8]=Fn.x,r[1]=fr.y,r[5]=nl.y,r[9]=Fn.y,r[2]=fr.z,r[6]=nl.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],b=n[6],g=n[10],m=n[14],_=n[3],v=n[7],x=n[11],y=n[15],M=r[0],S=r[4],R=r[8],L=r[12],A=r[1],z=r[5],D=r[9],I=r[13],k=r[2],V=r[6],X=r[10],U=r[14],q=r[3],ie=r[7],le=r[11],_e=r[15];return a[0]=s*M+l*A+o*k+c*q,a[4]=s*S+l*z+o*V+c*ie,a[8]=s*R+l*D+o*X+c*le,a[12]=s*L+l*I+o*U+c*_e,a[1]=u*M+h*A+f*k+d*q,a[5]=u*S+h*z+f*V+d*ie,a[9]=u*R+h*D+f*X+d*le,a[13]=u*L+h*I+f*U+d*_e,a[2]=p*M+b*A+g*k+m*q,a[6]=p*S+b*z+g*V+m*ie,a[10]=p*R+b*D+g*X+m*le,a[14]=p*L+b*I+g*U+m*_e,a[3]=_*M+v*A+x*k+y*q,a[7]=_*S+v*z+x*V+y*ie,a[11]=_*R+v*D+x*X+y*le,a[15]=_*L+v*I+x*U+y*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],b=e[7],g=e[11],m=e[15],_=o*d-c*f,v=l*d-c*h,x=l*f-o*h,y=s*d-c*u,M=s*f-o*u,S=s*h-l*u;return t*(b*_-g*v+m*x)-n*(p*_-g*y+m*M)+r*(p*v-b*y+m*S)-a*(p*x-b*M+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(s*u-l*c)-n*(a*u-l*o)+r*(a*c-s*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],b=e[13],g=e[14],m=e[15],_=t*l-n*s,v=t*o-r*s,x=t*c-a*s,y=n*o-r*l,M=n*c-a*l,S=r*c-a*o,R=u*b-h*p,L=u*g-f*p,A=u*m-d*p,z=h*g-f*b,D=h*m-d*b,I=f*m-d*g,k=_*I-v*D+x*z+y*A-M*L+S*R;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(l*I-o*D+c*z)*V,e[1]=(r*D-n*I-a*z)*V,e[2]=(b*S-g*M+m*y)*V,e[3]=(f*M-h*S-d*y)*V,e[4]=(o*A-s*I-c*L)*V,e[5]=(t*I-r*A+a*L)*V,e[6]=(g*x-p*S-m*v)*V,e[7]=(u*S-f*x+d*v)*V,e[8]=(s*D-l*A+c*R)*V,e[9]=(n*A-t*D-a*R)*V,e[10]=(p*M-b*x+m*_)*V,e[11]=(h*x-u*M-d*_)*V,e[12]=(l*L-s*z-o*R)*V,e[13]=(t*z-n*L+r*R)*V,e[14]=(b*v-p*y-g*_)*V,e[15]=(u*y-h*v+f*_)*V,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,l=e.y,o=e.z,c=a*s,u=a*l;return this.set(c*s+n,c*l-r*o,c*o+r*l,0,c*l+r*o,u*l+n,u*o-r*s,0,c*o-r*l,u*o+r*s,a*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,l=t._z,o=t._w,c=a+a,u=s+s,h=l+l,f=a*c,d=a*u,p=a*h,b=s*u,g=s*h,m=l*h,_=o*c,v=o*u,x=o*h,y=n.x,M=n.y,S=n.z;return r[0]=(1-(b+m))*y,r[1]=(d+x)*y,r[2]=(p-v)*y,r[3]=0,r[4]=(d-x)*M,r[5]=(1-(f+m))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(p+v)*S,r[9]=(g-_)*S,r[10]=(1-(f+b))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=ba.set(r[0],r[1],r[2]).length(),l=ba.set(r[4],r[5],r[6]).length(),o=ba.set(r[8],r[9],r[10]).length();a<0&&(s=-s),si.copy(this);let c=1/s,u=1/l,h=1/o;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),n.x=s,n.y=l,n.z=o,this}makePerspective(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),p,b;if(o)p=a/(s-a),b=s*a/(s-a);else if(l===2e3)p=-(s+a)/(s-a),b=-2*s*a/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);p=-s/(s-a),b=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),p,b;if(o)p=1/(s-a),b=s/(s-a);else if(l===2e3)p=-2/(s-a),b=-(s+a)/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);p=-1/(s-a),b=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pc.prototype.isMatrix4=!0;var Be=pc,ba=new C,si=new Be,Sv=new C(0,0,0),Ev=new C(1,1,1),fr=new C,nl=new C,Fn=new C,xf=new Be,yf=new St,$n=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],o=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tv=0,Mf=new C,xa=new St,Vi=new Be,il=new C,Ns=new C,wv=new C,Av=new St,Sf=new C(1,0,0),Ef=new C(0,1,0),Tf=new C(0,0,1),wf={type:"added"},Rv={type:"removed"},ya={type:"childadded",child:null},xu={type:"childremoved",child:null},Nt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new $n,n=new St,r=new C(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new We}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(Sf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Tf,e)}translateOnAxis(e,t){return Mf.copy(e).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?il.copy(e):il.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ns,il,this.up):Vi.lookAt(il,Ns,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),xa.setFromRotationMatrix(Vi),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),ya.child=e,this.dispatchEvent(ya),ya.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rv),xu.child=e,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),ya.child=e,this.dispatchEvent(ya),ya.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Av,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];a(e.shapes,h)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];r.animations.push(a(e.animations,o))}}if(t){let l=s(e.geometries),o=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),d=s(e.animations),p=s(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function s(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new C(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cv={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Cv)))}return l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function yu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rt.workingColorSpace){if(e=hd(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=yu(s,a,e+1/3),this.g=yu(s,a,e),this.b=yu(s,a,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=tg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return rt.workingToColorSpace(_n.copy(this),e),65536*Math.round(et(255*_n.r,0,255))+256*Math.round(et(255*_n.g,0,255))+Math.round(et(255*_n.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,a=_n.b,s=Math.max(n,r,a),l=Math.min(n,r,a),o,c,u=(l+s)/2;if(l===s)o=0,c=0;else{let h=s-l;switch(c=u<=.5?h/(s+l):h/(2-s-l),s){case n:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-n)/h+2;break;case a:o=(n-r)/h+4}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e="srgb"){rt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(rl);let n=Xs(mr.h,rl.h,t),r=Xs(mr.s,rl.s,t),a=Xs(mr.l,rl.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Ie;Ie.NAMES=tg;var Zs=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new C,ji=new C,Mu=new C,Wi=new C,Ma=new C,Sa=new C,Af=new C,Su=new C,Eu=new C,Tu=new C,wu=new vt,Au=new vt,Ru=new vt,xi=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oi.subVectors(e,t),r.cross(oi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){oi.subVectors(r,t),ji.subVectors(n,t),Mu.subVectors(e,t);let s=oi.dot(oi),l=oi.dot(ji),o=oi.dot(Mu),c=ji.dot(ji),u=ji.dot(Mu),h=s*c-l*l;if(h===0)return a.set(0,0,0),null;let f=1/h,d=(c*o-l*u)*f,p=(s*u-l*o)*f;return a.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Wi)!==null&&Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,r,a,s,l,o){return this.getBarycoord(e,t,n,r,Wi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Wi.x),o.addScaledVector(s,Wi.y),o.addScaledVector(l,Wi.z),o)}static getInterpolatedAttribute(e,t,n,r,a,s){return wu.setScalar(0),Au.setScalar(0),Ru.setScalar(0),wu.fromBufferAttribute(e,t),Au.fromBufferAttribute(e,n),Ru.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(wu,a.x),s.addScaledVector(Au,a.y),s.addScaledVector(Ru,a.z),s}static isFrontFacing(e,t,n,r){return oi.subVectors(n,t),ji.subVectors(e,t),oi.cross(ji).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),.5*oi.cross(ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,l;Ma.subVectors(r,n),Sa.subVectors(a,n),Su.subVectors(e,n);let o=Ma.dot(Su),c=Sa.dot(Su);if(o<=0&&c<=0)return t.copy(n);Eu.subVectors(e,r);let u=Ma.dot(Eu),h=Sa.dot(Eu);if(u>=0&&h<=u)return t.copy(r);let f=o*h-u*c;if(f<=0&&o>=0&&u<=0&&o-u>0)return s=o/(o-u),t.copy(n).addScaledVector(Ma,s);Tu.subVectors(e,a);let d=Ma.dot(Tu),p=Sa.dot(Tu);if(p>=0&&d<=p)return t.copy(a);let b=d*c-o*p;if(b<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(Sa,l);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Af.subVectors(a,r),l=(h-u)/(h-u+(d-p)),t.copy(r).addScaledVector(Af,l);let m=1/(g+b+f);return s=b*m,l=f*m,t.copy(n).addScaledVector(Ma,s).addScaledVector(Sa,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,li):li.fromBufferAttribute(a,s),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),sl.subVectors(this.max,Os),Ea.subVectors(e.a,Os),Ta.subVectors(e.b,Os),wa.subVectors(e.c,Os),gr.subVectors(Ta,Ea),_r.subVectors(wa,Ta),Br.subVectors(Ea,wa);let t=[0,-gr.z,gr.y,0,-_r.z,_r.y,0,-Br.z,Br.y,gr.z,0,-gr.x,_r.z,0,-_r.x,Br.z,0,-Br.x,-gr.y,gr.x,0,-_r.y,_r.x,0,-Br.y,Br.x,0];return!!Cu(t,Ea,Ta,wa,sl)&&(t=[1,0,0,0,1,0,0,0,1],!!Cu(t,Ea,Ta,wa,sl)&&(ol.crossVectors(gr,_r),t=[ol.x,ol.y,ol.z],Cu(t,Ea,Ta,wa,sl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(li).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new C,new C,new C,new C,new C,new C,new C,new C],li=new C,al=new Jt,Ea=new C,Ta=new C,wa=new C,gr=new C,_r=new C,Br=new C,Os=new C,sl=new C,ol=new C,zr=new C;function Cu(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){zr.fromArray(i,a);let l=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),o=e.dot(zr),c=t.dot(zr),u=n.dot(zr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var GT=Pv();function Pv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[256|o]=32768,r[o]=24,r[256|o]=24):c<-14?(n[o]=1024>>-c-14,n[256|o]=1024>>-c-14|32768,r[o]=-c-1,r[256|o]=-c-1):c<=15?(n[o]=c+15<<10,n[256|o]=c+15<<10|32768,r[o]=13,r[256|o]=13):c<128?(n[o]=31744,n[256|o]=64512,r[o]=24,r[256|o]=24):(n[o]=31744,n[256|o]=64512,r[o]=13,r[256|o]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[o]=c|u}for(let o=1024;o<2048;++o)a[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var Yt=new C,ll=new oe,Lv=0,hn=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fd(e,this.array)}};var Qs=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Iv=new Jt,Fs=new C,Pu=new C,Sn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Iv.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Fs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(Pu)),this.expandByPoint(Fs.copy(e.center).sub(Pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dv=0,Jn=new Be,Lu=new Nt,Aa=new C,Un=new Jt,Us=new Jt,un=new C,ut=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iv(e)?eo:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new We().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Un.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new C,1/0);if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];Us.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(Un.min,Us.min),Un.expandByPoint(un),un.addVectors(Un.max,Us.max),Un.expandByPoint(un)):(Un.expandByPoint(Us.min),Un.expandByPoint(Us.max))}Un.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)un.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(un));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)un.fromBufferAttribute(l,c),o&&(Aa.fromBufferAttribute(e,c),un.add(Aa)),r=Math.max(r,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let l=[],o=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new C,o[L]=new C;let u=new C,h=new C,f=new C,d=new oe,p=new oe,b=new oe,g=new C,m=new C;function _(L,A,z){c[L]=c[A]=c[z]=1,u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,z),d.fromBufferAttribute(a,L),p.fromBufferAttribute(a,A),b.fromBufferAttribute(a,z),h.sub(u),f.sub(u),p.sub(d),b.sub(d);let D=1/(p.x*b.y-b.x*p.y);isFinite(D)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(D),l[L].add(g),l[A].add(g),l[z].add(g),o[L].add(m),o[A].add(m),o[z].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,A=v.length;L<A;++L){let z=v[L],D=z.start;for(let I=D,k=D+z.count;I<k;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new C,y=new C,M=new C,S=new C;function R(L){M.fromBufferAttribute(r,L),S.copy(M);let A=l[L];x.copy(A),x.sub(M.multiplyScalar(M.dot(A))).normalize(),y.crossVectors(S,A);let z=y.dot(o[L])<0?-1:1;s.setXYZW(L,x.x,x.y,x.z,z)}for(let L=0,A=n.count;L<A;++L)c[L]&&R(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new C,a=new C,s=new C,l=new C,o=new C,c=new C,u=new C,h=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),l.add(u),o.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(o.length*u),d=0,p=0;for(let b=0,g=o.length;b<g;b++){d=l.isInterleavedBufferAttribute?o[b]*l.data.stride+l.offset:o[b]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new hn(f,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let o=e(r[l],n);t.setAttribute(l,o)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let u=0,h=c.length;u<h;u++){let f=e(c[u],n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let c=s[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let r={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[o]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new C,xr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?wc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Js("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Js("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fd(e,this.data.array)}},Iu=new C,Nv=new C,Ov=new We,pn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Iu.subVectors(n,t).cross(Nv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Iu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ov.getNormalMatrix(e),r=this.coplanarPoint(Iu).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ra,Fv=0,En=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Oe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let o=a[l];delete o.metadata,s.push(o)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wr=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bs=new C,Ca=new C,Pa=new C,La=new oe,zs=new oe,ng=new Be,cl=new C,ks=new C,ul=new C,Cf=new oe,Du=new oe,Pf=new oe,Ga=class extends Nt{constructor(e=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Ra===void 0){Ra=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jr(t,5);Ra.setIndex([0,1,2,0,2,3]),Ra.setAttribute("position",new xr(n,3,0,!1)),Ra.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=Ra,this.material=e,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ca.setFromMatrixScale(this.matrixWorld),ng.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ca.multiplyScalar(-Pa.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;hl(cl.set(-.5,-.5,0),Pa,s,Ca,r,a),hl(ks.set(.5,-.5,0),Pa,s,Ca,r,a),hl(ul.set(.5,.5,0),Pa,s,Ca,r,a),Cf.set(0,0),Du.set(1,0),Pf.set(1,1);let l=e.ray.intersectTriangle(cl,ks,ul,!1,Bs);if(l===null&&(hl(ks.set(-.5,.5,0),Pa,s,Ca,r,a),Du.set(0,1),l=e.ray.intersectTriangle(cl,ul,ks,!1,Bs),l===null))return;let o=e.ray.origin.distanceTo(Bs);o<e.near||o>e.far||t.push({distance:o,point:Bs.clone(),uv:xi.getInterpolation(Bs,cl,ks,ul,Cf,Du,Pf,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function hl(i,e,t,n,r,a){La.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(zs.x=a*La.x-r*La.y,zs.y=r*La.x+a*La.y):zs.copy(La),i.copy(e),i.x+=zs.x,i.y+=zs.y,i.applyMatrix4(ng)}var HT=new C,VT=new C;var Xi=new C,Nu=new C,dl=new C,pl=new C,Si=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nu.copy(e).add(t).multiplyScalar(.5),dl.copy(t).sub(e).normalize(),pl.copy(this.origin).sub(Nu);let a=.5*e.distanceTo(t),s=-this.direction.dot(dl),l=pl.dot(this.direction),o=-pl.dot(dl),c=pl.lengthSq(),u=Math.abs(1-s*s),h,f,d,p;if(u>0)if(h=s*o-l,f=s*l-o,p=a*u,h>=0)if(f>=-p)if(f<=p){let b=1/u;h*=b,f*=b,d=h*(h+s*f+2*l)+f*(s*h+f+2*o)+c}else f=a,h=Math.max(0,-(s*f+l)),d=-h*h+f*(f+2*o)+c;else f=-a,h=Math.max(0,-(s*f+l)),d=-h*h+f*(f+2*o)+c;else f<=-p?(h=Math.max(0,-(-s*a+l)),f=h>0?-a:Math.min(Math.max(-a,-o),a),d=-h*h+f*(f+2*o)+c):f<=p?(h=0,f=Math.min(Math.max(-a,-o),a),d=f*(f+2*o)+c):(h=Math.max(0,-(s*a+l)),f=h>0?a:Math.min(Math.max(-a,-o),a),d=-h*h+f*(f+2*o)+c);else f=s>0?-a:a,h=Math.max(0,-(s*f+l)),d=-h*h+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Nu).addScaledVector(dl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),r=Xi.dot(Xi)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=n-s,o=n+s;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(l=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),n>o||l>r?null:((l>n||n!=n)&&(n=l),(o<r||r!=r)&&(r=o),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-s.x,f=e.y-s.y,d=e.z-s.z,p=t.x-s.x,b=t.y-s.y,g=t.z-s.z,m=n.x-s.x,_=n.y-s.y,v=n.z-s.z,x=Math.abs(o),y=Math.abs(c),M=Math.abs(u),S,R,L,A,z,D,I,k,V,X,U,q;if(x>=y&&x>=M?(L=o,D=h,V=p,q=m,o>=0?(S=c,R=u,A=f,z=d,I=b,k=g,X=_,U=v):(S=u,R=c,A=d,z=f,I=g,k=b,X=v,U=_)):y>=M?(L=c,D=f,V=b,q=_,c>=0?(S=u,R=o,A=d,z=h,I=g,k=p,X=v,U=m):(S=o,R=u,A=h,z=d,I=p,k=g,X=m,U=v)):(L=u,D=d,V=g,q=v,u>=0?(S=o,R=c,A=h,z=f,I=p,k=b,X=m,U=_):(S=c,R=o,A=f,z=h,I=b,k=p,X=_,U=m)),L===0)return null;let ie=S/L,le=R/L,_e=A-ie*D,Y=z-le*D,j=I-ie*V,J=k-le*V,re=X-ie*q,me=U-le*q,ue=re*J-me*j,ge=_e*me-Y*re,we=j*Y-J*_e;if(r){if(ue<0||ge<0||we<0)return null}else if((ue<0||ge<0||we<0)&&(ue>0||ge>0||we>0))return null;let xe=ue+ge+we;if(xe===0)return null;let Q=1/L*(ue*D+ge*V+we*q);return(xe>0?Q<0:Q>0)?null:this.at(Q/xe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lf=new Be,kr=new Si,fl=new Sn,If=new C,ml=new C,gl=new C,_l=new C,Ou=new C,vl=new C,Df=new C,bl=new C,At=class extends Nt{constructor(e=new ut,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){vl.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let u=l[o],h=a[o];u!==0&&(Ou.fromBufferAttribute(h,e),s?vl.addScaledVector(Ou,u):vl.addScaledVector(Ou.sub(t),u))}t.add(vl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(a),kr.copy(e.ray).recast(e.near),fl.containsPoint(kr.origin)===!1&&(kr.intersectSphere(fl,If)===null||kr.origin.distanceToSquared(If)>(e.far-e.near)**2))return;Lf.copy(a).invert(),kr.copy(e.ray).applyMatrix4(Lf),n.boundingBox!==null&&kr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,kr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,f=a.groups,d=a.drawRange;if(l!==null)if(Array.isArray(s))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=s[g.materialIndex];for(let _=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));_<v;_+=3)r=xl(this,m,e,n,c,u,h,l.getX(_),l.getX(_+1),l.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);p<b;p+=3)r=xl(this,s,e,n,c,u,h,l.getX(p),l.getX(p+1),l.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),t.push(r));else if(o!==void 0)if(Array.isArray(s))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=s[g.materialIndex];for(let _=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));_<v;_+=3)r=xl(this,m,e,n,c,u,h,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);p<b;p+=3)r=xl(this,s,e,n,c,u,h,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}};function Uv(i,e,t,n,r,a,s,l){let o;if(o=e.side===1?n.intersectTriangle(s,a,r,!0,l):n.intersectTriangle(r,a,s,e.side===0,l),o===null)return null;bl.copy(l),bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bl);return c<t.near||c>t.far?null:{distance:c,point:bl.clone(),object:i}}function xl(i,e,t,n,r,a,s,l,o,c){i.getVertexPosition(l,ml),i.getVertexPosition(o,gl),i.getVertexPosition(c,_l);let u=Uv(i,e,t,n,ml,gl,_l,Df);if(u){let h=new C;xi.getBarycoord(Df,ml,gl,_l,h),r&&(u.uv=xi.getInterpolatedAttribute(r,l,o,c,h,new oe)),a&&(u.uv1=xi.getInterpolatedAttribute(a,l,o,c,h,new oe)),s&&(u.normal=xi.getInterpolatedAttribute(s,l,o,c,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new C,materialIndex:0};xi.getNormal(ml,gl,_l,f.normal),u.face=f,u.barycoord=h}return u}var Gs=new vt,Nf=new vt,Of=new vt,Bv=new vt,Ff=new Be,yl=new C,Fu=new Sn,Uf=new Be,Uu=new Si,to=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingBox.expandByPoint(yl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingSphere.expandByPoint(yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fu.copy(this.boundingSphere),Fu.applyMatrix4(r),e.ray.intersectsSphere(Fu)!==!1&&(Uf.copy(r).invert(),Uu.copy(e.ray).applyMatrix4(Uf),this.boundingBox!==null&&Uu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Uu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Nf.fromBufferAttribute(r.attributes.skinIndex,e),Of.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Gs.copy(t),t.set(0,0,0,0)):(Gs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Gs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Of.getComponent(a);if(s!==0){let l=Nf.getComponent(a);Ff.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Bv.copy(Gs).applyMatrix4(Ff),s)}}return t.isVector4&&(t.w=Gs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ha=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Va=class extends Qt{constructor(e=null,t=1,n=1,r,a,s,l,o,c=1003,u=1003,h,f){super(null,s,l,o,c,u,r,a,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bf=new Be,zv=new Be,no=class i{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let l=e[a]?e[a].matrixWorld:zv;Bf.multiplyMatrices(l,t[a]),Bf.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Va(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Oe("Skeleton: No bone found with UUID:",a),s=new Ha),this.bones.push(s),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},Zi=class extends hn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ia=new Be,zf=new Be,Ml=[],kf=new Jt,kv=new Be,Hs=new At,Vs=new Sn,io=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,kv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ia),kf.copy(e.boundingBox).applyMatrix4(Ia),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ia),Vs.copy(e.boundingSphere).applyMatrix4(Ia),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ia),zf.multiplyMatrices(n,Ia),Hs.matrixWorld=zf,Hs.raycast(e,Ml);for(let s=0,l=Ml.length;s<l;s++){let o=Ml[s];o.instanceId=a,o.object=this,t.push(o)}Ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let l=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gr=new Sn,Gv=new oe(.5,.5),Sl=new C,Qi=class{constructor(e=new pn,t=new pn,n=new pn,r=new pn,a=new pn,s=new pn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],l=a[1],o=a[2],c=a[3],u=a[4],h=a[5],f=a[6],d=a[7],p=a[8],b=a[9],g=a[10],m=a[11],_=a[12],v=a[13],x=a[14],y=a[15];if(r[0].setComponents(c-s,d-u,m-p,y-_).normalize(),r[1].setComponents(c+s,d+u,m+p,y+_).normalize(),r[2].setComponents(c+l,d+h,m+b,y+v).normalize(),r[3].setComponents(c-l,d-h,m-b,y-v).normalize(),n)r[4].setComponents(o,f,g,x).normalize(),r[5].setComponents(c-o,d-f,m-g,y-x).normalize();else if(r[4].setComponents(c-o,d-f,m-g,y-x).normalize(),t===2e3)r[5].setComponents(c+o,d+f,m+g,y+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(o,f,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=Gv.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sl.x=r.normal.x>0?e.max.x:e.min.x,Sl.y=r.normal.y>0?e.max.y:e.min.y,Sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new Be,ro=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Gf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Qi),n[r].setFromProjectionMatrix(Gf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let l=a[this.index];s.push(l),this.index++,l.start=e,l.count=t,l.z=n,l.index=r}reset(){this.list.length=0,this.index=0}},jT=new Be,WT=new Ie(1,1,1),qT=new Qi,XT=new ro,KT=new Jt,YT=new Sn,JT=new C,$T=new C,ZT=new C,QT=new C,ew=new Wu,tw=new At;var yr=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bl=new C,zl=new C,Hf=new Be,js=new Si,El=new Sn,Bu=new C,Vf=new C,qr=class extends Nt{constructor(e=new ut,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)Bl.fromBufferAttribute(t,r-1),zl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Bl.distanceTo(zl);e.setAttribute("lineDistance",new He(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),El.radius+=a,e.ray.intersectsSphere(El)===!1)return;Hf.copy(r).invert(),js.copy(e.ray).applyMatrix4(Hf);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let p=f,b=d-1;p<b;p+=c){let g=u.getX(p),m=u.getX(p+1),_=Tl(this,e,js,o,g,m,p);_&&t.push(_)}if(this.isLineLoop){let p=u.getX(d-1),b=u.getX(f),g=Tl(this,e,js,o,p,b,d-1);g&&t.push(g)}}else{let f=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let p=f,b=d-1;p<b;p+=c){let g=Tl(this,e,js,o,p,p+1,p);g&&t.push(g)}if(this.isLineLoop){let p=Tl(this,e,js,o,d-1,f,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Tl(i,e,t,n,r,a,s){let l=i.geometry.attributes.position;if(Bl.fromBufferAttribute(l,r),zl.fromBufferAttribute(l,a),t.distanceSqToSegment(Bl,zl,Bu,Vf)>n)return;Bu.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Bu);return o<e.near||o>e.far?void 0:{distance:o,point:Vf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var jf=new C,Wf=new C,Xr=class extends qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)jf.fromBufferAttribute(t,r),Wf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+jf.distanceTo(Wf);e.setAttribute("lineDistance",new He(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ao=class extends qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ja=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qf=new Be,qu=new Si,wl=new Sn,Al=new C,so=class extends Nt{constructor(e=new ut,t=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=a,e.ray.intersectsSphere(wl)===!1)return;qf.copy(r).invert(),qu.copy(e.ray).applyMatrix4(qf);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);h<f;h++){let d=c.getX(h);Al.fromBufferAttribute(u,d),Xf(Al,d,o,r,e,t,this)}else for(let h=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);h<f;h++)Al.fromBufferAttribute(u,h),Xf(Al,h,o,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Xf(i,e,t,n,r,a,s){let l=qu.distanceSqToPoint(i);if(l<t){let o=new C;qu.closestPointToPoint(i,o),o.applyMatrix4(n);let c=r.ray.origin.distanceTo(o);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var oo=class extends Qt{constructor(e=[],t=301,n,r,a,s,l,o,c,u){super(e,t,n,r,a,s,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends Qt{constructor(e,t,n,r,a,s,l,o,c){super(e,t,n,r,a,s,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var er=class extends Qt{constructor(e,t,n=1014,r,a,s,l=1003,o=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends er{constructor(e,t=1014,n=301,r,a,s=1003,l=1003,o,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fn=class i extends ut{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let o=[],c=[],u=[],h=[],f=0,d=0;function p(b,g,m,_,v,x,y,M,S,R,L){let A=x/S,z=y/R,D=x/2,I=y/2,k=M/2,V=S+1,X=R+1,U=0,q=0,ie=new C;for(let le=0;le<X;le++){let _e=le*z-I;for(let Y=0;Y<V;Y++){let j=Y*A-D;ie[b]=j*_,ie[g]=_e*v,ie[m]=k,c.push(ie.x,ie.y,ie.z),ie[b]=0,ie[g]=0,ie[m]=M>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(Y/S),h.push(1-le/R),U+=1}}for(let le=0;le<R;le++)for(let _e=0;_e<S;_e++){let Y=f+_e+V*le,j=f+_e+V*(le+1),J=f+(_e+1)+V*(le+1),re=f+(_e+1)+V*le;o.push(Y,j,re),o.push(j,J,re),q+=6}l.addGroup(d,q,L),d+=q,f+=U}p("z","y","x",-1,-1,n,t,e,s,a,0),p("z","y","x",1,-1,n,t,-e,s,a,1),p("x","z","y",1,1,e,n,t,r,s,2),p("x","z","y",1,-1,e,n,-t,r,s,3),p("x","y","z",1,-1,e,t,n,r,a,4),p("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(o),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},kl=class i extends ut{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],l=[],o=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=2*n+a,b=r+1,g=new C,m=new C;for(let _=0;_<=p;_++){let v=0,x=0,y=0,M=0;if(_<=n){let L=_/n,A=L*Math.PI/2;x=-u-e*Math.cos(A),y=e*Math.sin(A),M=-e*Math.cos(A),v=L*h}else if(_<=n+a){let L=(_-n)/a;x=L*t-u,y=e,M=0,v=h+L*f}else{let L=(_-n-a)/n,A=L*Math.PI/2;x=u+e*Math.sin(A),y=e*Math.cos(A),M=e*Math.sin(A),v=h+f+L*h}let S=Math.max(0,Math.min(1,v/d)),R=0;_===0?R=.5/r:_===p&&(R=-.5/r);for(let L=0;L<=r;L++){let A=L/r,z=A*Math.PI*2,D=Math.sin(z),I=Math.cos(z);m.x=-y*I,m.y=x,m.z=y*D,l.push(m.x,m.y,m.z),g.set(-y*I,M,y*D),g.normalize(),o.push(g.x,g.y,g.z),c.push(A+R,S)}if(_>0){let L=(_-1)*b;for(let A=0;A<r;A++){let z=L+A,D=L+A+1,I=_*b+A,k=_*b+A+1;s.push(z,D,I),s.push(D,k,I)}}}this.setIndex(s),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},tr=class i extends ut{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],o=[],c=new C,u=new oe;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),s.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,o.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class i extends ut{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,l=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:o};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],f=[],d=[],p=0,b=[],g=n/2,m=0;function _(v){let x=p,y=new oe,M=new C,S=0,R=v===!0?e:t,L=v===!0?1:-1;for(let z=1;z<=r;z++)h.push(0,g*L,0),f.push(0,L,0),d.push(.5,.5),p++;let A=p;for(let z=0;z<=r;z++){let D=z/r*o+l,I=Math.cos(D),k=Math.sin(D);M.x=R*k,M.y=g*L,M.z=R*I,h.push(M.x,M.y,M.z),f.push(0,L,0),y.x=.5*I+.5,y.y=.5*k*L+.5,d.push(y.x,y.y),p++}for(let z=0;z<r;z++){let D=x+z,I=A+z;v===!0?u.push(I,I+1,D):u.push(I+1,I,D),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}(function(){let v=new C,x=new C,y=0,M=(t-e)/n;for(let S=0;S<=a;S++){let R=[],L=S/a,A=L*(t-e)+e;for(let z=0;z<=r;z++){let D=z/r,I=D*o+l,k=Math.sin(I),V=Math.cos(I);x.x=A*k,x.y=-L*n+g,x.z=A*V,h.push(x.x,x.y,x.z),v.set(k,M,V).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-L),R.push(p++)}b.push(R)}for(let S=0;S<r;S++)for(let R=0;R<a;R++){let L=b[R][S],A=b[R+1][S],z=b[R+1][S+1],D=b[R][S+1];(e>0||R!==0)&&(u.push(L,A,D),y+=3),(t>0||R!==a-1)&&(u.push(A,z,D),y+=3)}c.addGroup(m,y,0),m+=y})(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kr=class i extends Pt{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,n,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class i extends ut{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function l(d,p,b,g){let m=g+1,_=[];for(let v=0;v<=m;v++){_[v]=[];let x=d.clone().lerp(b,v/m),y=p.clone().lerp(b,v/m),M=m-v;for(let S=0;S<=M;S++)_[v][S]=S===0&&v===m?x:x.clone().lerp(y,S/M)}for(let v=0;v<m;v++)for(let x=0;x<2*(m-v)-1;x++){let y=Math.floor(x/2);x%2==0?(o(_[v][y+1]),o(_[v+1][y]),o(_[v][y])):(o(_[v][y+1]),o(_[v+1][y+1]),o(_[v+1][y]))}}function o(d){a.push(d.x,d.y,d.z)}function c(d,p){let b=3*d;p.x=e[b+0],p.y=e[b+1],p.z=e[b+2]}function u(d,p,b,g){g<0&&d.x===1&&(s[p]=d.x-1),b.x===0&&b.z===0&&(s[p]=g/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}function f(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let p=new C,b=new C,g=new C;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],b),c(t[m+2],g),l(p,b,g,d)})(r),(function(d){let p=new C;for(let b=0;b<a.length;b+=3)p.x=a[b+0],p.y=a[b+1],p.z=a[b+2],p.normalize().multiplyScalar(d),a[b+0]=p.x,a[b+1]=p.y,a[b+2]=p.z})(n),(function(){let d=new C;for(let p=0;p<a.length;p+=3){d.x=a[p+0],d.y=a[p+1],d.z=a[p+2];let b=h(d)/2/Math.PI+.5,g=f(d)/Math.PI+.5;s.push(b,1-g)}(function(){let p=new C,b=new C,g=new C,m=new C,_=new oe,v=new oe,x=new oe;for(let y=0,M=0;y<a.length;y+=9,M+=6){p.set(a[y+0],a[y+1],a[y+2]),b.set(a[y+3],a[y+4],a[y+5]),g.set(a[y+6],a[y+7],a[y+8]),_.set(s[M+0],s[M+1]),v.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),m.copy(p).add(b).add(g).divideScalar(3);let S=h(m);u(_,M+0,p,S),u(v,M+2,b,S),u(x,M+4,g,S)}})(),(function(){for(let p=0;p<s.length;p+=6){let b=s[p+0],g=s[p+2],m=s[p+4],_=Math.max(b,g,m),v=Math.min(b,g,m);_>.9&&v<.1&&(b<.2&&(s[p+0]+=1),g<.2&&(s[p+2]+=1),m<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(a.slice(),3)),this.setAttribute("uv",new He(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Gl=class i extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Rl=new C,Cl=new C,zu=new C,Pl=new xi,qa=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Na*t),s=e.getIndex(),l=e.getAttribute("position"),o=s?s.count:l.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,d=[];for(let p=0;p<o;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:b,b:g,c:m}=Pl;if(b.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),m.fromBufferAttribute(l,c[2]),Pl.getNormal(zu),h[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let _=0;_<3;_++){let v=(_+1)%3,x=h[_],y=h[v],M=Pl[u[_]],S=Pl[u[v]],R=`${x}_${y}`,L=`${y}_${x}`,A=f.get(L);A?(zu.dot(A.normal)<=a&&(d.push(M.x,M.y,M.z),d.push(S.x,S.y,S.z)),f.set(L,null)):f.has(R)||f.set(R,{index0:c[_],index1:c[v],normal:zu.clone()})}}for(let p of f.values())if(p){let{index0:b,index1:g}=p;Rl.fromBufferAttribute(l,b),Cl.fromBufferAttribute(l,g),d.push(Rl.x,Rl.y,Rl.z),d.push(Cl.x,Cl.y,Cl.z)}this.setAttribute("position",new He(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let l,o=0,c=a-1;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-s,l<0)o=r+1;else{if(!(l>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),o=t||(s.isVector2?new oe:new C);return o.copy(l).sub(s).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,r=[],a=[],s=[],l=new C,o=new Be;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new C)}a[0]=new C,s[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),l.crossVectors(r[d-1],r[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(et(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(l,p))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(et(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xa=class extends zn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new oe){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=o-this.aX,d=c-this.aY;o=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hl=class extends Xa{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let i=0,e=0,t=0,n=0;function r(a,s,l,o){i=a,e=l,t=-3*a+3*s-2*l-o,n=2*a-2*s+l+o}return{initCatmullRom:function(a,s,l,o,c){r(s,l,c*(l-a),c*(o-s))},initNonuniformCatmullRom:function(a,s,l,o,c,u,h){let f=(s-a)/c-(l-a)/(c+u)+(l-s)/u,d=(l-s)/u-(o-s)/(u+h)+(o-l)/h;f*=u,d*=u,r(s,l,f,d)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var Kf=new C,Yf=new C,ku=new md,Gu=new md,Hu=new md,nr=class extends zn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new C){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,o,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?l=r[(c-1)%a]:(Yf.subVectors(r[0],r[1]).add(r[0]),l=Yf);let h=r[c%a],f=r[(c+1)%a];if(this.closed||c+2<a?o=r[(c+2)%a]:(Kf.subVectors(r[a-1],r[a-2]).add(r[a-1]),o=Kf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(o),d);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),ku.initNonuniformCatmullRom(l.x,h.x,f.x,o.x,p,b,g),Gu.initNonuniformCatmullRom(l.y,h.y,f.y,o.y,p,b,g),Hu.initNonuniformCatmullRom(l.z,h.z,f.z,o.z,p,b,g)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(l.x,h.x,f.x,o.x,this.tension),Gu.initCatmullRom(l.y,h.y,f.y,o.y,this.tension),Hu.initCatmullRom(l.z,h.z,f.z,o.z,this.tension));return n.set(ku.calc(u),Gu.calc(u),Hu.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jf(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),l=i*i;return(2*t-2*n+a+s)*(i*l)+(-3*t+3*n-2*a-s)*l+a*i+t}function Hv(i,e){let t=1-i;return t*t*e}function Vv(i,e){return 2*(1-i)*i*e}function jv(i,e){return i*i*e}function Ks(i,e,t,n){return Hv(i,e)+Vv(i,t)+jv(i,n)}function Wv(i,e){let t=1-i;return t*t*t*e}function qv(i,e){let t=1-i;return 3*t*t*i*e}function Xv(i,e){return 3*(1-i)*i*i*e}function Kv(i,e){return i*i*i*e}function Ys(i,e,t,n,r){return Wv(i,e)+qv(i,t)+Xv(i,n)+Kv(i,r)}var uo=class extends zn{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(Ys(e,r.x,a.x,s.x,l.x),Ys(e,r.y,a.y,s.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vl=class extends zn{constructor(e=new C,t=new C,n=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new C){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(Ys(e,r.x,a.x,s.x,l.x),Ys(e,r.y,a.y,s.y,l.y),Ys(e,r.z,a.z,s.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends zn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends zn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends zn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Ks(e,r.x,a.x,s.x),Ks(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends zn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Ks(e,r.x,a.x,s.x),Ks(e,r.y,a.y,s.y),Ks(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,o=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(Jf(l,o.x,c.x,u.x,h.x),Jf(l,o.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:nr,CubicBezierCurve:uo,CubicBezierCurve3:Vl,EllipseCurve:Xa,LineCurve:ho,LineCurve3:jl,QuadraticBezierCurve:po,QuadraticBezierCurve3:fo,SplineCurve:mo}),ql=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,l=this.curves[a],o=l.getLength(),c=o===0?0:1-s/o;return l.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Wl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},go=class extends ql{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ho(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new po(this.currentPoint.clone(),new oe(e,t),new oe(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let l=new uo(this.currentPoint.clone(),new oe(e,t),new oe(n,r),new oe(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,l,o),this}absellipse(e,t,n,r,a,s,l,o){let c=new Xa(e,t,n,r,a,s,l,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_o=class extends go{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new go().fromJSON(r))}return this}};function Yv(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=ig(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,o,c;if(n&&(a=eb(i,e,a,t)),i.length>80*t){l=i[0],o=i[1];let u=l,h=o;for(let f=t;f<r;f+=t){let d=i[f],p=i[f+1];d<l&&(l=d),p<o&&(o=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-l,h-o),c=c!==0?32767/c:0}return vo(a,s,t,l,o,c,0),s}function ig(i,e,t,n,r){let a;if(r===hb(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=$f(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=$f(s/n|0,i[s],i[s+1],a);return a&&Ka(a,a.next)&&(xo(a),a=a.next),a}function Yr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ka(n,n.next)&&kt(n.prev,n,n.next)!==0)n=n.next;else{if(xo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function vo(i,e,t,n,r,a,s){if(!i)return;!s&&a&&ab(i,n,r,a);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(a?$v(i,n,r,a):Jv(i))e.push(o.i,i.i,c.i),xo(i),i=c.next,l=c.next;else if((i=c)===l){s?s===1?vo(i=Zv(Yr(i),e),e,t,n,r,a,2):s===2&&Qv(i,e,t,n,r,a):vo(Yr(i),e,t,n,r,a,1);break}}}function Jv(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(l,o,c),f=Math.max(r,a,s),d=Math.max(l,o,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ws(r,l,a,o,s,c,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $v(i,e,t,n){let r=i.prev,a=i,s=i.next;if(kt(r,a,s)>=0)return!1;let l=r.x,o=a.x,c=s.x,u=r.y,h=a.y,f=s.y,d=Math.min(l,o,c),p=Math.min(u,h,f),b=Math.max(l,o,c),g=Math.max(u,h,f),m=Xu(d,p,e,t,n),_=Xu(b,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=_;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=g&&v!==r&&v!==s&&Ws(l,u,o,h,c,f,v.x,v.y)&&kt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=b&&x.y>=p&&x.y<=g&&x!==r&&x!==s&&Ws(l,u,o,h,c,f,x.x,x.y)&&kt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=g&&v!==r&&v!==s&&Ws(l,u,o,h,c,f,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=b&&x.y>=p&&x.y<=g&&x!==r&&x!==s&&Ws(l,u,o,h,c,f,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Zv(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ka(n,r)&&ag(n,t,t.next,r)&&bo(n,r)&&bo(r,n)&&(e.push(n.i,t.i,r.i),xo(t),xo(t.next),t=i=r),t=t.next}while(t!==i);return Yr(t)}function Qv(i,e,t,n,r,a){let s=i;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&lb(s,l)){let o=sg(s,l);return s=Yr(s,s.next),o=Yr(o,o.next),vo(s,e,t,n,r,a,0),void vo(o,e,t,n,r,a,0)}l=l.next}s=s.next}while(s!==i)}function eb(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let l=ig(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);l===l.next&&(l.steiner=!0),r.push(ob(l))}r.sort(tb);for(let a=0;a<r.length;a++)t=nb(r[a],t);return t}function tb(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function nb(i,e){let t=ib(i,e);if(!t)return e;let n=sg(t,i);return Yr(n,n.next),Yr(t,t.next)}function ib(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(Ka(i,t))return t;do{if(Ka(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&rg(r<c?n:s,r,o,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);bo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&rb(a,t)))&&(a=t,u=h)}t=t.next}while(t!==l);return a}function rb(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function ab(i,e,t,n){let r=i;do r.z===0&&(r.z=Xu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,sb(r)}function sb(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,l=0;for(let c=0;c<t&&(l++,s=s.nextZ,s);c++);let o=t;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,l--):(n=s,s=s.nextZ,o--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function Xu(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function ob(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rg(i,e,t,n,r,a,s,l){return(r-s)*(e-l)>=(i-s)*(a-l)&&(i-s)*(n-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(n-l)}function Ws(i,e,t,n,r,a,s,l){return!(i===s&&e===l)&&rg(i,e,t,n,r,a,s,l)}function lb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cb(i,e)&&(bo(i,e)&&bo(e,i)&&ub(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||Ka(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ka(i,e){return i.x===e.x&&i.y===e.y}function ag(i,e,t,n){let r=Il(kt(i,e,t)),a=Il(kt(i,e,n)),s=Il(kt(t,n,i)),l=Il(kt(t,n,e));return r!==a&&s!==l||!(r!==0||!Ll(i,t,e))||!(a!==0||!Ll(i,n,e))||!(s!==0||!Ll(t,i,n))||!(l!==0||!Ll(t,e,n))}function Ll(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Il(i){return i>0?1:i<0?-1:0}function cb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ag(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function bo(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function ub(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sg(i,e){let t=Ku(i.i,i.x,i.y),n=Ku(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function $f(i,e,t,n){let r=Ku(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ku(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hb(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Yu=class{static triangulate(e,t,n=2){return Yv(e,t,n)}},yi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Zf(e),Qf(n,e);let s=e.length;t.forEach(Zf);for(let o=0;o<t.length;o++)r.push(s),s+=t[o].length,Qf(n,t[o]);let l=Yu.triangulate(n,r);for(let o=0;o<l.length;o+=3)a.push(l.slice(o,o+3));return a}};function Zf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xl=class i extends ut{constructor(e=new _o([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let l=0,o=e.length;l<o;l++)s(e[l]);function s(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:db,v,x,y,M,S,R=!1;if(m){v=m.getSpacedPoints(u),R=!0,f=!1;let Q=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(u,Q),y=new C,M=new C,S=new C}f||(g=0,d=0,p=0,b=0);let L=l.extractPoints(c),A=L.shape,z=L.holes;if(!yi.isClockWise(A)){A=A.reverse();for(let Q=0,he=z.length;Q<he;Q++){let N=z[Q];yi.isClockWise(N)&&(z[Q]=N.reverse())}}function D(Q){let he=10000000000000001e-36,N=Q[0];for(let $=1;$<=Q.length;$++){let T=$%Q.length,E=Q[T],O=E.x-N.x,W=E.y-N.y,B=O*O+W*W,K=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(N.x),Math.abs(N.y));B<=he*K*K?(Q.splice(T,1),$--):N=E}}D(A),z.forEach(D);let I=z.length,k=A;for(let Q=0;Q<I;Q++){let he=z[Q];A=A.concat(he)}function V(Q,he,N){return he||je("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(he,N)}let X=A.length;function U(Q,he,N){let $,T,E,O=Q.x-he.x,W=Q.y-he.y,B=N.x-Q.x,K=N.y-Q.y,ne=O*O+W*W,F=O*K-W*B;if(Math.abs(F)>Number.EPSILON){let ae=Math.sqrt(ne),ve=Math.sqrt(B*B+K*K),Se=he.x-W/ae,ce=he.y+O/ae,Je=((N.x-K/ve-Se)*K-(N.y+B/ve-ce)*B)/(O*K-W*B);$=Se+O*Je-Q.x,T=ce+W*Je-Q.y;let Te=$*$+T*T;if(Te<=2)return new oe($,T);E=Math.sqrt(Te/2)}else{let ae=!1;O>Number.EPSILON?B>Number.EPSILON&&(ae=!0):O<-Number.EPSILON?B<-Number.EPSILON&&(ae=!0):Math.sign(W)===Math.sign(K)&&(ae=!0),ae?($=-W,T=O,E=Math.sqrt(ne)):($=O,T=W,E=Math.sqrt(ne/2))}return new oe($/E,T/E)}let q=[];for(let Q=0,he=k.length,N=he-1,$=Q+1;Q<he;Q++,N++,$++)N===he&&(N=0),$===he&&($=0),q[Q]=U(k[Q],k[N],k[$]);let ie=[],le,_e,Y=q.concat();for(let Q=0,he=I;Q<he;Q++){let N=z[Q];le=[];for(let $=0,T=N.length,E=T-1,O=$+1;$<T;$++,E++,O++)E===T&&(E=0),O===T&&(O=0),le[$]=U(N[$],N[E],N[O]);ie.push(le),Y=Y.concat(le)}if(g===0)_e=yi.triangulateShape(k,z);else{let Q=[],he=[];for(let N=0;N<g;N++){let $=N/g,T=d*Math.cos($*Math.PI/2),E=p*Math.sin($*Math.PI/2)+b;for(let O=0,W=k.length;O<W;O++){let B=V(k[O],q[O],E);me(B.x,B.y,-T),$===0&&Q.push(B)}for(let O=0,W=I;O<W;O++){let B=z[O];le=ie[O];let K=[];for(let ne=0,F=B.length;ne<F;ne++){let ae=V(B[ne],le[ne],E);me(ae.x,ae.y,-T),$===0&&K.push(ae)}$===0&&he.push(K)}}_e=yi.triangulateShape(Q,he)}let j=_e.length,J=p+b;for(let Q=0;Q<X;Q++){let he=f?V(A[Q],Y[Q],J):A[Q];R?(M.copy(x.normals[0]).multiplyScalar(he.x),y.copy(x.binormals[0]).multiplyScalar(he.y),S.copy(v[0]).add(M).add(y),me(S.x,S.y,S.z)):me(he.x,he.y,0)}for(let Q=1;Q<=u;Q++)for(let he=0;he<X;he++){let N=f?V(A[he],Y[he],J):A[he];R?(M.copy(x.normals[Q]).multiplyScalar(N.x),y.copy(x.binormals[Q]).multiplyScalar(N.y),S.copy(v[Q]).add(M).add(y),me(S.x,S.y,S.z)):me(N.x,N.y,h/u*Q)}for(let Q=g-1;Q>=0;Q--){let he=Q/g,N=d*Math.cos(he*Math.PI/2),$=p*Math.sin(he*Math.PI/2)+b;for(let T=0,E=k.length;T<E;T++){let O=V(k[T],q[T],$);me(O.x,O.y,h+N)}for(let T=0,E=z.length;T<E;T++){let O=z[T];le=ie[T];for(let W=0,B=O.length;W<B;W++){let K=V(O[W],le[W],$);R?me(K.x,K.y+v[u-1].y,v[u-1].x+N):me(K.x,K.y,h+N)}}}function re(Q,he){let N=Q.length;for(;--N>=0;){let $=N,T=N-1;T<0&&(T=Q.length-1);for(let E=0,O=u+2*g;E<O;E++){let W=X*E,B=X*(E+1);ge(he+$+W,he+T+W,he+T+B,he+$+B)}}}function me(Q,he,N){o.push(Q),o.push(he),o.push(N)}function ue(Q,he,N){we(Q),we(he),we(N);let $=r.length/3,T=_.generateTopUV(n,r,$-3,$-2,$-1);xe(T[0]),xe(T[1]),xe(T[2])}function ge(Q,he,N,$){we(Q),we(he),we($),we(he),we(N),we($);let T=r.length/3,E=_.generateSideWallUV(n,r,T-6,T-3,T-2,T-1);xe(E[0]),xe(E[1]),xe(E[3]),xe(E[1]),xe(E[2]),xe(E[3])}function we(Q){r.push(o[3*Q+0]),r.push(o[3*Q+1]),r.push(o[3*Q+2])}function xe(Q){a.push(Q.x),a.push(Q.y)}(function(){let Q=r.length/3;if(f){let he=0,N=X*he;for(let $=0;$<j;$++){let T=_e[$];ue(T[2]+N,T[1]+N,T[0]+N)}he=u+2*g,N=X*he;for(let $=0;$<j;$++){let T=_e[$];ue(T[0]+N,T[1]+N,T[2]+N)}}else{for(let he=0;he<j;he++){let N=_e[he];ue(N[2],N[1],N[0])}for(let he=0;he<j;he++){let N=_e[he];ue(N[0]+X*u,N[1]+X*u,N[2]+X*u)}}n.addGroup(Q,r.length/3-Q,0)})(),(function(){let Q=r.length/3,he=0;re(k,he),he+=k.length;for(let N=0,$=z.length;N<$;N++){let T=z[N];re(T,he),he+=T.length}n.addGroup(Q,r.length/3-Q,1)})()}this.setAttribute("position",new He(r,3)),this.setAttribute("uv",new He(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return pb(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];n.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Wl[r.type]().fromJSON(r)),new i(n,e.options)}},db={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],l=e[3*n],o=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new oe(a,s),new oe(l,o),new oe(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],l=e[3*t+1],o=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],f=e[3*r],d=e[3*r+1],p=e[3*r+2],b=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(l-u)<Math.abs(s-c)?[new oe(s,1-o),new oe(c,1-h),new oe(f,1-p),new oe(b,1-m)]:[new oe(l,1-o),new oe(u,1-h),new oe(d,1-p),new oe(g,1-m)]}};function pb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kl=class i extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yl=class i extends ut{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=et(r,0,2*Math.PI);let a=[],s=[],l=[],o=[],c=[],u=1/t,h=new C,f=new oe,d=new C,p=new C,b=new C,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=1*m,d.y=-g,d.z=0*m,b.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),o.push(b.x,b.y,b.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=1*m,d.y=-g,d.z=0*m,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),o.push(d.x,d.y,d.z),b.copy(p)}for(let _=0;_<=t;_++){let v=n+_*u*r,x=Math.sin(v),y=Math.cos(v);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*x,h.y=e[M].y,h.z=e[M].x*y,s.push(h.x,h.y,h.z),f.x=_/t,f.y=M/(e.length-1),l.push(f.x,f.y);let S=o[3*M+0]*x,R=o[3*M+1],L=o[3*M+0]*y;c.push(S,R,L)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let x=v+_*e.length,y=x,M=x+e.length,S=x+e.length+1,R=x+1;a.push(y,M,R),a.push(S,R,M)}this.setIndex(a),this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(l,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Jl=class i extends Mr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ya=class i extends ut{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(n),o=Math.floor(r),c=l+1,u=o+1,h=e/l,f=t/o,d=[],p=[],b=[],g=[];for(let m=0;m<u;m++){let _=m*f-s;for(let v=0;v<c;v++){let x=v*h-a;p.push(x,-_,0),b.push(0,0,1),g.push(v/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<l;_++){let v=_+c*m,x=_+c*(m+1),y=_+1+c*(m+1),M=_+1+c*m;d.push(v,x,M),d.push(x,y,M)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$l=class i extends ut{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let l=[],o=[],c=[],u=[],h=e,f=(t-e)/(r=Math.max(1,r)),d=new C,p=new oe;for(let b=0;b<=r;b++){for(let g=0;g<=n;g++){let m=a+g/n*s;d.x=h*Math.cos(m),d.y=h*Math.sin(m),o.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let b=0;b<r;b++){let g=b*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,x=_+n+1,y=_+n+2,M=_+1;l.push(v,x,M),l.push(x,y,M)}}this.setIndex(l),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zl=class i extends ut{constructor(e=new _o([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(l,o,u),l+=o,o=0;function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;yi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];yi.isClockWise(_)===!0&&(p[g]=_.reverse())}let b=yi.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let g=0,m=b.length;g<m;g++){let _=b[g],v=_[0]+h,x=_[1]+h,y=_[2]+h;n.push(v,x,y),o+=3}}this.setIndex(n),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return fb(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function fb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Zn=class i extends ut{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(s+l,Math.PI),c=0,u=[],h=new C,f=new C,d=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,x=s+v*l,y=e*Math.cos(x),M=Math.sqrt(e*e-y*y),S=0;m===0&&s===0?S=.5/t:m===n&&o===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){let L=R/t,A=r+L*a;h.x=-M*Math.cos(A),h.y=y,h.z=M*Math.sin(A),p.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),g.push(L+S,1-v),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=u[m][_+1],x=u[m][_],y=u[m+1][_],M=u[m+1][_+1];(m!==0||s>0)&&d.push(v,x,M),(m!==n-1||o<Math.PI)&&d.push(x,y,M)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ql=class i extends Mr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ja=class i extends ut{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,l=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],u=[],h=[],f=new C,d=new C,p=new C;for(let b=0;b<=n;b++){let g=s+b/n*l;for(let m=0;m<=r;m++){let _=m/r*a;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/r),h.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=r;g++){let m=(r+1)*b+g-1,_=(r+1)*(b-1)+g-1,v=(r+1)*(b-1)+g,x=(r+1)*b+g;o.push(m,_,x),o.push(_,v,x)}this.setIndex(o),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ec=class i extends ut{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let l=[],o=[],c=[],u=[],h=new C,f=new C,d=new C,p=new C,b=new C,g=new C,m=new C;for(let v=0;v<=n;++v){let x=v/n*a*Math.PI*2;_(x,a,s,e,d),_(x+.01,a,s,e,p),g.subVectors(p,d),m.addVectors(p,d),b.crossVectors(g,m),m.crossVectors(b,g),b.normalize(),m.normalize();for(let y=0;y<=r;++y){let M=y/r*Math.PI*2,S=-t*Math.cos(M),R=t*Math.sin(M);h.x=d.x+(S*m.x+R*b.x),h.y=d.y+(S*m.y+R*b.y),h.z=d.z+(S*m.z+R*b.z),o.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),c.push(f.x,f.y,f.z),u.push(v/n),u.push(y/r)}}for(let v=1;v<=n;v++)for(let x=1;x<=r;x++){let y=(r+1)*(v-1)+(x-1),M=(r+1)*v+(x-1),S=(r+1)*v+x,R=(r+1)*(v-1)+x;l.push(y,M,R),l.push(M,S,R)}function _(v,x,y,M,S){let R=Math.cos(v),L=Math.sin(v),A=y/x*v,z=Math.cos(A);S.x=M*(2+z)*.5*R,S.y=M*(2+z)*L*.5,S.z=M*Math.sin(A)*.5}this.setIndex(l),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ir=class i extends ut{constructor(e=new fo(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new C,o=new C,c=new oe,u=new C,h=[],f=[],d=[],p=[];function b(g){u=e.getPointAt(g/t,u);let m=s.normals[g],_=s.binormals[g];for(let v=0;v<=r;v++){let x=v/r*Math.PI*2,y=Math.sin(x),M=-Math.cos(x);o.x=M*m.x+y*_.x,o.y=M*m.y+y*_.y,o.z=M*m.z+y*_.z,o.normalize(),f.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,h.push(l.x,l.y,l.z)}}(function(){for(let g=0;g<t;g++)b(g);b(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,d.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let _=(r+1)*(g-1)+(m-1),v=(r+1)*g+(m-1),x=(r+1)*g+m,y=(r+1)*(g-1)+m;p.push(_,v,y),p.push(v,x,y)}})()})(),this.setIndex(p),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},tc=class extends ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new C,a=new C;if(e.index!==null){let s=e.attributes.position,l=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:l.count,materialIndex:0}]);for(let c=0,u=o.length;c<u;++c){let h=o[c],f=h.start;for(let d=f,p=f+h.count;d<p;d+=3)for(let b=0;b<3;b++){let g=l.getX(d+b),m=l.getX(d+(b+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),em(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,o=s.count/3;l<o;l++)for(let c=0;c<3;c++){let u=3*l+c,h=3*l+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),em(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new He(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function em(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var nw=Object.freeze({__proto__:null,BoxGeometry:fn,CapsuleGeometry:kl,CircleGeometry:tr,ConeGeometry:Kr,CylinderGeometry:Pt,DodecahedronGeometry:Gl,EdgesGeometry:qa,ExtrudeGeometry:Xl,IcosahedronGeometry:Kl,LatheGeometry:Yl,OctahedronGeometry:Jl,PlaneGeometry:Ya,PolyhedronGeometry:Mr,RingGeometry:$l,ShapeGeometry:Zl,SphereGeometry:Zn,TetrahedronGeometry:Ql,TorusGeometry:Ja,TorusKnotGeometry:ec,TubeGeometry:ir,WireframeGeometry:tc});function ia(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(tm(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(tm(r[0])){let a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=ia(i[t]);for(let r in n)e[r]=n[r]}return e}function tm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var og={clone:ia,merge:bn},gb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gb,this.fragmentShader=_b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=mb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(r.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new C().fromArray(r.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new We().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jr=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends Jr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Hr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Hr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ic=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rc=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function qs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vb(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function nm(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let l=t[a]*e;for(let o=0;o!==e;++o)r[s++]=i[l+o]}return r}function bb(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Ei=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let o=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let l=n+s>>>1;e<t[l]?s=l:n=l+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ac=class extends Ei{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],o=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,l=2*t-n;break;case 2402:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*n-t;break;case 2402:s=1,o=n+r[1]-r[0];break;default:s=e-1,o=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),b=p*p,g=b*p,m=-f*g+2*f*b-f*p,_=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*b+.5*p,x=d*g-d*b;for(let y=0;y!==l;++y)a[y]=m*s[u+y]+_*s[c+y]+v*s[o+y]+x*s[h+y];return a}},sc=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==l;++f)a[f]=s[c+f]*h+s[o+f]*u;return a}},oc=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lc=class extends Ei{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(r-t),b=1-p;for(let g=0;g!==l;++g)a[g]=s[c+g]*b+s[o+g]*p;return a}let f=2*l,d=e-1;for(let p=0;p!==l;++p){let b=s[c+p],g=s[o+p],m=d*f+2*p,_=h[m],v=h[m+1],x=e*f+2*p,y=u[x],M=u[x+1],S=yb(n,t,_,y,r);a[p]=lg(S,b,v,M,g)}return a}};function lg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function xb(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function yb(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let l=lg(a,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;let o=xb(a,e,t,n,r);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var Pn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),qs(e.settings)&&(n.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;qs(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;qs(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){je("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(s!==null&&s>o){je("KeyframeTrack: Out of order keys.",this,l,o,s),e=!1;break}s=o}if(r!==void 0&&rv(r))for(let l=0,o=r.length;l!==o;++l){let c=r[l];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let l=1;l<a;++l){let o=!1,c=e[l];if(c!==e[l+1]&&(l!==1||c!==e[0]))if(r)o=!0;else{let u=l*n,h=u-n,f=u+n;for(let d=0;d!==n;++d){let p=t[u+d];if(p!==t[h+d]||p!==t[f+d]){o=!0;break}}}if(o){if(l!==s){e[s]=e[l];let u=l*n,h=s*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++s}}if(a>0){e[s]=e[a];for(let l=a*n,o=s*n,c=0;c!==n;++c)t[o+c]=t[l+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,qs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function im(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="",Pn.prototype.TimeBufferType=Float32Array,Pn.prototype.ValueBufferType=Float32Array,Pn.prototype.DefaultInterpolation=2301;var Yi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool",Yi.prototype.ValueBufferType=Array,Yi.prototype.DefaultInterpolation=2300,Yi.prototype.InterpolantFactoryMethodLinear=void 0,Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Pn{constructor(e,t,n,r){super(e,t,n,r)}};yo.prototype.ValueTypeName="color";var rr=class extends Pn{constructor(e,t,n,r){super(e,t,n,r)}};rr.prototype.ValueTypeName="number";var cc=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=(n-t)/(r-t),c=e*l;for(let u=c+l;c!==u;c+=4)St.slerpFlat(a,0,s,c-l,s,c,o);return a}},Ti=class extends Pn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion",Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string",Ji.prototype.ValueBufferType=Array,Ji.prototype.DefaultInterpolation=2300,Ji.prototype.InterpolantFactoryMethodLinear=void 0,Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Pn{constructor(e,t,n,r){super(e,t,n,r)}};ar.prototype.ValueTypeName="vector";var $a=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,l=n.length;s!==l;++s)t.push(Sb(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(Pn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let l=0;l<a;l++){let o=[],c=[];o.push((l+a-1)%a,l,(l+1)%a),c.push(0,1,0);let u=vb(o);o=nm(o,1,u),c=nm(c,1,u),r||o[0]!==0||(o.push(a),c.push(c[0])),s.push(new rr(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c.name.match(a);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let s=[];for(let l in r)s.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Mb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rr;case"vector":case"vector2":case"vector3":case"vector4":return ar;case"color":return yo;case"quaternion":return Ti;case"bool":case"boolean":return Yi;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Sb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Mb(i.type);if(i.times===void 0){let n=[],r=[];bb(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),qs(i.settings)&&(t.settings={inTangents:br(i.settings.inTangents,Float32Array),outTangents:br(i.settings.outTangents,Float32Array)}),t}var Mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(am(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!am(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function am(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var uc=class{constructor(e,t,n){let r=this,a,s=!1,l=0,o=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,l,o),s=!0},this.itemEnd=function(u){l++,r.onProgress!==void 0&&r.onProgress(u,l,o),l===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cg=new uc,wi=class{constructor(e){this.manager=e!==void 0?e:cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},Ju=class extends Error{constructor(e,t){super(e),this.response=t}},Za=class extends wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Mi.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Ki[e]!==void 0)return void Ki[e].push({onLoad:t,onProgress:n,onError:r});Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ki[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,b=0,g=new ReadableStream({start(m){(function _(){h.read().then(({done:v,value:x})=>{if(v)m.close();else{b+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let M=0,S=u.length;M<S;M++){let R=u[M];R.onProgress&&R.onProgress(y)}m.enqueue(x),_()}},v=>{m.error(v)})})()}});return new Response(g)}throw new Ju(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(d=>f.decode(d))}}}).then(c=>{Mi.add(`file:${e}`,c);let u=Ki[e];delete Ki[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ki[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ki[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Da=new WeakMap,hc=class extends wi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Mi.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=Da.get(s);h===void 0&&(h=[],Da.set(s,h)),h.push({onLoad:t,onError:r})}return s}let l=Fa("img");function o(){u(),t&&t(this);let h=Da.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Da.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),Mi.remove(`image:${e}`);let f=Da.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Da.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,l),a.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Mo=class extends wi{constructor(e){super(e)}load(e,t,n,r){let a=new Qt,s=new hc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(l){a.image=l,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},Qa=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Vu=new Be,sm=new C,om=new C,es=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(sm),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,o=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dl=new C,Nl=new St,bi=new C,ts=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Nl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Dl,Nl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vr=new C,lm=new oe,cm=new oe,qt=class extends ts{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Vr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Na*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Vr*Math.atan(Math.tan(.5*Na*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,lm,cm),t.subVectors(cm,lm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Na*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*n/c,r*=s.width/o,n*=s.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$u=class extends es{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Vr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},So=class extends Qa{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new $u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zu=class extends es{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},Eo=class extends Qa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Zu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends ts{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,l=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qu=class extends es{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Qu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var sr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ju=new WeakMap,wo=class extends wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Mi.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{ju.has(s)===!0?(r&&r(ju.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mi.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),ju.set(o,c),Mi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var iw=new Be,rw=new Be,aw=new Be;var ns=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new qt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new qt(-90,1,e,t);s.layers=this.layers,this.add(s);let l=new qt(-90,1,e,t);l.layers=this.layers,this.add(l);let o=new qt(-90,1,e,t);o.layers=this.layers,this.add(o);let c=new qt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,l,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,o,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dc=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sw=new C,ow=new St,lw=new C,cw=new C,uw=new C;var hw=new C,dw=new St,pw=new C,fw=new C;var Eb=new RegExp("[\\[\\]\\.:\\/]","g"),_d="[^\\[\\]\\.:\\/]",Tb="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",wb=/((?:WC+[\/:])*)/.source.replace("WC",_d),Ab=/(WCOD+)?/.source.replace("WCOD",Tb),Rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),Cb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),Pb=new RegExp("^"+wb+Ab+Rb+Cb+"$"),Lb=["material","materials","bones","map"],eh=class{constructor(e,t,n){let r=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eb,"")}static parseTrackName(e){let t=Pb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Lb.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Oe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void je("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void je("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void je("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void je("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=eh,Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray],Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mw=new Float32Array(1);var um=new Be,Ai=class{constructor(e,t,n=0,r=1/0){this.ray=new Si(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return um.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(um),this}intersectObject(e,t=!0,n=[]){return th(e,this,n,t),n.sort(hm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)th(e[r],this,n,t);return n.sort(hm),n}};function hm(i,e){return i.distance-e.distance}function th(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,l=a.length;s<l;s++)th(a[s],e,t,!0)}}var is=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sd=class Sd{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Sd.prototype.isMatrix2=!0;var nh=Sd,gw=new oe;var _w=new C,vw=new C,bw=new C,xw=new C,yw=new C,Mw=new C,Sw=new C;var Ew=new C;var Tw=new C,ww=new Be,Aw=new Be;var Rw=new C,Cw=new Ie,Pw=new Ie;var Lw=new C,Iw=new C,Dw=new C;var Nw=new C,Ow=new ts;var Fw=new Jt;var Uw=new C;var Ao=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function vd(i,e,t,n){let r=Ib(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ib(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pg(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Fb(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let l=a.array,o=a.usage,c=l.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,l,o),a.onUploadCallback(),l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,l){let o=s.array,c=s.updateRanges;if(i.bindBuffer(l,a),c.length===0)i.bufferSubData(l,0,o);else{c.sort((h,f)=>h.start-f.start);let u=0;for(let h=1;h<c.length;h++){let f=c[u],d=c[h];d.start<=f.start+f.count+1?f.count=Math.max(f.count,d.start+d.count-f.start):(++u,c[u]=d)}c.length=u+1;for(let h=0,f=c.length;h<f;h++){let d=c[h];i.bufferSubData(l,d.start*o.BYTES_PER_ELEMENT,o,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bb=`#ifdef USE_ALPHAHASH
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
#endif`,zb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vb=`#ifdef USE_AOMAP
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
#endif`,jb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wb=`#ifdef USE_BATCHING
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
#endif`,qb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jb=`#ifdef USE_IRIDESCENCE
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
#endif`,$b=`#ifdef USE_BUMPMAP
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
#endif`,Zb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sx=`#define PI 3.141592653589793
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
} // validated`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fx=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,Ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Nx=`uniform sampler2D dfgLUT;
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
}`,Ox=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qx=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,$x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform float backgroundBlurriness;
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,$y=`uniform vec3 diffuse;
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
}`,Zy=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,n1=`#define NORMAL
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
}`,i1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,l1=`#define TOON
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
}`,c1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,f1=`uniform float rotation;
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
}`,m1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Ub,alphahash_pars_fragment:Bb,alphamap_fragment:zb,alphamap_pars_fragment:kb,alphatest_fragment:Gb,alphatest_pars_fragment:Hb,aomap_fragment:Vb,aomap_pars_fragment:jb,batching_pars_vertex:Wb,batching_vertex:qb,begin_vertex:Xb,beginnormal_vertex:Kb,bsdfs:Yb,iridescence_fragment:Jb,bumpmap_pars_fragment:$b,clipping_planes_fragment:Zb,clipping_planes_pars_fragment:Qb,clipping_planes_pars_vertex:ex,clipping_planes_vertex:tx,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:rx,color_vertex:ax,common:sx,defaultnormal_vertex:ox,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:ux,emissivemap_pars_fragment:hx,colorspace_fragment:dx,colorspace_pars_fragment:px,envmap_fragment:fx,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Rx,envmap_vertex:vx,fog_vertex:bx,fog_pars_vertex:xx,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:Ex,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:wx,lights_pars_begin:Ax,lights_toon_fragment:Cx,lights_toon_pars_fragment:Px,lights_phong_fragment:Lx,lights_phong_pars_fragment:Ix,lights_physical_fragment:Dx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Ox,lights_fragment_maps:Fx,lights_fragment_end:Ux,lightprobes_pars_fragment:Bx,logdepthbuf_fragment:zx,logdepthbuf_pars_fragment:kx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Hx,map_fragment:Vx,map_pars_fragment:jx,map_particle_fragment:Wx,map_particle_pars_fragment:qx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Yx,morphcolor_vertex:Jx,morphnormal_vertex:$x,morphtarget_pars_vertex:Zx,morphtarget_vertex:Qx,normal_fragment_begin:ey,normal_fragment_maps:ty,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:ry,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:oy,clearcoat_pars_fragment:ly,iridescence_pars_fragment:cy,opaque_fragment:uy,packing:hy,premultiplied_alpha_fragment:dy,project_vertex:py,dithering_fragment:fy,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:_y,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:by,shadowmap_vertex:xy,shadowmask_pars_fragment:yy,skinbase_vertex:My,skinning_pars_vertex:Sy,skinning_vertex:Ey,skinnormal_vertex:Ty,specularmap_fragment:wy,specularmap_pars_fragment:Ay,tonemapping_fragment:Ry,tonemapping_pars_fragment:Cy,transmission_fragment:Py,transmission_pars_fragment:Ly,uv_pars_fragment:Iy,uv_pars_vertex:Dy,uv_vertex:Ny,worldpos_vertex:Oy,background_vert:Fy,background_frag:Uy,backgroundCube_vert:By,backgroundCube_frag:zy,cube_vert:ky,cube_frag:Gy,depth_vert:Hy,depth_frag:Vy,distance_vert:jy,distance_frag:Wy,equirect_vert:qy,equirect_frag:Xy,linedashed_vert:Ky,linedashed_frag:Yy,meshbasic_vert:Jy,meshbasic_frag:$y,meshlambert_vert:Zy,meshlambert_frag:Qy,meshmatcap_vert:e1,meshmatcap_frag:t1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:r1,meshphong_frag:a1,meshphysical_vert:s1,meshphysical_frag:o1,meshtoon_vert:l1,meshtoon_frag:c1,points_vert:u1,points_frag:h1,shadow_vert:d1,shadow_frag:p1,sprite_vert:f1,sprite_frag:m1},Ee={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Di={basic:{uniforms:bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:bn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:bn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:bn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:bn([Ee.points,Ee.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:bn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:bn([Ee.common,Ee.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:bn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:bn([Ee.sprite,Ee.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:bn([Ee.common,Ee.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:bn([Ee.lights,Ee.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Di.physical={uniforms:bn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Ac={r:0,b:0,g:0},g1=new Be,Lg=new We;function _1(i,e,t,n,r,a){let s=new Ie(0),l,o,c=r===!0?0:1,u=null,h=0,f=null;function d(b){let g=b.isScene===!0?b.background:null;if(g&&g.isTexture){let m=b.backgroundBlurriness>0;g=e.get(g,m)}return g}function p(b,g){b.getRGB(Ac,gd(i)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(b,g=1){s.set(b),c=g,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(s,c)},render:function(b){let g=!1,m=d(b);m===null?p(s,c):m&&m.isColor&&(p(m,1),g=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(b,g){let m=d(g);m&&m.isCubeTexture?(o===void 0&&(o=new At(new fn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ia(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(_,v,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=m,o.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Lg),o.material.toneMapped=rt.getTransfer(m.colorSpace)!==Et,u===m&&h===m.version&&f===i.toneMapping||(o.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new At(new Ya(2,2),new mn({name:"BackgroundMaterial",uniforms:ia(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=rt.getTransfer(m.colorSpace)!==Et,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),u===m&&h===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function v1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function l(m){return i.bindVertexArray(m)}function o(m){return i.deleteVertexArray(m)}function c(m){let _=[],v=[],x=[];for(let y=0;y<t;y++)_[y]=0,v[y]=0,x[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:v,attributeDivisors:x,object:m,attributes:{},index:null}}function u(){let m=a.newAttributes;for(let _=0,v=m.length;_<v;_++)m[_]=0}function h(m){f(m,0)}function f(m,_){let v=a.newAttributes,x=a.enabledAttributes,y=a.attributeDivisors;v[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),y[m]!==_&&(i.vertexAttribDivisor(m,_),y[m]=_)}function d(){let m=a.newAttributes,_=a.enabledAttributes;for(let v=0,x=_.length;v<x;v++)_[v]!==m[v]&&(i.disableVertexAttribArray(v),_[v]=0)}function p(m,_,v,x,y,M,S){S===!0?i.vertexAttribIPointer(m,_,v,y,M):i.vertexAttribPointer(m,_,v,x,y,M)}function b(){g(),s=!0,a!==r&&(a=r,l(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,_,v,x,y){let M=!1,S=(function(R,L,A,z){let D=z.wireframe===!0,I=n[L.id];I===void 0&&(I={},n[L.id]=I);let k=R.isInstancedMesh===!0?R.id:0,V=I[k];V===void 0&&(V={},I[k]=V);let X=V[A.id];X===void 0&&(X={},V[A.id]=X);let U=X[D];return U===void 0&&(U=c(i.createVertexArray()),X[D]=U),U})(m,x,v,_);a!==S&&(a=S,l(a.object)),M=(function(R,L,A,z){let D=a.attributes,I=L.attributes,k=0,V=A.getAttributes();for(let X in V)if(V[X].location>=0){let U=D[X],q=I[X];if(q===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),U===void 0||U.attribute!==q||q&&U.data!==q.data)return!0;k++}return a.attributesNum!==k||a.index!==z})(m,x,v,y),M&&(function(R,L,A,z){let D={},I=L.attributes,k=0,V=A.getAttributes();for(let X in V)if(V[X].location>=0){let U=I[X];U===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(U=R.instanceColor));let q={};q.attribute=U,U&&U.data&&(q.data=U.data),D[X]=q,k++}a.attributes=D,a.attributesNum=k,a.index=z})(m,x,v,y),y!==null&&e.update(y,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(R,L,A,z){u();let D=z.attributes,I=A.getAttributes(),k=L.defaultAttributeValues;for(let V in I){let X=I[V];if(X.location>=0){let U=D[V];if(U===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(U=R.instanceColor)),U!==void 0){let q=U.normalized,ie=U.itemSize,le=e.get(U);if(le===void 0)continue;let _e=le.buffer,Y=le.type,j=le.bytesPerElement,J=Y===i.INT||Y===i.UNSIGNED_INT||U.gpuType===xh;if(U.isInterleavedBufferAttribute){let re=U.data,me=re.isInterleavedBuffer===!0?re.stride:re.itemSize,ue=U.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)f(X.location+ge,re.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ge=0;ge<X.locationSize;ge++)h(X.location+ge);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let ge=0;ge<X.locationSize;ge++)p(X.location+ge,ie/X.locationSize,Y,q,me*j,(ue+ie/X.locationSize*ge)*j,J)}else{if(U.isInstancedBufferAttribute){for(let re=0;re<X.locationSize;re++)f(X.location+re,U.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let re=0;re<X.locationSize;re++)h(X.location+re);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let re=0;re<X.locationSize;re++)p(X.location+re,ie/X.locationSize,Y,q,ie*j,ie/X.locationSize*re*j,J)}}else if(k!==void 0){let q=k[V];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(X.location,q);break;case 3:i.vertexAttrib3fv(X.location,q);break;case 4:i.vertexAttrib4fv(X.location,q);break;default:i.vertexAttrib1fv(X.location,q)}}}}d()})(m,_,v,x),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))},reset:b,resetDefaultState:g,dispose:function(){b();for(let m in n){let _=n[m];for(let v in _){let x=_[v];for(let y in x){let M=x[y];for(let S in M)o(M[S].object),delete M[S];delete x[y]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let v in _){let x=_[v];for(let y in x){let M=x[y];for(let S in M)o(M[S].object),delete M[S];delete x[y]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let v=n[_],x=m.isInstancedMesh===!0?m.id:0,y=v[x];if(y!==void 0){for(let M in y){let S=y[M];for(let R in S)o(S[R].object),delete S[R];delete y[M]}delete v[x],Object.keys(v).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let v=n[_];for(let x in v){let y=v[x];if(y[m.id]===void 0)continue;let M=y[m.id];for(let S in M)o(M[S].object),delete M[S];delete y[m.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:d}}function b1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let l=0;for(let o=0;o<s;o++)l+=a[o];t.update(l,n,1)}}function x1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",l=a(s);l!==s&&(Oe("WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let o=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&o===!1;return t.reversedDepthBuffer===!0&&o===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&o===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===lr||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==di&&u!==or&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function y1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new pn,l=new We,o={value:null,needsUpdate:!1};function c(u,h,f,d){let p=u!==null?u.length:0,b=null;if(p!==0){if(b=o.value,d!==!0||b===null){let g=f+4*p,m=h.matrixWorldInverse;l.getNormalMatrix(m),(b===null||b.length<g)&&(b=new Float32Array(g));for(let _=0,v=f;_!==p;++_,v+=4)s.copy(u[_]).applyMatrix4(m,l),s.normal.toArray(b,v),b[v+3]=s.constant}o.value=b,o.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,b}this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||r;return r=h,n=u.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let d=u.clippingPlanes,p=u.clipIntersection,b=u.clipShadows,g=i.get(u);if(!r||d===null||d.length===0||a&&!b)a?c(null):(function(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,_=4*m,v=g.clippingState||null;o.value=v,v=c(d,h,_,f);for(let x=0;x!==_;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=m}}}Lg.set(-1,0,0,0,1,0,0,0,1);var Oo=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new oo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fn(5,5,5),a=new mn({name:"CubemapFromEquirect",uniforms:ia(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Zr});a.uniforms.tEquirect.value=t;let s=new At(r,a),l=t.minFilter;return t.minFilter===hi&&(t.minFilter=vn),new ns(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var M1=new C,S1=new Ie,Cc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ns(1,10,null),this._boxMesh=new At(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:l=M1}=a,o=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,f=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,b=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(e.background=o.getClearColor(S1));let g=new ns(n,r,u);return g.position.copy(l),g.update(o,e),o.autoClear=h,o.autoClearColor=f,o.autoClearDepth=d,o.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,dd(e))}_fromTexture(e,t){e.mapping===Po||e.mapping===ss?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ug(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ug(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Po||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=dg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=E1(),this._integrationMaterial=T1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let l=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=o,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function ug(i,e,t){return new Oo(i,{minFilter:hi,generateMipmaps:e,type:Li,colorSpace:In,depthBuffer:t})}function Fo(i,e,t){return new mn({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:en,blending:Zr,depthTest:!1,depthWrite:!1})}function E1(){return Fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function T1(){return Fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function w1(){return Fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function hg(){return Fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dg(){return Fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(l,o){return o===mc?l.mapping=Po:o===gc&&(l.mapping=ss),l}function a(l){let o=l.target;o.removeEventListener("dispose",a);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(l){let o=l.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}return{get:function(l,o=!1){return l==null?null:o?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===mc||u===gc,f=u===Po||u===ss;if(h||f){let d=t.get(c),p=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return n===null&&(n=new Cc(i)),d=h?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{let b=c.image;return h&&b&&b.height>0||f&&b&&(function(g){let m=0,_=6;for(let v=0;v<_;v++)g[v]!==void 0&&m++;return m===_})(b)?(n===null&&(n=new Cc(i)),d=h?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",s),d.texture):null}}}return c})(l):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===mc||u===gc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let f=new Oo(h.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",a),r(f.texture,c.mapping)}return null}}}return c})(l)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function R1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Hr("WebGLRenderer: "+n+" extension not supported."),r}}}function C1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function l(u){o(u.target)}function o(u){u.index!==null&&e.remove(u.index);for(let f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",l),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,f=u.attributes.position,d=0;if(f===void 0)return;let p=h!==null?h.array.length:f.array.length/3-1,b=new(f.count>=65535?eo:Qs)(6*Math.ceil(p/3),1),g=b.array;if(h!==null){let _=h.array;d=h.version;for(let v=0,x=0;v<p;v+=3){let y=_[v+0],M=_[v+1],S=_[v+2];g[x++]=y,g[x++]=M,g[x++]=M,g[x++]=S,g[x++]=S,g[x++]=y}}else{d=f.version;for(let _=0,v=0;_<p;_+=3){let x=_+0,y=_+1,M=_+2;g[v++]=x,g[v++]=y,g[v++]=y,g[v++]=M,g[v++]=M,g[v++]=x}}b.version=d;let m=a.get(u);m&&e.remove(m),a.set(u,b)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",l),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&o(h)}}}}function P1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,l){i.drawElements(n,l,r,s*a),t.update(l,n,1)},this.renderInstances=function(s,l,o){o!==0&&(i.drawElementsInstanced(n,l,r,s*a,o),t.update(l,n,o))},this.renderMultiDraw=function(s,l,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,s,0,o);let c=0;for(let u=0;u<o;u++)c+=l[u];t.update(c,n,1)}}function L1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:je("WebGLInfo: Unknown draw mode:",n)}}}}function I1(i,e,t){let n=new WeakMap,r=new vt;return{update:function(a,s,l){let o=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let f=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,b=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],_=0;f===!0&&(_=1),d===!0&&(_=2),p===!0&&(_=3);let v=s.attributes.position.count*_,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*x*4*u),M=new $s(y,v,x,u);M.type=or,M.needsUpdate=!0;let S=4*_;for(let R=0;R<u;R++){let L=b[R],A=g[R],z=m[R],D=v*x*4*R;for(let I=0;I<L.count;I++){let k=I*S;f===!0&&(r.fromBufferAttribute(L,I),y[D+k+0]=r.x,y[D+k+1]=r.y,y[D+k+2]=r.z,y[D+k+3]=0),d===!0&&(r.fromBufferAttribute(A,I),y[D+k+4]=r.x,y[D+k+5]=r.y,y[D+k+6]=r.z,y[D+k+7]=0),p===!0&&(r.fromBufferAttribute(z,I),y[D+k+8]=r.x,y[D+k+9]=r.y,y[D+k+10]=r.z,y[D+k+11]=z.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new oe(v,x)},n.set(s,h),s.addEventListener("dispose",function R(){M.dispose(),n.delete(s),s.removeEventListener("dispose",R)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let p=0;p<o.length;p++)f+=o[p];let d=s.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function D1(i,e,t,n,r){let a=new WeakMap;function s(l){let o=l.target;o.removeEventListener("dispose",s),n.releaseStatesOfObject(o),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(l){let o=r.render.frame,c=l.geometry,u=e.get(l,c);if(a.get(u)!==o&&(e.update(u),a.set(u,o)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==o&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,o))),l.isSkinnedMesh){let h=l.skeleton;a.get(h)!==o&&(h.update(),a.set(h,o))}return u},dispose:function(){a=new WeakMap}}}var N1={[ph]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function O1(i,e,t,n,r,a){let s=new Bn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new ut;u.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new He([0,2,0,0,2,0],2));let h=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new At(u,h),d=new $r(-1,1,1,-1,0,1),p,b=null,g=null,m=!1,_=null,v=[],x=!1;this.setSize=function(y,M){s.setSize(y,M),l!==null&&l.setSize(y,M),o!==null&&o.setSize(y,M);for(let S=0;S<v.length;S++){let R=v[S];R.setSize&&R.setSize(y,M)}},this.setEffects=function(y){v=y,x=v.length>0&&v[0].isRenderPass===!0;let M=s.width,S=s.height;v.length>0&&l===null&&(l=new Bn(M,S,{type:Li,depthBuffer:!1,stencilBuffer:!1}),o=new Bn(M,S,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&v.some(L=>L.needsDepthTexture===!0);R!==(s.depthTexture!==null)&&(R===!0&&c===null&&(c=new er(M,S),a===!0&&(c.format=wr,c.type=ea)),s.dispose(),s.depthTexture=R?c:null,s.resolveDepthBuffer=R,s.storeMultisampledDepthBuffer=R);for(let L=0;L<v.length;L++){let A=v[L];A.setSize&&A.setSize(M,S),R&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(y,M){if(m||y.toneMapping===Pi&&v.length===0)return!1;if(_=M,M!==null){let S=M.width,R=M.height;s.width===S&&s.height===R||this.setSize(S,R)}return x===!1&&y.setRenderTarget(s),p=y.toneMapping,y.toneMapping=Pi,!0},this.hasRenderPass=function(){return x},this.end=function(y,M){y.toneMapping=p,m=!0;let S=s,R=l;for(let L=0;L<v.length;L++){let A=v[L];A.enabled!==!1&&(A.render(y,R,S,M),A.needsSwap!==!1&&(S=R,R=R===l?o:l))}if(b!==y.outputColorSpace||g!==y.toneMapping){b=y.outputColorSpace,g=y.toneMapping,h.defines={},rt.getTransfer(b)===Et&&(h.defines.SRGB_TRANSFER="");let L=N1[g];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(_),y.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),u.dispose(),h.dispose()}}var Ig=new Qt,Dg=new er(1,1),Ng=new lo(1),Og=new $s,Fg=new Ul,Ug=new oo,pg=[],fg=[],mg=new Float32Array(16),gg=new Float32Array(9),_g=new Float32Array(4);function ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=pg[r];if(a===void 0&&(a=new Float32Array(r),pg[r]=a),e!==0){n.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,i[s].toArray(a,l)}return a}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=fg[e];t===void 0&&(t=new Int32Array(e),fg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function k1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;_g.set(n),i.uniformMatrix2fv(this.addr,!1,_g),rn(t,n)}}function G1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;gg.set(n),i.uniformMatrix3fv(this.addr,!1,gg),rn(t,n)}}function H1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;mg.set(n),i.uniformMatrix4fv(this.addr,!1,mg),rn(t,n)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function X1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function K1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=ld,i.needsUpdate=!0),i}function $1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?Ic(Dg):Ig,t.setTexture2D(e||a,r)}function Z1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Fg,r)}function Q1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?Ic(Ng):Ug,t.setTextureCube(e||a,r)}function eM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Og,r)}function tM(i){switch(i){case 5126:return F1;case 35664:return U1;case 35665:return B1;case 35666:return z1;case 35674:return k1;case 35675:return G1;case 35676:return H1;case 5124:case 35670:return V1;case 35667:case 35671:return j1;case 35668:case 35672:return W1;case 35669:case 35673:return q1;case 5125:return X1;case 36294:return K1;case 36295:return Y1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return eM}}function nM(i,e){i.uniform1fv(this.addr,e)}function iM(i,e){let t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function rM(i,e){let t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function aM(i,e){let t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function sM(i,e){let t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function oM(i,e){let t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lM(i,e){let t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cM(i,e){i.uniform1iv(this.addr,e)}function uM(i,e){i.uniform2iv(this.addr,e)}function hM(i,e){i.uniform3iv(this.addr,e)}function dM(i,e){i.uniform4iv(this.addr,e)}function pM(i,e){i.uniform1uiv(this.addr,e)}function fM(i,e){i.uniform2uiv(this.addr,e)}function mM(i,e){i.uniform3uiv(this.addr,e)}function gM(i,e){i.uniform4uiv(this.addr,e)}function _M(i,e,t){let n=this.cache,r=e.length,a=Lc(t,r),s;nn(n,a)||(i.uniform1iv(this.addr,a),rn(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?Ic(Dg):Ig;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||s,a[l])}function vM(i,e,t){let n=this.cache,r=e.length,a=Lc(t,r);nn(n,a)||(i.uniform1iv(this.addr,a),rn(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Fg,a[s])}function bM(i,e,t){let n=this.cache,r=e.length,a=Lc(t,r),s;nn(n,a)||(i.uniform1iv(this.addr,a),rn(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?Ic(Ng):Ug;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||s,a[l])}function xM(i,e,t){let n=this.cache,r=e.length,a=Lc(t,r);nn(n,a)||(i.uniform1iv(this.addr,a),rn(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Og,a[s])}function yM(i){switch(i){case 5126:return nM;case 35664:return iM;case 35665:return rM;case 35666:return aM;case 35674:return sM;case 35675:return oM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return uM;case 35668:case 35672:return hM;case 35669:case 35673:return dM;case 5125:return pM;case 36294:return fM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return xM}}var wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tM(t.type)}},Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yM(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function vg(i,e){i.seq.push(e),i.map[e.id]=e}function MM(i,e,t){let n=i.name,r=n.length;for(Ed.lastIndex=0;;){let a=Ed.exec(n),s=Ed.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l|=0),c===void 0||c==="["&&s+2===r){vg(t,c===void 0?new wd(l,i,e):new Ad(l,i,e));break}{let u=t.map[l];u===void 0&&(u=new Rd(l),vg(t,u)),t=u}}}var ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let l=e.getActiveUniform(t,s);MM(l,e.getUniformLocation(t,l.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function bg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var SM=0;function EM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let l=s+1;n.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return n.join(`
`)}var xg=new We;function TM(i){rt._getMatrix(xg,rt.workingColorSpace,i);let e=`mat3( ${xg.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case ad:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+EM(i.getShaderSource(e),s)}return r}function wM(i,e){let t=TM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AM={[ph]:"Linear",[fh]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[vh]:"AgX",[bh]:"Neutral",[_h]:"Custom"};function RM(i,e){let t=AM[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new C;function CM(){return rt.getLuminanceCoefficients(Rc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Rc.x.toFixed(4)}, ${Rc.y.toFixed(4)}, ${Rc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function LM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function IM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:l}}return t}function No(i){return i!==""}function Mg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var DM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cd(i){return i.replace(DM,NM)}function NM(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cd(t)}var OM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(i){return i.replace(OM,FM)}function FM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Tg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var UM={[Ro]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function BM(i){return UM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zM={[ss]:"ENVMAP_MODE_REFRACTION"};function kM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var GM={[Om]:"ENVMAP_BLENDING_MULTIPLY",[Fm]:"ENVMAP_BLENDING_MIX",[Um]:"ENVMAP_BLENDING_ADD"};function HM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":GM[i.combine]||"ENVMAP_BLENDING_NONE"}function VM(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,o=BM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kM(t),h=HM(t),f=PM(t),d=LM(a),p=r.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(No).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(No).join(`
`),g.length>0&&(g+=`
`)):(b=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),g=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?RM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,wM("linearToOutputTexel",t.outputColorSpace),CM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),s=Cd(s),s=Mg(s,t),s=Sg(s,t),l=Cd(l),l=Mg(l,t),l=Sg(l,t),s=Eg(s),l=Eg(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+b+s,v=m+g+l,x=bg(r,r.VERTEX_SHADER,_),y=bg(r,r.FRAGMENT_SHADER,v);function M(A){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(p)||"",D=r.getShaderInfoLog(x)||"",I=r.getShaderInfoLog(y)||"",k=z.trim(),V=D.trim(),X=I.trim(),U=!0,q=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,x,y);else{let ie=yg(r,x,"vertex"),le=yg(r,y,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+ie+`
`+le)}else k!==""?Oe("WebGLProgram: Program Info Log:",k):V!==""&&X!==""||(q=!1);q&&(A.diagnostics={runnable:U,programLog:k,vertexShader:{log:V,prefix:b},fragmentShader:{log:X,prefix:g}})}r.deleteShader(x),r.deleteShader(y),S=new ds(r,p),R=IM(r,p)}let S,R;r.attachShader(p,x),r.attachShader(p,y),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return S===void 0&&M(this),S},this.getAttributes=function(){return R===void 0&&M(this),R};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(p,37297)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=SM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=y,this}var jM=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ld(e),t.set(e,n)),n}},Ld=class{constructor(e){this.id=jM++,this.code=e,this.usedTimes=0}};function WM(i){return i===ta||i===Sc||i===Ec}function qM(i,e,t,n,r,a){let s=new za,l=new Pd,o=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return o.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,b,g,m,_,v){let x=m.fog,y=_.geometry,M=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?m.environment:null,S=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,R=e.get(p.envMap||M,S),L=f[p.type],A=n.precision;p.precision!==null&&(A=n.getMaxPrecision(p.precision),A!==p.precision&&Oe("WebGLProgram.getParameters:",p.precision,"not supported, using",A,"instead."));let z=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,D=z!==void 0?z.length:0,I,k,V,X,U=0;if(y.morphAttributes.position!==void 0&&(U=1),y.morphAttributes.normal!==void 0&&(U=2),y.morphAttributes.color!==void 0&&(U=3),L){let yt=Di[L];I=yt.vertexShader,k=yt.fragmentShader}else{I=p.vertexShader,k=p.fragmentShader;let yt=l.getVertexShaderStage(p),jt=l.getFragmentShaderStage(p);l.update(p,yt,jt),V=yt.id,X=jt.id}let q=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),le=_.isInstancedMesh===!0,_e=_.isBatchedMesh===!0,Y=!!p.map,j=!!p.matcap,J=!!R,re=J&&R.isPMREMTexture===!0,me=!!p.aoMap,ue=!!p.lightMap,ge=!!p.bumpMap&&p.wireframe===!1,we=!!p.normalMap,xe=!!p.displacementMap,Q=!!p.emissiveMap,he=!!p.metalnessMap,N=!!p.roughnessMap,$=p.anisotropy>0,T=p.clearcoat>0,E=p.diffuseRoughness>0,O=p.dispersion>0,W=p.retroreflectivity>0,B=p.iridescence>0,K=p.sheen>0,ne=p.transmission>0,F=$&&!!p.anisotropyMap,ae=T&&!!p.clearcoatMap,ve=T&&!!p.clearcoatNormalMap,Se=T&&!!p.clearcoatRoughnessMap,ce=E&&!!p.diffuseRoughnessMap,Je=B&&!!p.iridescenceMap,Te=B&&!!p.iridescenceThicknessMap,Re=K&&!!p.sheenColorMap,ht=K&&!!p.sheenRoughnessMap,Ue=!!p.specularMap,ye=!!p.specularColorMap,ke=!!p.specularIntensityMap,Qe=ne&&!!p.transmissionMap,Lt=ne&&!!p.thicknessMap,gt=!!p.gradientMap,Rt=!!p.alphaMap,Ct=p.alphaTest>0,Pe=!!p.alphaHash,it=!!p.extensions,ee=Pi;p.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(ee=i.toneMapping));let Me=re?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Ze={shaderID:L,shaderType:p.type,shaderName:p.name,vertexShader:I,fragmentShader:k,defines:p.defines,customVertexShaderID:V,customFragmentShaderID:X,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:A,batching:_e,batchingColor:_e&&_._colorsTexture!==null,instancing:le,instancingColor:le&&_.instanceColor!==null,instancingMorph:le&&_.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Y,matcap:j,envMap:J,envMapMode:J&&R.mapping,envMapPMREM:re,envMapMaxLod:re?Me.length-1:null,envMapSize:re?Me[0].width:null,aoMap:me,lightMap:ue,bumpMap:ge,normalMap:we,displacementMap:xe,emissiveMap:Q,normalMapObjectSpace:we&&p.normalMapType===Wm,normalMapTangentSpace:we&&p.normalMapType===rd,packedNormalMap:we&&p.normalMapType===rd&&WM(p.normalMap.format),metalnessMap:he,roughnessMap:N,anisotropy:$,anisotropyMap:F,clearcoat:T,clearcoatMap:ae,clearcoatNormalMap:ve,clearcoatRoughnessMap:Se,diffuseRoughness:E,diffuseRoughnessMap:ce,dispersion:O,retroreflection:W,iridescence:B,iridescenceMap:Je,iridescenceThicknessMap:Te,sheen:K,sheenColorMap:Re,sheenRoughnessMap:ht,specularMap:Ue,specularColorMap:ye,specularIntensityMap:ke,transmission:ne,transmissionMap:Qe,thicknessMap:Lt,gradientMap:gt,opaque:p.transparent===!1&&p.blending===Co&&p.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ct,alphaHash:Pe,combine:p.combine,mapUv:Y&&d(p.map.channel),aoMapUv:me&&d(p.aoMap.channel),lightMapUv:ue&&d(p.lightMap.channel),bumpMapUv:ge&&d(p.bumpMap.channel),normalMapUv:we&&d(p.normalMap.channel),displacementMapUv:xe&&d(p.displacementMap.channel),emissiveMapUv:Q&&d(p.emissiveMap.channel),metalnessMapUv:he&&d(p.metalnessMap.channel),roughnessMapUv:N&&d(p.roughnessMap.channel),anisotropyMapUv:F&&d(p.anisotropyMap.channel),clearcoatMapUv:ae&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:ve&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Je&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(p.sheenRoughnessMap.channel),specularMapUv:Ue&&d(p.specularMap.channel),specularColorMapUv:ye&&d(p.specularColorMap.channel),specularIntensityMapUv:ke&&d(p.specularIntensityMap.channel),transmissionMapUv:Qe&&d(p.transmissionMap.channel),thicknessMapUv:Lt&&d(p.thicknessMap.channel),alphaMapUv:Rt&&d(p.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(we||$),vertexNormals:!!y.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(Y||Rt),fog:!!x,useFog:p.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||y.attributes.normal===void 0&&we===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:U,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:v.filter(yt=>yt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:Y&&p.map.isVideoTexture===!0&&rt.getTransfer(p.map.colorSpace)===Et,decodeVideoTextureEmissive:Q&&p.emissiveMap.isVideoTexture===!0&&rt.getTransfer(p.emissiveMap.colorSpace)===Et,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===tn,flipSided:p.side===en,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:it&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&p.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ze.vertexUv1s=o.has(1),Ze.vertexUv2s=o.has(2),Ze.vertexUv3s=o.has(3),o.clear(),Ze},getProgramCacheKey:function(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)b.push(g),b.push(p.defines[g]);return p.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(b,p),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(b,p),b.push(i.outputColorSpace)),b.push(p.customProgramCacheKey),b.join()},getUniforms:function(p){let b=f[p.type],g;if(b){let m=Di[b];g=og.clone(m.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,b){let g=u.get(b);return g!==void 0?++g.usedTimes:(g=new VM(i,b,p,r),c.push(g),u.set(b,g)),g},releaseProgram:function(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:c,dispose:function(){l.dispose()}}}function XM(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function KM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ag(){let i=[],e=0,t=[],n=[],r=[];function a(l){let o=0;return l.isInstancedMesh&&(o+=2),l.isSkinnedMesh&&(o+=1),o}function s(l,o,c,u,h,f){let d=i[e];return d===void 0?(d={id:l.id,object:l,geometry:o,material:c,materialVariant:a(l),groupOrder:u,renderOrder:l.renderOrder,z:h,group:f},i[e]=d):(d.id=l.id,d.object=l,d.geometry=o,d.material=c,d.materialVariant=a(l),d.groupOrder=u,d.renderOrder=l.renderOrder,d.z=h,d.group=f),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(l,o,c,u,h,f,d){d.reversedDepth===!0&&(h=-h);let p=s(l,o,c,u,h,f);c.transmission>0?n.push(p):c.transparent===!0?r.push(p):t.push(p)},unshift:function(l,o,c,u,h,f){let d=s(l,o,c,u,h,f);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let l=e,o=i.length;l<o;l++){let c=i[l];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(l,o){t.length>1&&t.sort(l||KM),n.length>1&&n.sort(o||wg),r.length>1&&r.sort(o||wg)}}}function YM(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Ag,i.set(e,[r])):t>=n.length?(r=new Ag,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function JM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ie};break;case"SpotLight":t={position:new C,direction:new C,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new C,halfWidth:new C,halfHeight:new C}}return i[e.id]=t,t}}}function $M(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var ZM=0;function QM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eS(i){let e=new JM,t=$M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let r=new C,a=new Be,s=new Be;return{setup:function(l){let o=0,c=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let h=0,f=0,d=0,p=0,b=0,g=0,m=0,_=0,v=0,x=0,y=0,M=0,S=0,R=0;l.sort(QM);for(let A=0,z=l.length;A<z;A++){let D=l[A],I=D.color,k=D.intensity,V=D.distance,X=null;if(D.shadow&&D.shadow.map&&(X=D.shadow.map.texture.format===ta?D.shadow.map.texture:D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)o+=I.r*k,c+=I.g*k,u+=I.b*k;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],k);R++}else if(D.isSunLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ie=t.get(D);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=ie,n.sunShadowMap[f]=X;let le=q.getViewportCount();for(let _e=0;_e<le;_e++)n.sunShadowMatrix[d+_e]=q.getMatrix(_e),n.sunShadowCascade[d+_e]=q._cascadeData[_e];d+=le,f++}n.sun[h]=U,h++}else if(D.isDirectionalLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ie=t.get(D);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=D.shadow.matrix,v++}n.directional[p]=U,p++}else if(D.isSpotLight){let U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(I).multiplyScalar(k),U.distance=V,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[g]=U;let q=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,q.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[g]=q.matrix,D.castShadow){let ie=t.get(D);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,n.spotShadow[g]=ie,n.spotShadowMap[g]=X,y++}g++}else if(D.isRectAreaLight){let U=e.get(D);U.color.copy(I).multiplyScalar(k),U.halfWidth.set(.5*D.width,0,0),U.halfHeight.set(0,.5*D.height,0),n.rectArea[m]=U,m++}else if(D.isPointLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let q=D.shadow,ie=t.get(D);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,n.pointShadow[b]=ie,n.pointShadowMap[b]=X,n.pointShadowMatrix[b]=D.shadow.matrix,x++}n.point[b]=U,b++}else if(D.isHemisphereLight){let U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(k),U.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[_]=U,_++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=c,n.ambient[2]=u;let L=n.hash;L.sunLength===h&&L.directionalLength===p&&L.pointLength===b&&L.spotLength===g&&L.rectAreaLength===m&&L.hemiLength===_&&L.numSunShadows===f&&L.numDirectionalShadows===v&&L.numPointShadows===x&&L.numSpotShadows===y&&L.numSpotMaps===M&&L.numLightProbes===R||(n.sun.length=h,n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=b,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,L.sunLength=h,L.directionalLength=p,L.pointLength=b,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=_,L.numSunShadows=f,L.numDirectionalShadows=v,L.numPointShadows=x,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=R,n.version=ZM++)},setupView:function(l,o){let c=0,u=0,h=0,f=0,d=0,p=0,b=o.matrixWorldInverse;for(let g=0,m=l.length;g<m;g++){let _=l[g];if(_.isSunLight){let v=n.sun[c];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(b),c++}else if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(b),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(b),f++}else if(_.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),s.identity(),a.copy(_.matrixWorld),a.premultiply(b),s.extractRotation(a),v.halfWidth.set(.5*_.width,0,0),v.halfHeight.set(0,.5*_.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),d++}else if(_.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),h++}else if(_.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(b),p++}}},state:n}}function Rg(i){let e=new eS(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,l)=>s.priority-l.priority||s.id-l.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function tS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Rg(i),e.set(t,[a])):n>=r.length?(a=new Rg(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var nS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iS=`uniform sampler2D shadow_pass;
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
}`,rS=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],aS=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Cg=new Be,Do=new C,Td=new C;function sS(i,e,t){let n=new Qi,r=new oe,a=new oe,s=new vt,l=new ic,o=new rc,c={},u=t.maxTextureSize,h={[Ri]:en,[en]:Ri,[tn]:tn},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:nS,fragmentShader:iS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new At(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let m=this.type;function _(M,S){let R=e.update(b);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Bn(r.x,r.y,{format:ta,type:Li}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,R,f,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,R,d,b,null)}function v(M,S,R,L){let A=null,z=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)A=z;else if(A=R.isPointLight===!0?o:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=A.uuid,I=S.uuid,k=c[D];k===void 0&&(k={},c[D]=k);let V=k[I];V===void 0&&(V=A.clone(),k[I]=V,S.addEventListener("dispose",y)),A=V}return A.visible=S.visible,A.wireframe=S.wireframe,A.side=L===rs?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,R.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(i.properties.get(A).light=R),A}function x(M,S,R,L,A,z){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&z===rs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let I=e.update(M),k=M.material;if(Array.isArray(k)){let V=I.groups;for(let X=0,U=V.length;X<U;X++){let q=V[X],ie=k[q.materialIndex];if(ie&&ie.visible){let le=v(M,ie,L,z);M.onBeforeShadow(i,M,S,R,I,le,q),i.renderBufferDirect(R,null,I,le,M,q),M.onAfterShadow(i,M,S,R,I,le,q)}}}else if(k.visible){let V=v(M,k,L,z);M.onBeforeShadow(i,M,S,R,I,V,null),i.renderBufferDirect(R,null,I,V,M,null),M.onAfterShadow(i,M,S,R,I,V,null)}}let D=M.children;for(let I=0,k=D.length;I<k;I++)x(D[I],S,R,L,A,z)}function y(M){M.target.removeEventListener("dispose",y);for(let S in c){let R=c[S],L=M.target.uuid;L in R&&(R[L].dispose(),delete R[L])}}this.render=function(M,S,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===fm&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Zr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=m!==this.type;I&&S.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=M.length;k<V;k++){let X=M[k],U=X.shadow;if(U===void 0){Oe("WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let q=U.getFrameExtents();r.multiply(q),a.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/q.x),r.x=a.x*q.x,U.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/q.y),r.y=a.y*q.y,U.mapSize.y=a.y));let ie=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=ie,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===rs){if(X.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Bn(r.x,r.y,{format:ta,type:Li,minFilter:vn,magFilter:vn,generateMipmaps:!1}),U.map.texture.name=X.name+".shadowMap",U.map.depthTexture=new er(r.x,r.y,or),U.map.depthTexture.name=X.name+".shadowMapDepth",U.map.depthTexture.format=us,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ui,U.map.depthTexture.magFilter=ui}else X.isPointLight?(U.map=new Oo(r.x),U.map.depthTexture=new lo(r.x,Tr)):(U.map=new Bn(r.x,r.y),U.map.depthTexture=new er(r.x,r.y,Tr)),U.map.depthTexture.name=X.name+".shadowMap",U.map.depthTexture.format=us,this.type===Ro?(U.map.depthTexture.compareFunction=ie?od:sd,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ui,U.map.depthTexture.magFilter=ui);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let le=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();X.isPointLight!==!0&&U.updateMatrices(X,R);let _e=4294967294&U.camera.layers.mask?U.camera.layers:R.layers;for(let Y=0;Y<le;Y++){let j=U.getCamera(Y);if(X.isPointLight){let J=U.camera,re=U.matrix,me=X.distance||J.far;me!==J.far&&(J.far=me,J.updateProjectionMatrix()),Do.setFromMatrixPosition(X.matrixWorld),J.position.copy(Do),Td.copy(J.position),Td.add(rS[Y]),J.up.copy(aS[Y]),J.lookAt(Td),J.updateMatrixWorld(),re.makeTranslation(-Do.x,-Do.y,-Do.z),Cg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Cg,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(Y);s.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),D.viewport(s)}n=U.getFrustum(Y),x(S,R,j,X,_e,this.type)}U.isPointLightShadow!==!0&&this.type===rs&&_(U,R),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,A,z)}}function oS(i,e){let t=new function(){let N=!1,$=new vt,T=null,E=new vt(0,0,0,0);return{setMask:function(O){T===O||N||(i.colorMask(O,O,O,O),T=O)},setLocked:function(O){N=O},setClear:function(O,W,B,K,ne){ne===!0&&(O*=K,W*=K,B*=K),$.set(O,W,B,K),E.equals($)===!1&&(i.clearColor(O,W,B,K),E.copy($))},reset:function(){N=!1,T=null,E.set(-1,0,0,0)}}},n=new function(){let N=!1,$=!1,T=null,E=null,O=null;return{setReversed:function(W){if($!==W){let B=e.get("EXT_clip_control");W?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),$=W;let K=O;O=null,this.setClear(K)}},getReversed:function(){return $},setTest:function(W){W?re(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(W){T===W||N||(i.depthMask(W),T=W)},setFunc:function(W){if($&&(W=eg[W]),E!==W){switch(W){case sh:i.depthFunc(i.NEVER);break;case oh:i.depthFunc(i.ALWAYS);break;case lh:i.depthFunc(i.LESS);break;case fc:i.depthFunc(i.LEQUAL);break;case ch:i.depthFunc(i.EQUAL);break;case uh:i.depthFunc(i.GEQUAL);break;case hh:i.depthFunc(i.GREATER);break;case dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=W}},setLocked:function(W){N=W},setClear:function(W){O!==W&&(O=W,$&&(W=1-W),i.clearDepth(W))},reset:function(){N=!1,T=null,E=null,O=null,$=!1}}},r=new function(){let N=!1,$=null,T=null,E=null,O=null,W=null,B=null,K=null,ne=null;return{setTest:function(F){N||(F?re(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(F){$===F||N||(i.stencilMask(F),$=F)},setFunc:function(F,ae,ve){T===F&&E===ae&&O===ve||(i.stencilFunc(F,ae,ve),T=F,E=ae,O=ve)},setOp:function(F,ae,ve){W===F&&B===ae&&K===ve||(i.stencilOp(F,ae,ve),W=F,B=ae,K=ve)},setLocked:function(F){N=F},setClear:function(F){ne!==F&&(i.clearStencil(F),ne=F)},reset:function(){N=!1,$=null,T=null,E=null,O=null,W=null,B=null,K=null,ne=null}}},a={},s=new WeakMap,l={},o={},c={},u=new WeakMap,h=[],f=null,d=!1,p=null,b=null,g=null,m=null,_=null,v=null,x=null,y=new Ie(0,0,0),M=0,S=!1,R=null,L=null,A=null,z=null,D=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=V>=2);let U=null,q={},ie=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),_e=new vt().fromArray(ie),Y=new vt().fromArray(le);function j(N,$,T,E){let O=new Uint8Array(4),W=i.createTexture();i.bindTexture(N,W),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let B=0;B<T;B++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D($+B,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return W}let J={};function re(N){l[N]!==!0&&(i.enable(N),l[N]=!0)}function me(N){l[N]!==!1&&(i.disable(N),l[N]=!1)}J[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),re(i.DEPTH_TEST),n.setFunc(fc),xe(!1),Q(ih),re(i.CULL_FACE),we(Zr);let ue={[as]:i.FUNC_ADD,[gm]:i.FUNC_SUBTRACT,[_m]:i.FUNC_REVERSE_SUBTRACT};ue[vm]=i.MIN,ue[bm]=i.MAX;let ge={[xm]:i.ZERO,[ym]:i.ONE,[Mm]:i.SRC_COLOR,[Em]:i.SRC_ALPHA,[Pm]:i.SRC_ALPHA_SATURATE,[Rm]:i.DST_COLOR,[wm]:i.DST_ALPHA,[Sm]:i.ONE_MINUS_SRC_COLOR,[Tm]:i.ONE_MINUS_SRC_ALPHA,[Cm]:i.ONE_MINUS_DST_COLOR,[Am]:i.ONE_MINUS_DST_ALPHA,[Lm]:i.CONSTANT_COLOR,[Im]:i.ONE_MINUS_CONSTANT_COLOR,[Dm]:i.CONSTANT_ALPHA,[Nm]:i.ONE_MINUS_CONSTANT_ALPHA};function we(N,$,T,E,O,W,B,K,ne,F){if(N!==Zr){if(d===!1&&(re(i.BLEND),d=!0),N===mm)O=O||$,W=W||T,B=B||E,$===b&&O===_||(i.blendEquationSeparate(ue[$],ue[O]),b=$,_=O),T===g&&E===m&&W===v&&B===x||(i.blendFuncSeparate(ge[T],ge[E],ge[W],ge[B]),g=T,m=E,v=W,x=B),K.equals(y)!==!1&&ne===M||(i.blendColor(K.r,K.g,K.b,ne),y.copy(K),M=ne),p=N,S=!1;else if(N!==p||F!==S){if(b===as&&_===as||(i.blendEquation(i.FUNC_ADD),b=as,_=as),F)switch(N){case Co:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",N)}else switch(N){case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",N)}g=null,m=null,v=null,x=null,y.set(0,0,0),M=0,p=N,S=F}}else d===!0&&(me(i.BLEND),d=!1)}function xe(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function Q(N){N!==dm?(re(i.CULL_FACE),N!==L&&(N===ih?i.cullFace(i.BACK):N===pm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),L=N}function he(N,$,T){N?(re(i.POLYGON_OFFSET_FILL),z===$&&D===T||(z=$,D=T,n.getReversed()&&($=-$,T=-T),i.polygonOffset($,T))):me(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:re,disable:me,bindFramebuffer:function(N,$){return c[N]!==$&&(i.bindFramebuffer(N,$),c[N]=$,N===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=$),N===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=$),!0)},drawBuffers:function(N,$){let T=h,E=!1;if(N){T=u.get($),T===void 0&&(T=[],u.set($,T));let O=N.textures;if(T.length!==O.length||T[0]!==i.COLOR_ATTACHMENT0){for(let W=0,B=O.length;W<B;W++)T[W]=i.COLOR_ATTACHMENT0+W;T.length=O.length,E=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,E=!0);E&&i.drawBuffers(T)},useProgram:function(N){return f!==N&&(i.useProgram(N),f=N,!0)},setBlending:we,setMaterial:function(N,$){N.side===tn?me(i.CULL_FACE):re(i.CULL_FACE);let T=N.side===en;$&&(T=!T),xe(T),N.blending===Co&&N.transparent===!1?we(Zr):we(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),n.setFunc(N.depthFunc),n.setTest(N.depthTest),n.setMask(N.depthWrite),t.setMask(N.colorWrite);let E=N.stencilWrite;r.setTest(E),E&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),he(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:xe,setCullFace:Q,setLineWidth:function(N){N!==A&&(k&&i.lineWidth(N),A=N)},setPolygonOffset:he,setScissorTest:function(N){N?re(i.SCISSOR_TEST):me(i.SCISSOR_TEST)},activeTexture:function(N){N===void 0&&(N=i.TEXTURE0+I-1),U!==N&&(i.activeTexture(N),U=N)},bindTexture:function(N,$,T){T===void 0&&(T=U===null?i.TEXTURE0+I-1:U);let E=q[T];E===void 0&&(E={type:void 0,texture:void 0},q[T]=E),E.type===N&&E.texture===$||(U!==T&&(i.activeTexture(T),U=T),i.bindTexture(N,$||J[N]),E.type=N,E.texture=$)},unbindTexture:function(){let N=q[U];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(N){je("WebGLState:",N)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(N){je("WebGLState:",N)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(N){je("WebGLState:",N)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(N){je("WebGLState:",N)}},pixelStorei:function(N,$){o[N]!==$&&(i.pixelStorei(N,$),o[N]=$)},getParameter:function(N){return o[N]!==void 0?o[N]:i.getParameter(N)},updateUBOMapping:function(N,$){let T=s.get($);T===void 0&&(T=new WeakMap,s.set($,T));let E=T.get(N);E===void 0&&(E=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,E,E),T.set(N,E))},uniformBlockBinding:function(N,$,T){let E=s.get($).get(N);a[E]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(N){je("WebGLState:",N)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(N){je("WebGLState:",N)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}},scissor:function(N){_e.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),_e.copy(N))},viewport:function(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},o={},U=null,q={},c={},a={},u=new WeakMap,h=[],f=null,d=!1,p=null,b=null,g=null,m=null,_=null,v=null,x=null,y=new Ie(0,0,0),M=0,S=!1,R=null,L=null,A=null,z=null,D=null,_e.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function lS(i,e,t,n,r,a,s){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new oe,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,b=new FinalizationRegistry(T=>p.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):Fa("canvas")}function _(T,E,O){let W=1,B=$(T);if((B.width>O||B.height>O)&&(W=O/Math.max(B.width,B.height)),W<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(W*B.width),ne=Math.floor(W*B.height);f===void 0&&(f=m(K,ne));let F=E?m(K,ne):f;return F.width=K,F.height=ne,F.getContext("2d").drawImage(T,0,0,K,ne),Oe("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+K+"x"+ne+")."),F}return"data"in T&&Oe("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),T}return T}function v(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,E,O,W,B,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne;W&&(ne=e.get("EXT_texture_norm16"),ne||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=E;if(E===i.RED&&(O===i.FLOAT&&(F=i.R32F),O===i.HALF_FLOAT&&(F=i.R16F),O===i.UNSIGNED_BYTE&&(F=i.R8),O===i.UNSIGNED_SHORT&&ne&&(F=ne.R16_EXT),O===i.SHORT&&ne&&(F=ne.R16_SNORM_EXT)),E===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.R8UI),O===i.UNSIGNED_SHORT&&(F=i.R16UI),O===i.UNSIGNED_INT&&(F=i.R32UI),O===i.BYTE&&(F=i.R8I),O===i.SHORT&&(F=i.R16I),O===i.INT&&(F=i.R32I)),E===i.RG&&(O===i.FLOAT&&(F=i.RG32F),O===i.HALF_FLOAT&&(F=i.RG16F),O===i.UNSIGNED_BYTE&&(F=i.RG8),O===i.UNSIGNED_SHORT&&ne&&(F=ne.RG16_EXT),O===i.SHORT&&ne&&(F=ne.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RG8UI),O===i.UNSIGNED_SHORT&&(F=i.RG16UI),O===i.UNSIGNED_INT&&(F=i.RG32UI),O===i.BYTE&&(F=i.RG8I),O===i.SHORT&&(F=i.RG16I),O===i.INT&&(F=i.RG32I)),E===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RGB8UI),O===i.UNSIGNED_SHORT&&(F=i.RGB16UI),O===i.UNSIGNED_INT&&(F=i.RGB32UI),O===i.BYTE&&(F=i.RGB8I),O===i.SHORT&&(F=i.RGB16I),O===i.INT&&(F=i.RGB32I)),E===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),O===i.UNSIGNED_INT&&(F=i.RGBA32UI),O===i.BYTE&&(F=i.RGBA8I),O===i.SHORT&&(F=i.RGBA16I),O===i.INT&&(F=i.RGBA32I)),E===i.RGB&&(O===i.UNSIGNED_SHORT&&ne&&(F=ne.RGB16_EXT),O===i.SHORT&&ne&&(F=ne.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),E===i.RGBA){let ae=K?ad:rt.getTransfer(B);O===i.FLOAT&&(F=i.RGBA32F),O===i.HALF_FLOAT&&(F=i.RGBA16F),O===i.UNSIGNED_BYTE&&(F=ae===Et?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ne&&(F=ne.RGBA16_EXT),O===i.SHORT&&ne&&(F=ne.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function S(T,E){let O;return T?E===null||E===Tr||E===ea?O=i.DEPTH24_STENCIL8:E===or?O=i.DEPTH32F_STENCIL8:E===Lo&&(O=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Tr||E===ea?O=i.DEPTH_COMPONENT24:E===or?O=i.DEPTH_COMPONENT32F:E===Lo&&(O=i.DEPTH_COMPONENT16),O}function R(T,E){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==ui&&T.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function L(T){let E=new WeakRef(T);n.get(T).__ref=E,p.add(E),b.register(T,E,E)}function A(T){let E=n.get(T).__ref;E!==void 0&&(p.delete(E),b.unregister(E))}function z(T){I(T.target)}function D(T){k(T.target)}function I(T){T.removeEventListener("dispose",z),A(T),(function(E){let O=n.get(E);if(O.__webglInit===void 0)return;let W=E.source,B=d.get(W);if(B){let K=B[O.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(E),Object.keys(B).length===0&&d.delete(W)}n.remove(E)})(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function k(T){T.removeEventListener("dispose",D),A(T),(function(E){let O=n.get(E);O.__depthDisposeCallback&&O.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E&&I(W),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(O.__webglFramebuffer[K]))for(let ne=0;ne<O.__webglFramebuffer[K].length;ne++)i.deleteFramebuffer(O.__webglFramebuffer[K][ne]);else i.deleteFramebuffer(O.__webglFramebuffer[K]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[K])}else{if(Array.isArray(O.__webglFramebuffer))for(let K=0;K<O.__webglFramebuffer.length;K++)i.deleteFramebuffer(O.__webglFramebuffer[K]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let K=0;K<O.__webglColorRenderbuffer.length;K++)O.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[K]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,ne=B.length;K<ne;K++){let F=n.get(B[K]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),s.memory.textures--),n.remove(B[K])}n.remove(E)})(T)}function V(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let O=T.source;delete d.get(O)[E.__cacheKey],s.memory.textures--}let X=0;function U(T,E){let O=n.get(T);if(T.isVideoTexture&&(function(W){let B=s.render.frame;u.get(W)!==B&&(u.set(W,B),W.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let W=T.image;if(W===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void re(O,T,E);Oe("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+E)}function q(T,E){let O=n.get(T);T.version>0&&O.__version!==T.version?(function(W,B,K){if(B.image.length!==6)return;let ne=j(W,B),F=B.source;t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+K);let ae=n.get(F);if(F.version!==ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+K);let ve=rt.getPrimaries(rt.workingColorSpace),Se=B.colorSpace===na?null:rt.getPrimaries(B.colorSpace),ce=B.colorSpace===na||ve===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Je=B.isCompressedTexture||B.image[0].isCompressedTexture,Te=B.image[0]&&B.image[0].isDataTexture,Re=[];for(let Pe=0;Pe<6;Pe++)Re[Pe]=Je||Te?Te?B.image[Pe].image:B.image[Pe]:_(B.image[Pe],!0,r.maxCubemapSize),Re[Pe]=N(B,Re[Pe]);let ht=Re[0],Ue=a.convert(B.format,B.colorSpace),ye=a.convert(B.type),ke=M(B.internalFormat,Ue,ye,B.normalized,B.colorSpace),Qe=B.isVideoTexture!==!0,Lt=ae.__version===void 0||ne===!0,gt=F.dataReady,Rt,Ct=R(B,ht);if(Y(i.TEXTURE_CUBE_MAP,B),B.isDepthTexture){if(ke=S(B.format===wr,B.type),Lt)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,ht.width,ht.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ke,ht.width,ht.height,0,Ue,ye,null)}else if(Je){Qe&&Lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ke,ht.width,ht.height);for(let Pe=0;Pe<6;Pe++){Rt=Re[Pe].mipmaps;for(let it=0;it<Rt.length;it++){let ee=Rt[it];B.format!==lr?Ue!==null?Qe?gt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it,0,0,ee.width,ee.height,Ue,ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it,ke,ee.width,ee.height,0,ee.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it,0,0,ee.width,ee.height,Ue,ye,ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it,ke,ee.width,ee.height,0,Ue,ye,ee.data)}}}else{if(Rt=B.mipmaps,Qe&&Lt){Rt.length>0&&Ct++;let Pe=$(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ke,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Te){Qe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Re[Pe].width,Re[Pe].height,Ue,ye,Re[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ke,Re[Pe].width,Re[Pe].height,0,Ue,ye,Re[Pe].data);for(let it=0;it<Rt.length;it++){let ee=Rt[it].image[Pe].image;Qe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it+1,0,0,ee.width,ee.height,Ue,ye,ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it+1,ke,ee.width,ee.height,0,Ue,ye,ee.data)}}else{Qe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ue,ye,Re[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ke,Ue,ye,Re[Pe]);for(let it=0;it<Rt.length;it++){let ee=Rt[it];Qe?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it+1,0,0,Ue,ye,ee.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it+1,ke,Ue,ye,ee.image[Pe])}}}v(B)&&B.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ae.__version=F.version,B.onUpdate&&B.onUpdate(B)}W.__version=B.version})(O,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+E)}let ie={[os]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},le={[ui]:i.NEAREST,[vc]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[cs]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},_e={[qm]:i.NEVER,[ld]:i.ALWAYS,[Xm]:i.LESS,[sd]:i.LEQUAL,[Km]:i.EQUAL,[od]:i.GEQUAL,[Ym]:i.GREATER,[Jm]:i.NOTEQUAL};function Y(T,E){if(E.type!==or||e.has("OES_texture_float_linear")!==!1||E.magFilter!==vn&&E.magFilter!==cs&&E.magFilter!==Qr&&E.magFilter!==hi&&E.minFilter!==vn&&E.minFilter!==cs&&E.minFilter!==Qr&&E.minFilter!==hi||Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ie[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ie[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,ie[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,le[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,_e[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ui||E.minFilter!==Qr&&E.minFilter!==hi||E.type===or&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function j(T,E){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",z),L(E));let W=E.source,B=d.get(W);B===void 0&&(B={},d.set(W,B));let K=(function(ne){let F=[];return F.push(ne.wrapS),F.push(ne.wrapT),F.push(ne.wrapR||0),F.push(ne.magFilter),F.push(ne.minFilter),F.push(ne.anisotropy),F.push(ne.internalFormat),F.push(ne.format),F.push(ne.type),F.push(ne.generateMipmaps),F.push(ne.mipmapsAutoUpdate),F.push(ne.premultiplyAlpha),F.push(ne.flipY),F.push(ne.unpackAlignment),F.push(ne.colorSpace),F.join()})(E);if(K!==T.__cacheKey){B[K]===void 0&&(B[K]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,O=!0),B[K].usedTimes++;let ne=B[T.__cacheKey];ne!==void 0&&(B[T.__cacheKey].usedTimes--,ne.usedTimes===0&&V(E)),T.__cacheKey=K,T.__webglTexture=B[K].texture}return O}function J(T,E,O){return Math.floor(Math.floor(T/O)/E)}function re(T,E,O){let W=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(W=i.TEXTURE_3D);let B=j(T,E),K=E.source;t.bindTexture(W,T.__webglTexture,i.TEXTURE0+O);let ne=n.get(K);if(K.version!==ne.__version||B===!0){if(t.activeTexture(i.TEXTURE0+O),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let ye=rt.getPrimaries(rt.workingColorSpace),ke=E.colorSpace===na?null:rt.getPrimaries(E.colorSpace),Qe=E.colorSpace===na||ye===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let F=_(E.image,!1,r.maxTextureSize);F=N(E,F);let ae=a.convert(E.format,E.colorSpace),ve=a.convert(E.type),Se,ce=M(E.internalFormat,ae,ve,E.normalized,E.colorSpace,E.isVideoTexture);Y(W,E);let Je=E.mipmaps,Te=E.isVideoTexture!==!0,Re=ne.__version===void 0||B===!0,ht=K.dataReady,Ue=R(E,F);if(E.isDepthTexture)ce=S(E.format===wr,E.type),Re&&(Te?t.texStorage2D(i.TEXTURE_2D,1,ce,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,ce,F.width,F.height,0,ae,ve,null));else if(E.isDataTexture)if(Je.length>0){Te&&Re&&t.texStorage2D(i.TEXTURE_2D,Ue,ce,Je[0].width,Je[0].height);for(let ye=0,ke=Je.length;ye<ke;ye++)Se=Je[ye],Te?ht&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Se.width,Se.height,ae,ve,Se.data):t.texImage2D(i.TEXTURE_2D,ye,ce,Se.width,Se.height,0,ae,ve,Se.data);E.generateMipmaps=!1}else Te?(Re&&t.texStorage2D(i.TEXTURE_2D,Ue,ce,F.width,F.height),ht&&(function(ye,ke,Qe,Lt){let gt=ye.updateRanges;if(gt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke.width,ke.height,Qe,Lt,ke.data);else{gt.sort((ee,Me)=>ee.start-Me.start);let Rt=0;for(let ee=1;ee<gt.length;ee++){let Me=gt[Rt],Ze=gt[ee],yt=Me.start+Me.count,jt=J(Ze.start,ke.width,4),Wt=J(Me.start,ke.width,4);Ze.start<=yt+1&&jt===Wt&&J(Ze.start+Ze.count-1,ke.width,4)===jt?Me.count=Math.max(Me.count,Ze.start+Ze.count-Me.start):(++Rt,gt[Rt]=Ze)}gt.length=Rt+1;let Ct=t.getParameter(i.UNPACK_ROW_LENGTH),Pe=t.getParameter(i.UNPACK_SKIP_PIXELS),it=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,ke.width);for(let ee=0,Me=gt.length;ee<Me;ee++){let Ze=gt[ee],yt=Math.floor(Ze.start/4),jt=Math.ceil(Ze.count/4),Wt=yt%ke.width,G=Math.floor(yt/ke.width),qn=jt;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Wt,G,qn,1,Qe,Lt,ke.data)}ye.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Ct),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,it)}})(E,F,ae,ve)):t.texImage2D(i.TEXTURE_2D,0,ce,F.width,F.height,0,ae,ve,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Te&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ce,Je[0].width,Je[0].height,F.depth);for(let ye=0,ke=Je.length;ye<ke;ye++)if(Se=Je[ye],E.format!==lr)if(ae!==null)if(Te){if(ht)if(E.layerUpdates.size>0){let Qe=vd(Se.width,Se.height,E.format,E.type);for(let Lt of E.layerUpdates){let gt=Se.data.subarray(Lt*Qe/Se.data.BYTES_PER_ELEMENT,(Lt+1)*Qe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Lt,Se.width,Se.height,1,ae,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Se.width,Se.height,F.depth,ae,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ce,Se.width,Se.height,F.depth,0,Se.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?ht&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Se.width,Se.height,F.depth,ae,ve,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ce,Se.width,Se.height,F.depth,0,ae,ve,Se.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Te&&Re&&t.texStorage2D(i.TEXTURE_2D,Ue,ce,Je[0].width,Je[0].height);for(let ye=0,ke=Je.length;ye<ke;ye++)Se=Je[ye],E.format!==lr?ae!==null?Te?ht&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Se.width,Se.height,ae,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ce,Se.width,Se.height,0,Se.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?ht&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Se.width,Se.height,ae,ve,Se.data):t.texImage2D(i.TEXTURE_2D,ye,ce,Se.width,Se.height,0,ae,ve,Se.data)}else if(E.isDataArrayTexture)if(Te){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ce,F.width,F.height,F.depth),ht)if(E.layerUpdates.size>0){let ye=vd(F.width,F.height,E.format,E.type);for(let ke of E.layerUpdates){let Qe=F.data.subarray(ke*ye/F.data.BYTES_PER_ELEMENT,(ke+1)*ye/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,F.width,F.height,1,ae,ve,Qe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ae,ve,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,F.width,F.height,F.depth,0,ae,ve,F.data);else if(E.isData3DTexture)Te?(Re&&t.texStorage3D(i.TEXTURE_3D,Ue,ce,F.width,F.height,F.depth),ht&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ae,ve,F.data)):t.texImage3D(i.TEXTURE_3D,0,ce,F.width,F.height,F.depth,0,ae,ve,F.data);else if(E.isFramebufferTexture){if(Re)if(Te)t.texStorage2D(i.TEXTURE_2D,Ue,ce,F.width,F.height);else{let ye=F.width,ke=F.height;for(let Qe=0;Qe<Ue;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,ce,ye,ke,0,ae,ve,null),ye>>=1,ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),F.parentNode!==ye)return ye.appendChild(F),h.add(E),ye.onpaint=ke=>{let Qe=ke.changedElements;for(let Lt of h)Qe.includes(Lt.image)&&(Lt.needsUpdate=!0)},void ye.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let Qe=i.RGBA,Lt=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Lt,gt,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Je.length>0){if(Te&&Re){let ye=$(Je[0]);t.texStorage2D(i.TEXTURE_2D,Ue,ce,ye.width,ye.height)}for(let ye=0,ke=Je.length;ye<ke;ye++)Se=Je[ye],Te?ht&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ae,ve,Se):t.texImage2D(i.TEXTURE_2D,ye,ce,ae,ve,Se);E.generateMipmaps=!1}else if(Te){if(Re){let ye=$(F);t.texStorage2D(i.TEXTURE_2D,Ue,ce,ye.width,ye.height)}ht&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,ve,F)}else t.texImage2D(i.TEXTURE_2D,0,ce,ae,ve,F);v(E)&&E.mipmapsAutoUpdate===!0&&x(W),ne.__version=K.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function me(T,E,O,W,B,K){let ne=a.convert(O.format,O.colorSpace),F=a.convert(O.type),ae=M(O.internalFormat,ne,F,O.normalized,O.colorSpace),ve=n.get(E),Se=n.get(O);if(Se.__renderTarget=E,!ve.__hasExternalTextures){let ce=Math.max(1,E.width>>K),Je=Math.max(1,E.height>>K);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,K,ae,ce,Je,E.depth,0,ne,F,null):t.texImage2D(B,K,ae,ce,Je,0,ne,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),he(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,B,Se.__webglTexture,0,Q(E)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,B,Se.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(T,E,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer){let W=E.depthTexture,B=W&&W.isDepthTexture?W.type:null,K=S(E.stencilBuffer,B),ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(E),K,E.width,E.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,T)}else{let W=E.textures;for(let B=0;B<W.length;B++){let K=W[B],ne=a.convert(K.format,K.colorSpace),F=a.convert(K.type),ae=M(K.internalFormat,ne,F,K.normalized,K.colorSpace);he(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(E),ae,E.width,E.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(E),ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(T,E,O){let W=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=n.get(E.depthTexture);B.__renderTarget=E;let K=W?E.depthTexture.image[0]:E.depthTexture.image;B.__webglTexture&&K.width===E.width&&K.height===E.height||(K.width=E.width,K.height=E.height,E.depthTexture.needsUpdate=!0),W?q(E.depthTexture,0):U(E.depthTexture,0);let ne=B.__webglTexture,F=Q(E),ae=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ve=E.depthTexture.format===wr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===us)he(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ae,ne,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ae,ne,0);else{if(E.depthTexture.format!==wr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");he(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ae,ne,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ae,ne,0)}}function we(T){let E=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),W){let B=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,W.removeEventListener("dispose",B)};W.addEventListener("dispose",B),E.__depthDisposeCallback=B}E.__boundDepthTexture=W}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(O)for(let W=0;W<6;W++)ge(E.__webglFramebuffer[W],T,W);else T.texture.mipmaps.length>0?ge(E.__webglFramebuffer[0],T,0):ge(E.__webglFramebuffer,T,0);else if(O){E.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[W]),E.__webglDepthbuffer[W]===void 0)E.__webglDepthbuffer[W]=i.createRenderbuffer(),ue(E.__webglDepthbuffer[W],T,!1);else{let B=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,K)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ue(E.__webglDepthbuffer,T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,B)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let xe=[];function Q(T){return Math.min(r.maxSamples,T.samples)}function he(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function N(T,E){let O=T.colorSpace,W=T.format,B=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==In&&O!==na&&(rt.getTransfer(O)===Et?W===lr&&B===di||Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",O)),E}function $(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=X;return T>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,T},this.resetTextureUnits=function(){X=0},this.getTextureUnits=function(){return X},this.setTextureUnits=function(T){X=T},this.setTexture2D=U,this.setTexture2DArray=function(T,E){let O=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version?re(O,T,E):(T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(T,E){let O=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version?re(O,T,E):t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=q,this.rebindTextures=function(T,E,O){let W=n.get(T);E!==void 0&&me(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&we(T)},this.setupRenderTarget=function(T){let E=T.texture,O=n.get(T),W=n.get(E);T.addEventListener("dispose",D),L(T);let B=T.textures,K=T.isWebGLCubeRenderTarget===!0,ne=B.length>1;if(ne||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=E.version,s.memory.textures++),K){O.__webglFramebuffer=[];for(let F=0;F<6;F++)if(E.mipmaps.length>0){O.__webglFramebuffer[F]=[];for(let ae=0;ae<E.mipmaps.length;ae++)O.__webglFramebuffer[F][ae]=i.createFramebuffer()}else O.__webglFramebuffer[F]=i.createFramebuffer()}else{if(E.mipmaps.length>0){O.__webglFramebuffer=[];for(let F=0;F<E.mipmaps.length;F++)O.__webglFramebuffer[F]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ne)for(let F=0,ae=B.length;F<ae;F++){let ve=n.get(B[F]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&he(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let F=0;F<B.length;F++){let ae=B[F];O.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[F]);let ve=a.convert(ae.format,ae.colorSpace),Se=a.convert(ae.type),ce=M(ae.internalFormat,ve,Se,ae.normalized,ae.colorSpace,T.isXRRenderTarget===!0),Je=Q(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,O.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Y(i.TEXTURE_CUBE_MAP,E);for(let F=0;F<6;F++)if(E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)me(O.__webglFramebuffer[F][ae],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,ae);else me(O.__webglFramebuffer[F],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);v(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let F=0,ae=B.length;F<ae;F++){let ve=B[F],Se=n.get(ve),ce=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Se.__webglTexture),Y(ce,ve),me(O.__webglFramebuffer,T,ve,i.COLOR_ATTACHMENT0+F,ce,0),v(ve)&&x(ce)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(F=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,W.__webglTexture),Y(F,E),E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)me(O.__webglFramebuffer[ae],T,E,i.COLOR_ATTACHMENT0,F,ae);else me(O.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,F,0);v(E)?x(F):E.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&we(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let O=0,W=E.length;O<W;O++){let B=E[O];if(v(B)&&B.mipmapsAutoUpdate===!0){let K=y(T),ne=n.get(B).__webglTexture;t.bindTexture(K,ne),x(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(he(T)===!1){let E=T.textures,O=T.width,W=T.height,B=i.COLOR_BUFFER_BIT,K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(T),F=E.length>1;if(F)for(let ae=0;ae<E.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ae=0;ae<E.length;ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ae]);let ve=n.get(E[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,O,W,0,0,O,W,B,i.NEAREST),o===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+ae),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&xe.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let ae=0;ae<E.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ae]);let ve=n.get(E[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=me,this.useMultisampledRTT=he,this.dispose=function(){for(let T of p){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):I(E))}p.clear(),h.clear()}}function cS(i,e){return{convert:function(t,n=na){let r,a=rt.getTransfer(n);if(t===di)return i.UNSIGNED_BYTE;if(t===yh)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Mh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===km)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Gm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Bm)return i.BYTE;if(t===zm)return i.SHORT;if(t===Lo)return i.UNSIGNED_SHORT;if(t===xh)return i.INT;if(t===Tr)return i.UNSIGNED_INT;if(t===or)return i.FLOAT;if(t===Li)return i.HALF_FLOAT;if(t===Hm)return i.ALPHA;if(t===Vm)return i.RGB;if(t===lr)return i.RGBA;if(t===us)return i.DEPTH_COMPONENT;if(t===wr)return i.DEPTH_STENCIL;if(t===jm)return i.RED;if(t===Sh)return i.RED_INTEGER;if(t===ta)return i.RG;if(t===Eh)return i.RG_INTEGER;if(t===Th)return i.RGBA_INTEGER;if(t===bc||t===xc||t===yc||t===Mc)if(a===Et){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===xc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===wh||t===Ah||t===Rh||t===Ch){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ph||t===Lh||t===Ih||t===Dh||t===Nh||t===Sc||t===Oh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Ph||t===Lh)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Ih)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===Dh)return r.COMPRESSED_R11_EAC;if(t===Nh)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Sc)return r.COMPRESSED_RG11_EAC;if(t===Oh)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===Fh||t===Uh||t===Bh||t===zh||t===kh||t===Gh||t===Hh||t===Vh||t===jh||t===Wh||t===qh||t===Xh||t===Kh||t===Yh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Fh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Uh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Bh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===zh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===kh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Gh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Hh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Vh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===jh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Wh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===qh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Xh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Kh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Yh)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Jh||t===$h||t===Zh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Jh)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===$h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Qh||t===ed||t===Ec||t===td){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Qh)return r.COMPRESSED_RED_RGTC1_EXT;if(t===ed)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===td)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ea?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var uS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hS=`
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

}`,Id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:uS,fragmentShader:hS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends ci{constructor(e,t){super();let n=this,r=null,a=1,s=null,l="local-floor",o=1,c=null,u=null,h=null,f=null,d=null,p=null,b=typeof XRWebGLBinding<"u",g=new Id,m={},_=t.getContextAttributes(),v=null,x=null,y=[],M=[],S=new oe,R=null,L=null,A=new qt;A.viewport=new vt;let z=new qt;z.viewport=new vt;let D=[A,z],I=new dc,k=null,V=null;function X(Y){let j=M.indexOf(Y.inputSource);if(j===-1)return;let J=y[j];J!==void 0&&(J.update(Y.inputSource,Y.frame,c||s),J.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",q);for(let Y=0;Y<y.length;Y++){let j=M[Y];j!==null&&(M[Y]=null,y[Y].disconnect(j))}k=null,V=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(v),d=null,f=null,h=null,r=null,x=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}function q(Y){for(let j=0;j<Y.removed.length;j++){let J=Y.removed[j],re=M.indexOf(J);re>=0&&(M[re]=null,y[re].disconnect(J))}for(let j=0;j<Y.added.length;j++){let J=Y.added[j],re=M.indexOf(J);if(re===-1){for(let ue=0;ue<y.length;ue++){if(ue>=M.length){M.push(J),re=ue;break}if(M[ue]===null){M[ue]=J,re=ue;break}}if(re===-1)break}let me=y[re];me&&me.connect(J)}}function ie(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=y[Y];return j===void 0&&(j=new ka,y[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=y[Y];return j===void 0&&(j=new ka,y[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=y[Y];return j===void 0&&(j=new ka,y[Y]=j),j.getHandSpace()},this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",U),r.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,J=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=_.stencil?wr:us,J=_.stencil?ea:Tr);let me={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:a};h=this.getBinding(),f=h.createProjectionLayer(me),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Bn(f.textureWidth,f.textureHeight,{format:lr,type:di,depthTexture:new er(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Bn(d.framebufferWidth,d.framebufferHeight,{format:lr,type:di,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,s=await r.requestReferenceSpace(l),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(Y){if(r===null)return;let j=Y.near,J=Y.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(J=g.depthFar)),I.near=z.near=A.near=j,I.far=z.far=A.far=J,k===I.near&&V===I.far||(r.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,V=I.far),I.layers.mask=6|Y.layers.mask,A.layers.mask=-5&I.layers.mask,z.layers.mask=-3&I.layers.mask;let re=Y.parent,me=I.cameras;ie(I,re);for(let ue=0;ue<me.length;ue++)ie(me[ue],re);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),(function(ue,ge,we){we===null?ue.matrix.copy(ge.matrixWorld):(ue.matrix.copy(we.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(ge.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(ge.projectionMatrix),ue.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=2*Vr*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)})(Y,I,re)},this.getCamera=function(){return I},this.getFoveation=function(){if(f!==null||d!==null)return o},this.setFoveation=function(Y){o=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Y){return m[Y]};let le=null,_e=new Pg;_e.setAnimationLoop(function(Y,j){if(u=j.getViewerPose(c||s),p=j,u!==null){let J=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let re=!1;J.length!==I.cameras.length&&(I.cameras.length=0,re=!0);for(let ue=0;ue<J.length;ue++){let ge=J[ue],we=null;if(d!==null)we=d.getViewport(ge);else{let Q=h.getViewSubImage(f,ge);we=Q.viewport,ue===0&&(e.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(x))}let xe=D[ue];xe===void 0&&(xe=new qt,xe.layers.enable(ue),xe.viewport=new vt,D[ue]=xe),xe.matrix.fromArray(ge.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ge.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(we.x,we.y,we.width,we.height),ue===0&&(I.matrix.copy(xe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),re===!0&&I.cameras.push(xe)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let ue=h.getDepthInformation(J[0]);ue&&ue.isValid&&ue.texture&&g.init(ue,r.renderState)}if(me&&me.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let ue=0;ue<J.length;ue++){let ge=J[ue].camera;if(ge){let we=m[ge];we||(we=new co,m[ge]=we);let xe=h.getCameraImage(ge);we.sourceTexture=xe}}}}for(let J=0;J<y.length;J++){let re=M[J],me=y[J];re!==null&&me!==void 0&&me.update(re,j,c||s)}le&&le(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}),this.setAnimationLoop=function(Y){le=Y},this.dispose=function(){}}},dS=new Be,Bg=new We;function pS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===en&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===en&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),l=s.envMap,o=s.envMapRotation;l&&(r.envMap.value=l,r.envMapRotation.value.setFromMatrix4(dS.makeRotationFromEuler(o)).transpose(),l.isCubeTexture&&l.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Bg),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,gd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,o){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===en&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,o)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,f){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*f,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function fS(i,e,t,n){let r={},a={};function s(h,f,d,p){if((function(b,g,m,_){let v=b.value,x=g+"_"+m;if(Array.isArray(v)){_[x]===void 0&&(_[x]=[]);let y=_[x],M=!1;for(let S=0;S<v.length;S++)o(v[S],y,S)===!0&&(M=!0);return M}return o(v,_,x)})(h,f,d,p)===!0){let b=h.__offset,g=h.value;if(Array.isArray(g)){let m=0;for(let _=0;_<g.length;_++){let v=g[_],x=c(v,!0);l(v,h.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else l(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,h.__data)}}function l(h,f,d){typeof h=="number"||typeof h=="boolean"?f[d]=h:h.isMatrix3?(f[d]=h.elements[0],f[d+1]=h.elements[1],f[d+2]=h.elements[2],f[d+3]=0,f[d+4]=h.elements[3],f[d+5]=h.elements[4],f[d+6]=h.elements[5],f[d+7]=0,f[d+8]=h.elements[6],f[d+9]=h.elements[7],f[d+10]=h.elements[8],f[d+11]=0):ArrayBuffer.isView(h)?f.set(h.subarray(0,f.length-d),d):h.toArray(f,d)}function o(h,f,d){if(f[d]===void 0)return typeof h=="number"||typeof h=="boolean"?f[d]=h:ArrayBuffer.isView(h)?f[d]=h.slice():f[d]=h.clone(),!0;{let p=f[d];if(typeof h=="number"||typeof h=="boolean"){if(p!==h)return f[d]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(p.equals(h)===!1)return p.copy(h),!0}}return!1}function c(h,f){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=16,d.storage=48):h.isMatrix4?(d.boundary=16,d.storage=64):h.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(d.boundary=16,d.storage=h.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",h),f===!0&&(d.boundary=16,d.storage=16*Math.ceil(d.storage/16)),d}function u(h){let f=h.target;f.removeEventListener("dispose",u),i.deleteBuffer(r[f.id]),delete r[f.id],delete a[f.id]}return{bind:function(h,f){let d=f.program;n.uniformBlockBinding(h,d,r[h.id])},update:function(h,f){let d=r[h.id];d===void 0&&((function(g){let m=g.uniforms,_=0,v=16;for(let y=0,M=m.length;y<M;y++){let S=Array.isArray(m[y])?m[y]:[m[y]];for(let R=0,L=S.length;R<L;R++){let A=S[R],z=Array.isArray(A.value)?A.value:[A.value],D=Array.isArray(m[y])||Array.isArray(A.value),I=_;for(let V=0,X=z.length;V<X;V++){let U=c(z[V],D),q=_%v,ie=q%U.boundary,le=q+ie;_+=ie,le!==0&&v-le<U.storage&&(_+=v-le),V===0&&(I=_),_+=U.storage}let k=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new k((_-I)/Float32Array.BYTES_PER_ELEMENT),A.__offset=I}}let x=_%v;x>0&&(_+=v-x),g.__size=_,g.__cache={}})(h),d=(function(g){let m=i.createBuffer(),_=g.__size,v=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,_,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(h),r[h.id]=d,h.addEventListener("dispose",u));let p=f.program;n.updateUBOMapping(h,p);let b=e.render.frame;a[h.id]!==b&&((function(g){let m=r[g.id],_=g.uniforms,v=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,y=_.length;x<y;x++){let M=_[x];if(Array.isArray(M))for(let S=0,R=M.length;S<R;S++)s(M[S],x,S,v);else s(M,x,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=b)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}Bg.set(-1,0,0,0,1,0,0,0,1);var mS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function gS(){return Ii===null&&(Ii=new Va(mS,16,16,ta,Li),Ii.name="DFG_LUT",Ii.minFilter=vn,Ii.magFilter=vn,Ii.wrapS=ls,Ii.wrapT=ls,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Pc=class{constructor(e={}){let{canvas:t=$m(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=di}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let b=d,g=new Set([Th,Eh,Sh]),m=new Set([di,Tr,Lo,ea,yh,Mh]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,M=null,S=[],R=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,z=!1,D=null,I=null,k=null,V=null;this._outputColorSpace=Ln;let X=0,U=0,q=null,ie=-1,le=null,_e=new vt,Y=new vt,j=null,J=new Ie(0),re=0,me=t.width,ue=t.height,ge=1,we=null,xe=null,Q=new vt(0,0,me,ue),he=new vt(0,0,me,ue),N=!1,$=new Qi,T=new ro,E=!1,O=!1,W=new Be,B=new C,K=new vt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function ae(){return q===null?ge:1}let ve,Se,ce,Je,Te,Re,ht,Ue,ye,ke,Qe,Lt,gt,Rt,Ct,Pe,it,ee,Me,Ze,yt,jt,Wt,G=n;function qn(P,H){return t.getContext(P,H)}try{let P={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Or,!1),t.addEventListener("webglcontextrestored",dr,!1),t.addEventListener("webglcontextcreationerror",_t,!1),G===null){let H="webgl2";if(G=qn(H,P),G===null)throw qn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ma()}catch(P){throw t.removeEventListener("webglcontextlost",Or,!1),t.removeEventListener("webglcontextrestored",dr,!1),t.removeEventListener("webglcontextcreationerror",_t,!1),je("WebGLRenderer: "+P.message),P}function ma(){ve=new R1(G),ve.init(),yt=new cS(G,ve),Se=new x1(G,ve,e,yt),ce=new oS(G,ve),Se.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),I=G.createFramebuffer(),k=G.createFramebuffer(),V=G.createFramebuffer(),Je=new L1(G),Te=new XM,Re=new lS(G,ve,ce,Te,Se,yt,Je),ht=new A1(A),Ue=new Fb(G),jt=new v1(G,Ue),ye=new C1(G,Ue,Je,jt),ke=new D1(G,ye,Ue,jt,Je),ee=new I1(G,Se,Re),Ct=new y1(Te),Qe=new qM(A,ht,ve,Se,jt,Ct),Lt=new pS(A,Te),gt=new YM,Rt=new tS(ve),it=new _1(A,ht,ce,ke,p,o),Pe=new sS(A,ke,Se),Wt=new fS(G,Je,Se,ce),Me=new b1(G,ve,Je),Ze=new P1(G,ve,Je),Je.programs=Qe.programs,A.capabilities=Se,A.extensions=ve,A.properties=Te,A.renderLists=gt,A.shadowMap=Pe,A.state=ce,A.info=Je}b!==di&&(L=new O1(b,t.width,t.height,l,r,a));let Ut=new Dd(A,G);function Or(P){P.preventDefault(),Js("WebGLRenderer: Context Lost."),z=!0}function dr(){Js("WebGLRenderer: Context Restored."),z=!1;let P=Je.autoReset,H=Pe.enabled,Z=Pe.autoUpdate,se=Pe.needsUpdate,te=Pe.type;ma(),Je.autoReset=P,Pe.enabled=H,Pe.autoUpdate=Z,Pe.needsUpdate=se,Pe.type=te}function _t(P){je("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ni(P){let H=P.target;H.removeEventListener("dispose",ni),(function(Z){(function(se){let te=Te.get(se).programs;te!==void 0&&(te.forEach(function(be){Qe.releaseProgram(be)}),se.isShaderMaterial&&Qe.releaseShaderCache(se))})(Z),Te.remove(Z)})(H)}function _i(P,H,Z,se){D!==null&&P.isNodeMaterial&&D.setObject(se,P),E===!0&&Ct.setState(P,Z,!1),P.transparent===!0&&P.side===tn&&P.forceSinglePass===!1?(P.side=en,P.needsUpdate=!0,Rs(P,H,se),P.side=Ri,P.needsUpdate=!0,Rs(P,H,se),P.side=tn):Rs(P,H,se)}this.xr=Ut,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(P){P!==void 0&&(ge=P,this.setSize(me,ue,!1))},this.getSize=function(P){return P.set(me,ue)},this.setSize=function(P,H,Z=!0){Ut.isPresenting?Oe("WebGLRenderer: Can't change size while VR device is presenting."):(me=P,ue=H,t.width=Math.floor(P*ge),t.height=Math.floor(H*ge),Z===!0&&(t.style.width=P+"px",t.style.height=H+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,P,H))},this.getDrawingBufferSize=function(P){return P.set(me*ge,ue*ge).floor()},this.setDrawingBufferSize=function(P,H,Z){me=P,ue=H,ge=Z,t.width=Math.floor(P*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(b!==di){if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])}else je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(P){return P.copy(_e)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,H,Z,se){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,H,Z,se),ce.viewport(_e.copy(Q).multiplyScalar(ae()).round())},this.getScissor=function(P){return P.copy(he)},this.setScissor=function(P,H,Z,se){P.isVector4?he.set(P.x,P.y,P.z,P.w):he.set(P,H,Z,se),ce.scissor(Y.copy(he).multiplyScalar(ae()).round())},this.getScissorTest=function(){return N},this.setScissorTest=function(P){ce.setScissorTest(N=P)},this.setOpaqueSort=function(P){we=P},this.setTransparentSort=function(P){xe=P},this.getClearColor=function(P){return P.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,Z=!0){let se=0;if(P){let te=!1;if(q!==null){let be=q.texture.format;te=g.has(be)}if(te){let be=q.texture.type,Ae=m.has(be),Ce=it.getClearColor(),Le=it.getClearAlpha(),Ge=Ce.r,ct=Ce.g,dt=Ce.b;Ae?(_[0]=Ge,_[1]=ct,_[2]=dt,_[3]=Le,G.clearBufferuiv(G.COLOR,0,_)):(v[0]=Ge,v[1]=ct,v[2]=dt,v[3]=Le,G.clearBufferiv(G.COLOR,0,v))}else se|=G.COLOR_BUFFER_BIT}H&&(se|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),D=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Or,!1),t.removeEventListener("webglcontextrestored",dr,!1),t.removeEventListener("webglcontextcreationerror",_t,!1),it.dispose(),gt.dispose(),Rt.dispose(),Re.dispose(),Te.dispose(),ht.dispose(),ke.dispose(),ye.dispose(),jt.dispose(),Wt.dispose(),Qe.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",el),Ut.removeEventListener("sessionend",nf),Fr.stop()},this.renderBufferDirect=function(P,H,Z,se,te,be){H===null&&(H=ne);let Ae=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ce=(function(lt,It,dn,Ye,$e){It.isScene!==!0&&(It=ne),Re.resetTextureUnits();let ii=It.fog,uu=Ye.isMeshStandardMaterial||Ye.isMeshLambertMaterial||Ye.isMeshPhongMaterial?It.environment:null,Cs=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:rt.workingColorSpace,Ps=Ye.isMeshStandardMaterial||Ye.isMeshLambertMaterial&&!Ye.envMap||Ye.isMeshPhongMaterial&&!Ye.envMap,vi=ht.get(Ye.envMap||uu,Ps),ga=Ye.vertexColors===!0&&!!dn.attributes.color&&dn.attributes.color.itemSize===4,Gi=!!dn.attributes.tangent&&(!!Ye.normalMap||Ye.anisotropy>0),hu=!!dn.morphAttributes.position,_a=!!dn.morphAttributes.normal,tv=!!dn.morphAttributes.color,du=Pi;Ye.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(du=A.toneMapping));let hf=dn.morphAttributes.position||dn.morphAttributes.normal||dn.morphAttributes.color,nv=hf!==void 0?hf.length:0,tt=Te.get(Ye),Hi=M.state.lights;if(E===!0&&(O===!0||lt!==le)){let wt=lt===le&&Ye.id===ie;Ct.setState(Ye,lt,wt)}let ri=!1,pu=!1;Ye.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Hi.state.version||$e.isBatchedMesh&&tt.batching===!1?ri=!0:$e.isBatchedMesh||tt.batching!==!0?$e.isBatchedMesh&&tt.batchingColor===!0&&$e._colorsTexture===null||$e.isBatchedMesh&&tt.batchingColor===!1&&$e._colorsTexture!==null||$e.isInstancedMesh&&tt.instancing===!1?ri=!0:$e.isInstancedMesh||tt.instancing!==!0?$e.isSkinnedMesh&&tt.skinning===!1?ri=!0:$e.isSkinnedMesh||tt.skinning!==!0?$e.isInstancedMesh&&tt.instancingColor===!0&&$e.instanceColor===null||$e.isInstancedMesh&&tt.instancingColor===!1&&$e.instanceColor!==null||$e.isInstancedMesh&&tt.instancingMorph===!0&&$e.morphTexture===null||$e.isInstancedMesh&&tt.instancingMorph===!1&&$e.morphTexture!==null||tt.envMap!==vi||Ye.fog===!0&&tt.fog!==ii?ri=!0:tt.numClippingPlanes===void 0||tt.numClippingPlanes===Ct.numPlanes&&tt.numIntersection===Ct.numIntersection?tt.vertexAlphas!==ga||tt.vertexTangents!==Gi||tt.morphTargets!==hu||tt.morphNormals!==_a||tt.morphColors!==tv||tt.morphTargetsCount!==nv||tt.numLightProbeGrids!==of(M.state.lightProbeGridArray)?ri=!0:tt.outputColorSpace===Cs&&tt.toneMapping===du||(pu=!0):ri=!0:ri=!0:ri=!0:ri=!0:(ri=!0,tt.__version=Ye.version);let pr=tt.currentProgram;ri!==!0&&pu!==!0||(pr=pu===!0?(function(wt,Yn,ai,Is,pf){let Ur=Te.get(wt),ff=Ur.currentProgram.id+","+Is+","+pf,Ds=Ur.programVariants.get(ff);return Ds===void 0?(Ds=Rs(wt,Yn,ai),Ur.programVariants.set(ff,Ds)):(Ur.currentProgram=Ds,Ur.uniformsList=null,Ur.outputColorSpace=Is,Ur.toneMapping=pf),Ds})(Ye,It,$e,Cs,du):Rs(Ye,It,$e),D&&Ye.isNodeMaterial&&D.onUpdateProgram(Ye,pr,tt));let df=!1,Ls=!1,fu=!1,Dt=pr.getUniforms(),Xn=tt.uniforms;if(ce.useProgram(pr.program)&&(df=!0,Ls=!0,fu=!0),Ye.id!==ie&&(ie=Ye.id,Ls=!0),df||le!==lt){ce.buffers.depth.getReversed()&&lt.reversedDepth!==!0&&(lt._reversedDepth=!0,lt.updateProjectionMatrix()),Dt.setValue(G,"projectionMatrix",lt.projectionMatrix),Dt.setValue(G,"viewMatrix",lt.matrixWorldInverse);let wt=Dt.map.cameraPosition;wt!==void 0&&wt.setValue(G,B.setFromMatrixPosition(lt.matrixWorld)),Se.logarithmicDepthBuffer&&Dt.setValue(G,"logDepthBufFC",2/(Math.log(lt.far+1)/Math.LN2)),(Ye.isMeshPhongMaterial||Ye.isMeshToonMaterial||Ye.isMeshLambertMaterial||Ye.isMeshBasicMaterial||Ye.isMeshStandardMaterial||Ye.isShaderMaterial)&&Dt.setValue(G,"isOrthographic",lt.isOrthographicCamera===!0),le!==lt&&(le=lt,Ls=!0,fu=!0)}if(tt.needsLights&&(Hi.state.sunShadowMap.length>0&&Dt.setValue(G,"sunShadowMap",Hi.state.sunShadowMap,Re),Hi.state.directionalShadowMap.length>0&&Dt.setValue(G,"directionalShadowMap",Hi.state.directionalShadowMap,Re),Hi.state.spotShadowMap.length>0&&Dt.setValue(G,"spotShadowMap",Hi.state.spotShadowMap,Re),Hi.state.pointShadowMap.length>0&&Dt.setValue(G,"pointShadowMap",Hi.state.pointShadowMap,Re)),$e.isSkinnedMesh){Dt.setOptional(G,$e,"bindMatrix"),Dt.setOptional(G,$e,"bindMatrixInverse");let wt=$e.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),Dt.setValue(G,"boneTexture",wt.boneTexture,Re))}$e.isBatchedMesh&&(Dt.setOptional(G,$e,"batchingTexture"),Dt.setValue(G,"batchingTexture",$e._matricesTexture,Re),Dt.setOptional(G,$e,"batchingIdTexture"),Dt.setValue(G,"batchingIdTexture",$e._indirectTexture,Re),Dt.setOptional(G,$e,"batchingColorTexture"),$e._colorsTexture!==null&&Dt.setValue(G,"batchingColorTexture",$e._colorsTexture,Re));let mu=dn.morphAttributes;if(mu.position===void 0&&mu.normal===void 0&&mu.color===void 0||ee.update($e,dn,pr),(Ls||tt.receiveShadow!==$e.receiveShadow)&&(tt.receiveShadow=$e.receiveShadow,Dt.setValue(G,"receiveShadow",$e.receiveShadow)),(Ye.isMeshStandardMaterial||Ye.isMeshLambertMaterial||Ye.isMeshPhongMaterial)&&Ye.envMap===null&&It.environment!==null&&(Xn.envMapIntensity.value=It.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=gS()),Ls){if(Dt.setValue(G,"toneMappingExposure",A.toneMappingExposure),tt.needsLights&&(On=fu,(Kn=Xn).ambientLightColor.needsUpdate=On,Kn.lightProbe.needsUpdate=On,Kn.sunLights.needsUpdate=On,Kn.sunLightShadows.needsUpdate=On,Kn.directionalLights.needsUpdate=On,Kn.directionalLightShadows.needsUpdate=On,Kn.pointLights.needsUpdate=On,Kn.pointLightShadows.needsUpdate=On,Kn.spotLights.needsUpdate=On,Kn.spotLightShadows.needsUpdate=On,Kn.rectAreaLights.needsUpdate=On,Kn.hemisphereLights.needsUpdate=On),ii&&Ye.fog===!0&&Lt.refreshFogUniforms(Xn,ii),Lt.refreshMaterialUniforms(Xn,Ye,ge,ue,M.state.transmissionRenderTarget[lt.id]),tt.needsLights&&tt.numLightProbeGrids>0){let wt=x,Yn=0;for(let ai of M.state.lightProbeGridArray)ai.texture!==null&&(wt.textures[Yn]=ai.texture,wt.min[Yn]=ai.boundingBox.min,wt.max[Yn]=ai.boundingBox.max,wt.resolution[Yn]=ai.resolution,Yn++);for(let ai in wt)wt[ai].length=Yn;Xn.probesSH.value=wt.textures,Xn.probesMin.value=wt.min,Xn.probesMax.value=wt.max,Xn.probesResolution.value=wt.resolution}ds.upload(G,lf(tt),Xn,Re)}var Kn,On;if(Ye.isShaderMaterial&&Ye.uniformsNeedUpdate===!0&&(ds.upload(G,lf(tt),Xn,Re),Ye.uniformsNeedUpdate=!1),Ye.isSpriteMaterial&&Dt.setValue(G,"center",$e.center),Dt.setValue(G,"modelViewMatrix",$e.modelViewMatrix),Dt.setValue(G,"normalMatrix",$e.normalMatrix),Dt.setValue(G,"modelMatrix",$e.matrixWorld),Ye.uniformsGroups!==void 0){let wt=Ye.uniformsGroups;for(let Yn=0,ai=wt.length;Yn<ai;Yn++){let Is=wt[Yn];Wt.update(Is,pr),Wt.bind(Is,pr)}}return pr})(P,H,Z,se,te);ce.setMaterial(se,Ae);let Le=Z.index,Ge=1;if(se.wireframe===!0){if(Le=ye.getWireframeAttribute(Z),Le===void 0)return;Ge=2}let ct=Z.drawRange,dt=Z.attributes.position,De=ct.start*Ge,ot=(ct.start+ct.count)*Ge;be!==null&&(De=Math.max(De,be.start*Ge),ot=Math.min(ot,(be.start+be.count)*Ge)),Le!==null?(De=Math.max(De,0),ot=Math.min(ot,Le.count)):dt!=null&&(De=Math.max(De,0),ot=Math.min(ot,dt.count));let cn=ot-De;if(cn<0||cn===1/0)return;let Bt;jt.setup(te,se,Ce,Z,Le);let zt=Me;if(Le!==null&&(Bt=Ue.get(Le),zt=Ze,zt.setIndex(Bt)),te.isMesh)se.wireframe===!0?(ce.setLineWidth(se.wireframeLinewidth*ae()),zt.setMode(G.LINES)):zt.setMode(G.TRIANGLES);else if(te.isLine){let lt=se.linewidth;lt===void 0&&(lt=1),ce.setLineWidth(lt*ae()),te.isLineSegments?zt.setMode(G.LINES):te.isLineLoop?zt.setMode(G.LINE_LOOP):zt.setMode(G.LINE_STRIP)}else te.isPoints?zt.setMode(G.POINTS):te.isSprite&&zt.setMode(G.TRIANGLES);if(te.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))zt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let lt=te._multiDrawStarts,It=te._multiDrawCounts,dn=te._multiDrawCount,Ye=Le?Ue.get(Le).bytesPerElement:1,$e=Te.get(se).currentProgram.getUniforms();for(let ii=0;ii<dn;ii++)$e.setValue(G,"_gl_DrawID",ii),zt.render(lt[ii]/Ye,It[ii])}else if(te.isInstancedMesh)zt.renderInstances(De,cn,te.count);else if(Z.isInstancedBufferGeometry){let lt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,It=Math.min(Z.instanceCount,lt);zt.renderInstances(De,cn,It)}else zt.render(De,cn)},this.compile=function(P,H,Z=null){Z===null&&(Z=P),D!==null&&D.renderStart(P,H,Z),M=Rt.get(Z),M.init(H),R.push(M),Z.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),P!==Z&&P.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),O=this.localClippingEnabled,E=Ct.init(this.clippingPlanes,O),E===!0&&Ct.setGlobalState(this.clippingPlanes,H),D!==null&&Pe.render(M.state.shadowsArray,Z,H);let se=new Set;return P.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let be=te.material;if(be)if(Array.isArray(be))for(let Ae=0;Ae<be.length;Ae++){let Ce=be[Ae];_i(Ce,Z,H,te),se.add(Ce)}else _i(be,Z,H,te),se.add(be)}),M=R.pop(),D!==null&&D.renderEnd(),se},this.compileAsync=function(P,H,Z=null){let se=this.compile(P,H,Z);return new Promise(te=>{function be(){se.forEach(function(Ae){let Ce=Te.get(Ae).currentProgram;(Ce===void 0||Ce.isReady())&&se.delete(Ae)}),se.size!==0?setTimeout(be,10):te(P)}ve.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ki=null;function el(){Fr.stop()}function nf(){Fr.start()}let Fr=new Pg;function cu(P,H,Z,se){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){let be=H.isArrayCamera?T:$;if(!P.frustumCulled||P.intersectsFrustum(be)){se&&K.setFromMatrixPosition(P.matrixWorld).applyMatrix4(W);let Ae=ke.update(P),Ce=P.material;Ce.visible&&y.push(P,Ae,Ce,Z,K.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let be=H.isArrayCamera?T:$;if(!P.frustumCulled||P.intersectsFrustum(be)){let Ae=ke.update(P),Ce=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),K.copy(P.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),K.copy(Ae.boundingSphere.center)),K.applyMatrix4(P.matrixWorld).applyMatrix4(W)),Array.isArray(Ce)){let Le=Ae.groups;for(let Ge=0,ct=Le.length;Ge<ct;Ge++){let dt=Le[Ge],De=Ce[dt.materialIndex];De&&De.visible&&y.push(P,Ae,De,Z,K.z,dt,H)}}else Ce.visible&&y.push(P,Ae,Ce,Z,K.z,null,H)}}}let te=P.children;for(let be=0,Ae=te.length;be<Ae;be++)cu(te[be],H,Z,se)}function rf(P,H,Z,se){let{opaque:te,transmissive:be,transparent:Ae}=P;M.setupLightsView(Z),E===!0&&Ct.setGlobalState(A.clippingPlanes,Z),se&&ce.viewport(_e.copy(se)),te.length>0&&tl(te,H,Z),be.length>0&&tl(be,H,Z),Ae.length>0&&tl(Ae,H,Z),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function af(P,H,Z,se){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[se.id]===void 0){let dt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[se.id]=new Bn(1,1,{generateMipmaps:!0,type:dt?Li:di,minFilter:hi,samples:Math.max(4,Se.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let te=M.state.transmissionRenderTarget[se.id],be=se.viewport||_e;te.setSize(be.z*A.transmissionResolutionScale,be.w*A.transmissionResolutionScale);let Ae=A.getRenderTarget(),Ce=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(te),A.getClearColor(J),re=A.getClearAlpha(),re<1&&A.setClearColor(16777215,.5),A.clear(),F&&it.render(Z);let Ge=A.toneMapping;A.toneMapping=Pi;let ct=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),M.setupLightsView(se),E===!0&&Ct.setGlobalState(A.clippingPlanes,se),tl(P,Z,se),Re.updateMultisampleRenderTarget(te),Re.updateRenderTargetMipmap(te),ve.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let De=0,ot=H.length;De<ot;De++){let cn=H[De],{object:Bt,geometry:zt,material:lt,group:It}=cn;if(lt.side===tn&&Bt.layers.test(se.layers)){let dn=lt.side;lt.side=en,lt.needsUpdate=!0,sf(Bt,Z,se,zt,lt,It),lt.side=dn,lt.needsUpdate=!0,dt=!0}}dt===!0&&(Re.updateMultisampleRenderTarget(te),Re.updateRenderTargetMipmap(te))}A.setRenderTarget(Ae,Ce,Le),A.setClearColor(J,re),ct!==void 0&&(se.viewport=ct),A.toneMapping=Ge}function tl(P,H,Z){let se=H.isScene===!0?H.overrideMaterial:null;for(let te=0,be=P.length;te<be;te++){let Ae=P[te],{object:Ce,geometry:Le,group:Ge}=Ae,ct=Ae.material;ct.allowOverride===!0&&se!==null&&(ct=se),Ce.layers.test(Z.layers)&&sf(Ce,H,Z,Le,ct,Ge)}}function sf(P,H,Z,se,te,be){D!==null&&te.isNodeMaterial&&D.setObject(P,te),P.onBeforeRender(A,H,Z,se,te,be),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),te.onBeforeRender(A,H,Z,se,P,be),te.transparent===!0&&te.side===tn&&te.forceSinglePass===!1?(te.side=en,te.needsUpdate=!0,A.renderBufferDirect(Z,H,se,te,P,be),te.side=Ri,te.needsUpdate=!0,A.renderBufferDirect(Z,H,se,te,P,be),te.side=tn):A.renderBufferDirect(Z,H,se,te,P,be),P.onAfterRender(A,H,Z,se,te,be)}function of(P){let H=0;for(let Z of P)Z.texture!==null&&H++;return H}function Rs(P,H,Z){H.isScene!==!0&&(H=ne);let se=Te.get(P),te=M.state.lights,be=M.state.shadowsArray,Ae=te.state.version,Ce=Qe.getParameters(P,te.state,be,H,Z,M.state.lightProbeGridArray),Le=Qe.getProgramCacheKey(Ce),Ge=se.programs;se.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,se.fog=H.fog;let ct=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;se.envMap=ht.get(P.envMap||se.environment,ct),se.envMapRotation=se.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Ge===void 0&&(P.addEventListener("dispose",ni),Ge=new Map,se.programs=Ge,se.programVariants=new Map);let dt=Ge.get(Le);if(dt!==void 0){if(se.currentProgram===dt&&se.lightsStateVersion===Ae)return cf(P,Ce),dt}else Ce.uniforms=Qe.getUniforms(P),D!==null&&P.isNodeMaterial&&D.build(P,Z,Ce),P.onBeforeCompile(Ce,A),dt=Qe.acquireProgram(Ce,Le),Ge.set(Le,dt),se.uniforms=Ce.uniforms;let De=se.uniforms;return(P.isShaderMaterial||P.isRawShaderMaterial)&&P.clipping!==!0||(De.clippingPlanes=Ct.uniform),cf(P,Ce),se.needsLights=(function(ot){return ot.isMeshLambertMaterial||ot.isMeshToonMaterial||ot.isMeshPhongMaterial||ot.isMeshStandardMaterial||ot.isShadowMaterial||ot.isShaderMaterial&&ot.lights===!0})(P),se.lightsStateVersion=Ae,se.needsLights&&(De.ambientLightColor.value=te.state.ambient,De.lightProbe.value=te.state.probe,De.sunLights.value=te.state.sun,De.sunLightShadows.value=te.state.sunShadow,De.directionalLights.value=te.state.directional,De.directionalLightShadows.value=te.state.directionalShadow,De.spotLights.value=te.state.spot,De.spotLightShadows.value=te.state.spotShadow,De.rectAreaLights.value=te.state.rectArea,De.ltc_1.value=te.state.rectAreaLTC1,De.ltc_2.value=te.state.rectAreaLTC2,De.pointLights.value=te.state.point,De.pointLightShadows.value=te.state.pointShadow,De.hemisphereLights.value=te.state.hemi,De.sunShadowMatrix.value=te.state.sunShadowMatrix,De.sunShadowCascade.value=te.state.sunShadowCascade,De.directionalShadowMatrix.value=te.state.directionalShadowMatrix,De.spotLightMatrix.value=te.state.spotLightMatrix,De.spotLightMap.value=te.state.spotLightMap,De.pointShadowMatrix.value=te.state.pointShadowMatrix),se.numLightProbeGrids=of(M.state.lightProbeGridArray),se.currentProgram=dt,se.uniformsList=null,dt}function lf(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=ds.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function cf(P,H){let Z=Te.get(P);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function uf(P){let H=Te.get(P);return H.__readFormat===P.format&&H.__readType===P.type||(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=Se.textureFormatReadable(P.format),H.__typeReadable=Se.textureTypeReadable(P.type)),H}Fr.setAnimationLoop(function(P){ki&&ki(P)}),typeof self<"u"&&Fr.setContext(self),this.setAnimationLoop=function(P){ki=P,Ut.setAnimationLoop(P),P===null?Fr.stop():Fr.start()},Ut.addEventListener("sessionstart",el),Ut.addEventListener("sessionend",nf),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0)return void je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(z===!0)return;D!==null&&D.renderStart(P,H);let Z=Ut.enabled===!0&&Ut.isPresenting===!0,se=L!==null&&(q===null||Z)&&L.begin(A,q);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ut.enabled!==!0||Ut.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(H),H=Ut.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,H,q),M=Rt.get(P,R.length),M.init(H),M.state.textureUnits=Re.getTextureUnits(),R.push(M),W.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?T.setFromArrayCamera(H):$.setFromProjectionMatrix(W,ud,H.reversedDepth),O=this.localClippingEnabled,E=Ct.init(this.clippingPlanes,O),y=gt.get(P,S.length),y.init(),S.push(y),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let be=A.xr.getDepthSensingMesh();be!==null&&cu(be,H,-1/0,A.sortObjects)}cu(P,H,0,A.sortObjects),y.finish(),D!==null&&D.updateLights(M.state.lightsArray),A.sortObjects===!0&&y.sort(we,xe),F=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,F&&it.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),E===!0&&Ct.beginShadows();let te=M.state.shadowsArray;if(Pe.render(te,P,H),E===!0&&Ct.endShadows(),(se&&L.hasRenderPass())===!1){let be=y.opaque,Ae=y.transmissive;if(M.setupLights(),H.isArrayCamera){let Ce=H.cameras;if(Ae.length>0)for(let Le=0,Ge=Ce.length;Le<Ge;Le++)af(be,Ae,P,Ce[Le]);F&&it.render(P);for(let Le=0,Ge=Ce.length;Le<Ge;Le++){let ct=Ce[Le];rf(y,P,ct,ct.viewport)}}else Ae.length>0&&af(be,Ae,P,H),F&&it.render(P),rf(y,P,H)}q!==null&&U===0&&(Re.updateMultisampleRenderTarget(q),Re.updateRenderTargetMipmap(q)),se&&L.end(A),P.isScene===!0&&P.onAfterRender(A,P,H),jt.resetDefaultState(),ie=-1,le=null,R.pop(),R.length>0?(M=R[R.length-1],Re.setTextureUnits(M.state.textureUnits),E===!0&&Ct.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,S.pop(),y=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(P,H,Z){let se=Te.get(P);se.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Te.get(P.texture).__webglTexture=H,Te.get(P.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:Z,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let Z=Te.get(P);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,Z=0){q=P,X=H,U=Z;let se=null,te=!1,be=!1;if(P){let Ae=Te.get(P);if(Ae.__useDefaultFramebuffer!==void 0)return ce.bindFramebuffer(G.FRAMEBUFFER,Ae.__webglFramebuffer),_e.copy(P.viewport),Y.copy(P.scissor),j=P.scissorTest,ce.viewport(_e),ce.scissor(Y),ce.setScissorTest(j),void(ie=-1);if(Ae.__webglFramebuffer===void 0)Re.setupRenderTarget(P);else if(Ae.__hasExternalTextures)Re.rebindTextures(P,Te.get(P.texture).__webglTexture,Te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ge=P.depthTexture;if(Ae.__boundDepthTexture!==Ge){if(Ge!==null&&Te.has(Ge)&&(P.width!==Ge.image.width||P.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(P)}}let Ce=P.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);let Le=Te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(se=Array.isArray(Le[H])?Le[H][Z]:Le[H],te=!0):se=P.samples>0&&Re.useMultisampledRTT(P)===!1?Te.get(P).__webglMultisampledFramebuffer:Array.isArray(Le)?Le[Z]:Le,_e.copy(P.viewport),Y.copy(P.scissor),j=P.scissorTest}else _e.copy(Q).multiplyScalar(ge).floor(),Y.copy(he).multiplyScalar(ge).floor(),j=N;if(Z!==0&&(se=I),ce.bindFramebuffer(G.FRAMEBUFFER,se)&&ce.drawBuffers(P,se),ce.viewport(_e),ce.scissor(Y),ce.setScissorTest(j),te){let Ae=Te.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,Z)}else if(be){let Ae=H;for(let Ce=0;Ce<P.textures.length;Ce++){let Le=Te.get(P.textures[Ce]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ce,Le.__webglTexture,Z,Ae)}}else if(P!==null&&Z!==0){let Ae=Te.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ae.__webglTexture,Z)}ie=-1},this.readRenderTargetPixels=function(P,H,Z,se,te,be,Ae,Ce=0){if(!P||!P.isWebGLRenderTarget)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae],Array.isArray(Le)&&(Le=Le[0])),Le){ce.bindFramebuffer(G.FRAMEBUFFER,Le);try{let Ge=P.textures[Ce],ct=Ge.format,dt=Ge.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ce);let De=uf(Ge);if(De.__formatReadable===!1)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=P.width-se&&Z>=0&&Z<=P.height-te&&G.readPixels(H,Z,se,te,yt.convert(ct),yt.convert(dt),be)}finally{let Ge=q!==null?Te.get(q).__webglFramebuffer:null;ce.bindFramebuffer(G.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(P,H,Z,se,te,be,Ae,Ce=0){if(!P||!P.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae],Array.isArray(Le)&&(Le=Le[0])),Le){if(H>=0&&H<=P.width-se&&Z>=0&&Z<=P.height-te){ce.bindFramebuffer(G.FRAMEBUFFER,Le);let Ge=P.textures[Ce],ct=Ge.format,dt=Ge.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ce);let De=uf(Ge);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ot),G.bufferData(G.PIXEL_PACK_BUFFER,be.byteLength,G.STREAM_READ),G.readPixels(H,Z,se,te,yt.convert(ct),yt.convert(dt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let cn=q!==null?Te.get(q).__webglFramebuffer:null;ce.bindFramebuffer(G.FRAMEBUFFER,cn);let Bt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Qm(G,Bt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ot),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,be),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ot),G.deleteSync(Bt),be}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,H=null,Z=0){let se=Math.pow(2,-Z),te=Math.floor(P.image.width*se),be=Math.floor(P.image.height*se),Ae=H!==null?H.x:0,Ce=H!==null?H.y:0;Re.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Ae,Ce,te,be),ce.unbindTexture()},this.copyTextureToTexture=function(P,H,Z=null,se=null,te=0,be=0){let Ae,Ce,Le,Ge,ct,dt,De,ot,cn,Bt=P.isCompressedTexture?P.mipmaps[be]:P.image;if(Z!==null)Ae=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,Le=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,ct=Z.min.y,dt=Z.isBox3?Z.min.z:0;else{let vi=Math.pow(2,-te);Ae=Math.floor(Bt.width*vi),Ce=Math.floor(Bt.height*vi),Le=P.isDataArrayTexture?Bt.depth:P.isData3DTexture?Math.floor(Bt.depth*vi):1,Ge=0,ct=0,dt=0}se!==null?(De=se.x,ot=se.y,cn=se.z):(De=0,ot=0,cn=0);let zt=yt.convert(H.format),lt=yt.convert(H.type),It;H.isData3DTexture?(Re.setTexture3D(H,0),It=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Re.setTexture2DArray(H,0),It=G.TEXTURE_2D_ARRAY):(Re.setTexture2D(H,0),It=G.TEXTURE_2D),ce.activeTexture(G.TEXTURE0),ce.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),ce.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ce.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let dn=ce.getParameter(G.UNPACK_ROW_LENGTH),Ye=ce.getParameter(G.UNPACK_IMAGE_HEIGHT),$e=ce.getParameter(G.UNPACK_SKIP_PIXELS),ii=ce.getParameter(G.UNPACK_SKIP_ROWS),uu=ce.getParameter(G.UNPACK_SKIP_IMAGES);ce.pixelStorei(G.UNPACK_ROW_LENGTH,Bt.width),ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bt.height),ce.pixelStorei(G.UNPACK_SKIP_PIXELS,Ge),ce.pixelStorei(G.UNPACK_SKIP_ROWS,ct),ce.pixelStorei(G.UNPACK_SKIP_IMAGES,dt);let Cs=P.isDataArrayTexture||P.isData3DTexture,Ps=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let vi=Te.get(P),ga=Te.get(H),Gi=Te.get(vi.__renderTarget),hu=Te.get(ga.__renderTarget);ce.bindFramebuffer(G.READ_FRAMEBUFFER,Gi.__webglFramebuffer),ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,hu.__webglFramebuffer);for(let _a=0;_a<Le;_a++)Cs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.get(P).__webglTexture,te,dt+_a),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.get(H).__webglTexture,be,cn+_a)),G.blitFramebuffer(Ge,ct,Ge+Ae,ct+Ce,De,ot,De+Ae,ot+Ce,G.DEPTH_BUFFER_BIT,G.NEAREST);ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(te!==0||P.isRenderTargetTexture||Te.has(P)){let vi=Te.get(P),ga=Te.get(H);ce.bindFramebuffer(G.READ_FRAMEBUFFER,k),ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let Gi=0;Gi<Le;Gi++)Cs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,vi.__webglTexture,te,dt+Gi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vi.__webglTexture,te),Ps?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ga.__webglTexture,be,cn+Gi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ga.__webglTexture,be),te!==0?G.blitFramebuffer(Ge,ct,Ge+Ae,ct+Ce,De,ot,De+Ae,ot+Ce,G.COLOR_BUFFER_BIT,G.NEAREST):Ps?G.copyTexSubImage3D(It,be,De,ot,cn+Gi,Ge,ct,Ae,Ce):G.copyTexSubImage2D(It,be,De,ot,Ge,ct,Ae,Ce);ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ps?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(It,be,De,ot,cn,Ae,Ce,Le,zt,lt,Bt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(It,be,De,ot,cn,Ae,Ce,Le,zt,Bt.data):G.texSubImage3D(It,be,De,ot,cn,Ae,Ce,Le,zt,lt,Bt):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,be,De,ot,Ae,Ce,zt,lt,Bt.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,be,De,ot,Bt.width,Bt.height,zt,Bt.data):G.texSubImage2D(G.TEXTURE_2D,be,De,ot,Ae,Ce,zt,lt,Bt);ce.pixelStorei(G.UNPACK_ROW_LENGTH,dn),ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ye),ce.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),ce.pixelStorei(G.UNPACK_SKIP_ROWS,ii),ce.pixelStorei(G.UNPACK_SKIP_IMAGES,uu),be===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(It),ce.unbindTexture()},this.initRenderTarget=function(P){Te.get(P).__webglFramebuffer===void 0&&Re.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Re.setTextureCube(P,0):P.isData3DTexture?Re.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Re.setTexture2DArray(P,0):Re.setTexture2D(P,0),ce.unbindTexture()},this.resetState=function(){X=0,U=0,q=null,ce.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ud}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function Nd(i,e){if(e===id)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===hs||e===Io){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===hs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function zg(i){let e=new Map,t=new Map,n=i.clone();return kg(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),l=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=l.map(function(o){return t.get(o)}),a.bind(a.skeleton,a.bindMatrix)}),n}function kg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)kg(i.children[n],e.children[n],t)}var Dc=class extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Nc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new tp(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=sr.extractUrlBase(e);s=sr.resolveURL(c,this.path)}else s=sr.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},o=new Za(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},l={},o=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Wg){try{s[at.KHR_BINARY_GLTF]=new np(e)}catch(h){r&&r(h);return}a=JSON.parse(s[at.KHR_BINARY_GLTF].content)}else a=JSON.parse(o.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new cp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],f=a.extensionsRequired||[];switch(h){case at.KHR_MATERIALS_UNLIT:s[h]=new zd;break;case at.KHR_DRACO_MESH_COMPRESSION:s[h]=new ip(a,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:s[h]=new rp;break;case at.KHR_MESH_QUANTIZATION:s[h]=new ap;break;default:f.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(l),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function _S(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Gt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bd=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Ie(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],In);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new To(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Eo(u),c.distance=h;break;case"spot":c=new So(u),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Ni(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],l=(a.extensions&&a.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},zd=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,n){let r=[];e.color=new Ie(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],In),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,Ln))}return Promise.all(r)}},kd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(a,a)}return Promise.all(r)}},Hd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Vd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Wd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ln)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],In),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Yd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],In),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ln)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Qd=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},ep=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},Nc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(l){let o=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(l,o,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},tp=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,l=[],o={};for(let c in s)l.push(this.parser.getDependency("accessor",s[c]).then(u=>(o[c]=u,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let b=new Be,g=new C,m=new St,_=new C(1,1,1),v=new io(p.geometry,p.material,f);for(let y=0;y<f;y++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,y),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,y),o.SCALE&&_.fromBufferAttribute(o.SCALE,y),v.setMatrixAt(y,b.compose(g,m,_));let x=null;for(let y in o)if(y==="_COLOR_0"){let M=o[y];v.instanceColor=new Zi(M.array,M.itemSize,M.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(x===null){let S=v.geometry;x=new ut,x.name=S.name;for(let R in S.attributes)x.setAttribute(R,S.attributes[R]);for(let R in S.morphAttributes)x.morphAttributes[R]=S.morphAttributes[R];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let R of S.groups)x.addGroup(R.start,R.count,R.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),v.geometry=x}let M=o[y];x.setAttribute(y,new Zi(M.array,M.itemSize,M.normalized))}Nt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Wg="glTF",Uo=12,Gg={JSON:1313821514,BIN:5130562},np=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Uo,a=new DataView(e,Uo),s=0;for(;s<r;){let l=a.getUint32(s,!0);s+=4;let o=a.getUint32(s,!0);if(s+=4,o===Gg.JSON){let c=new Uint8Array(e,Uo+s,l);this.content=n.decode(c)}else if(o===Gg.BIN){let c=Uo+s;this.body=e.slice(c,c+l)}s+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ip=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,l={},o={},c={};for(let u in s){let h=op[u]||u.toLowerCase();l[h]=s[u]}for(let u in e.attributes){let h=op[u]||u.toLowerCase();if(s[u]!==void 0){let f=n.accessors[e.attributes[u]],d=fs[f.componentType];c[h]=d.name,o[h]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let p in d.attributes){let b=d.attributes[p],g=o[p];g!==void 0&&(b.normalized=g)}h(d)},l,c,In,f)})})}},rp=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ap=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Oc=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,b=p-c,g=-2*d+3*f,m=d-f,_=1-g,v=m-f+h;for(let x=0;x!==l;x++){let y=s[b+x+l],M=s[b+x+o]*u,S=s[p+x+l],R=s[p+x]*u;a[x]=_*y+v*M+g*S+m*R}return a}},vS=new St,sp=class extends Oc{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return vS.fromArray(a).normalize().toArray(a),a}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hg={9728:ui,9729:vn,9984:vc,9985:cs,9986:Qr,9987:hi},Vg={33071:ls,33648:_c,10497:os},Od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},op={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bS={CUBICSPLINE:void 0,LINEAR:Tc,STEP:nd},Fd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),i.DefaultMaterial}function aa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],l=[],o=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(f)}if(a){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;o.push(f)}}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function MS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function SS(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ud(t.attributes):e=i.indices+":"+Ud(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Ud(i.targets[n]);return e}function Ud(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ES(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var TS=new Be,cp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _S,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);r=n&&o?parseInt(o[1],10):-1,a=l.indexOf("Firefox")>-1,s=a?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new Mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Za(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let l={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return aa(a,l,r),Ni(l,r),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let l=0,o=s.length;l<o;l++)e[s[l]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,l)=>{let o=this.associations.get(s);o!=null&&this.associations.set(l,o);for(let[c,u]of s.children.entries())a(u,l.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(sr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=Od[r.type],l=fs[r.componentType],o=r.normalized===!0,c=new l(r.count*s);return Promise.resolve(new hn(c,s,o))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let l=s[0],o=Od[r.type],c=fs[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*o,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,b,g;if(d&&d!==h){let m=Math.floor(f/d),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(_);v||(b=new c(l,m*d,r.count*d/u),v=new jr(b,d/u),t.cache.add(_,v)),g=new xr(v,o,f%d/u,p)}else l===null?b=new c(r.count*o):b=new c(l,f,r.count*o),g=new hn(b,o,p);if(r.sparse!==void 0){let m=Od.SCALAR,_=fs[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,y=new _(s[1],v,r.sparse.count*m),M=new c(s[2],x,r.sparse.count*o);l!==null&&(g=new hn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,R=y.length;S<R;S++){let L=y[S];if(g.setX(L,M[S*o]),o>=2&&g.setY(L,M[S*o+1]),o>=3&&g.setZ(L,M[S*o+2]),o>=4&&g.setW(L,M[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],l=this.textureLoader;if(s.uri){let o=n.manager.getHandler(s.uri);o!==null&&(l=o)}return this.loadTextureImage(e,a,l)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],l=a.images[t],o=(l.uri||l.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let f=(a.samplers||{})[s.sampler]||{};return u.magFilter=Hg[f.magFilter]||vn,u.minFilter=Hg[f.minFilter]||hi,u.wrapS=Vg[f.wrapS]||os,u.wrapT=Vg[f.wrapT]||os,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ui&&u.minFilter!==vn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let s=r.images[e],l=self.URL||self.webkitURL,o=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=n.getDependency("bufferView",s.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(s.bufferView!==void 0)o=n.getDependency("bufferView",s.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:s.mimeType});return o=l.createObjectURL(d),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(f){return new Promise(function(d,p){let b=d;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Qt(g);m.needsUpdate=!0,d(m)}),t.load(sr.resolveURL(f,a.path),b,void 0,p)})})}let h=u.then(function(f){return c===!0&&l.revokeObjectURL(o),Ni(f,s),f.userData.mimeType=s.mimeType||ES(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[at.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=a.associations.get(s);s=a.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(s,l),a.associations.set(s,o)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new ja,En.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new yr,En.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(r||a||s){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),a&&(l+="vertex-colors:"),s&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),a&&(o.vertexColors=!0),s&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Jr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,l={},o=a.extensions||{},c=[];if(o[at.KHR_MATERIALS_UNLIT]){let h=r[at.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(l,a,t))}else{let h=a.pbrMetallicRoughness||{};if(l.color=new Ie(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],In),l.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Ln)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}a.doubleSided===!0&&(l.side=tn);let u=a.alphaMode||Fd.OPAQUE;if(u===Fd.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===Fd.MASK&&(l.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==$t&&(c.push(t.assignTexture(l,"normalMap",a.normalTexture)),l.normalScale=new oe(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;l.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==$t&&(c.push(t.assignTexture(l,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==$t){let h=a.emissiveFactor;l.emissive=new Ie().setRGB(h[0],h[1],h[2],In)}return a.emissiveTexture!==void 0&&s!==$t&&c.push(t.assignTexture(l,"emissiveMap",a.emissiveTexture,Ln)),Promise.all(c).then(function(){let h=new s(l);return a.name&&(h.name=a.name),Ni(h,a),t.associations.set(h,{materials:e}),a.extensions&&aa(r,h,a),h})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(l){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return jg(o,l,t)})}let s=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],u=SS(c),h=r[u];if(h)s.push(h.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=jg(new ut,c,t),c.mode===Qn.TRIANGLE_STRIP?f=f.then(d=>Nd(d,Io)):c.mode===Qn.TRIANGLE_FAN&&(f=f.then(d=>Nd(d,hs))),r[u]={primitive:c,promise:f},s.push(f)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,l=[];for(let o=0,c=s.length;o<c;o++){let u=s[o].material===void 0?xS(this.cache):this.getDependency("material",s[o].material);l.push(u)}return l.push(t.loadGeometries(s)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let b=u[d],g=s[d],m,_=c[d];if(g.mode===Qn.TRIANGLES||g.mode===Qn.TRIANGLE_STRIP||g.mode===Qn.TRIANGLE_FAN||g.mode===void 0){let v=a.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");v&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&x?new to(b,_):new At(b,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Qn.LINES)m=new Xr(b,_);else if(g.mode===Qn.LINE_STRIP)m=new qr(b,_);else if(g.mode===Qn.LINE_LOOP)m=new ao(b,_);else if(g.mode===Qn.POINTS)m=new so(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&MS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Ni(m,a),g.extensions&&aa(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return a.extensions&&aa(r,h[0],a),h[0];let f=new Xt;a.extensions&&aa(r,f,a),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(kn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new $r(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,l=[],o=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){l.push(h);let f=new Be;a!==null&&f.fromArray(a.array,c*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new no(l,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],l=[],o=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],p=r.samplers[d.sampler],b=d.target,g=b.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,_=r.parameters!==void 0?r.parameters[p.output]:p.output;b.node!==void 0&&(s.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",_)),c.push(p),u.push(b))}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],b=h[3],g=h[4],m=[];for(let v=0,x=f.length;v<x;v++){let y=f[v],M=d[v],S=p[v],R=b[v],L=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let A=n._createAnimationTracks(y,M,S,R,L);if(A)for(let z=0;z<A.length;z++)m.push(A[z])}let _=new $a(a,void 0,m);return Ni(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(l){if(l.isMesh)for(let o=0,c=r.weights.length;o<c;o++)l.morphTargetInfluences[o]=r.weights[o]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],l=r.children||[];for(let c=0,u=l.length;c<u;c++)s.push(n.getDependency("node",l[c]));let o=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),o]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,TS)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new C().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",l=[],o=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),a.camera!==void 0&&l.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(a.isBone===!0?u=new Ha:c.length>1?u=new Xt:c.length===1?u=c[0]:u=new Nt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),Ni(u,a),a.extensions&&aa(n,u,a),a.matrix!==void 0){let h=new Be;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Xt;n.name&&(a.name=r.createUniqueName(n.name)),Ni(a,n),n.extensions&&aa(t,a,n);let s=n.nodes||[],l=[];for(let o=0,c=s.length;o<c;o++)l.push(r.getDependency("node",s[o]));return Promise.all(l).then(function(o){for(let u=0,h=o.length;u<h;u++){let f=o[u];f.parent!==null?a.add(zg(f)):a.add(f)}let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof En||f instanceof Qt)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],l=e.name?e.name:e.uuid,o=[];function c(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}Ar[a.path]===Ar.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let u;switch(Ar[a.path]){case Ar.weights:u=rr;break;case Ar.rotation:u=Ti;break;case Ar.translation:case Ar.scale:u=ar;break;default:n.itemSize===1?u=rr:u=ar;break}let h=r.interpolation!==void 0?bS[r.interpolation]:Tc,f=this._getArrayFromAccessor(n);for(let d=0,p=o.length;d<p;d++){let b=new u(o[d]+"."+Ar[a.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),s.push(b)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ti?sp:Oc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wS(i,e,t){let n=e.attributes,r=new Jt;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(r.set(new C(o[0],o[1],o[2]),new C(c[0],c[1],c[2])),l.normalized){let u=lp(fs[l.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let l=new C,o=new C;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let b=lp(fs[f.componentType]);o.multiplyScalar(b)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let s=new Sn;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function jg(i,e,t){let n=e.attributes,r=[];function a(s,l){return t.getDependency("accessor",s).then(function(o){i.setAttribute(l,o)})}for(let s in n){let l=op[s]||s.toLowerCase();l in i.attributes||r.push(a(n[s],l))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(s)}return rt.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Ni(i,e),wS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?yS(i,e.targets,t):i})}var qg={type:"change"},hp={type:"start"},Kg={type:"end"},Fc=new Si,Xg=new pn,AS=Math.cos(70*kn.DEG2RAD),an=new C,Dn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},up=1e-6,Uc=class extends Ao{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Sr.ROTATE,MIDDLE:Sr.DOLLY,RIGHT:Sr.PAN},this.touches={ONE:Er.ROTATE,TWO:Er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new St,this._lastTargetPosition=new C,this._quat=new St().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new is,this._sphericalDelta=new is,this._scale=1,this._panOffset=new C,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new C,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=CS.bind(this),this._onPointerDown=RS.bind(this),this._onPointerUp=PS.bind(this),this._onContextMenu=US.bind(this),this._onMouseWheel=DS.bind(this),this._onKeyDown=NS.bind(this),this._onTouchStart=OS.bind(this),this._onTouchMove=FS.bind(this),this._onMouseDown=LS.bind(this),this._onMouseMove=IS.bind(this),this._interceptControlDown=BS.bind(this),this._interceptControlUp=zS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qg),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),r<-Math.PI?r+=Dn:r>Math.PI&&(r-=Dn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let l=an.length();s=this._clampDistance(l*this._scale);let o=l-s;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),s=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<AS?this.object.lookAt(this.target):(Xg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane(Xg,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>up||8*(1-this._lastQuaternion.dot(this.object.quaternion))>up||this._lastTargetPosition.distanceToSquared(this.target)>up?(this.dispatchEvent(qg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dn/60*this.autoRotateSpeed*e:Dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;an.copy(r).sub(this.target);let a=an.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,l=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(s,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function RS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function CS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function PS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kg),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function LS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Sr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pt.DOLLY;break;case Sr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}break;case Sr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(hp)}function IS(i){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function DS(i){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(i.preventDefault(),this.dispatchEvent(hp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kg))}function NS(i){this.enabled!==!1&&this._handleKeyDown(i)}function OS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Er.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(i),this.state=pt.TOUCH_ROTATE;break;case Er.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(i),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pt.TOUCH_DOLLY_PAN;break;case Er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(hp)}function FS(i){switch(this._trackPointer(i),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pt.NONE}}function US(i){this.enabled!==!1&&i.preventDefault()}function BS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?l(e):l(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function l(m){for(var _=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);_[v]=x>96?x-97:x>64?x-39:x+4}for(var y=0,v=0;v<m.length;++v)_[y++]=_[v]<60?n[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,y)}function o(m,_,v,x,y,M,S){var R=m.exports.sbrk,L=x+3&-4,A=R(L*y),z=R(M.length),D=new Uint8Array(m.exports.memory.buffer);D.set(M,z);var I=_(A,x,y,z,M.length);if(I==0&&S&&S(A,L,y),v.set(D.subarray(A,A+x*y)),R(A-R(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(v){var x=v.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),v=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(v),y=h.length;y<m;++y)h[y]=d(x);for(var y=m;y<h.length;++y)h[y].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function b(m,_,v,x,y){for(var M=h[0],S=1;S<h.length;++S)h[S].pending<M.pending&&(M=h[S]);return new Promise(function(R,L){var A=new Uint8Array(v),z=++f;M.pending+=m,M.requests[z]={resolve:R,reject:L},M.object.postMessage({id:z,count:m,size:_,source:A,mode:x,filter:y},[A.buffer])})}function g(m){var _=m.data;self.ready.then(function(v){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);o(v,v.exports[_.mode],x,_.count,_.size,_.source,v.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:_.id,count:_.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,v,x,y){o(a,a.exports.meshopt_decodeVertexBuffer,m,_,v,x,a.exports[c[y]])},decodeIndexBuffer:function(m,_,v,x){o(a,a.exports.meshopt_decodeIndexBuffer,m,_,v,x)},decodeIndexSequence:function(m,_,v,x){o(a,a.exports.meshopt_decodeIndexSequence,m,_,v,x)},decodeGltfBuffer:function(m,_,v,x,y,M){o(a,a.exports[u[y]],m,_,v,x,a.exports[c[M]])},decodeGltfBufferAsync:function(m,_,v,x,y){return h.length>0?b(m,_,v,u[x],c[y]):s.then(function(){var M=new Uint8Array(m*_);return o(a,a.exports[u[x]],M,m,_,v,a.exports[c[y]]),M})}}})();var kS=[new C(0,1,0),new C(1,.35,0).normalize(),new C(-.3,.4,1).normalize()],GS=["#vistas",".barra","#pasos","#b-sonido"],HS=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],Jg=["#pasos"];function $g({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:l=()=>!0,margen:o=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{}}){let f={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function d(){let j=t.getBoundingClientRect();if(!j.width||!j.height)return null;let J=we=>{let xe=document.querySelector(we);if(!xe||xe.hidden||xe.closest("[hidden]"))return null;let Q=xe.getBoundingClientRect(),he=j.left+j.width*.3,N=j.right-j.width*.3;return Q.width&&Q.height&&Q.right>he&&Q.left<N&&Q.bottom>j.top&&Q.top<j.bottom?Q:null},re=j.top+j.height*.5,me=we=>(we.top+we.bottom)/2,ue=we=>{let xe=0,Q=j.height;for(let he of GS){let N=Jg.includes(he);if(N&&!we)continue;let $=J(he);$&&(N?me($)<re:$.top-j.top<j.height*.5)&&(xe=Math.max(xe,$.bottom-j.top+6))}for(let he of HS){let N=Jg.includes(he);if(N&&!we)continue;let $=J(he);$&&(N?me($)>=re:$.bottom-j.top>j.height*.5)&&(Q=Math.min(Q,$.top-j.top-6))}return{a:xe,b:Q}},ge=ue(!0);return ge.b-ge.a<j.height*.3&&(ge=ue(!1)),ge.b-ge.a<j.height*.3?{a:0,b:j.height}:ge}function p(){let j=t.clientWidth,J=t.clientHeight;if(!(!j||!J)){if(f.a<=.5&&Math.abs(f.b-J)<=.5)i.clearViewOffset(),i.aspect=j/J,f.puesto=!1;else{let re=Math.max(1,f.b-f.a);i.aspect=j/re,i.setViewOffset(j,re,0,-f.a,j,J),f.puesto=!0}f.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function b(j){if(j-f.t>160){f.t=j;let ue=d();ue&&(f.b||(f.a=ue.a,f.b=ue.b),f.ta=ue.a,f.tb=ue.b)}let J=(ue,ge)=>Math.abs(ue-ge)<.5,re=J(f.a,f.ta)?f.ta:f.a+(f.ta-f.a)*.22,me=J(f.b,f.tb)?f.tb:f.b+(f.tb-f.b)*.22;(re!==f.a||me!==f.b||Math.abs(i.aspect-f.aspecto)>1e-6)&&(f.a=re,f.b=me,p())}function g(){f.a=0,f.b=0,f.t=-1e9,f.puesto&&(i.clearViewOffset(),f.puesto=!1)}let m=new Ai,_=new C,v=new C,x=new Jt,y={rescates:0,dobles:0},M=!1,S=0,R=0,L=-1e9,A=new C(1e9,0,0);function z(){e.maxDistance=Math.max(e.minDistance*2,r()*o)}function D(j,J,re){v.subVectors(J,j);let me=v.length();return m.set(j,v.divideScalar(me)),m.near=0,m.far=me,m.intersectObjects(re,!1).length}function I(j=n(),J=i.position){if(!j.length)return!1;for(let re of kS)if(_.copy(J).addScaledVector(re,4),D(_,J,j)<=D(J,_,j))return!1;return!0}function k(j=n()){return j.length?(i.getWorldDirection(v),m.set(i.position,v),m.near=0,m.far=c,m.intersectObjects(j,!1).length>0):!1}function V(){let j=n(),J=new Jt,re=new C,me=new Ai,ue={dentro:null,pegada:null};for(let ge of j){if(J.setFromObject(ge),J.isEmpty())continue;let we=J.max.x-J.min.x>.03&&J.max.z-J.min.z>.03;J.getCenter(re),me.set(re.clone().setY(J.max.y+.05),new C(0,-1,0));let xe=me.intersectObject(ge,!1)[0];me.set(re.clone().setY(J.min.y-.05),new C(0,1,0));let Q=me.intersectObject(ge,!1)[0];if(xe){if(!ue.pegada&&we&&(ue.pegada={p:[xe.point.x+5e-4,xe.point.y+.012,xe.point.z],t:[xe.point.x,xe.point.y-.2,xe.point.z]}),!ue.dentro&&Q&&xe.point.y-Q.point.y>.004){let he=xe.point.clone().lerp(Q.point,.5);I(j,he)&&(ue.dentro={p:he.toArray(),t:[he.x+.1,he.y-.08,he.z+.08]})}if(ue.dentro&&ue.pegada)break}}return ue}let X=(j,J)=>!!l({clientX:j,clientY:J}),U=()=>i.position.distanceTo(e.target);function q(j){if(u&&b(j),e.enablePan&&j-L>2e3){L=j,x.makeEmpty();for(let re of n())x.expandByObject(re)}if(e.enablePan&&!x.isEmpty()&&e.target.clamp(x.min,x.max),M||!s()||j-S<220||(S=j,A.distanceToSquared(i.position)<1e-10&&!R))return;A.copy(i.position);let J=n();I(J)||k(J)?++R>=2&&(R=0,y.rescates++,a()):R=0}e.addEventListener("start",()=>{M=!0}),e.addEventListener("end",()=>{M=!1,A.set(1e9,0,0)});let ie=new Set,le=null,_e=null;t.addEventListener("pointerdown",j=>{ie.add(j.pointerId),le=ie.size===1?{x:j.clientX,y:j.clientY,t:performance.now(),id:j.pointerId}:null,ie.size>1&&(_e=null)});let Y=j=>{ie.delete(j.pointerId),le?.id===j.pointerId&&(le=null)};return t.addEventListener("pointercancel",Y),t.addEventListener("pointerup",j=>{let J=le;Y(j);let re=performance.now();if(!J||J.id!==j.pointerId||re-J.t>300||Math.hypot(j.clientX-J.x,j.clientY-J.y)>10){_e=null;return}if(_e&&re-_e.t<380&&Math.hypot(j.clientX-_e.x,j.clientY-_e.y)<36){_e=null,l(j)&&setTimeout(()=>{s()!==!1&&(y.dobles++,a())},0);return}_e=l(j)?{x:j.clientX,y:j.clientY,t:re}:null}),z(),Object.assign(y,{limites:z,revisar:q,sinMarco:g,dentro:I,pegada:k,posesDePrueba:V,libreEn:X,distancia:U,marco:()=>({a:f.a,b:f.b}),medirMarco:d})}function Zg(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var RC=new qt;function Qg({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new C,a=[],s=[],l=null,o=null,c=0;function u(b){o=null,cancelAnimationFrame(c),delete n.dataset.viaja,l=b&&b.length?b:null,l||(n.hidden=!0)}function h(b){let g=typeof b=="function"?b():b;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function f(b,{hacia:g=null,ciclo:m=1700}={}){if(l=null,cancelAnimationFrame(c),o=b?{que:b,hacia:g,ciclo:m,t0:performance.now()}:null,!o){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let _=()=>{o&&(d(),c=requestAnimationFrame(_))};_()}function d(b=performance.now()){let g=h(o.que),m=o.hacia?h(o.hacia):null;if(!g){n.hidden=!0;return}let _=g.x,v=g.y-6;if(m){let M=(b-o.t0)%o.ciclo/o.ciclo,S=Math.min(1,Math.max(0,(M-.15)/.6)),R=S*S*(3-2*S);_=g.x+(m.x-g.x)*R,v=g.y-6+(m.y-g.y)*R}let x=(n.parentElement||i).getBoundingClientRect(),y=22;_=Math.min(x.right-y,Math.max(x.left+y,_)),v=Math.min(x.bottom-4,Math.max(x.top+50,v)),n.hidden=!1,n.style.left=`${_-x.left}px`,n.style.top=`${v-x.top}px`,n.style.setProperty("--giro","0deg")}function p(){if(o){d();return}if(!l||!e||!t){n.hidden=!0;return}a.length=0;for(let A of l)A.traverse(z=>{var k;let D=z.geometry;if(!D?.attributes?.position)return;D.boundingBox||D.computeBoundingBox();let I=D.boundingBox;if(!I.isEmpty()){z.updateWorldMatrix(!0,!1);for(let V=0;V<8;V++){let X=s[k=a.length]||(s[k]=new C);a.push(X.set(V&1?I.max.x:I.min.x,V&2?I.max.y:I.min.y,V&4?I.max.z:I.min.z).applyMatrix4(z.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let b=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!b.width||!b.height){n.hidden=!0;return}let m=1/0,_=-1/0,v=1/0,x=-1/0,y=0;for(let A of a){if(r.copy(A).project(e),r.z>1){y++;continue}let z=(r.x+1)/2*b.width,D=(1-r.y)/2*b.height;m=Math.min(m,z),_=Math.max(_,z),v=Math.min(v,D),x=Math.max(x,D)}if(y===a.length){n.hidden=!0;return}let M=(m+_)/2,S=Math.max(v-10,(v+x)/2-24),R=0,L=30;if(M<L||M>b.width-L||S<L+26||S>b.height-L){let A=b.width/2,z=b.height/2,D=Math.min(b.width-L,Math.max(L,M)),I=Math.min(b.height-L,Math.max(L+26,S));(D!==M||I!==S+0)&&(R=Math.atan2(S-z,M-A)*180/Math.PI-90),M=D,S=I}n.hidden=!1,n.style.left=`${b.left-g.left+M}px`,n.style.top=`${b.top-g.top+S}px`,n.style.setProperty("--giro",`${R}deg`)}return{apuntar:u,apuntar2D:f,colocar:p,el:n,en2D:()=>!!o}}var VS={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function e0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],l=document.createElement("section");l.className="kit-bienvenida",l.id="bienvenida",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","bienvenida-titulo"),l.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(l);let o=f=>l.querySelector("#"+f),c=0,u=()=>{let f=s[c];o("bienvenida-dibujo").innerHTML=VS[f.dibujo]||"",o("bienvenida-num").textContent=`${c+1} de ${s.length}`,o("bienvenida-titulo").textContent=f.titulo,o("bienvenida-texto").textContent=f.texto,o("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",o("bienvenida-saltar").hidden=c===s.length-1},h=f=>{l.remove();try{localStorage.setItem(i,"1")}catch{}n?.(f)};return o("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?h(!0):(c++,u())}),o("bienvenida-saltar").addEventListener("click",()=>h(!1)),l.addEventListener("keydown",f=>{f.key==="Escape"&&h(!1)}),u(),o("bienvenida-sig").focus(),{cerrar:h,el:l}}var jS=`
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
}`,WS=`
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
}`,n0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,i0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var qS=`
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
}`,XS=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,KS={value:0},sa={value:new C},Bo={value:0},dp=new Map,IC=new Ie("#fff3c4"),YS=new Ie("#c9c2ae"),JS={led:null};function $S(i){let e=new Ie("#"+i),t={};return e.getHSL(t,Ln),new Ie().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,Ln)}var t0=!1;var ZS={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function pp(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(dp.has(i.name))return dp.get(i.name);let r;if(t==="flama"||t==="luz")r=new mn({vertexShader:qS,fragmentShader:XS,transparent:!0,depthWrite:!1,blending:Ci,side:tn,uniforms:{uColor:{value:new Ie("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:KS,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new $t({color:"#"+n}),t==="led"&&(JS.led=r,r.color.copy(YS));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new mn({vertexShader:jS,fragmentShader:WS,uniforms:{uColor:{value:new Ie("#"+n)},uSol:sa,uSombra:{value:new C(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Bo,...t0?{uPapel:{value:t==="toon"?ZS[n]??.2:0}}:{}},...t0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:tn})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,dp.set(i.name,r),r}function zo(i,e,t=null){let n=new At(i.geometry,t||new mn({vertexShader:n0,fragmentShader:i0,side:en,uniforms:{uGrosor:{value:e},uColor:{value:$S(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function Bc(i="#a8323e"){return new mn({vertexShader:n0,fragmentShader:i0,side:en,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Ie(i)}}})}var ze=null,Oi=null,Go=null,l0=null,ko=null,Gn=!1,QS=!1,c0="codice-volumen",Rr=(()=>{try{let i=parseFloat(localStorage.getItem(c0));return i>=0&&i<=1?i:.6}catch{return .6}})(),u0=()=>Rr,h0=i=>i*i*1.1;function eE(i){Rr=Math.min(1,Math.max(0,i));try{localStorage.setItem(c0,String(Rr))}catch{}Go&&Go.gain.setTargetAtTime(h0(Rr),ze.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Rr*100)&&(e.value=Math.round(Rr*100))}var Ho=()=>Gn;function d0(){if(!ze){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;ze=new i,Oi=ze.createGain(),Oi.gain.value=0;let e=ze.createBiquadFilter(),t=ze.createBiquadFilter(),n=ze.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,Go=ze.createGain(),Go.gain.value=h0(Rr),Oi.connect(e).connect(t).connect(n).connect(Go).connect(ze.destination);let r=ze.sampleRate,a=ze.createBuffer(1,r,r),s=a.getChannelData(0);for(let l=0;l<r;l++)s[l]=Math.random()*2-1;l0=a}Gn=!Gn,Gn&&(ze.resume?.(),aE()),Oi.gain.setTargetAtTime(Gn?1:0,ze.currentTime,.015),oE();for(let i of Object.keys(gs))mp(i);return Gn}var tE=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),nE=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],zc={},gs={},kc={},iE=.2;function rE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,iE/n):1}var r0=!1;function aE(){if(!(r0||!ze)){r0=!0;for(let i of nE)fetch(new URL(i+".mp3",tE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>ze.decodeAudioData(e,t,n))).then(e=>{zc[i]=e,kc[i]=rE(e),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let t of Object.keys(gs))mp(t)}).catch(()=>{})}}function cr(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0}={}){let s=zc[i];if(!s)return!1;if(Cr>=f0)return!0;e*=kc[i]||1;let l=ze.currentTime+a,o=ze.createBufferSource(),c=ze.createGain();return o.buffer=s,o.playbackRate.value=t,Cr++,o.onended=()=>{Cr--},r?(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(e,l+.04),c.gain.setValueAtTime(e,l+r-.08),c.gain.linearRampToValueAtTime(1e-4,l+r)):c.gain.value=e,o.connect(c).connect(Oi),r?o.start(l,n,r+.02):o.start(l,n),!0}function p0(i,e,t=1){let n=gs[i]||(gs[i]={on:!1,vol:1,nodo:null});n.on===!!e&&n.vol===t||(n.on=!!e,n.vol=t,mp(i))}function mp(i){let e=gs[i];if(!e||!ze)return;let t=Gn&&e.on&&zc[i];if(t&&!e.nodo){let n=ze.createBufferSource(),r=ze.createGain(),a=zc[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,ze.currentTime),r.gain.setTargetAtTime(e.vol*.6*(kc[i]||1),ze.currentTime,.12),n.connect(r).connect(Oi),n.start(0,.15),e.nodo={f:n,g:r},wn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(kc[i]||1),ze.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,ze.currentTime,.08),n.stop(ze.currentTime+.5)}}function wn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var f0=8,a0={},Cr=0;function sE(i,e){let t=performance.now();return t-(a0[i]??-1e9)<e?!1:(a0[i]=t,!0)}function xn(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=ze.createBufferSource(),l=ze.createBiquadFilter(),o=ze.createGain();s.buffer=l0,l.type=a,l.frequency.value=e,l.Q.value=t,o.gain.setValueAtTime(r,i),o.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(l).connect(o).connect(Oi),Cr++,s.onended=()=>{Cr--},s.start(i,Math.random()*.5,n+.02)}function oa(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=ze.createOscillator(),s=ze.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(Oi),Cr++,a.onended=()=>{Cr--},a.start(i),a.stop(i+t+.02)}var Nn=(i,e=90)=>Gn&&ze&&ze.state!=="closed"&&Cr<f0&&sE(i,e),bt={revolver(){if(!Nn("revolver",150)||(wn("revolver"),cr("clic",{gan:.8,tono:.8})))return;let i=ze.currentTime;xn(i,{f:2600,q:5,dur:.025,gan:.55}),oa(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),xn(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!Nn("trinquete",45)||(wn("trinquete"),cr("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=ze.currentTime;xn(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!Nn("interruptor",90)||(wn("interruptor"),cr("interruptor",{gan:.8})))return;let i=ze.currentTime;xn(i,{f:1800,q:2,dur:.02,gan:.5}),oa(i,{f:180,dur:.05,gan:.25}),xn(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!Nn("pinza",120)||(wn("pinza"),cr("clic",{gan:.6,tono:1.15})))return;let i=ze.currentTime;xn(i,{f:3e3,q:4,dur:.02,gan:.5}),oa(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),xn(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!Nn("vidrio",200)||(wn("vidrio"),cr("vidrio",{gan:.6})))return;let i=ze.currentTime;xn(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])oa(i+.003,{f:e,dur:n,gan:t});xn(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!Nn("crujido",500))return;wn("crujido");let i=ze.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;xn(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}oa(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!Nn("pesa",90)||(wn("pesa"),cr("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=ze.currentTime;xn(i,{f:1500,q:4,dur:.018,gan:.45}),oa(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!Nn("tope",120))return;wn("tope");let e=ze.currentTime;xn(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),oa(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!Nn("gota",70))return;wn("gota");let e=ze.currentTime,t=ze.createOscillator(),n=ze.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(Oi),t.start(e),t.stop(e+.09)},verter(i=.5){if(!Nn("verter",100)||(wn("verter"),cr("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=ze.currentTime,t=Math.min(1,i);xn(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!Nn("hervor",250))return;wn("hervor");let i=ze.currentTime;for(let e=0;e<3;e++)xn(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(Nn("servir",1200)&&(wn("servir"),!cr("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)xn(ze.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!Nn("vertido",400))return;wn("vertido");let i=ze.currentTime;xn(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function oE(){if(!ze)return;let i=Gn&&QS;if(i&&!ko){let e=ze.createOscillator(),t=ze.createOscillator(),n=ze.createBiquadFilter(),r=ze.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,ze.currentTime),r.gain.linearRampToValueAtTime(.012,ze.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(Oi),e.start(),t.start(),ko={o:e,o2:t,g:r},wn("zumbido")}else if(!i&&ko){let e=ko,t=ze.currentTime;ko=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function ei(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var ms=!1,s0=0;function la(i){ms=i,clearTimeout(s0),i&&(s0=setTimeout(()=>la(!1),6e3)),fp()}function fp(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=Gn&&ms&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function o0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(Rr*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{eE(+n.value/100),la(!0)}),n.addEventListener("change",()=>{Nn("prueba-volumen",250)&&cr("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(Gn&&!ms){a.stopImmediatePropagation(),a.preventDefault(),la(!0);return}if(Gn&&ms){la(!1);return}setTimeout(()=>la(Gn),0)},!0),addEventListener("pointerdown",a=>{ms&&!e.contains(a.target)&&!i.contains(a.target)&&la(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&ms&&la(!1)}),new MutationObserver(fp).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",fp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",o0):o0());var m0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},lE=new Set(["y","o","no"]),g0="A-Za-z_áéíóúñÁÉÍÓÚÑ",gp=`\\w${g0.slice(7)}`,cE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${gp}])|(?![${gp}.]))|([${g0}\\d][${gp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function uE(i){let e=[],t=cE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(lE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function _p(i){if(typeof i!="string")return null;let e=uE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=l();for(;a("p","o");){t++;let m=l(),_=g;g=v=>_(v)||m(v)}return g}function l(){let g=o();for(;a("p","y");){t++;let m=o(),_=g;g=v=>_(v)&&m(v)}return g}function o(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],_=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(_)m={n:+_[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let v=null;return x=>{let y=x.__t??globalThis.performance.now();return g(x)?(v??(v=y),y-v>=m.n*1e3):(v=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return u()}function u(){let g=f(),m=r();if(a("id","entre")){t++;let _=f();if(!a("p","y"))throw 0;t++;let v=f();return x=>{let y=g(x);return y>=_(x)-1e-9&&y<=v(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let _=f(),v=m.op,x=h();if(x&&(v==="=="||v==="!="))return v==="=="?M=>Math.abs(g(M)-_(M))<=x(M)+1e-9:M=>Math.abs(g(M)-_(M))>x(M)+1e-9;if(x)throw 0;let y=(M,S)=>typeof M=="number"&&typeof S=="number"?Math.abs(M-S)<1e-9:M===S;return{"==":M=>y(g(M),_(M)),"!=":M=>!y(g(M),_(M)),"<":M=>g(M)<_(M)-1e-9,">":M=>g(M)>_(M)+1e-9,"<=":M=>g(M)<=_(M)+1e-9,">=":M=>g(M)>=_(M)-1e-9}[v]}return g}function h(){if(a("op","±"))return t++,f();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=f();if(!a("op",")"))throw 0;return t++,g}return null}function f(){let g=d();for(;a("op","+")||a("op","-");){let m=e[t++].op,_=d(),v=g;g=m==="+"?x=>v(x)+_(x):x=>v(x)-_(x)}return g}function d(){let g=p();for(;a("op","*")||a("op","/");){let m=e[t++].op,_=p(),v=g;g=m==="*"?x=>v(x)*_(x):x=>v(x)/_(x)}return g}function p(){if(a("op","-")){t++;let g=p();return m=>-g(m)}return b()}function b(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&m0[g.id]){let _=m0[g.id];t++;let v=[];if(!a("op",")"))for(v.push(s());a("op",",");)t++,v.push(s());if(!a("op",")"))throw 0;return t++,x=>_(...v.map(y=>y(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:_=>m in _?_[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var vp=["secundaria","prepa","examen"],hE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function v0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return fE(await t.json(),e)}function _0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var dE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function pE(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return vp.includes(i)?i:"secundaria"}function fE(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=pE()}={}){let a=hE.filter(S=>!(S in i)),s=[],l=vp.indexOf(r),o=S=>vp.indexOf(S.nivel||"secundaria")<=l,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),u=(i.derivadas||[]).map(S=>{let R=t[S.id]||_p(S.formula);return!R&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,R]});function h(S){let R={...S};for(let[L,A]of u)A&&(R[L]=A(R));return R}let f=(S,R,L,A)=>{if(L)return L;let z=_p(R);if(!z)return s.push(`${A} ${S}: ${R}`),null;let D=I=>!!z(h(I));return D.durante=z.durante,D},d=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),p=(S,R,L)=>{let A=S.id||`${L}${R+1}`,z=f(A,S.se_cumple,e[A],"paso"),D=(S.textos||[]).map((X,U)=>({f:f(`${A}.textos${U+1}`,X.si,null,"texto"),texto:X.texto})).filter(X=>X.f),I=S.pide_respuesta,k=typeof I=="object"&&I?I:{},V=I?{variable:k.variable||"respuesta",unidad:k.unidad??dE(S.se_cumple),etiqueta:k.etiqueta||S.titulo||_0(S.texto),opciones:k.opciones||S.opciones||null,boton:k.boton||null}:null;return{id:A,titulo:S.titulo||_0(S.texto),corto:S.corto,apunta:S.apunta||null,texto:D.length?X=>D.find(U=>U.f(X))?.texto??S.texto:S.texto,control:S.control||(S.apunta?d[S.apunta]||S.apunta:null),hecho:z||(()=>!1),manual:!z,cadaCuadro:!!z?.durante,pide:V}},b=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:f(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(o).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((R,L)=>{let A=typeof R=="string",z=A?R:R.texto,D=!A&&R.se_cumple?f(`${S.id}.${L+1}`,R.se_cumple,null,"reto"):null;return{...A?{}:R,texto:z,f:D,manual:!D}})})),m=(i.guia||[]).map((S,R)=>p(S,R,"paso")),_={antes:(i.cuidado?.antes||[]).map((S,R)=>p(S,R,"antes")),despues:(i.cuidado?.despues||[]).map((S,R)=>p(S,R,"despues")),seguridad:i.cuidado?.seguridad||[]},v=Object.fromEntries([..._.antes,...m,..._.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])v[S]||a.push(`orden_guiame: ${S}`);let{nota:y,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(R=>[R,S.nodo]))),controles:i.controles||[],controlDe:d,pasos:m,cuidado:_,guiame:x?x.filter(S=>v[S]).map(S=>v[S]):m,arranqueGuia:M,errores:b,resumenErrores:b.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(o).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Fi=i=>document.getElementById(i),b0=(i,e,t)=>Math.min(t,Math.max(e,i));function x0(i){Fi("ficha-titulo").textContent=i[0],Fi("ficha-sirve").textContent=i[1],Fi("ficha-uso").textContent=i[2],Fi("ficha-error").textContent=i[3],Fi("ficha").hidden=!1}function y0({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:l,activo:o=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=Bc(),f=new yr({color:h.uniforms.uColor.value}),d=null,p={nombre:null,t:0,i:0,f:.4};function b(x){if(d?.nombre===x)return;g();let y=i[x];if(!y)return;let M=[];y.traverse(A=>{A.isMesh&&A.material.userData?.tipo&&e(A)===x&&M.push(A)});let S=[],R=new Map;for(let A of M){if(A.material.userData.tipo==="vidrio"){let z=new Xr(new qa(A.geometry,30),f);z.renderOrder=3,A.add(z),S.push(z)}else{let z=zo(A,u,h);z.renderOrder=3,S.push(z)}if(A.material.isShaderMaterial){if(!R.has(A.material)){let z=A.material.clone();z.uniforms.uSol=sa,z.uniforms.uAtenuar={value:0},R.set(A.material,z)}A.userData.materialOriginal=A.material,A.material=R.get(A.material)}}let L=[];y.traverse(A=>{A.userData?.cvJunta&&A.material.uniforms?.uElegida&&e(A)===x&&(A.material.uniforms.uElegida.value=1,L.push(A))}),d={nombre:x,base:M,extras:S,juntas:L},Fi("etiqueta").textContent=l(x),c()}function g(){if(d){for(let x of d.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of d.juntas)x.material.uniforms.uElegida.value=0;for(let x of d.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);d=null,Fi("etiqueta").hidden=!0,Fi("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,y){let M=1/0,S=1/0,R=-1/0,L=-1/0;for(let A=0;A<8;A++){let z=new C(A&1?x.max.x:x.min.x,A&2?x.max.y:x.min.y,A&4?x.max.z:x.min.z).project(n),D=(z.x+1)/2*y.width,I=(1-z.y)/2*y.height;M=Math.min(M,D),R=Math.max(R,D),S=Math.min(S,I),L=Math.max(L,I)}return{x0:M,y0:S,x1:R,y1:L}}function _(){let x=new Jt;for(let y of d.base)x.expandByObject(y);return x}function v(){let x=Fi("etiqueta"),y=Fi("etiqueta-linea");if(!d||!o()){x.hidden=!0,y.toggleAttribute("hidden",!0);return}let M=_(),S=M.getCenter(new C).project(n),{r:R,arriba:L,abajo:A}=s(),z=a.getBoundingClientRect(),D=(S.x+1)/2*R.width,I=(1-S.y)/2*R.height;if(S.z>1||D<0||D>R.width||I<0||I>R.height){x.hidden=!0,y.toggleAttribute("hidden",!0);return}x.hidden=!1,y.toggleAttribute("hidden",!1);let k=x.offsetWidth,V=x.offsetHeight,X=8,U=26,q=m(M,R),ie=(xe,Q)=>xe+p.f*(Q-xe),le=[{lx:q.x1+U+k/2,ly:I,aire:R.width-X-(q.x1+U+k),dx:ie(D,q.x1),dy:I},{lx:q.x0-U-k/2,ly:I,aire:q.x0-U-k-X,dx:ie(D,q.x0),dy:I},{lx:D,ly:q.y0-U-V/2,aire:q.y0-U-V-L,dx:D,dy:ie(I,q.y0)},{lx:D,ly:q.y1+U+V/2,aire:A-(q.y1+U+V),dx:D,dy:ie(I,q.y1)}],_e=xe=>[b0(xe.lx,k/2+X,R.width-k/2-X),b0(xe.ly,L+V/2,Math.max(L+V/2,A-V/2))],Y=performance.now();if(p.nombre!==d.nombre||Y-p.t>250){let xe=B=>{let[K,ne]=_e(B);return[-.4,0,.4].every(F=>!t({clientX:R.left+K+F*k,clientY:R.top+ne}))},Q=(B,K)=>K.aire>B.aire?K:B,he=le.map((B,K)=>({q:B,i:K})).filter(B=>B.q.aire>=0),N=he.filter(B=>xe(B.q)),$=B=>B.find(K=>K.i<2)||(B.length?B.reduce((K,ne)=>Q(K.q,ne.q)===ne.q?ne:K):null),T=$(N)||$(he);p.i=T?T.i:le.indexOf(Q(Q(le[0],le[1]),Q(le[2],le[3])));let E=le[p.i],O=p.i===0?q.x1:p.i===1?q.x0:D,W=p.i<2?I:p.i===2?q.y0:q.y1;p.f=[.4,.6,.2,0,.8].find(B=>t({clientX:R.left+D+B*(O-D),clientY:R.top+I+B*(W-I)})===d.nombre)??.4,p.nombre=d.nombre,p.t=Y,le[p.i]={...E,dx:D+p.f*(O-D),dy:I+p.f*(W-I)}}let j=le[p.i],[J,re]=_e(j);x.dataset.lado=String(le.indexOf(j));let me=R.left-z.left,ue=R.top-z.top;x.style.left=`${me+J}px`,x.style.top=`${ue+re}px`;let ge=y.querySelector("line"),we=y.querySelector("circle");ge.setAttribute("x1",J),ge.setAttribute("y1",re),ge.setAttribute("x2",j.dx),ge.setAttribute("y2",j.dy),we.setAttribute("cx",j.dx),we.setAttribute("cy",j.dy)}return{seleccionar:b,quitar:g,colocar:v,caja:_,rectPantalla:m,material:h,actual:()=>d}}function mE(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function Gc(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let f=e(h);return typeof f=="string"?r(f):f!==!1&&(r(""),t.reset()),f};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let f of i.opciones){let d=document.createElement("button");d.type="button",d.className="boton",d.textContent=String(f),d.dataset.valor=String(f),d.addEventListener("click",()=>a(f)),h.append(d)}return t.append(h,n),t.addEventListener("submit",f=>f.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let l=document.createElement("span");l.className="kit-respuesta-etiqueta",l.textContent=i.etiqueta;let o=document.createElement("input");o.type="text",o.inputMode="decimal",o.autocomplete="off",o.placeholder="0.0",o.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),o.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(l,o,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(s,u,n),t.addEventListener("submit",h=>{h.preventDefault();let f=mE(o.value);if(!Number.isFinite(f)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),o.focus();return}a(f)}),t}var Pr=i=>document.getElementById(i),M0=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function S0({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:l}){let o={activa:!1,paso:0,marcados:0,usado:{}};function c(d){o.activa=d,o.paso=0,o.marcados=0,o.usado={};let p=Pr("paso-acciones");p&&(p.dataset.paso=""),d&&l&&l({...s||{}})}function u(d){if(!o.activa)return;for(;o.paso<i.length&&i[o.paso].hecho(d);)o.paso++;let p=Math.min(o.paso+1,i.length),b=o.paso>=i.length;Pr("paso-num").textContent=b?"¡Listo!":`Paso ${p} de ${i.length}`,b&&n?.(),Pr("paso-texto").textContent=b?t:M0(i[o.paso],d);let g=b?null:i[o.paso],m=g?.acciones,_=Pr("paso-acciones");if(_.dataset.paso!==String(b?-1:o.paso)){_.dataset.paso=String(b?-1:o.paso);let v=(m||[]).map(([x,y])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=x,M.addEventListener("click",y),M});g?.pide&&a&&v.push(Gc(g.pide,x=>a(g.pide.variable,x,g))),_.replaceChildren(...v),_.hidden=!v.length}o.paso>o.marcados&&(e?.pasos(o.paso-o.marcados),o.marcados=o.paso),Pr("pasos-barra-txt").textContent=`${p}/${i.length}`,Pr("pasos-relleno").style.width=`${Math.min(o.paso,i.length)/i.length*100}%`,Pr("pasos-pastilla").textContent=b?"¡Listo!":`Paso ${p} · ${i[o.paso].titulo}`,r?.(o.paso),document.querySelectorAll("#pasos-lista li").forEach((v,x)=>{v.dataset.estado=x<o.paso?"hecho":x===o.paso?"actual":"",v.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<o.paso?" (hecho)":""}`)})}function h(d){let p=i[o.paso];return p?{paso:p,n:o.paso+1,de:i.length,texto:M0(p,d),control:typeof p.control=="function"?p.control(d):p.control,sentido:p.sentido?.(d)??0,cadaCuadro:!!p.cadaCuadro}:null}function f(d=Pr("pasos-lista")){d.replaceChildren(...i.map((p,b)=>{let g=document.createElement("li");return g.textContent=p.titulo,g.dataset.corto=p.corto||p.titulo,g.dataset.k=String(b),g}))}return{G:o,reiniciar:c,evaluar:u,actual:h,llenarLista:f,pasos:i}}var Hc=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function E0(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function T0(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(l=>l.ok),a=r.length?Math.min(...r.map(l=>l.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([l,o])=>[o,String(i.errores[l]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":Hc(a)]]}function w0(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}function A0(i,{sesion:e,alEntrar:t,alSalir:n}={}){let r=i.filter(a=>a.f).map(a=>({e:a,activo:!1}));return{revisar(a){let s=[];for(let l of r){let o=!!l.e.f(a);o&&!l.activo?(l.e.cuenta&&e?.error(l.e.id),s.push(l.e),t?.(l.e,a)):!o&&l.activo&&n?.(l.e,a),l.activo=o}return s},reiniciar(){for(let a of r)a.activo=!1},activos:()=>r.filter(a=>a.activo).map(a=>a.e.id)}}var fi=i=>document.getElementById(i);function ti(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function R0({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:l=()=>{},aplicar:o,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},f={activo:!1,t0:0,reloj:0,i:0},d=t?.length?t:e?[e]:[],p=()=>d[f.i],b=new Proxy({},{get:(I,k)=>p()?.[k]});function g(I=!0,k="preguntas"){fi("prueba").hidden=!I,I&&(k==="preguntas"&&(h.i=0,h.aciertos=0,m()),fi("prueba-cerrar").focus())}function m(){let[I,k,V,X]=i[h.i],U=fi("prueba-cuerpo"),q=document.createElement("p");q.className="prueba-num",q.textContent=`Pregunta ${h.i+1} de ${i.length}`;let ie=document.createElement("p");ie.className="prueba-pregunta",ie.textContent=I,ie.id="prueba-q";let le=document.createElement("div");le.className="prueba-ops",le.setAttribute("role","group"),le.setAttribute("aria-labelledby","prueba-q");let _e=document.createElement("p");_e.className="prueba-explica",_e.hidden=!0;let Y=document.createElement("div");Y.className="prueba-botones";let j=k.map((J,re)=>re);if(c)for(let J=j.length-1;J>0;J--){let re=Math.floor(Math.random()*(J+1));[j[J],j[re]]=[j[re],j[J]]}j.forEach(J=>{let re=k[J],me=document.createElement("button");me.type="button",me.className="prueba-op",me.textContent=re,me.dataset.k=String(J),me.addEventListener("click",()=>{let ue=J===V;ue&&h.aciertos++,n?.pregunta(ue),le.querySelectorAll("button").forEach(we=>{we.disabled=!0,+we.dataset.k===V&&(we.dataset.estado="bien")}),ue||(me.dataset.estado="mal"),_e.textContent=(ue?"¡Correcto! ":`No: es «${k[V]}». `)+X,_e.hidden=!1;let ge=h.i===i.length-1;Y.replaceChildren(ti(ge?"Ver resultado":"Siguiente",()=>{ge?_():(h.i++,m())},!0)),Y.querySelector("button").focus()}),le.appendChild(me)}),Y.append(ti("Saltar al reto",v)),h.i===0&&r&&Y.append(ti("Resumen de la sesión",()=>{g(!1),r(!0)})),U.replaceChildren(q,ie,le,_e,Y)}function _(){n?.examen(h.aciertos,i.length);let I=document.createElement("p");I.className="prueba-resultado",I.textContent=`${h.aciertos} de ${i.length} bien`;let k=document.createElement("p");k.className="prueba-explica",k.textContent=h.aciertos===i.length?a:s;let V=document.createElement("div");V.className="prueba-botones",V.append(ti("Reto práctico",v,!0),ti("Repetir preguntas",()=>g(!0))),fi("prueba-cuerpo").replaceChildren(I,k,V)}function v(){let I=document.createElement("p");I.className="prueba-pregunta",I.textContent=b.titulo;let k=document.createElement("p");k.className="prueba-explica",k.textContent=b.texto;let V=document.createElement("div");V.className="prueba-botones",V.append(ti(b.boton,A,!0));let X=[I,k,V];if(d.length>1){let U=document.createElement("p");U.className="prueba-num",U.textContent=`Reto ${f.i+1} de ${d.length}`,X.unshift(U),V.append(ti("Otro reto",()=>{L(f.i+1),v()}))}fi("prueba-cuerpo").replaceChildren(...X)}let x=null,y=null,M=document.documentElement;function S(){y?.disconnect(),y=null,x?.remove(),x=null,M.style.removeProperty("--reto-alto")}function R(){S();let I=p(),k=I?.pide;if(!u||!k)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let V=document.createElement("p");V.className="paso-texto",V.textContent=I.datos?.texto||I.texto;let X=document.createElement("div");X.className="kit-reto-respuesta",X.append(Gc({etiqueta:k.etiqueta,unidad:k.unidad,opciones:k.opciones,boton:k.boton||"Listo"},q=>u.alResponder(k.variable,q,I))),x.append(V,X),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let U=()=>{x&&M.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};U(),typeof ResizeObserver=="function"&&(y=new ResizeObserver(U),y.observe(x))}function L(I){return!f.activo&&d.length&&(f.i=(I%d.length+d.length)%d.length),p()}function A(){g(!1),o&&p().arranque&&o({...p().arranque}),p().empezar?.(p()),Object.assign(f,{activo:!0,t0:performance.now()}),fi("reto-reloj").hidden=!1,clearInterval(f.reloj),f.reloj=setInterval(()=>{let I=b.limite-(performance.now()-f.t0);fi("reto-reloj").textContent=`Reto · ${Hc(Math.max(0,I))}`,fi("reto-reloj").classList.toggle("poco",I<2e4),I<=0&&D(!1,b.fueraDeTiempo,"tiempo")},250),R(),p().alEmpezar?.(p())}function z(I,{final:k=!1}={}){if(!f.activo)return null;let V=(p().condiciones||[]).find(X=>X.f&&!X.f(I));return V?k?(D(!1,`Faltó: ${V.texto.charAt(0).toLowerCase()}${V.texto.slice(1)}.`,"condicion"),!1):null:(D(!0),!0)}function D(I,k="",V=I?"logrado":"tiempo"){if(!f.activo)return;let X=performance.now()-f.t0;f.activo=!1,clearInterval(f.reloj),fi("reto-reloj").hidden=!0,S();let U=p();n?.reto({ok:I,ms:Math.round(X),motivo:V,...U.id?{reto:U.id}:{}});let q=document.createElement("p");q.className="prueba-resultado",q.textContent=I?`¡Lo lograste en ${Hc(X)}!`:"Esta vez no";let ie=document.createElement("p");ie.className="prueba-explica",ie.textContent=I?typeof U.bien=="function"?U.bien(X):U.bien:k;let le=document.createElement("div");le.className="prueba-botones",I&&d.length>1?le.append(ti("Siguiente reto",()=>{L(f.i+1),v()},!0),ti("Repetir reto",A)):le.append(ti("Repetir reto",A,!0)),le.append(ti("Cerrar",()=>g(!1))),n&&r&&le.append(ti("Resumen de la sesión",()=>{g(!1),r(!0)})),fi("prueba-cuerpo").replaceChildren(q,ie,le),fi("prueba").hidden=!1,le.querySelector("button").focus(),I&&l(30)}return{abrir:g,mostrarReto:v,empezarReto:A,terminarReto:D,revisar:z,irReto:L,actual:p,retos:d,reto:f,estado:h,campo:()=>x}}function C0(i,e={}){let t=(i.condiciones||[]).map(n=>n.texto.charAt(0).toLowerCase()+n.texto.slice(1)).join("; ");return{id:i.id,titulo:i.titulo||"Reto",texto:t?`${i.texto} Debes cumplir: ${t}.`:i.texto,boton:`Empezar reto (${i.tiempo_s} s)`,limite:i.tiempo_s*1e3,arranque:i.arranque||{},condiciones:i.condiciones||[],pide:i.pide||null,bien:"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo.",datos:i,...e}}var gE=1e6,bp=1e6,_E=`
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,vE=`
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
}`;function P0({color:i="8CC4EC",opacidad:e=.55}={}){let t={uColor:{value:new Ie("#"+i)},uOpacidad:{value:e},uNivel:{value:bp},uSol:sa,uAtenuar:Bo},n=r=>{let a=new mn({vertexShader:_E,fragmentShader:vE,transparent:!0,depthWrite:!1,side:r?en:Ri,uniforms:{...t,uFondo:{value:r?1:0}}});return a.userData.tipo="liquido",a.userData.hex=i,a};return{frente:n(!1),fondo:n(!0),uniforms:t}}function xp(i,e){e?.color&&(i.uColor.value.set("#"+e.color),i.uOpacidad.value=Math.min(1,e.opacidad??.55))}function bE(i){let e=i.attributes.position,t=i.index,n=new C,r=t?t.count:e.count,a=new Float32Array(r*3);for(let s=0;s<r;s++)n.fromBufferAttribute(e,t?t.getX(s):s),a[s*3]=n.x,a[s*3+1]=n.y,a[s*3+2]=n.z;return a}function xE(i,e,t,n){let r=0,a=[[0,0,0],[0,0,0],[0,0,0]],s=[];for(let l=0;l<i.length;l+=9){for(let o=0;o<3;o++)a[o][0]=i[l+o*3]-t,a[o][1]=i[l+o*3+1]-e,a[o][2]=i[l+o*3+2]-n;if(!(a[0][1]>=0&&a[1][1]>=0&&a[2][1]>=0)){s.length=0;for(let o=0;o<3;o++){let c=a[o],u=a[(o+1)%3];if(c[1]<=0&&s.push(c),c[1]<=0!=u[1]<=0){let h=c[1]/(c[1]-u[1]);s.push([c[0]+(u[0]-c[0])*h,0,c[2]+(u[2]-c[2])*h])}}for(let o=1;o+1<s.length;o++){let c=s[0],u=s[o],h=s[o+1];r+=c[0]*(u[1]*h[2]-u[2]*h[1])-c[1]*(u[0]*h[2]-u[2]*h[0])+c[2]*(u[0]*h[1]-u[1]*h[0])}}}return r/6}function _s(i,{contenido:e=null,tabla:t=null,raiz:n=null}={}){let r=i.isMesh?i:null;if(r||i.traverse(y=>{!r&&y.isMesh&&(r=y)}),!r)throw new Error(`${i.name}: no tiene malla`);r.updateWorldMatrix(!0,!1);let a=P0();r.material=a.frente,r.renderOrder=-1;let s=new At(r.geometry,a.fondo);s.renderOrder=-2,s.raycast=()=>{},r.add(s);let l=bE(r.geometry),o=new Float32Array(l.length),c=-1/0;for(let y=1;y<l.length;y+=3)c=Math.max(c,l[y]);let u=[];for(let y=0;y<l.length;y+=3)l[y+1]>c-2e-4&&u.push(new C(l[y],l[y+1],l[y+2]));let h=new Be().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),f=1,d={nodo:i,malla:r,contenido:e,tabla:t,uniforms:a.uniforms,nivel:bp,total:0,cap:0,pico:new C,centro:new C,eje:new C(0,1,0),radio:0,calibracion:1,bocaY:0,inclinacion:0,_v:-1,get volumen(){return e?e.volumen:d._manual??0},set volumen(y){if(e)throw new Error("con contenido, el volumen cambia con agregar/sacar");d._manual=y},actualizar(y=!1){r.updateWorldMatrix(!0,!1);let M=r.matrixWorld,S=y||!M.equals(h);S&&(h.copy(M),_());let R=d.volumen;return(S||Math.abs(R-d._v)>1e-6)&&(d._v=R,d.nivel=x(R),a.uniforms.uNivel.value=d.nivel),r.visible=R>.005,e?.apariencia&&xp(a.uniforms,e.apariencia()),d},capacidad:()=>d.cap,exceso:()=>Math.max(0,d.volumen-d.cap),alturaDe:y=>x(y),pintar:y=>xp(a.uniforms,y)},p=0,b=0,g=0,m=0;function _(){let y=r.matrixWorld.elements;p=1/0,b=-1/0,g=0,m=0;for(let L=0;L<l.length;L+=3){let A=l[L],z=l[L+1],D=l[L+2],I=y[0]*A+y[4]*z+y[8]*D+y[12],k=y[1]*A+y[5]*z+y[9]*D+y[13],V=y[2]*A+y[6]*z+y[10]*D+y[14];o[L]=I,o[L+1]=k,o[L+2]=V,g+=I,m+=V,k<p&&(p=k),k>b&&(b=k)}g/=l.length/3,m/=l.length/3,d.total=v(b+1),d.centro.set(0,0,0);let M=1/0,S=new C;for(let L of u)S.copy(L).applyMatrix4(r.matrixWorld),d.centro.add(S),S.y<M&&(M=S.y,d.pico.copy(S));d.centro.divideScalar(u.length||1),d.radio=0;for(let L of u)S.copy(L).applyMatrix4(r.matrixWorld),d.radio=Math.max(d.radio,Math.hypot(S.x-d.centro.x,S.z-d.centro.z));d.bocaY=d.centro.y,d.fondoY=p;let R=new C(0,1,0).applyMatrix3(new We().setFromMatrix4(r.matrixWorld)).normalize();d.inclinacion=Math.acos(Math.min(1,Math.max(-1,R.y))),d.cap=Math.min(d.total,v(M)),d.eje.set(0,1,0).applyMatrix3(new We().setFromMatrix4(r.matrixWorld)).normalize()}function v(y){return Math.abs(xE(o,y,g,m))*gE*f}function x(y){if(!(y>0))return-bp;if(y>=d.total)return b+1e-4;let M=p,S=b;for(let R=0;R<32;R++){let L=(M+S)/2;v(L)<y?M=L:S=L}return(M+S)/2}if(d.actualizar(!0),t?.length>1&&d.inclinacion<.02){if(!n){let L=i.name.replace(/_liquido$/,"");for(let A=i.parent;A&&!n;A=A.parent)A.name===L&&(n=A)}n||(n=i.parent);let[y,M]=t[Math.round((t.length-1)*.6)],S=n.localToWorld(new C(0,M,0)).y,R=v(S);R>0&&y>0&&(f=y/R,d.calibracion=f,d.actualizar(!0))}return d}var yE=9.81;function L0(i){let e=P0({opacidad:.7}),t=new At(new ut,e.frente);t.renderOrder=-1,t.visible=!1,t.raycast=()=>{},t.frustumCulled=!1,i.add(t);let n="";return{malla:t,mostrar(r,a,s){let l=r.map(o=>`${o.x.toFixed(4)},${o.y.toFixed(4)},${o.z.toFixed(4)}`).join("|")+a.toFixed(5);l!==n&&(n=l,t.geometry.dispose(),t.geometry=new ir(new nr(r),Math.max(8,r.length*2),a,6,!1)),s&&xp(e.uniforms,{...s,opacidad:Math.max(.6,s.opacidad)}),t.visible=!0},ocultar(){t.visible=!1}}}function I0(i,{hasta:e,crecer:t=.35,ritmo:n=()=>null,alLlegar:r}={}){let a=i.position.y,s=i.scale.clone(),l="espera",o=0,c=0,u=0,h=!1;return i.visible=!1,{get fase(){return l},soltar(){h=!0,l==="espera"&&(l="crece",o=0)},paso(d){if(l==="espera"){let p=n();if(p==null&&!h){i.visible=!1;return}if(u+=d,h||u>=p)u=0,l="crece",o=0;else{i.visible=!1;return}}if(l==="crece"){o+=d;let p=Math.min(1,o/t);i.visible=!0,i.position.y=a,i.scale.copy(s).multiplyScalar(.3+.7*p),p>=1&&(l="cae",c=0);return}l==="cae"&&(c+=yE*d,i.position.y-=c*d*(1/(i.parent?.getWorldScale(new C).y||1)),i.position.y<=e&&(i.visible=!1,i.position.y=a,l="espera",h=!1,r?.()))}}}function vs(i,e,t="y"){var a;let n=Math.max(0,e);i.visible=n>.001,(a=i.userData).escala0||(a.escala0=i.scale.clone());let r=i.userData.escala0;t==="uniforme"?i.scale.copy(r).multiplyScalar(n):i.scale.set(r.x,r.y*n,r.z)}function D0(i){i.traverse(e=>{e.isMesh&&(e.material.transparent=!0,e.material.opacity=1,e.renderOrder=-.5)})}var ME=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,SE=i=>i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055,EE=i=>{let e=parseInt(String(i).replace("#",""),16);return[e>>16&255,e>>8&255,e&255].map(t=>ME(t/255))},TE=i=>i.map(e=>Math.round(Math.min(1,Math.max(0,SE(e)))*255).toString(16).padStart(2,"0")).join("").toUpperCase();function N0(i){let e=0,t=[0,0,0];for(let[n,r]of i){if(!(r>0)||!n)continue;let a=EE(n);for(let s=0;s<3;s++)t[s]+=a[s]*r;e+=r}return e?TE(t.map(n=>n/e)):null}var wE=1e-14,AE=1e3;function RE(i,e){let t=10**-i,n=10**(i-14);return e>0&&i<7&&e>t?{eq:e,k:t*t/(e-t)}:e<0&&i>7&&-e>n?{eq:e,k:n*n/(-e-n)}:{eq:t-n,k:AE}}function CE(i){let e=0,t=0,n=0,r=0,a=0,s=0;for(let[h,f,d]of i){if(!(f>0)||h==null)continue;let{eq:p,k:b}=RE(h,d);e+=f,t+=p*f,p>0?(n+=Math.log(b)*p*f,r+=p*f):p<0&&(a+=Math.log(b)*-p*f,s+=-p*f)}if(!e)return null;let l=Math.abs(t)/e,o=t>0?Math.exp(n/r):t<0?Math.exp(a/s):1,c=l>0?(-o+Math.sqrt(o*o+4*o*l))/2:0,u=(c+Math.sqrt(c*c+4*wE))/2;return t>=0?-Math.log10(u):14+Math.log10(u)}var PE=(i,e,t,n)=>t>0?e+(i-e)*Math.exp(-n/t):e;function U0(i){let e=Array.isArray(i)?i:i?.sustancias||[];return Object.fromEntries(e.map(t=>[t.id,t]))}var yp=i=>Object.keys(i).filter(e=>i[e]>1e-6).sort().join(","),O0=4.18,LE=2257,F0={solido:10,disuelto:5};function Mp(i,{sustancia:e=null,mL:t=0,gramos:n={},temperatura:r=20,ambiente:a=20,ebullicion:s=100}={}){let l={partes:{},solidos:{},disuelto:{},cristales:{},suspendido:0,temperatura:r,ambiente:a,ebullicion:s,get volumen(){let _=0;for(let v in this.partes)_+=this.partes[v];return _},agregar(_,v,x={}){if(_&&typeof _=="object")return c(this,_);let y=i[_];if(!y||!(v>0))return this;let M=x.gramos||{},S=o(),R=y.base||(y.solidos?.length||y.disuelto?.length?"agua":y.id);S.partes[R]=v;for(let L of y.solidos||[])S.solidos[L.id]=M[L.id]??F0.solido*v/100;for(let L of y.disuelto||[])S.disuelto[L.id]=M[L.id]??F0.disuelto*v/100;return S.suspendido=x.suspendido??(y.turbidez_al_agitar?1:0),S.temperatura=x.temperatura??this.ambiente,c(this,S)},sacar(_,{solidos:v="suspendido"}={}){let x=this.volumen,y=o();if(!(x>0)||!(_>0))return y;let M=Math.min(1,_/x),S=M>.97;for(let R in this.partes){let L=this.partes[R]*M;y.partes[R]=L,this.partes[R]-=L}for(let R in this.disuelto){let L=this.disuelto[R]*M;y.disuelto[R]=L,this.disuelto[R]-=L}if(v!=="ninguno"){let R=v==="todo"||S?1:this.suspendido*M;for(let A in this.solidos){let z=this.solidos[A]*R;y.solidos[A]=z,this.solidos[A]-=z}y.suspendido=v==="todo"||S?this.suspendido:1,Object.values(this.solidos).reduce((A,z)=>A+z,0)>1e-9&&this.suspendido<1&&(this.suspendido=Math.max(0,(this.suspendido-R)/(1-R+1e-12)))}return y.temperatura=this.temperatura,u(this),y},agitar(_=1){this.suspendido=Math.max(this.suspendido,Math.min(1,_))},paso(_){if(this.suspendido>0){let v=b(this);this.suspendido=v>0?this.suspendido*Math.exp(-_/(v/3)):0,this.suspendido<.001&&(this.suspendido=0)}return this},calentar(_,v){let x=this.volumen;if(!(x>.01))return this.temperatura=Math.min(this.temperatura+v*_/40,300),p(this),0;let y=v*_,M=(this.ebullicion-this.temperatura)*x*O0;return y<=M?(this.temperatura+=y/(x*O0),0):(y-=Math.max(0,M),this.temperatura=this.ebullicion,this.evaporar(y/LE))},enfriar(_,v=240){this.temperatura=PE(this.temperatura,this.ambiente,v,_)},evaporar(_){let v=this.volumen,x=Math.min(v,_);if(!(x>0))return 0;for(let y in this.partes)this.partes[y]-=this.partes[y]/v*x;return u(this),f(this),x},hierve(){return this.volumen>.01&&this.temperatura>=this.ebullicion-1e-6},seco(){return this.volumen<=.01},sedimento(){let _=0;for(let v in this.solidos)_+=this.solidos[v];return _*(1-this.suspendido)},costra(){let _=0;for(let v in this.cristales)_+=this.cristales[v];return _+(this.seco()?this.sedimento():0)},ph(){return this.volumen>.01?CE(Object.entries(this.partes).map(([_,v])=>[i[_]?.ph??7,v,i[_]?.acido_neto_mol_L])):null},identificar(){let _=`${yp(this.partes)}|${yp(this.solidos)}|${yp(this.disuelto)}`;for(let x of Object.values(i))if(`${x.base||(x.solidos?.length||x.disuelto?.length?"agua":x.id)}|${(x.solidos||[]).map(S=>S.id).sort().join(",")}|${(x.disuelto||[]).map(S=>S.id).sort().join(",")}`===_)return x.id;let v=null;for(let x in this.partes)(!v||this.partes[x]>this.partes[v])&&(v=x);return v},apariencia(){let _=this.volumen;if(!(_>0))return{color:null,opacidad:0,turbidez:0,colorTurbio:null};let v=Object.entries(this.partes).map(([z,D])=>[i[z]||{},D]),x=N0(v.map(([z,D])=>[z.color,D]))||"8CC4EC",y=v.reduce((z,[D,I])=>z+(D.opacidad??.55)*I,0)/_,M=v.reduce((z,[D,I])=>z+(D.turbidez??0)*I,0)/_,S=0;for(let z in this.solidos)S+=this.solidos[z];let R=Math.min(g(this),7.5*S*this.suspendido/_),L=Math.min(1,M+R*(1-M)),A=R>0?m(this):null;return{color:R>0?N0([[x,1-R*.85],[A,R*.85]]):x,opacidad:y+(1-y)*L*.8,turbidez:L,colorTurbio:A}},clonar(){let _=o();return c(_,this,!1),_}};function o(){return Mp(i,{ambiente:l.ambiente,ebullicion:l.ebullicion,temperatura:l.ambiente})}return e&&l.agregar(e,t,{gramos:n,temperatura:r}),l;function c(_,v,x=!0){let y=_.volumen,M=v.volumen,S=Object.values(_.solidos).reduce((L,A)=>L+A,0),R=Object.values(v.solidos).reduce((L,A)=>L+A,0);y+M>0&&(_.temperatura=(_.temperatura*y+v.temperatura*M)/(y+M)),S+R>0&&(_.suspendido=(_.suspendido*S+v.suspendido*R)/(S+R));for(let L of["partes","solidos","disuelto","cristales"])for(let A in v[L])_[L][A]=(_[L][A]||0)+v[L][A];if(Object.keys(_.cristales).length&&_.volumen>.01&&d(_),x){for(let L of["partes","solidos","disuelto","cristales"])v[L]={};v.suspendido=0}return _}function u(_){for(let v of["partes","solidos","disuelto","cristales"])for(let x in _[v])_[v][x]<1e-9&&delete _[v][x]}function h(_){for(let v of Object.values(i))for(let x of v.disuelto||[])if(x.id===_&&x.solubilidad_g_por_100_g_de_agua)return x.solubilidad_g_por_100_g_de_agua;return 1/0}function f(_){let v=_.volumen;for(let x in _.disuelto){let y=v<=.01?0:h(x)*v/100,M=_.disuelto[x]-y;M>0&&(_.disuelto[x]-=M,_.cristales[x]=(_.cristales[x]||0)+M)}u(_)}function d(_){let v=_.volumen;for(let x in _.cristales){let y=Math.max(0,h(x)*v/100-(_.disuelto[x]||0)),M=Math.min(y,_.cristales[x]);_.cristales[x]-=M,_.disuelto[x]=(_.disuelto[x]||0)+M}u(_)}function p(_){f(_)}function b(_){for(let v of Object.values(i))if(v.reposo_s&&(v.solidos||[]).some(x=>_.solidos[x.id]>0))return v.reposo_s;return 20}function g(_){for(let v of Object.values(i))if(v.turbidez_al_agitar&&(v.solidos||[]).some(x=>_.solidos[x.id]>0))return v.turbidez_al_agitar;return .85}function m(_){for(let v of Object.values(i))if(v.color_turbio&&(v.solidos||[]).some(x=>_.solidos[x.id]>0))return v.color_turbio;for(let v of Object.values(i))for(let x of v.solidos||[])if(_.solidos[x.id]>0&&x.color)return x.color;return"B9A377"}}var B0=new Set,z0=window.__avisosError||(window.__avisosError=[]),Sp="",ur=null,bs=null,IE=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,DE=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function Ui(i,e=""){let t=DE(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),B0.has(n)||(B0.add(n),console.error(`[${Sp||"kit"}] ${e}`,i),IE.test(t))?!1:(z0.push(n),G0(),!0)}function k0(i=""){if(Sp=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&Ui(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}Ui(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>Ui(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>Ui("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function G0(){if(!document.body){addEventListener("DOMContentLoaded",G0,{once:!0});return}if(!ur){document.getElementById("aviso-error")?.remove(),ur=document.createElement("div"),ur.id="aviso-error",ur.setAttribute("role","alert"),ur.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",bs=document.createElement("div"),bs.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{ur.hidden=!0}),ur.append(e,bs,t),document.body.append(ur)}bs.textContent="";for(let e of z0.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,bs.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${Sp||"instrumento"} · ${NE()}`,bs.append(i),ur.hidden=!1}function NE(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var H0="codice-lienzo-seguro";var OE=()=>{try{return localStorage.getItem(H0)==="1"}catch{return!1}},Ep=new URLSearchParams(location.search).get("seguro");if(Ep==="0")try{localStorage.removeItem(H0)}catch{}var ZC={activo:Ep==="1"||Ep!=="0"&&OE(),porVigia:!1};function V0({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,l=!1,o={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),l||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return o;r=u;try{if(!t())return o;let f=e();if(!f||!f.width||f.getBoundingClientRect().width<2)return o;let d=f.getContext("webgl2")||f.getContext("webgl");if(!d||d.isContextLost())return o;let p=[255,255,255,255],b=[0,0,0,0],g=d.drawingBufferWidth,m=d.drawingBufferHeight,_=new Uint8Array(Math.max(g,m)*4),v=y=>{for(let M=0;M<y*4;M++){let S=M&3;_[M]<p[S]&&(p[S]=_[M]),_[M]>b[S]&&(b[S]=_[M])}};for(let y=0;y<12;y++)d.readPixels(0,Math.floor(m*(y+.5)/12),g,1,d.RGBA,d.UNSIGNED_BYTE,_),v(g),d.readPixels(Math.floor(g*(y+.5)/12),0,1,m,d.RGBA,d.UNSIGNED_BYTE,_),v(m);let x=b.every((y,M)=>y-p[M]<=4);if(a++,o.revisiones=a,o.ultima={plano:x,alfa:b[3]},!x)return s=0,o;if(o.planas++,++s>=2){l=!0;let y="";try{y=n?.()||""}catch{}Ui(`${i} quedó vacía${y?` (${y})`:""}`,"3D")}}catch{}return o};return c.estado=o,c}var FE=1.25,UE=160;function j0({holgura:i=1.25,cuadros:e=160}={}){FE=Math.max(1,i),UE=Math.max(8,e|0)}var Vc=["ligera","media","alta"],jc={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},BE=1e3/24,zE=1e3/12,kE=45,GE=250,HE=3e3;function VE(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var jE=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,WE=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function qE(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function XE({gl:i,nav:e=globalThis.navigator||{}}={}){let t=VE(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",l="equipo con memoria y tarjeta suficientes";return jE.test(t)?(s="ligera",l=`dibujo por software (${t})`):n&&n<=2?(s="ligera",l=`memoria de ${n} GB`):WE.test(t)?(s="ligera",l=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",l=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:l,gpu:t,mem:n??null,nucleos:r}}function W0({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=Vc.includes(n)?n:null,a=XE({gl:i?.getContext?.()||qE()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return jc[s.nivel]},dpr(p=globalThis.devicePixelRatio||1){return Math.min(p,jc[s.nivel].dpr)},dprCampo(p=globalThis.devicePixelRatio||1){return Math.min(p,jc[s.nivel].dprCampo)},poner:h,bajar:f,cuadro:d,cps:0},l=0,o=[],c=0;function u(p=!1){let b=jc[s.nivel];if(j0({holgura:b.holgura,cuadros:b.cuadros}),!p)try{e?.(b,s)}catch(g){console.warn("calidad:",g)}}function h(p,b=""){return!Vc.includes(p)||p===s.nivel?!1:(s.nivel=p,s.historia.push({nivel:p,razon:b,t:Math.round(performance.now())}),u(),!0)}function f(p="cuadros lentos"){let b=Vc.indexOf(s.nivel);return b>0?h(Vc[b-1],p):!1}function d(p=performance.now()){let b=p-l;if(l=p,!(b>0)||b>GE||(o.push(b),o.length<kE))return;let g=[...o].sort((_,v)=>_-v),m=g[g.length>>1];s.cps=Math.round(1e3/m),o=[],!(s.forzada||p-c<HE)&&(m>zE&&s.nivel!=="ligera"?(c=p,h("ligera",`${s.cps} cuadros por segundo`)):m>BE&&(c=p,f(`${s.cps} cuadros por segundo`)))}return u(!0),globalThis.__calidad=s,s}function q0(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],l=s?.image,o=l?.width||0,c=l?.height||0;if(!o||Math.max(o,c)<=e||s.userData?.cvLimitada)continue;let u=e/Math.max(o,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(o*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(l,0,0,h.width,h.height),s.image=h,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Tp(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),l=!(e>0&&s<e);n.visible!==l&&(n.visible=l),l||t++}),t}var KE=new URL("./sonidos/",new URL("../../mechero/sonidos.js",import.meta.url).href),YE=["gas","cerillo","encendido","collarin"],JE=.2,sn=null,xs=null,X0=!1,Vo={},Ap={},K0={},wp={},$E=i=>i*i*1.1;function ZE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,JE/n):1}function Y0(){if(!Ho())return!1;if(!sn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;sn=new i;let e=sn.createBiquadFilter(),t=sn.createBiquadFilter(),n=sn.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,xs=sn.createGain(),e.connect(t).connect(n).connect(xs).connect(sn.destination),xs.entrada=e}if(sn.state==="suspended"&&sn.resume?.(),xs.gain.setTargetAtTime($E(u0()),sn.currentTime,.03),!X0){X0=!0;for(let i of YE)fetch(new URL(i+".mp3",KE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>sn.decodeAudioData(e,t,n))).then(e=>{Vo[i]=e,Ap[i]=ZE(e),(window.__sonidosMechero||(window.__sonidosMechero=[])).push(i)}).catch(()=>{})}return!0}var J0=i=>(window.__sonidos||(window.__sonidos=[])).push("mechero:"+i);function Lr(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(K0[i]??-1e9)<n||(K0[i]=r,J0(i),!Y0()||!Vo[i]))return;let a=sn.createBufferSource(),s=sn.createGain();a.buffer=Vo[i],a.playbackRate.value=t,s.gain.value=e*(Ap[i]||1),a.connect(s).connect(xs.entrada),a.start()}function $0(i,e,t=1){let n=wp[i]||(wp[i]={on:!1,vol:1,nodo:null});n.on=!!e,n.vol=t;let r=n.on&&Ho()&&Y0()&&Vo[i];if(r&&!n.nodo){let a=sn.createBufferSource(),s=sn.createGain(),l=Vo[i];a.buffer=l,a.loop=!0,a.loopStart=.15,a.loopEnd=Math.max(.3,l.duration-.15),s.gain.setValueAtTime(1e-4,sn.currentTime),a.connect(s).connect(xs.entrada),a.start(0,.15),n.nodo={f:a,g:s},J0("bucle:"+i)}if(n.nodo)if(r)n.nodo.g.gain.setTargetAtTime(Math.max(1e-4,n.vol*.6*(Ap[i]||1)),sn.currentTime,.12);else{let{f:a,g:s}=n.nodo;n.nodo=null,s.gain.setTargetAtTime(1e-4,sn.currentTime,.08),a.stop(sn.currentTime+.5)}}var Z0=18,QE=1.5,Q0=(i,e,t)=>Math.min(t,Math.max(e,i)),ca={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};function e_(i="255,255,255"){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},.45)`),n.addColorStop(1,`rgba(${i},0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Wa(e);return r.colorSpace=Ln,r}function t_({partes:i,escena:e,camara:t,lienzo:n,contenedor:r,aviso:a=()=>{},cambio:s=()=>{},activo:l=()=>!0}){let o={...ca},c={},u=i,h=0,f=0,d=1e9,p=0,b=-1,g=null,m=null,_=null,v=!1,x=[u.mechero_flama_azul,u.mechero_flama_cono],y=u.mechero_flama_amarilla,M=u.mechero_flama_azul.position.y,S=u.mechero_flama_cono.position.y,R=y.position.y,L=u.mechero_cerillo,A=u.mechero_caja_cerillos,z={p:L.position.clone(),q:L.quaternion.clone(),padre:L.parent},D=y.clone(!0);D.visible=!1,D.position.set(0,0,0),D.scale.setScalar(.12),e.add(D);let I=u.mechero_flama_cono.clone(!0);I.visible=!1,I.scale.setScalar(.32),e.add(I);let k=new $t({color:"#ff4a1c",transparent:!0,opacity:0,blending:Ci,depthWrite:!1}),V=new At(new Pt(.0061,.0061,.05,20,1,!0),k);V.visible=!1,V.raycast=()=>{},e.add(V);let X=e_("214,224,236"),U=e_("255,170,60"),q=[];for(let ee=0;ee<7;ee++){let Me=new Ga(new Wr({map:X,transparent:!0,opacity:0,depthWrite:!1}));Me.userData.f=ee/7,Me.visible=!1,e.add(Me),q.push(Me)}let ie=new Ga(new Wr({map:U,transparent:!0,opacity:0,depthWrite:!1,blending:Ci}));ie.visible=!1,e.add(ie);let le=-1,_e=.05,Y=document.createElement("div");Object.assign(Y.style,{position:"absolute",inset:"0",pointerEvents:"none",background:"radial-gradient(circle at 50% 60%, rgba(255,190,90,.75), rgba(255,120,40,.25) 55%, rgba(255,120,40,0) 80%)",opacity:"0",transition:"opacity .5s ease-out",zIndex:"3"}),Y.className="destello-llamarada",r?.appendChild(Y);let j=new C,J=new C;function re(){let ee=u.mechero_flama_azul.parent;return ee.updateMatrixWorld(!0),j.set(0,M,0).applyMatrix4(ee.matrixWorld)}let me=()=>o.llave/90,ue=()=>o.collarin/90;function ge(){if(!o.encendido)return"apagada";let ee=ue(),Me=me();return ee<.25?"luminosa":ee<=.85?"azul":Me<.4?"calada":"sopla"}function we(ee){o[ee]=!0,c[ee]=QE,s()}let xe=()=>.35+.65*me(),Q=new C;function he(){return A.updateMatrixWorld(!0),Q.set(0,.06,0).applyMatrix4(A.matrixWorld)}let N=new St().setFromEuler(new $n(0,0,.55)),$=new St().setFromEuler(new $n(0,.4,.25)),T=new C(.0225,0,0);function E(ee,Me){L.parent!==e&&e.attach(L),L.quaternion.copy(Me),L.updateMatrixWorld(!0);let Ze=T.clone().applyQuaternion(Me);L.position.copy(ee).sub(Ze)}function O(ee=new C){return L.updateMatrixWorld(!0),ee.copy(T).applyMatrix4(L.matrixWorld)}function W(){z.padre.attach(L),L.position.copy(z.p),L.quaternion.copy(z.q),o.cerillo="guardado",h=0,D.visible=!1}function B(){return o.huele_a_gas?(a("Con olor a gas no se enciende nada: cierra la llave (palanca cruzada) y espera a que se ventile."),ei(30),!1):o.cerillo!=="guardado"?!1:o.encendido?(a("El mechero ya está encendido."),!1):(Lr("cerillo",{gan:.8}),ei(12),g={t0:performance.now(),dur:650,de:O(),q0:L.quaternion.clone()},e.attach(L),o.cerillo="encendido_lejos",h=Z0,s(),!0)}function K(){return o.cerillo==="guardado"?!1:(g=null,E(re().clone().add(J.set(.007,.003,.002)),$),o.cerillo="encendido_en_la_boca",s(),!0)}function ne(ee,Me=!0){let Ze=o.llave;ee=Q0(ee,0,90),!(Math.abs(ee-Ze)<.001)&&(o.llave=ee,Me&&Math.floor(Ze/15)!==Math.floor(ee/15)&&Lr("collarin",{gan:.35,tono:1.25,ms:220}),(ee===0||ee===90)&&Ze!==ee&&(bt.interruptor(),ei(10)),s())}function F(ee,Me=!0){let Ze=o.collarin;if(ee=Q0(ee,0,90),!(Math.abs(ee-Ze)<.001)){if(o.tubo_caliente){ae();return}o.collarin=ee,Me&&Math.floor(Ze/15)!==Math.floor(ee/15)&&Lr("collarin",{gan:.45,ms:220}),s()}}function ae(){o.quemadura||(we("quemadura"),ei(40),a("¡Quema! El tubo y el collarín siguen calientes. No los toques hasta que se enfríen."),Y.style.transition="none",Y.style.opacity="0.35",requestAnimationFrame(()=>{Y.style.transition="opacity .5s ease-out",Y.style.opacity="0"}))}let ve=ee=>{m={meta:ee===void 0?o.llave>45?0:90:ee},s()},Se=ee=>{if(o.tubo_caliente){ae();return}_={meta:ee===void 0?o.collarin>30?0:60:ee},s()},ce=new Ai,Je=new oe,Te=new pn,Re=new C;function ht(ee){let Me=n.getBoundingClientRect();Je.set((ee.clientX-Me.left)/Me.width*2-1,-((ee.clientY-Me.top)/Me.height)*2+1),ce.setFromCamera(Je,t)}let Ue=null;function ye(ee){let Me=u.mechero_llave_palanca.getWorldPosition(new C);return ht(ee),Te.set(new C(0,1,0),-Me.y),ce.ray.intersectPlane(Te,Re)?kn.radToDeg(Math.atan2(Re.z-Me.z,Re.x-Me.x)):null}function ke(ee,Me){return l()?ee==="gas"?(Ue={control:ee,a0:ye(Me),v0:o.llave,x0:Me.clientX},m=null,!0):ee==="aire"?o.tubo_caliente?(ae(),!1):(Ue={control:ee,x0:Me.clientX,v0:o.collarin},_=null,!0):ee==="cerillo"&&o.cerillo!=="guardado"?(Ue={control:ee,x0:Me.clientX,y0:Me.clientY,movio:!1},g=null,!0):!1:!1}function Qe(ee){if(Ue){if(Ue.control==="gas"){let Me=ye(ee);if(Me===null||Ue.a0===null){ne(Ue.v0+(ee.clientX-Ue.x0)*.7);return}let Ze=Me-Ue.a0;Ze=(Ze+540)%360-180,ne(Ue.v0+Ze)}else if(Ue.control==="aire")F(Ue.v0+(ee.clientX-Ue.x0)*.6);else if(Ue.control==="cerillo"){let Me=re().clone();ht(ee),t.getWorldDirection(J),Te.setFromNormalAndCoplanarPoint(J,Me),ce.ray.intersectPlane(Te,Re)&&(E(Re,N),o.cerillo="encendido_lejos",Ue.movio=!0,s())}}}function Lt(){if(!Ue)return;let ee=Ue;Ue=null,ee.control==="cerillo"&&ee.movio&&(O(J).distanceTo(re())<.03?K():s())}function gt(ee){return l()?ee==="cerillo"?o.cerillo==="guardado"?B():!1:ee==="gas"?(ve(),!0):ee==="aire"?(Se(),!0):ee==="mechero"?o.cerillo==="encendido_lejos"?K():o.tubo_caliente?(ae(),!0):!1:!1:!1}function Rt(ee){let Me=!1;for(let G of Object.keys(c))c[G]-=ee,c[G]<=0&&(delete c[G],G!=="huele_a_gas"&&(o[G]=!1),Me=!0);if(m){let G=m.meta-o.llave,qn=220*ee;ne(Math.abs(G)<=qn?m.meta:o.llave+Math.sign(G)*qn),o.llave===m.meta&&(m=null),Me=!0}if(_){let G=_.meta-o.collarin,qn=160*ee;F(Math.abs(G)<=qn?_.meta:o.collarin+Math.sign(G)*qn),o.collarin===_.meta&&(_=null),Me=!0}let Ze=me();Ze>0&&!o.encendido?o.gas_suelto_s+=ee:o.llave===0?o.gas_suelto_s=Math.max(0,o.gas_suelto_s-ee/2):o.gas_suelto_s=0,o.gas_suelto_s>10&&!o.huele_a_gas&&(o.huele_a_gas=!0,a("Huele a gas: la llave está abierta y no hay flama. Ciérrala (palanca cruzada) y espera a que se ventile."),ei(30),Me=!0),o.huele_a_gas&&o.gas_suelto_s<4&&(o.huele_a_gas=!1,Me=!0),Ze>0&&!o.encendido&&o.gas_suelto_s>2&&!v&&o.cerillo==="guardado"&&(v=!0,a("Se oye el gas salir y no hay flama: ciérralo. El cerillo encendido va primero, luego se abre el gas.")),Ze===0&&(v=!1),Ze>0&&!o.encendido&&o.cerillo==="encendido_en_la_boca"&&(o.encendido=!0,b=0,p=0,o.gas_suelto_s>3?(le=0,_e=.05+Math.min(.12,o.gas_suelto_s*.012),we("llamarada"),ei(60),Lr("encendido",{gan:1.6,tono:.72,ms:400}),Y.style.transition="none",Y.style.opacity="1",requestAnimationFrame(()=>{Y.style.transition="opacity .6s ease-out",Y.style.opacity="0"}),a("¡Llamarada! Se juntó gas antes de acercar el cerillo. Primero el cerillo encendido en la boca y luego se abre el gas, despacio.")):Lr("encendido",{gan:.6,ms:400}),o.gas_suelto_s=0,Me=!0),o.encendido&&Ze===0&&(o.encendido=!1,d=0,Me=!0),o.cerillo!=="guardado"&&(h-=ee,o.encendido&&b>=0&&(b+=ee)>1.2?(W(),b=-1,Me=!0):(h<=0&&(W(),we("cerillo_consumido"),ei(30),a("¡Ay! El cerillo se consumió hasta los dedos. Enciéndelo solo cuando ya vayas a abrir el gas.")),Me=!0));let yt=o.tipo_de_flama;o.tipo_de_flama=ge(),o.tipo_de_flama==="calada"&&yt!=="calada"&&(we("flama_calada"),Lr("encendido",{gan:.7,tono:.5,ms:600}),a("La flama se metió al tubo (se «caló»): arde abajo, junto a la boquilla, y el tubo se pone al rojo. Cierra el gas y vuelve a encender con menos aire.")),o.tipo_de_flama==="sopla"?(p+=ee,p>2.5&&(o.encendido=!1,o.tipo_de_flama="apagada",we("flama_sopla"),d=0,a("Demasiado aire: la flama se despegó de la boca y se apagó, pero el gas sigue saliendo. Cierra la llave."))):p=0,yt!==o.tipo_de_flama&&(Me=!0),o.encendido?(f+=ee*(o.tipo_de_flama==="calada"?7:1),d=0):(d+=ee,d>120&&(f=0));let jt=o.encendido?f>=20:f>=20&&d<=120;jt!==o.tubo_caliente&&(o.tubo_caliente=jt,Me=!0),(o.encendido||o.gas_suelto_s>0||le>=0||g)&&(Me=!0),$0("gas",Ze>0&&!o.encendido,.25+.6*Ze);let Wt=o.tipo_de_flama;return p0("flama",Wt==="azul"||Wt==="luminosa"||Wt==="sopla"||Wt==="calada",Wt==="azul"?2.4*(.45+.55*Ze):Wt==="calada"?.9:1.1*(.4+.6*Ze)),Me}function Ct(ee){let Me=o.tipo_de_flama,Ze=me(),yt=ue(),jt=xe(),Wt=_t=>1+_t*Math.sin(ee/53)*Math.sin(ee/31);u.mechero_llave_palanca.rotation.y=-kn.degToRad(o.llave),u.mechero_collarin.rotation.y=kn.degToRad(o.collarin);let G=Me==="azul"||Me==="sopla",qn=Me==="luminosa",ma=Me==="sopla"?.012+.004*Math.sin(ee/40):0;for(let _t of x)_t.visible=G,_t.scale.set(1+.03*Math.sin(ee/70),jt*Wt(.04)*(_t===u.mechero_flama_cono?1.15-.4*yt:1),1+.03*Math.cos(ee/61));u.mechero_flama_azul.position.y=M+ma,u.mechero_flama_cono.position.y=S+ma,y.visible=qn,y.position.y=R,y.scale.set(1+.05*Math.sin(ee/47),(.45+.55*Ze)*Wt(.08),1+.05*Math.cos(ee/59)),y.rotation.y=ee/900,I.visible=Me==="calada",I.visible&&(u.mechero_esprea.getWorldPosition(I.position),I.position.y+=.004,I.scale.setScalar(.3*Wt(.1)));let Ut=o.tubo_caliente?Me==="calada"?.55:o.encendido?.12:.12*Math.max(0,1-d/120):0;if(V.visible=Ut>.01,V.visible&&(u.mechero_canon.getWorldPosition(V.position),V.position.y+=.035,k.opacity=Ut),g){let _t=Math.min(1,(ee-g.t0)/g.dur),ni=_t*_t*(3-2*_t),_i=he(),ki=g.de.clone().lerp(_i,ni);ki.y+=Math.sin(_t*Math.PI)*.02;let el=g.q0.clone().slerp(N,ni);E(ki,el),_t>=1&&(g=null)}else o.cerillo==="encendido_lejos"&&!Ue&&L.parent===e&&O(J).distanceTo(he())>.2&&E(he(),N);if(D.visible=o.cerillo!=="guardado"&&(!g||ee-g.t0>g.dur*.55),D.visible){O(D.position),D.position.y+=.001;let _t=Math.max(.35,h/Z0);D.scale.set(.11,.12*_t*Wt(.12),.11)}let Or=Math.min(1,o.gas_suelto_s/10),dr=re();if(q.forEach((_t,ni)=>{if(_t.visible=Or>.02,!_t.visible)return;let _i=(_t.userData.f+ee/4200)%1;_t.position.set(dr.x+Math.sin(ni*2.1+ee/1800)*.012*_i,dr.y+.004+.06*_i,dr.z+Math.cos(ni*1.7)*.01*_i);let ki=.02+.07*_i*(.5+Or);_t.scale.set(ki,ki,1),_t.material.opacity=.32*Or*Math.sin(_i*Math.PI)}),le>=0){le+=16;let _t=le/700;if(ie.visible=_t<1,ie.visible){ie.position.copy(dr).add(J.set(0,.02+.03*_t,0));let ni=_e*(.4+1.4*Math.sqrt(_t));ie.scale.set(ni,ni*1.2,1),ie.material.opacity=.95*(1-_t)}else le=-1}}function Pe(ee={}){g=null,m=null,_=null,Ue=null,le=-1,ie.visible=!1;for(let Me of Object.keys(c))delete c[Me];Object.assign(o,ca,Object.fromEntries(Object.entries(ee).filter(([Me])=>Me in ca))),f=o.tubo_caliente?25:0,d=1e9,p=0,b=-1,v=!1,o.encendido&&o.llave===0&&(o.llave=90),W(),o.tipo_de_flama=ge(),s()}function it(ee=!o.encendido){if(!ee){m=null,ne(0),o.encendido&&(o.encendido=!1,o.tipo_de_flama="apagada",d=0),s();return}if(!o.encendido){if(o.huele_a_gas){B();return}o.gas_suelto_s=0,o.cerillo==="guardado"&&(B(),g=null),K(),ne(90,!1),F(60,!1),o.encendido=!0,b=0,p=0,o.tipo_de_flama=ge(),Lr("encendido",{gan:.6,ms:400}),s()}}return{Q:o,paso:Rt,dibujar:Ct,reiniciar:Pe,empezar:ke,mover:Qe,soltar:Lt,arrastrando:()=>!!Ue,tocarPieza:gt,encenderCerillo:B,acercarCerillo:K,gas:ve,aire:Se,mechero:it,puntoBoca:re,cabezaMundo:O,calor:()=>o.tipo_de_flama==="azul"?1:o.tipo_de_flama==="luminosa"?.35:o.tipo_de_flama==="sopla"?.5:o.tipo_de_flama==="calada"?.1:0}}k0("separacion");var pe=i=>document.getElementById(i),pa=(i,e,t)=>Math.min(t,Math.max(e,i)),Ms=i=>i*i*(3-2*i),fe=(i=0,e=0,t=0)=>new C(i,e,t),Dp=new URLSearchParams(location.search).get("captura"),Xc=["balanza","probeta","mechero","vaso","agitador","embudo","soporte","capsula","tripie","pinzas"],eT=Object.fromEntries(Xc.map(i=>[i,fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})])),tT=v0("separacion.json"),nT=fetch("sustancias.json").then(i=>i.json()),y_=5200,iT=1500,rT=60,Np=.035,M_=.18,aT=.65,ys=1.3,sT=.075,Vn={pesa_500:{nodo:"balanza_jinete_500g",v:"jinete_500",max:500,paso:100,muesca:!0},pesa_100:{nodo:"balanza_jinete_100g",v:"jinete_100",max:100,paso:10,muesca:!0},pesa_10:{nodo:"balanza_jinete_10g",v:"jinete_10",max:10,paso:.05,muesca:!1}},Ve={balanza:fe(-.36,0,-.1),frasco_sal:fe(-.5,0,.035),frasco_arena:fe(-.42,0,.035),probeta:fe(-.33,0,.1),piseta:fe(-.26,0,.185),azulejo:fe(-.17,0,.19),papel_filtro:fe(-.045,0,.205),vasoA:fe(.09,0,.17),soporte:fe(-.05,0,0),tripie:fe(.22,0,-.03),tela:fe(.33,0,-.17),pinzas:fe(.4,0,.2),bote:fe(.1,0,-.215),tarja:fe(-.24,0,-.215)},S_=.021,oT=.1122,Op=.2125,lT=.3,cT=.15,uT=.4,n_=[.156,.212],i_=45,r_=80,hT=160/3,dT=51,Vp=4,pT=250,a_=30,fT=8,mT=15,jo=[[0,.07477],[5,.09906],[10,.10537],[20,.11332],[30,.1189],[40,.12334],[45,.1265]],gT=4;function _T(i){let e=jo.at(-1)[1];for(let t=1;t<jo.length;t++){let[n,r]=jo[t-1],[a,s]=jo[t];if(i<=a){e=r+(s-r)*(i-n)/(a-n);break}}return .6*Math.sqrt(Math.max(0,(e-jo[0][1])*100))}var s_=[[0,.0026],[25,.01084],[50,.01852],[75,.02619],[100,.03387],[125,.04154],[150,.04922],[175,.05689],[200,.06457],[225,.07224],[250,.07992]],vT=[[0,.0122],[50,.0122+50*.001913],[100,.0122+100*.001913]],bT=.14,E_={jinete_500:0,jinete_100:0,jinete_10:0,ang:0,vel:0,fiel_quieto:!0,agarrado:"nada",en_platillo:"nada",papel_g:0,echando:!1,sal_inicial_g:0,arena_inicial_g:0,agua_probeta:0,agua_mL:0,sal_suelta_g:0,mezcla_ok:!1,dobleces:0,papel_en_embudo:!1,papel_mojado:!1,altura_anillo:lT,agitador:"vaso",vertiendo:!1,filtrado_turbio:!1,filtrado_ok:!1,rebaso:!1,papel_roto:!1,salpico:!1,tela:"mesa",capsula:"azulejo",pinzas:"mesa",agarre_flojo:!1,masa_vacia:0,masa_final:0,recuperacion_resp:0,explico:!1,papel_filtro:"mesa",sal_perdida_g:0,tarja_tapada:!1,mezcla_lista:!1,conocer:!1,e_no_disolvio:!1,e_rebaso:!1,e_roto:!1,e_salpico:!1,e_turbio_evaporado:!1,e_brinco:!1,e_sin_tela:!1,e_mano:!1,e_flojo:!1,e_llena:!1,e_caliente:!1,e_solo:!1,e_tarja:!1},w={...ca,...E_},T_={},xt=null,st=null,Kt=null,Xe=null;function w_(){let i={ambiente:20},e=t=>{let n=Mp(T_,i);if(!t)return n;for(let[r,a]of Object.entries(Object.getOwnPropertyDescriptors(n)))"value"in a&&typeof a.value!="function"&&(t[r]=a.value);return t};xt=e(xt),st=e(st),Kt=e(Kt),Xe=e(Xe)}var A_=()=>w.llave/90,xT=1.6,Kc=()=>(st?.volumen||0)+(st?.solidos.arena||0)/xT,nu=()=>st?.solidos.arena?Math.min(Vp,st.solidos.arena*.4):0;function yT(){return w.en_platillo==="papel_sal"||w.en_platillo==="papel_arena"?w.papel_g:w.en_platillo==="la_capsula"?dT+(Xe?Xe.costra()+Xe.volumen:0):0}function iu(){let i=w.jinete_500+w.jinete_100+w.jinete_10,e=yT(),t=e-i,n=w.masa_vacia,r=w.masa_final,a=w.sal_inicial_g>0?(r-n)/w.sal_inicial_g*100:0;return{...w,gas:A_(),lectura:i,carga:e,desequilibrio:t,en_cero:Math.abs(t)<=.05,tallo_toca:w.altura_anillo>=n_[0]&&w.altura_anillo<=n_[1],mezcla_mL:xt?.volumen||0,papel_mL:st?.volumen||0,papel_nivel_mL:Kc(),goteo_mL:Math.max(0,(st?.volumen||0)-nu()),filtrado_mL:Kt?.volumen||0,capsula_mL:Xe?.volumen||0,capsula_c:Xe?.temperatura??20,costra_g:Xe?.costra()||0,sal_recuperada:r-n,recuperacion:a}}var $c={};function jn(i){w[i]=!0,clearTimeout($c[i]),$c[i]=setTimeout(()=>{w[i]=!1,Ht()},iT),Ht()}var ua=W0({alCambiar:(i,e)=>{Ft.setPixelRatio(e.dpr()),i.contornoMin>0&&Vt.children.length&&Tp(Vt,i.contornoMin),Qc(),Ht()}}),Ft=new Pc({antialias:ua.p.antialias,alpha:!0,preserveDrawingBuffer:Dp==="portada"});Ft.setPixelRatio(ua.dpr());Ft.setClearColor(0,0);var Vt=new Zs,Tt=new qt(30,1,.005,10),MT=new C(-.5,.78,.55).normalize(),Cn,Ko=null,Es=null,Hn=null,jp="completa",Zc=!1,Bi=!0,Ht=()=>{Bi=!0};function R_(i){let e=kn.degToRad(Tt.fov),t=2*Math.atan(Math.tan(e/2)*Tt.aspect);return i/Math.sin(Math.min(e,t)/2)*(Tt.aspect<1?.72:1.04)}var o_={completa:[[-.02,.12,-.01],[.2,.62,1],.5,.56],balanza:[[-.36,.11,-.04],[.12,.5,1],.17],brazos:[[-.235,.125,-.085],[.05,1.5,1],.12,.15],frascos:[[-.46,.09,-.02],[.18,.55,1],.13,.14],probeta:[[-.31,.105,.13],[.15,.12,1],.07,.075],vaso:[[.09,.05,.17],[.1,.55,1],.07],papel:[[-.045,.01,.2],[.05,1,.7],.085],embudo:[[-.05,.21,.01],[.15,.45,1],.09],filtro:[[-.14,.16,.08],[.1,.45,1],.16,.17],soporte:[[-.04,.17,0],[.25,.3,1],.16,.18],verter:[[0,.22,.03],[.2,.35,1],.15,.16],evaporar:[[.1,.17,-.01],[.15,.45,1],.2,.22],tela:[[.27,.11,-.1],[.15,.55,1],.17,.18],tripie:[[.22,.15,-.03],[.2,.35,1],.14],capsula:[[.22,.215,-.03],[.15,.7,1],.075],mechero:[[.31,.08,-.1],[.3,.45,1],.19,.2],collarin:[[.22,.06,-.03],[.2,.2,1],.075],llave:[[.4,.08,-.21],[.05,1,.75],.075,.08],pinzas:[[.3,.12,.07],[.15,.5,1],.2,.21],azulejo:[[-.13,.12,.08],[.1,.5,1],.2,.22],llevar:[[.03,.1,.08],[.05,.75,1],.24,.3],residuos:[[0,.11,-.09],[.08,.75,1],.17,.2]};function Fp(i){let[e,t,n,r]=o_[i]||o_.completa,a=fe(...e);return(i==="embudo"||i==="verter")&&(a.y=w.altura_anillo-.09+(i==="verter"?.02:0)),{p:a.clone().addScaledVector(fe(...t).normalize(),R_(Tt.aspect<1&&r||n)),t:a}}function C_(i){Tt.position.copy(i.p),Cn&&(Cn.target.copy(i.t),Cn.update()),Tt.lookAt(i.t)}function P_(i,e){if(!e){C_(i),Hn=null;return}Hn={t0:performance.now(),dur:e,p0:Tt.position.clone(),p1:i.p,q0:Cn.target.clone(),q1:i.t}}function Dr(i,e=!1){Qc(),Zc=!1,jp=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),P_(Fp(i),e?0:850)}function Qc(){let i=pe("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Ft.setSize(e,t,!1),Ft.domElement.style.width=`${e}px`,Ft.domElement.style.height=`${t}px`,Tt.aspect=e/t,Tt.updateProjectionMatrix(),Ht()}var Ne={},Ts=[],ha={},Yc={},qe={},Ir=[],Wp=null,Ot=null,ru=null,qp=null,au=null,Xp=null,Up=null,eu=null,L_=null,Jc=null,de={};function Rp(i){if(!i)return null;for(let[e,t]of Object.entries(Vn))if(i===t.nodo)return e;if(i.startsWith("balanza"))return"balanza";for(let e of["frasco_sal","frasco_arena","papel_pesar","piseta","azulejo","bote","tarja"])if(i.startsWith(e))return e;return i.startsWith("probeta")?"probeta":i.startsWith("agitador")?"agitador":i.startsWith("papel_filtro")||i==="embudo_papel"||i==="embudo_residuo"?"papel_filtro":i.startsWith("embudo")?"embudo":i==="soporte_anillo"||i==="soporte_mariposa"?"anillo":i.startsWith("soporte")?"soporte":i.startsWith("vasoA")?"vaso_mezcla":i.startsWith("vasoB")?"vaso_filtrado":i.startsWith("capsula")?"capsula":i==="tripie_tela"?"tela":i.startsWith("tripie")?"tripie":i.startsWith("pinzas")?"pinzas":i.startsWith("mechero_caja_cerillos")||i.startsWith("mechero_cerillo")?"cerillo":i.startsWith("mechero_llave")?"gas":i.startsWith("mechero_collarin")?"aire":i.startsWith("mechero_flama")?null:i.startsWith("mechero")?"mechero":null}var l_={pesa_10:["balanza_jinete_10g"],pesa_100:["balanza_jinete_100g"],pesa_500:["balanza_jinete_500g"],frasco_sal:["frasco_sal"],frasco_arena:["frasco_arena"],papel_pesar:["papel_pesar"],piseta:["piseta"],probeta:["probeta_cuerpo"],agitador:["agitador_varilla"],papel_filtro:["papel_filtro","embudo_papel"],embudo:["embudo_cuerpo"],anillo:["soporte_anillo"],vaso_mezcla:["vasoA_cuerpo"],vaso_filtrado:["vasoB_cuerpo"],capsula:["capsula_cuerpo"],tela:["tripie_tela"],pinzas:["pinzas_brazo_a","pinzas_brazo_b"],cerillo:["mechero_caja_cerillos","mechero_cerillo"],gas:["mechero_llave_palanca"],aire:["mechero_collarin"]};function qo(i){for(;i;){if(i.name&&Ne[i.name])return i.name;i=i.parent}return null}function I_(i){for(;i;){if(Ir.some(e=>e.nodo===i.name))return i.name;if(i.name==="papel_filtro")return"embudo_papel";i=i.parent}return null}var Yo=i=>i.material?.userData?.tipo,on=(i,e,t="toon")=>pp({name:i,userData:{cv_tipo:t,cv_hex:e}}),ft=(i,e,t)=>{let n=new At(i,e);return t&&(n.name=t),n};function c_(i,e,t){i.traverse(n=>{n.name&&n.name.startsWith(e)&&(n.name=t+n.name.slice(e.length))})}function ST(){let i=on("frasco_vidrio","DCEFF8","vidrio"),e=on("frasco_tapa","2B2D33"),t=on("frasco_etiqueta","FFF4D6"),n={sal:on("sal_m","F4F2EC"),arena:on("arena_m","C79A5B")};for(let I of["sal","arena"]){let k=new Xt;k.name=`frasco_${I}`;let V=ft(new Pt(.026,.026,.07,28,1,!0),i,`frasco_${I}_vidrio`);V.position.y=.035;let X=ft(new Pt(.026,.026,.003,28),i);X.position.y=.0015;let U=ft(new Pt(.0235,.0235,.04,24),n[I],`frasco_${I}_contenido`);U.position.y=.022;let q=ft(new Pt(.02,.026,.008,24,1,!0),i);q.position.y=.074;let ie=ft(new Pt(.0215,.0215,.012,24),e,`frasco_${I}_tapa`);ie.position.set(.034,.006,.02);let le=ft(new Pt(.0263,.0263,.024,28,1,!0,-.9,1.8),t);le.position.y=.038,k.add(V,X,U,q,ie,le),k.position.copy(Ve[`frasco_${I}`]),Vt.add(k),de[`frasco_${I}`]=k}let r=on("cuchara_acero","C3C4C8","metal");de.cuchara=new Xt,de.cuchara.name="cuchara";let a=ft(new fn(.075,.0015,.006),r);a.position.x=.045;let s=ft(new Zn(.008,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2),r);de.cucharada=ft(new Zn(.0062,10,6),n.sal),de.cucharada.position.y=-.002,de.cucharada.scale.y=.5,de.cuchara.add(a,s,de.cucharada),de.cuchara.visible=!1,Vt.add(de.cuchara),de.papel_pesar=new Xt,de.papel_pesar.name="papel_pesar";let l=ft(new fn(.075,6e-4,.075),on("papel_pesar_m","F7F5EE"),"papel_pesar_hoja");de.monton=ft(new Kr(.018,.012,20),n.sal,"papel_pesar_monton"),de.monton.position.y=.006,de.papel_pesar.add(l,de.monton),de.papel_pesar.visible=!1,Vt.add(de.papel_pesar),de.matSal=n.sal,de.matArena=n.arena,de.piseta=new Xt,de.piseta.name="piseta";let o=on("piseta_plastico","EAF1F5"),c=on("piseta_tapa","D9694F","coral"),u=ft(new Pt(.029,.031,.1,24),o,"piseta_cuerpo");u.position.y=.05;let h=ft(new Pt(.014,.029,.018,24),o);h.position.y=.109;let f=ft(new Pt(.015,.015,.014,20),c,"piseta_tapa");f.position.y=.125;let d=new nr([fe(0,.13,0),fe(0,.155,0),fe(-.012,.168,0),fe(-.045,.165,0)]),p=ft(new ir(d,16,.0028,8),o,"piseta_boquilla"),b=ft(new Pt(.0313,.0313,.03,24,1,!0,-.8,1.6),on("piseta_etiqueta","8CC4EC"));b.position.y=.05,de.piseta.add(u,h,f,p,b),de.piseta.position.copy(Ve.piseta),Vt.add(de.piseta),de.boquilla=fe(-.045,.165,0);let g=on("papel_filtro_m","F4F1EA");de.papel_filtro=new Xt,de.papel_filtro.name="papel_filtro";let m=.0625,_=[new tr(m,40),new tr(m,24,0,Math.PI),new tr(m,16,0,Math.PI/2)];de.formasPapel=_.map((I,k)=>{let V=ft(I,g,`papel_filtro_${k}`);return V.rotation.x=-Math.PI/2,V.position.y=6e-4+k*4e-4,V.material.side=tn,de.papel_filtro.add(V),V});let v=ft(new Kr(.031,.054,28,1,!0),g,"papel_filtro_cono");v.rotation.x=Math.PI,v.position.y=.028,de.formasPapel.push(v),de.papel_filtro.add(v),de.arenaPapel=ft(new Zn(.012,12,8),n.arena,"papel_filtro_arena"),de.arenaPapel.position.y=.012,de.arenaPapel.scale.y=.6,de.arenaPapel.visible=!1,de.papel_filtro.add(de.arenaPapel),de.papel_filtro.position.copy(Ve.papel_filtro),Vt.add(de.papel_filtro),de.azulejo=new Xt,de.azulejo.name="azulejo",de.azulejo.add(ft(new fn(.11,.006,.11),on("azulejo_m","F2F2EE"),"azulejo_cara")),de.azulejo.children[0].position.y=.003,de.azulejo.position.copy(Ve.azulejo),Vt.add(de.azulejo),de.bote=new Xt,de.bote.name="bote";let x=on("bote_m","6B7480"),y=ft(new Pt(.055,.047,.11,28,1,!0),x,"bote_cuerpo");y.position.y=.055,y.material.side=tn;let M=ft(new Pt(.047,.047,.003,24),on("bote_fondo","3B4048"));M.position.y=.0015,de.bote.add(y,M),de.bote.position.copy(Ve.bote),Vt.add(de.bote),de.tarja=new Xt,de.tarja.name="tarja";let S=on("tarja_inox","C3C6CC","metal"),R=on("tarja_fondo","8E949C");for(let[I,k,V,X]of[[.17,.012,0,-.061],[.17,.012,0,.061],[.012,.11,-.079,0],[.012,.11,.079,0]]){let U=ft(new fn(I,.006,k),S,"tarja_borde");U.position.set(V,.003,X),de.tarja.add(U)}let L=ft(new fn(.146,.002,.11),R,"tarja_fondo");L.position.y=.001,de.tarja.add(L);let A=ft(new Pt(.009,.009,.0025,16),on("tarja_coladera","4A4D55"));A.position.y=.0022,de.tarja.add(A),de.aguaTarja=ft(new fn(.144,.001,.108),new $t({color:"#8CC4EC",transparent:!0,opacity:.6}),"tarja_agua"),de.aguaTarja.position.y=.004,de.aguaTarja.visible=!1,de.tarja.add(de.aguaTarja);let z=new nr([fe(0,0,-.075),fe(0,.07,-.075),fe(0,.085,-.06),fe(0,.075,-.035)]);de.tarja.add(ft(new ir(z,14,.005,10),S,"tarja_llave")),de.tarja.position.copy(Ve.tarja),Vt.add(de.tarja),de.charco=ft(new tr(.035,28),new $t({color:"#9DB7C6",transparent:!0,opacity:.5,depthWrite:!1})),de.charco.rotation.x=-Math.PI/2,de.charco.position.set(.02,.0012,.06),de.charco.visible=!1,de.charco.raycast=()=>{},Vt.add(de.charco),de.rota=new Xt;let D=on("capsula_rota","F7F4EC");for(let I=0;I<4;I++){let k=ft(new Pt(.02,.024,.012,5,1,!1,I*1.4,1.1),D);k.position.set(Math.cos(I*1.7)*.03,.006,Math.sin(I*1.7)*.03),k.rotation.set(.3*I,I,.4),de.rota.add(k)}de.rota.visible=!1,Vt.add(de.rota),de.brincos=[];for(let I=0;I<10;I++){let k=ft(new Zn(.0011,6,4),new $t({color:"#ffffff"}));k.visible=!1,k.raycast=()=>{},Vt.add(k),de.brincos.push(k)}Jc=ft(new fn(1.32,.002,.64),on("mesa_m","C9CFD8")),Jc.position.set(.02,-.0011,-.025),Vt.add(Jc);for(let I of Object.values(de))I?.isObject3D&&I.name&&(Ne[I.name]=I)}function ET(i){c_(i.vasoA,"vaso","vasoA"),c_(i.vasoB,"vaso","vasoB");for(let[r,a]of Object.entries(i))qe[r]=a,Vt.add(a),a.traverse(s=>{s.name&&!/^mesh_\d+$/.test(s.name)&&(Ne[s.name]=s)});ST();for(let r of Object.keys(l_))ha[r]={material:Bc(),mallas:[]};qe.balanza.position.copy(Ve.balanza),qe.probeta.position.copy(Ve.probeta),qe.soporte.position.copy(Ve.soporte),qe.vasoA.position.copy(Ve.vasoA),qe.vasoB.position.set(Ve.soporte.x+.033,S_,0),qe.vasoB.rotation.y=Math.PI,qe.tripie.position.copy(Ve.tripie),qe.mechero.position.copy(Ve.tripie),qe.pinzas.position.copy(Ve.pinzas),qe.pinzas.rotation.y=Math.PI,qe.capsula.position.set(Ve.azulejo.x,.006,Ve.azulejo.z);for(let r of["soporte_tela","soporte_pinza","soporte_pinza_mariposa"])Ne[r]&&(Ne[r].visible=!1);for(let r of["vasoB_arena","vasoB_sal"])Ne[r]&&(Ne[r].visible=!1);Ne.embudo_papel.visible=!1;let e=[];Vt.traverse(r=>{r.isMesh&&r!==Jc&&r.material?.visible!==!1&&!r.material?.isMeshBasicMaterial&&e.push(r)});for(let r of e){let a=r.material,s=qo(r);a.isShaderMaterial||(r.material=pp(a));let l=Yo(r);if(l==="flama"){r.material=new $t({color:"#"+a.userData.cv_hex,transparent:!0,opacity:.8,blending:Ci,depthWrite:!1}),r.material.userData.tipo="flama",r.raycast=()=>{};continue}if(l==="liquido"||/_liquido$|_menisco$|embudo_gota/.test(s||"")){r.raycast=()=>{};continue}Ts.push(r),s&&(l==="toon"||l==="metal"||l==="coral")&&zo(r,/^(soporte_base|soporte_varilla|mechero_base|balanza_base|tripie)/.test(s)?.0011:7e-4);for(let[o,c]of Object.entries(l_)){if(!c.some(h=>{let f=r;for(;f;){if(f.name===h)return!0;f=f.parent}return!1}))continue;let u=zo(r,.0017,ha[o].material);u.visible=!1,u.renderOrder=2,u.userData.nodo=s,ha[o].mallas.push(u);for(let h=r;h;h=h.parent)h.name==="embudo_papel"&&(u.userData.enEmbudo=!0)}}for(let r of["vasoA","vasoB"])Ne[`${r}_cuerpo`].traverse(a=>{if(!a.isMesh||!a.material?.uniforms?.uOpacidad||Yo(a)!=="vidrio"||a.userData.claro)return;let s=a.material.clone();s.uniforms={...a.material.uniforms,uOpacidad:{value:bT}},s.userData={...a.material.userData},a.material=s,a.userData.claro=!0});for(let r of Object.keys(Ne))Yc[r]={p:Ne[r].position.clone(),q:Ne[r].quaternion.clone()};let t=new $t({visible:!1}),n=(r,a,s,l=[0,0,0])=>{let o=new At(a,t);return o.position.set(...l),o.userData.nombre=s,r.add(o),Ts.push(o),o};for(let r of Object.values(Vn))n(Ne[r.nodo],new Zn(.011,10,8),r.nodo);n(Ne.soporte_anillo,new Ja(.035,.009,6,20),"soporte_anillo",[0,0,.11]).rotation.x=Math.PI/2,n(Ne.agitador_varilla,new Pt(.008,.008,.2,8),"agitador_varilla",[0,.1,0]),n(Ne.mechero_llave_palanca,new Zn(.028,10,8),"mechero_llave_palanca"),n(Ne.mechero_collarin,new Pt(.016,.016,.03,12),"mechero_collarin",[0,.01,0]),n(Ne.mechero_cerillo,new Zn(.016,10,8),"mechero_cerillo",[.018,0,0]),n(Ne.pinzas_brazo_a,new fn(.2,.02,.05),"pinzas_brazo_a",[-.04,.005,0]),n(de.papel_filtro,new Pt(.06,.06,.01,16),"papel_filtro",[0,.005,0]),n(de.papel_pesar,new fn(.075,.02,.075),"papel_pesar",[0,.01,0]),Ne.probeta_liquido.scale.y=1.12,Up=_s(Ne.probeta_liquido,{tabla:vT}),Ne.probeta_menisco&&(Ne.probeta_menisco.visible=!1),ru=_s(Ne.vasoA_liquido,{contenido:xt,tabla:s_}),au=_s(Ne.vasoB_liquido,{contenido:Kt,tabla:s_}),qp=_s(Ne.embudo_liquido,{contenido:st}),Xp=_s(Ne.capsula_liquido,{contenido:Xe});for(let r of["vasoA_arena","vasoB_arena"])D0(Ne[r]);eu=L0(Vt),L_=I0(Ne.embudo_gota,{hasta:-.05,ritmo:()=>st&&st.volumen>Vp*(st.solidos.arena?1:0)+.25?pa(.9-st.volumen*.02,.12,.9):null,alLlegar:()=>bt.gota?.(.7)}),de.matCostra=Ne.capsula_sal.children[0]?.material||Ne.capsula_sal.material,Ot=t_({partes:Ne,escena:Vt,camara:Tt,lienzo:Ft.domElement,contenedor:pe("escena"),aviso:mt,cambio:Ht,activo:()=>!w.conocer&&!Rn.activo});for(let r of["mechero_flama_azul","mechero_flama_cono","mechero_flama_amarilla"])Ne[r].visible=!1;Yp()}var TT=fe();function Kp(){return Ne.balanza_platillo.getWorldPosition(TT)}function tu(){return fe(Ve.soporte.x,w.altura_anillo-oT,0)}var Bp=fe(.45,1,0).normalize();function zp(){let i=tu();return fe(i.x+.011,i.y+.095,.004)}var hr={k:0,giro:0},Nr={k:0,giro:0},mi={k:0},Zt=null,da=null;function Yp(i=0){let e=kn.degToRad(w.ang);Ne.balanza_brazo.rotation.z=e,Ne.balanza_soporte_platillo.position.y=Yc.balanza_soporte_platillo.p.y-sT*Math.sin(e);for(let m of Object.values(Vn)){let _=Ne[m.nodo],v=w[m.v];_.position.x=Np+M_*(v/m.max);let x=v/m.paso%1,y=m.muesca&&Math.min(x,1-x)>1e-6;_.position.y=Yc[m.nodo].p.y+(y?.0013:0)}qe.balanza.updateMatrixWorld(!0);let t=Kp();de.papel_pesar.visible=w.en_platillo==="papel_sal"||w.en_platillo==="papel_arena",de.papel_pesar.position.set(t.x,t.y+4e-4,t.z);let n=Math.cbrt(Math.max(0,w.papel_g)/10);de.monton.visible=w.papel_g>.01,de.monton.scale.setScalar(Math.max(.05,n)),de.monton.material=w.en_platillo==="papel_arena"?de.matArena:de.matSal,Ne.soporte_anillo.position.y=w.altura_anillo;let r=tu();qe.embudo.position.copy(r),Ne.embudo_papel.visible=w.papel_en_embudo&&w.papel_filtro==="embudo"&&!da&&Zt?.control!=="papel_filtro",de.formasPapel.forEach((m,_)=>{m.visible=_===Math.min(3,w.dobleces)}),de.papel_filtro.visible=!w.papel_en_embudo||w.papel_filtro!=="embudo"||!!da||Zt?.control==="papel_filtro",w.papel_filtro==="mesa"&&!w.papel_en_embudo&&de.papel_filtro.position.copy(Ve.papel_filtro),w.papel_filtro==="bote"&&de.papel_filtro.position.set(Ve.bote.x,.012,Ve.bote.z),w.papel_filtro==="tarja"&&de.papel_filtro.position.set(Ve.tarja.x,.004,Ve.tarja.z),de.arenaPapel.visible=(st?.solidos.arena||0)>.05&&w.papel_filtro!=="mesa",de.aguaTarja.visible=w.tarja_tapada;let a=st?.solidos.arena||0;vs(Ne.embudo_residuo,w.papel_en_embudo&&w.papel_filtro==="embudo"?Math.cbrt(a/10):0,"uniforme");let s=Ve.vasoA,l=fe(-.0449,.0895,0);if(hr.k>0){let m=zp().addScaledVector(Bp,.1).add(fe(.004,0,0)),_=new St().setFromAxisAngle(fe(0,0,1),hr.giro),v=m.clone().sub(l.clone().applyQuaternion(_));qe.vasoA.position.lerpVectors(s,v,Ms(hr.k)),qe.vasoA.quaternion.slerpQuaternions(new St,_,Ms(hr.k))}else qe.vasoA.position.copy(s),qe.vasoA.quaternion.identity();let o=fe(Ve.soporte.x+.033,S_,0),c=new St().setFromAxisAngle(fe(0,1,0),Math.PI);if(Nr.k>0){let m=Ne.capsula_cuerpo.getWorldPosition(fe()),_=fe(.0449,.0895,0),v=new St().setFromAxisAngle(fe(0,0,1),-Nr.giro),x=fe(m.x-.012,m.y+.05,m.z).sub(_.clone().applyQuaternion(v)),y=Ms(Nr.k),M=Math.sin(y*Math.PI)*.09;qe.vasoB.position.lerpVectors(o,x,y),qe.vasoB.position.y+=M,qe.vasoB.quaternion.slerpQuaternions(c,v,y)}else qe.vasoB.position.copy(o),qe.vasoB.quaternion.copy(c);if(mi.k>0){let m=Ms(Math.min(1,mi.k*1.6)),_=Ms(pa(mi.k*1.6-.6,0,1))*2,v=fe(s.x+.07,.11,s.z);qe.probeta.position.lerpVectors(Ve.probeta,v,m),qe.probeta.quaternion.setFromAxisAngle(fe(0,0,1),_)}else qe.probeta.position.copy(Ve.probeta),qe.probeta.quaternion.identity();let u=qe.agitador;if(w.agitador==="guia"&&w.papel_en_embudo){let m=zp();u.position.copy(m),u.quaternion.setFromUnitVectors(fe(0,1,0),Bp)}else{qe.vasoA.updateMatrixWorld(!0);let m=performance.now()/160,_=w.revolviendo?.012:.008,v=fe(Math.cos(w.revolviendo?m:.6)*_-.004,.004,Math.sin(w.revolviendo?m:.6)*_).applyMatrix4(qe.vasoA.matrixWorld);u.position.copy(v),u.quaternion.setFromUnitVectors(fe(0,1,0),fe(.3,1,-.12).normalize()).premultiply(qe.vasoA.quaternion)}let h=qe.capsula;h.visible=w.capsula!=="rota",de.rota.visible=w.capsula==="rota",w.capsula==="azulejo"?h.position.set(Ve.azulejo.x,.006,Ve.azulejo.z):w.capsula==="platillo"?h.position.set(t.x,t.y+5e-4,t.z):w.capsula==="tripie"?h.position.set(Ve.tripie.x,Op,Ve.tripie.z):w.capsula==="ladeada"&&h.position.set(Ve.tripie.x+.01,.2,Ve.tripie.z),h.rotation.z=w.capsula==="ladeada"?.45:0,w.capsula==="pinzas"&&Zt?.punto&&h.position.copy(Zt.punto);let f=Ne.tripie_tela;w.tela==="tripie"?f.position.copy(Yc.tripie_tela.p):f.position.set(Ve.tela.x-Ve.tripie.x,.0011,Ve.tela.z-Ve.tripie.z);let d=qe.pinzas;if(w.pinzas==="en_capsula"){let m=h.position,_=fe(1,0,.6).normalize();d.position.set(m.x+_.x*(.04+.085),m.y+.032,m.z+_.z*(.04+.085)),d.rotation.set(0,Math.atan2(_.z,-_.x)+Math.PI,-.12)}else Zt?.control==="pinzas"&&Zt.punto?(d.position.copy(Zt.punto).add(fe(.085,0,0)),d.rotation.set(0,Math.PI,0)):(d.position.copy(Ve.pinzas),d.rotation.set(0,Math.PI,0));let p=w.sal_suelta_g;vs(Ne.vasoA_sal,p>.02?Math.cbrt(p/10):0,"uniforme"),vs(Ne.vasoA_arena,xt?xt.sedimento()/10:0,"y");let b=Kt&&Kt.solidos.arena||0;vs(Ne.vasoB_arena,b>.02?Math.min(1,b/3):0,"y");let g=Xe?Xe.costra():0;vs(Ne.capsula_sal,g>.05&&Xe.volumen<8?Math.cbrt(g/10):0,"uniforme"),de.matCostra?.uniforms?.uColor&&de.matCostra.uniforms.uColor.value.set((Xe?.solidos.arena||0)>.05?"#B9915A":"#F4F2EC"),Up.volumen=w.agua_probeta;for(let m of[ru,au,qp,Xp,Up])m?.actualizar()}var u_=0;function mt(i,e=y_){pe("aviso-texto").textContent=i,pe("aviso").hidden=!1,clearTimeout(u_),u_=setTimeout(Jp,e),Ht()}function Jp(){pe("aviso").hidden=!0,Ht()}var wT=new Set(["gas_antes","tocar_caliente"]);function AT(i){wT.has(i.id)||mt(i.consecuencia,7500),(i.id==="con_la_mano"||i.id==="agarre_flojo")&&(pe("escena").classList.add("rota"),setTimeout(()=>pe("escena").classList.remove("rota"),1300)),bt.tope(.4),ei(30)}function D_(i){jn(i),w.capsula="rota",w.pinzas="mesa",Zt=null,de.rota.position.set(qe.capsula.position.x,0,qe.capsula.position.z),Xe&&(Xe.partes={},Xe.disuelto={},Xe.cristales={},Xe.solidos={}),bt.crujido?.(),Ht()}function h_(){return!w.conocer&&!Rn.activo&&w.capsula!=="rota"}function ws(i,e,t=!1){let n=Vn[i],r=pa(e,0,n.max);t&&(r=(n.muesca,Math.round(r/n.paso)*n.paso)),r=+r.toFixed(2),r!==w[n.v]&&(t&&n.muesca&&bt.pesa?.(),w[n.v]=r,w.fiel_quieto=!1,Ke())}function N_(i){let e=`papel_${i}`;return w.en_platillo==="la_capsula"?(mt("Primero quita la cápsula del platillo."),!1):w.en_platillo!=="nada"&&w.en_platillo!==e?(mt("Primero vacía en el vaso lo que ya pesaste."),!1):i==="sal"&&w.sal_inicial_g>0||i==="arena"&&w.arena_inicial_g>0?(mt(`La ${i} ya está en el vaso.`),!1):(w.en_platillo==="nada"&&(w.en_platillo=e,w.papel_g=0),w.echando=i,Ke(),!0)}function O_(){if(w.en_platillo!=="papel_sal"&&w.en_platillo!=="papel_arena")return;let i=w.en_platillo==="papel_sal"?"sal":"arena";if(w.papel_g>10.1){w.papel_g=Math.max(0,w.papel_g-.15),bt.interruptor(),mt(`Regresaste una pizca de ${i} al frasco.`,2200),Ke();return}if(w.papel_g<9.9){mt(`Todavía no llega a 10 g: el fiel sigue abajo. Echa más ${i}.`,3200);return}let e=+w.papel_g.toFixed(2);da={t0:performance.now(),cual:i,g:e},i==="sal"?(w.sal_inicial_g=e,w.sal_suelta_g+=e):(w.arena_inicial_g=e,xt.solidos.arena=(xt.solidos.arena||0)+e),zi?.anotar("pesadas",{que:i,g:e}),w.en_platillo="nada",w.papel_g=0,w.fiel_quieto=!1,bt.vertido?.(),Ke()}function F_(){if(!(mi.k>0)){if(w.agua_mL>0){mt("El agua ya está en el vaso.");return}if(w.agua_probeta>50.5){w.agua_probeta=Math.max(0,w.agua_probeta-1),bt.gota?.(.3),mt("Tiraste un poco a la tarja.",1800),Ke();return}if(w.agua_probeta<49.5){mt("Todavía no llega a 50 mL: llénala con la piseta.");return}mi={k:1e-4,sube:!0,t0:performance.now()},bt.servir?.(),Ke()}}function RT(){if(w.agitador==="guia"){w.agitador="vaso",Ke();return}if(!w.papel_en_embudo){mt("Primero arma el filtro: papel doblado, en el embudo y mojado.");return}if(xt.volumen<1){mt("El vaso ya está vacío.");return}w.agitador="guia",bt.vidrio?.(),Ke()}function U_(){if(!w.papel_en_embudo){if(w.dobleces<3){w.dobleces++,bt.interruptor(),ei(8),Ke();return}mt("Ya está en cono: toca el embudo para asentarlo.",2600)}}function B_(){if(!w.papel_en_embudo){if(w.dobleces<3){mt("Primero dobla el papel filtro en cuatro y ábrelo en cono.");return}w.papel_en_embudo=!0,w.papel_filtro="embudo",bt.vidrio?.(),Ke()}}function z_(){if(!w.papel_en_embudo){mt("Mantén el dedo sobre la piseta para llenar la probeta.");return}if(!w.papel_mojado){w.papel_mojado=!0,st.agregar("agua",2),bt.gota?.(.6),Ke();return}st.agregar("agua",5),bt.gota?.(.5),mt("Enjuagaste el papel con 5 mL de agua: también baja al vaso de abajo.",2600),Ke()}function k_(){return w.papel_en_embudo?!1:w.agua_mL>0?(mt("El agua ya está en el vaso de la mezcla."),!1):(w.echando="agua",Ke(),!0)}function G_(){return xt.volumen<.5?(mt("El vaso de la mezcla ya está vacío."),!1):w.papel_en_embudo?(w.vertiendo="A",Ke(),!0):(mt("Primero arma el filtro: el papel en cono, en el embudo."),!1)}function H_(){return Kt.volumen<.5?(mt("Todavía no hay filtrado en el vaso de abajo."),!1):w.capsula!=="tripie"?(mt("Primero pon la cápsula sobre la tela del tripié."),!1):(w.vertiendo="B",Ke(),!0)}function CT(){if(w.tela!=="tripie"){if(w.capsula==="tripie"||w.capsula==="ladeada"){mt("Quita primero la cápsula.");return}w.tela="tripie",bt.pinza?.(),Ke()}}function V_(){if(!(w.capsula==="rota"||w.pinzas==="en_capsula")){if((Xe?.temperatura??20)>45){D_("e_mano");return}if(w.capsula==="azulejo"||w.capsula==="mesa"){if(w.en_platillo!=="nada"){mt("El platillo está ocupado: vacía primero el papel.");return}w.capsula="platillo",w.en_platillo="la_capsula",w.fiel_quieto=!1,bt.vidrio?.(),Ke();return}if(w.capsula==="platillo"){if(w.en_platillo="nada",w.fiel_quieto=!1,w.tela!=="tripie"){jn("e_sin_tela"),w.capsula="ladeada",setTimeout(()=>{w.capsula==="ladeada"&&(w.capsula="azulejo",Xe.volumen>0&&(w.sal_perdida_g+=$p(Xe),Xe.partes={},Xe.disuelto={}),Ht())},1600),Ke();return}w.capsula="tripie",bt.vidrio?.(),Ke();return}w.capsula==="tripie"&&mt("Para moverla de la tela, tómala con las pinzas.",2600)}}function j_(){if(!w.filtrado_turbio){mt("Está transparente: no hace falta volver a filtrar.",2400);return}let i=Math.min(.3,Kt.disuelto.sal||0);Kt.disuelto.sal=(Kt.disuelto.sal||0)-i,w.sal_perdida_g+=i,Kt.solidos={},Kt.suspendido=0,w.filtrado_turbio=!1,w.rebaso=!1,w.papel_roto=!1,mt("Volviste a filtrar con papel nuevo: el filtrado ya está transparente (se perdió un poco de sal en el papel mojado).",4200),Ke()}var $p=i=>(i.disuelto.sal||0)+(i.cristales.sal||0);function d_(i,e){let t=$p(i);if(!(t>0))return 0;let n=Math.min(1,e/t);for(let r of["disuelto","cristales"])i[r].sal&&(i[r].sal-=i[r].sal*n);return w.sal_perdida_g+=t*n,t*n}function W_(i,e){let t=iu();if(i==="mezcla")return e==="Heterogénea"?(w.mezcla_ok=!0,Ke(),!0):"Fíjate en la arena del fondo: ¿se distinguen las partes a simple vista?";if(i==="filtrado"){let n=t.filtrado_turbio?"Turbio":"Transparente";return e!==n?"Míralo otra vez contra la luz.":(w.filtrado_ok=!0,Ke(),!0)}if(i==="masa_vacia"||i==="masa_final"){let n=+e;return n>0?t.en_cero?Math.abs(n-t.lectura)>.1?"Revisa la suma: lo que marca cada pesa, en la tarjeta de los brazos.":(w[i]=n,zi?.anotar("masas",{cual:i,g:n}),Ke(),!0):"El fiel no está en la raya: todavía no es la masa.":"Escribe un número."}if(i==="recuperacion_resp"){let n=+e,r=t.recuperacion;return n>0?Math.abs(n-r)>1.5?`Revisa: (${t.masa_final.toFixed(1)} − ${t.masa_vacia.toFixed(1)}) ÷ ${t.sal_inicial_g.toFixed(1)} × 100.`:(w.recuperacion_resp=n,zi?.anotar("recuperacion",{porciento:+r.toFixed(1),turbio:w.filtrado_turbio}),Ke(),r>100&&mt("Pasa de 100 %: la «sal» trae arena (el filtrado estaba turbio). Ese resultado no vale.",6e3),!0):"Escribe un número."}return i==="explicacion"?String(e).startsWith("La sal está disuelta")?(w.explico=!0,Ke(),!0):"Piensa en el tamaño: ¿qué cabe por los poros del papel?":!1}var An=null,ln=null,Wn=null,fa=null,zi=null,Zp=null,gi=null,Xo=0,q_=0;function su(i){let{nota:e,mezcla_lista:t,...n}=i||{};Object.assign(w,{...ca,...E_,conocer:w.conocer},n);for(let r of Object.keys($c))clearTimeout($c[r]);w_(),hr={k:0,giro:0},Nr={k:0,giro:0},mi={k:0},Zt=null,da=null,Ss=0,t&&(Object.assign(w,{sal_inicial_g:10,arena_inicial_g:10,agua_mL:50,mezcla_ok:!0}),xt.agregar("agua",50),xt.disuelto.sal=10,xt.solidos.arena=10),de.charco.visible=!1,Ot?.reiniciar(w),X_(),Zp?.reiniciar()}function X_(){if(Ot)for(let i of Object.keys(ca))w[i]=Ot.Q[i]}function PT(){let i=An.errores.filter(n=>n.f&&n.cuenta).map(n=>n.id);zi=E0("separacion-sesion-v1",i),Zp=A0(An.errores,{sesion:zi,alEntrar:AT});let e=An.guiame.map(n=>({...n,acciones:n.id==="revisar"?[["Filtrar otra vez",j_]]:null}));ln=S0({pasos:e,sesion:zi,responder:(n,r)=>W_(n,r),listo:"Separaste la mezcla como en el laboratorio: la arena se quedó en el papel (no se disuelve) y la sal, en la cápsula (no se evapora).",alListo:()=>{Xo||(q_++,Xo=setTimeout(()=>{Xo=0,ln.G.paso>=An.guiame.length&&Jo(!1)},y_))}}),ln.llenarLista(),Wn=y0({partes:Ne,parteDe:I_,parteEn:ef,camara:Tt,lienzo:Ft.domElement,escena:pe("escena"),zonaLibre:IT,titulo:()=>Wp?.f[0]||"",activo:()=>!0,cambio:Ht,grosor:9e-4});let t=An.retos.map(n=>C0(n,{empezar:()=>{ln.G.activa&&Jo(!1)},alEmpezar:r=>{mt(`¡Reto! ${r.datos.texto}`),Dr("filtro"),Ht()},bien:()=>"¡Logrado! Así se filtra.",fueraDeTiempo:"Se acabó el tiempo. Recuerda: papel en cono y mojado, tallo tocando la pared, agitador de guía y sin pasar del borde."}));fa=R0({preguntas:An.preguntas,retos:t,sesion:zi,abrirResumen:As,vibrar:ei,barajar:!0,aplicar:n=>su(n),perfecto:"¡Perfecto! Ahora demuéstralo en la mesa.",repaso:"Repasa con «Conocer las partes» o sigue con el reto."})}function Jo(i=!0){clearTimeout(Xo),Xo=0,Jp(),ln.reiniciar(i),pe("pasos").hidden=!i,pe("b-guia").setAttribute("aria-pressed",String(i)),i?(su(An.arranqueGuia),pe("ficha").hidden=!0,pe("pista").hidden=!0,Wn.quitar(),w.conocer&&Zo(!1),kp=""):pe("pista").hidden=!1,Ht()}function As(i=!0){if(pe("resumen").hidden=!i,!i)return;let e=zi.datos(),t=T0(e,An.resumenErrores,An.preguntas.length),n=(e.recuperacion||[]).at(-1);t.push(["Sal recuperada (último intento)",n?`${n.porciento} %${n.turbio?" (turbio: no vale)":""}`:"—"]),w0(pe("resumen-lista"),t),pe("resumen-ok").focus()}var p_={pesa10:"brazos",sal:"frascos",vaciar_sal:"frascos",arena:"frascos",vaciar_arena:"frascos",agua:"probeta",vaciar_agua:"probeta",agitar:"vaso",clasificar:"vaso",doblar:"papel",asentar:"embudo",mojar:"filtro",anillo:"soporte",guia:"verter",verter:"verter",esperar:"soporte",revisar:"soporte",pesa_cero:"brazos",capsula_platillo:"azulejo",pesa100:"brazos",pesa10b:"brazos",masa1:"brazos",tela:"tela",capsula_tripie:"balanza",pasar:"evaporar",cerillo:"mechero",boca:"mechero",gas:"llave",azul:"collarin",hervir:"capsula",bajar:"llave",apagar:"llave",secar:"capsula",pinzas:"pinzas",azulejo:"llevar",enfriar:"azulejo",capsula_platillo2:"azulejo",pesa100c:"brazos",pesa10c:"brazos",masa2:"brazos",tirar:"residuos"},kp="";function LT(){let i=gi?.id||"",e=gi?`${ln.G.paso}:${i}`:"";e!==kp&&(kp=e,!(!i||Rn.activo||!p_[i])&&Dr(p_[i]))}function Gp(i){let e=ha[i]?.mallas||[];return i==="papel_filtro"?e.filter(t=>w.papel_en_embudo&&w.papel_filtro==="embudo"?!!t.userData.enEmbudo:!t.userData.enEmbudo):e}function Qp(i,e=Ir.find(t=>t.nodo===i)){e&&(Wp=e,x0(e.f),pe("pista").hidden=!0,Wn.seleccionar(e.nodo),pe("etiqueta").textContent=e.f[0])}function Zo(i=!w.conocer){w.conocer=i,pe("b-conocer").setAttribute("aria-pressed",String(i)),pe("conocer-banda").hidden=!i,pe("pista").hidden=i||ln?.G.activa,i||(Y_(!1),pe("ficha").hidden=!0,Wn?.quitar(),Wp=null),Ht()}var Rn={activo:!1,i:0};function ou(i){Rn.i=pa(i,0,Ir.length-1);let e=Ir[Rn.i];Qp(e.nodo,e),pe("rec-num").textContent=`${Rn.i+1} de ${Ir.length}`,pe("rec-ant").disabled=Rn.i===0,pe("rec-sig").disabled=Rn.i===Ir.length-1;let t=Wn.caja(),n=t.getCenter(fe()),r=Math.min(.2,Math.max(.03,t.getSize(fe()).length()));Zc=!1,P_({p:n.clone().addScaledVector(fe(.3,.5,1.1).normalize(),Math.max(R_(r*.55)*1.35,.14)),t:n},900)}function K_(){w.conocer||Zo(!0),Rn.activo=!0,pe("conocer-banda").hidden=!0,pe("recorrido").hidden=!1,pe("escena").classList.add("enfoque"),ou(0)}function Y_(i=!0){Rn.activo&&(Rn.activo=!1,pe("recorrido").hidden=!0,pe("escena").classList.remove("enfoque"),pe("conocer-banda").hidden=!w.conocer,pe("ficha").hidden=!0,Wn.quitar(),i&&Dr("completa"))}function IT(){let i=Ft.domElement.getBoundingClientRect(),e=0;for(let r of[pe("vistas"),document.querySelector(".barra"),pe("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var Qo=new Ai,f_=new oe;function lu(i){let e=Ft.domElement.getBoundingClientRect();f_.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Qo.setFromCamera(f_,Tt)}function ef(i){lu(i);let e=Qo.intersectObjects(Ts,!1).find(t=>t.object.visible!==!1&&tf(t.object));return e?I_(e.object):null}var tf=i=>{for(let e=i;e;e=e.parent)if(e.visible===!1)return!1;return!0},DT=new Set(["agitador","embudo","papel_filtro"]);function $o(i){lu(i);let e=Qo.intersectObjects(Ts,!1).filter(s=>tf(s.object));if(!e.length)return null;let t=e[0];if(Yo(t.object)==="vidrio"){let s=e.find(l=>Yo(l.object)!=="vidrio"&&l.distance-t.distance<.05&&DT.has(Rp(l.object.userData.nombre||qo(l.object))));s&&(t=s)}let n=s=>Rp(s.object.userData.nombre||qo(s.object));if(!n(t)){let s=e.find(l=>n(l)&&l.distance-t.distance<.004);s&&(t=s)}if(n(t)==="anillo"){let s=e.find(l=>n(l)==="papel_filtro"&&l.distance-t.distance<.03);s&&(t=s)}let r=t.object.userData.nombre||qo(t.object),a=Rp(r);return a?{control:a,nombre:r,punto:t.point}:null}function yn(i){let e=Ft.domElement.getBoundingClientRect(),t=i.clone().project(Tt);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}var Ss=0;function Ke(){Ss=0,Ht()}function J_(i){let e=Ne[Vn[i].nodo],t=Ne.balanza_brazo;t.updateMatrixWorld(!0);let n=yn(fe(Np,e.position.y,e.position.z).applyMatrix4(t.matrixWorld)),r=yn(fe(Np+M_,e.position.y,e.position.z).applyMatrix4(t.matrixWorld)),a=r.x-n.x,s=r.y-n.y,l=a*a+s*s||1;return{ux:a/l,uy:s/l}}var m_=new pn,g_=fe();function Wc(i,e){return lu(i),m_.set(fe(0,1,0),-e),Qo.ray.intersectPlane(m_,g_)?g_.clone():null}function NT(i){let e=yn(i),t=yn(i.clone().add(fe(0,.05,0)));return .05/Math.max(1,Math.hypot(t.x-e.x,t.y-e.y))}function Wo(i,e,t){let n=yn(e);return Math.hypot(i.clientX-n.x,i.clientY-n.y)<=t}function OT(){let i=qe.capsula.position;return fe(i.x+.034,i.y+.03,i.z+.02)}var Fe=null,Hp=null;function FT(){let i=Ft.domElement;i.addEventListener("pointerdown",t=>{if(Fe&&t.pointerId!==Fe.id&&performance.now()-(Fe.tUlt||Fe.t0||0)>1500&&(Fe.mech&&Ot.soltar(),Fe=null,Zt=null,w.echando=!1,w.vertiendo=!1,Cn.enabled=!0),Fe)return;Ke();let n=w.conocer||!h_()?null:$o(t);if(!n){Fe={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId,t0:performance.now()};return}Fe={...n,x0:t.clientX,y0:t.clientY,id:t.pointerId,movio:!1,t0:performance.now(),largo:0,lx:t.clientX,ly:t.clientY};let r=n.control;if(Vn[r]&&(Fe.eje=J_(r),Fe.val=w[Vn[r].v],w.agarrado=r),(r==="frasco_sal"||r==="frasco_arena")&&(Fe.sost=N_(r.slice(7))),r==="piseta"&&(Fe.sost=k_()),r==="vaso_mezcla"&&(Fe.sost=G_()),r==="vaso_filtrado"&&(Fe.sost=H_()),r==="anillo"&&(Fe.h0=w.altura_anillo,Fe.mpp=NT(Ne.soporte_anillo.getWorldPosition(fe()))),r==="capsula"&&w.pinzas==="en_capsula"&&(Fe.lleva=!0,w.agarre_flojo)){D_("e_flojo"),Fe=null;return}(r==="gas"||r==="aire"||r==="cerillo"&&w.cerillo!=="guardado")&&(Fe.mech=Ot.empezar(r,t)),Cn.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}Ht()}),i.addEventListener("pointermove",t=>{if(!Fe||t.pointerId!==Fe.id||(Fe.tUlt=performance.now(),Fe.conocer)||(!Fe.movio&&Math.hypot(t.clientX-Fe.x0,t.clientY-Fe.y0)>6&&(Fe.movio=!0),!Fe.movio))return;let n=Fe.control,r=t.clientX-Fe.lx,a=t.clientY-Fe.ly;if(Fe.lx=t.clientX,Fe.ly=t.clientY,Fe.largo+=Math.hypot(r,a),Vn[n])Fe.val+=(r*Fe.eje.ux+a*Fe.eje.uy)*Vn[n].max,ws(n,Fe.val);else if(n==="agitador")w.agitador==="vaso"?$_(Math.hypot(r,a)):w.agitador==="guia"&&t.clientY-Fe.y0>28&&!w.papel_roto&&(w.papel_roto=!0,jn("e_roto"),w.filtrado_turbio=w.filtrado_turbio||Kt.volumen>0);else if(n==="anillo")w.altura_anillo=pa(Fe.h0-(t.clientY-Fe.y0)*Fe.mpp,cT,uT),Ke();else if(n==="papel_filtro"&&w.papel_en_embudo&&xt.volumen<1&&st.volumen<=nu()+.5){let s=Wc(t,.03);s&&(Zt={control:n,punto:s},de.papel_filtro.position.copy(s),w.dobleces=3),Ke()}else if(n==="pinzas"&&w.pinzas==="mesa"){let s=w.capsula==="tripie"?Op+.03:.035,l=Wc(t,s);l&&(Zt={control:n,punto:l}),Ke()}else if(Fe.lleva){let s=Wc(t,.08);s&&(Zt={control:"capsula",punto:s},w.capsula="pinzas"),Ke()}Fe.mech&&(Ot.mover(t),Ke())});let e=t=>{if(!Fe||t.pointerId!==Fe.id)return;let n=Fe;if(Fe=null,Cn.enabled=!0,Ht(),Hp={control:n.control||null,conocer:!!n.conocer,movio:!!n.movio,dx:Math.round(t.clientX-n.x0),dy:Math.round(t.clientY-n.y0)},w.echando&&(w.echando=!1,Ke()),w.vertiendo&&(w.vertiendo=!1,Ke()),n.mech&&Ot.soltar(),Vn[n.control]&&(ws(n.control,w[Vn[n.control].v],!0),w.agarrado="nada"),w.revolviendo=!1,n.control==="papel_filtro"&&Zt){Zt=null,Wo(t,fe(Ve.bote.x,.08,Ve.bote.z),70)?(w.papel_filtro="bote",w.papel_en_embudo=!0,bt.vertido?.()):Wo(t,fe(Ve.tarja.x,.01,Ve.tarja.z),75)&&(w.papel_filtro="tarja",w.tarja_tapada=(st.solidos.arena||0)>.1,jn("e_tarja")),Ke();return}if(n.control==="pinzas"&&Zt){if(Zt=null,w.capsula!=="rota"&&w.capsula!=="pinzas"){let s=qe.capsula.position,l=Wc(t,s.y+.03),o=l?Math.hypot(l.x-s.x,l.z-s.z):1/0;o>=.028&&o<=.058?(w.pinzas="en_capsula",w.agarre_flojo=!1,bt.pinza?.()):o<.028&&(w.pinzas="en_capsula",w.agarre_flojo=!0,bt.pinza?.())}Ke();return}if(n.lleva){let s=Zt?.punto;if(Zt=null,!s){w.capsula=w.capsula==="pinzas"?"tripie":w.capsula,Ke();return}Wo(t,fe(Ve.azulejo.x,.01,Ve.azulejo.z),70)?(w.capsula="azulejo",w.pinzas="mesa",bt.vidrio?.()):Wo(t,Kp(),70)&&w.en_platillo==="nada"?(w.capsula="platillo",w.en_platillo="la_capsula",w.pinzas="mesa",w.fiel_quieto=!1,bt.vidrio?.()):Wo(t,fe(Ve.tripie.x,Op,Ve.tripie.z),60)&&w.tela==="tripie"?(w.capsula="tripie",w.pinzas="mesa"):(w.capsula="tripie",mt("Suéltala sobre el azulejo blanco: ahí se enfría.",2600)),Ke();return}if(n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)return;let r=n.conocer&&!w.conocer&&h_()?$o(t):null;if(n.conocer&&!r){let s=ef(t);s&&w.conocer&&Qp(s);return}let a=r?r.control:n.control;r&&(Hp.control=a),a==="papel_pesar"?O_():a==="probeta"?F_():a==="agitador"?RT():a==="papel_filtro"?U_():a==="embudo"?B_():a==="piseta"?z_():a==="tela"?CT():a==="capsula"?V_():a==="cerillo"&&w.cerillo==="guardado"?Ot.encenderCerillo():(a==="gas"||a==="aire"||a==="mechero")&&Ot.tocarPieza(a),Ke()};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{Fe&&t.pointerId===Fe.id&&(Fe.mech&&Ot.soltar(),w.echando=!1,w.vertiendo=!1,Fe=null,Zt=null,Cn.enabled=!0,Ht())})}function $_(i){if(xt.volumen<1){w.agitoSeco||(w.agitoSeco=!0,mt("Primero el agua: sin agua la sal no se disuelve.",2600));return}w.revolviendo=!0;let e=Math.min(w.sal_suelta_g,i*.0065);w.sal_suelta_g-=e,xt.disuelto.sal=(xt.disuelto.sal||0)+e,w.sal_suelta_g<.02&&(xt.disuelto.sal+=w.sal_suelta_g,w.sal_suelta_g=0),xt.agitar(1),Math.random()<.08&&bt.vidrio?.(),Ke()}var Cp=0,Pp=0,Lp=!1,Ip=!1;function UT(i,e){let t=!1,n=iu(),r=pa(n.desequilibrio*aT,-ys,ys),a=w.en_platillo==="la_capsula"&&n.capsula_c>40;a&&(r=pa(r+.22*Math.sin(e/90)+.14*Math.sin(e/37),-ys,ys));let s=Math.max(2,Math.ceil(i/.008));for(let h=0;h<s;h++)w.vel+=(-70*(w.ang-r)-6*w.vel)*(i/s),w.ang+=w.vel*(i/s);Math.abs(w.ang)>=ys&&(w.ang=Math.sign(w.ang)*ys,w.vel=0);let l=Math.abs(w.vel)<.06&&Math.abs(w.ang-r)<.012&&!a;l?Math.abs(w.vel)<.01&&(w.ang=r,w.vel=0):(__=e,t=!0);let o=l&&e-__>=900;if(o!==w.fiel_quieto&&(w.fiel_quieto=o,t=!0),a&&!Lp&&(Lp=!0,jn("e_caliente")),a||(Lp=!1),(w.echando==="sal"||w.echando==="arena")&&(w.papel_g+=(w.papel_g<8?2.2:.32)*i,w.fiel_quieto=!1,t=!0),w.echando==="agua"&&(w.agua_probeta=Math.min(100,w.agua_probeta+(w.agua_probeta<44?9:1)*i),t=!0),mi.k>0&&(mi.k+=i/1.6,mi.k>.75&&w.agua_probeta>0&&(xt.agregar("agua",w.agua_probeta),w.agua_mL=+w.agua_probeta.toFixed(1),w.agua_probeta=0),mi.k>=1.3&&(mi={k:0}),t=!0),t=v_("A",hr,xt,ru,i)||t,t=v_("B",Nr,Kt,au,i)||t,(!w.vertiendo||!hr.k&&!Nr.k)&&!hr.flujo&&!Nr.flujo&&eu.ocultar(),st.volumen>.01){if(Kc()>i_){let p=Math.min(st.volumen,Kc()-i_);if(Kt.agregar(st.sacar(p,{solidos:"suspendido"})),!w.rebaso){w.rebaso=!0,jn("e_rebaso");let b=Math.min(.4,(xt.solidos.arena||0)+(st.solidos.arena||0)),g=Math.min(b,xt.solidos.arena||0);xt.solidos.arena-=g,st.solidos.arena&&(st.solidos.arena-=b-g),Kt.solidos.arena=(Kt.solidos.arena||0)+b,w.filtrado_turbio=!0}}let h=nu(),f=Math.max(0,st.volumen-h),d=Math.min(f,(_T(Kc())*(w.vertiendo?1:gT)+.05)*i);w.papel_roto&&st.agitar(1),d>0&&Kt.agregar(st.sacar(d,{solidos:w.papel_roto?"suspendido":"ninguno"})),st.volumen<h+.01&&h>0,L_.paso(i),t=!0}st.volumen<=Vp+.01&&xt.volumen<1&&st.solidos.arena,w.filtrado_turbio=w.filtrado_turbio||(Kt.solidos.arena||0)>.02,xt.paso(i),Kt.paso(i);let c=w.capsula==="tripie",u=Ot?.Q.encendido;if(c&&u&&w.tela==="tripie"){let h=pT*Ot.calor()*(.35+.65*A_());Xe.calentar(i*(Xe.volumen<mT?fT:a_),h),Pp=15,t=!0,Xe.hierve()&&!Ip&&(Ip=!0,(Xe.solidos.arena||0)>.02&&jn("e_turbio_evaporado"),Xe.volumen>hT&&(jn("e_llena"),d_(Xe,1),Xe.evaporar(6))),Xe.volumen>0&&Xe.volumen<5&&Xe.hierve()?(Cp+=i,Cp>.18&&(Cp=0,bt.crujido?.()),w.llave>45&&(w.brinco||(w.brinco=!0,jn("e_brinco")),d_(Xe,.12*i)),qc(i,!0)):qc(i,!1),Xe.hierve()&&Math.random()<i*3&&bt.hervor?.()}else c&&Pp>0&&Xe.volumen>0?(Pp-=i,Xe.evaporar(.6*i),Xe.temperatura=Math.max(Xe.temperatura,100),qc(i,Xe.volumen<5),t=!0):(qc(i,!1),Xe.temperatura>20.5&&(Xe.enfriar(i*a_,240),t=!0)),c||(Ip=!1);return t}var __=0;function qc(i,e){let t=qe.capsula.position;for(let[n,r]of de.brincos.entries()){if(!e){r.visible=!1;continue}r.userData.t=((r.userData.t??n/10)+i*1.8)%1;let a=r.userData.t,s=n*2.4;r.visible=!0,r.position.set(t.x+Math.cos(s)*.015*(1+a),t.y+.012+Math.sin(a*Math.PI)*.025,t.z+Math.sin(s)*.015*(1+a))}}function v_(i,e,t,n,r){let a=w.vertiendo===i,s=e.k+e.giro;if(a?(e.k=Math.min(1,e.k+r/.6),e.k>=1&&(e.giro=Math.min(1.75,e.giro+r*.75)),e.quieto=0):(e.giro=Math.max(0,e.giro-r*1.6),e.giro<=0&&(e.quieto=(e.quieto||0)+r,e.quieto>.7&&(e.k=Math.max(0,e.k-r/.6)))),e.flujo=!1,!(e.k>0))return s!==e.k+e.giro;Yp();let l=n.exceso();if(l>.01&&e.giro>.05){let o=Math.min(l,Math.min(12,6+3*l)*r),c=t.sacar(o);if(e.flujo=!0,i==="A"){if(w.sal_suelta_g>.3&&(jn("e_no_disolvio"),st.solidos.sal_sin_disolver=(st.solidos.sal_sin_disolver||0)+w.sal_suelta_g,w.sal_perdida_g+=w.sal_suelta_g,w.sal_suelta_g=0),w.agitador!=="guia"){w.salpico||(w.salpico=!0,jn("e_salpico"));let f=c.sacar(c.volumen*.3,{solidos:"suspendido"});w.sal_perdida_g+=f.disuelto.sal||0,de.charco.visible=!0}st.agregar(c);let u=n.pico.clone(),h=zp();eu.mostrar(w.agitador==="guia"?[u,h.clone().addScaledVector(Bp,.04),h]:[u,fe(u.x-.01,u.y-.03,u.z),fe(tu().x,tu().y+.11,0)],.0011,t.apariencia()),Math.random()<r*8&&bt.verter?.(.4)}else{Xe.volumen+c.volumen>r_?(Xe.agregar(c.sacar(Math.max(0,r_-Xe.volumen))),w.sal_perdida_g+=$p(c)):Xe.agregar(c);let u=n.pico.clone(),h=qe.capsula.position;eu.mostrar([u,fe((u.x+h.x)/2,u.y-.015,h.z),fe(h.x,h.y+.01,h.z)],.001,t.apariencia()),Math.random()<r*8&&bt.verter?.(.35)}}return!0}function BT(i){let e="Mezcla por preparar";w.capsula==="rota"?e="La cápsula se rompió: empieza otra vez con Guíame":i.capsula_mL>0||i.costra_g>.05?e=`Cápsula: ${i.capsula_mL>.5?`${Math.round(i.capsula_mL)} mL`:"seca"} · ${Math.round(i.capsula_c)} °C${Ot?.Q.encendido?" · flama "+(w.tipo_de_flama==="azul"?"azul":w.tipo_de_flama==="luminosa"?"amarilla":w.tipo_de_flama):""}`:i.filtrado_mL>.5||i.papel_mL>.5?e=`Filtrando: ${Math.round(i.papel_mL)} mL en el papel · ${Math.round(i.filtrado_mL)} mL abajo${w.filtrado_turbio?" · turbio":""}`:w.agua_mL>0?e=w.sal_suelta_g>.05?"Mezcla: la sal todavía se ve":"Mezcla lista: la sal se disolvió":w.en_platillo.startsWith("papel")?e=`Pesando ${w.en_platillo==="papel_sal"?"sal":"arena"}`:w.agua_probeta>0&&(e="Probeta con agua"),pe("estado").textContent=e;let t=["brazos","balanza","frascos"].includes(jp)||gi&&/^pesa_/.test(gi.control||"");if(pe("brazos").hidden=!t||w.conocer,t){pe("brazo-500").textContent=String(w.jinete_500),pe("brazo-100").textContent=String(w.jinete_100),pe("brazo-10").textContent=w.jinete_10.toFixed(2);let n=!i.fiel_quieto&&Math.abs(i.desequilibrio)<.3?"el fiel se mueve…":i.en_cero?i.fiel_quieto?"fiel en la raya":"fiel llegando a la raya":i.desequilibrio>0?"fiel arriba: falta en las pesas":"fiel abajo: sobra en las pesas";pe("fiel-txt").textContent=w.en_platillo==="la_capsula"&&i.capsula_c>40?"el fiel tiembla: la cápsula está caliente":n,pe("brazos").classList.toggle("tiembla",w.en_platillo==="la_capsula"&&i.capsula_c>40)}pe("a-gas").textContent=w.llave>45?"Gas: cerrar":"Gas: abrir",pe("a-aire").textContent=w.collarin>30?"Aire: cerrar":"Aire: abrir"}var Z_=V0({nombre:"la vista 3D de la mesa",lienzo:()=>Ft.domElement,debeVerse:()=>pe("cargando").hidden}),b_=0,Q_=0;function zT(i){Q_++;let e=Math.min(100,i-(b_||i))/1e3;if(b_=i,Ko&&Ko.revisar(i),Ot&&(Ot.paso(e)&&(Bi=!0),X_(),An&&UT(e,i)&&(Bi=!0),w.encendido?(Ss+=e,Ss>rT&&(Ss=0,jn("e_solo"))):Ss=0),da&&(i-da.t0>700&&(da=null),Bi=!0),Hn){let n=Math.min(1,(i-Hn.t0)/Hn.dur),r=Ms(n);Tt.position.lerpVectors(Hn.p0,Hn.p1,r);let a=fe().lerpVectors(Hn.q0,Hn.q1,r);Cn.target.copy(a),Tt.lookAt(a),n>=1&&(Hn=null,Zg(Cn)),Bi=!0}else Cn?.update()&&(Bi=!0);if(!Bi)return;Bi=!1,qe.balanza&&Yp(e);let t=iu();if(ln){Zp.revisar(t),ln.evaluar(t);let n=ln.G.activa?ln.actual(t):null;gi=n?{control:n.control,id:n.paso.id}:null,LT(),fa?.reto.activo&&fa.revisar(t)}BT(t),Ot?.dibujar(i);for(let[n,r]of Object.entries(ha)){let a=gi?.control===n?new Set(Gp(n)):null;for(let s of r.mallas)s.visible=!!a?.has(s)}Es?.apuntar(gi&&ha[gi.control]&&!Rn.activo?Gp(gi.control):null),Wn?.actual()&&(Wn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),Bo.value=Wn?.actual()?1:0,Tt.updateMatrixWorld(),sa.value.copy(MT).transformDirection(Tt.matrixWorldInverse),Ft.render(Vt,Tt),ua.cuadro(i),Z_(i),Es?.colocar(),Wn?.colocar(),(Wn?.actual()||w.encendido||w.echando||w.vertiendo||hr.k||Nr.k||!w.fiel_quieto||st&&st.volumen>.01||Xe&&Xe.temperatura>20.5)&&(Bi=!0)}var x_=!1;function ev(){if(x_)return;x_=!0,pe("b-sonido").hidden=!1,pe("portada").hidden=!0,pe("escena").hidden=!1,pe("lienzo").appendChild(Ft.domElement),Qc(),new ResizeObserver(()=>{Qc(),Ko?.limites(),!Zc&&!Hn&&C_(Fp(jp))}).observe(pe("lienzo")),Cn=new Uc(Tt,Ft.domElement),Object.assign(Cn,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.6,maxPolarAngle:1.52,rotateSpeed:.8}),Cn.addEventListener("start",()=>{Zc=!0,Ke()}),Es=Qg({contenedor:pe("escena"),camara:Tt,lienzo:Ft.domElement}),Ko=$g({camara:Tt,controles:Cn,lienzo:Ft.domElement,mallas:()=>Ts,volver:()=>Dr("completa"),lejos:()=>{let t=Fp("completa");return t.p.distanceTo(t.t)},marco:!0,cambio:Ht,activo:()=>!Hn&&!Fe,libre:t=>!$o(t)&&!(w.conocer&&ef(t))}),Dr("completa",!0),FT();let i=new Dc().setMeshoptDecoder(Yg),e=t=>new Promise((n,r)=>i.parse(t.slice(0),"",a=>n(a.scene),r));Promise.all([Promise.all(Xc.map(t=>eT[t])),tT,nT]).then(async([t,n,r])=>{An=n,window.__separacion.L=An,T_=U0(r),w_(),Ir=An.datos.partes.map(l=>({nodo:l.nodo,f:[l.nombre,l.para_que,l.como,l.error]}));let a=await Promise.all(t.map(e)),s=Object.fromEntries(Xc.map((l,o)=>[l==="vaso"?"vasoA":l,a[o]]));s.vasoB=await e(t[Xc.indexOf("vaso")]),ET(s),PT(),su(null),pe("cargando").hidden=!0,Dr("completa",!0),Ht(),q0(Vt,ua.p.texturas),ua.p.contornoMin>0&&Tp(Vt,ua.p.contornoMin),document.dispatchEvent(new Event("separacion-listo")),e0({clave:"separacion-bienvenida-v1",pieza:"un frasco, la piseta o el papel filtro"})}).catch(t=>{pe("cargando").textContent="No se pudo cargar la mesa.",Ui(t,"separacion")}),Ft.setAnimationLoop(t=>{try{zT(t)}catch(n){Ui(n,"separacion"),Bi=!0}})}document.addEventListener("visibilitychange",()=>{document.hidden&&w.encendido&&ln&&jn("e_solo")});pe("empezar").addEventListener("click",ev);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>Dr(i.dataset.vista)));pe("a-p10-menos").addEventListener("click",()=>ws("pesa_10",w.jinete_10-.1,!0));pe("a-p10-mas").addEventListener("click",()=>ws("pesa_10",w.jinete_10+.1,!0));pe("a-p100-menos").addEventListener("click",()=>ws("pesa_100",w.jinete_100-10,!0));pe("a-p100-mas").addEventListener("click",()=>ws("pesa_100",w.jinete_100+10,!0));pe("a-echar").addEventListener("click",()=>{let i=w.sal_inicial_g>0?"arena":"sal";N_(i)&&(w.papel_g+=w.papel_g<8?2:.1,w.echando=!1,Ke())});pe("a-papel").addEventListener("click",O_);pe("a-piseta").addEventListener("click",()=>{w.papel_en_embudo?z_():k_()&&(w.agua_probeta=Math.min(100,w.agua_probeta+(w.agua_probeta<44?10:1)),w.echando=!1,Ke())});pe("a-probeta").addEventListener("click",F_);pe("a-agitar").addEventListener("click",()=>{$_(400),setTimeout(()=>{w.revolviendo=!1,Ht()},300)});pe("a-doblar").addEventListener("click",()=>w.dobleces<3?U_():B_());pe("a-anillo").addEventListener("click",()=>{w.altura_anillo=.19,Ke()});pe("a-verter").addEventListener("click",()=>{((xt.volumen>.5?"A":"B")==="A"?!G_():!H_())||setTimeout(()=>{w.vertiendo=!1,Ht()},2600)});pe("a-capsula").addEventListener("click",()=>{w.pinzas==="en_capsula"?(w.capsula="azulejo",w.pinzas="mesa",Ke()):V_()});pe("a-cerillo").addEventListener("click",()=>{w.cerillo==="guardado"?Ot?.encenderCerillo():Ot?.acercarCerillo(),Ke()});pe("a-gas").addEventListener("click",()=>{Ot?.gas(),Ke()});pe("a-aire").addEventListener("click",()=>{Ot?.aire(),Ke()});pe("a-pinzas").addEventListener("click",()=>{w.capsula!=="rota"&&(w.pinzas="en_capsula",w.agarre_flojo=!1,Ke())});pe("a-bote").addEventListener("click",()=>{w.papel_en_embudo&&xt.volumen<1&&st.volumen<=nu()+.5&&(w.papel_filtro="bote",Ke())});pe("b-guia").addEventListener("click",()=>Jo(!ln?.G.activa));pe("pasos-cerrar").addEventListener("click",()=>Jo(!1));pe("pasos-barra").addEventListener("click",()=>{let i=!pe("pasos").classList.contains("desplegada");pe("pasos").classList.toggle("desplegada",i),pe("pasos-barra").setAttribute("aria-expanded",String(i))});pe("pasos-min").addEventListener("click",()=>pe("pasos").classList.add("minimizada"));pe("pasos-pastilla").addEventListener("click",()=>pe("pasos").classList.remove("minimizada"));pe("b-conocer").addEventListener("click",()=>Zo());pe("b-usar").addEventListener("click",()=>Zo(!1));pe("b-recorrido").addEventListener("click",K_);pe("rec-ant").addEventListener("click",()=>ou(Rn.i-1));pe("rec-sig").addEventListener("click",()=>ou(Rn.i+1));pe("ficha-cerrar").addEventListener("click",()=>{Rn.activo?Y_():(pe("ficha").hidden=!0,Wn.quitar())});pe("b-prueba").addEventListener("click",()=>fa?.abrir(!0));pe("prueba-cerrar").addEventListener("click",()=>fa?.abrir(!1));pe("b-resumen").addEventListener("click",()=>As(!0));pe("resumen-ok").addEventListener("click",()=>As(!1));pe("resumen-cerrar").addEventListener("click",()=>As(!1));pe("resumen-nueva").addEventListener("click",()=>{zi.reiniciar(),As(!0)});pe("aviso-cerrar").addEventListener("click",Jp);pe("b-sonido").addEventListener("click",()=>{let i=d0();pe("b-sonido").dataset.activo=String(i),pe("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});var kT={pesa_10:()=>Ne.balanza_jinete_10g.getWorldPosition(fe()),pesa_100:()=>Ne.balanza_jinete_100g.getWorldPosition(fe()),pesa_500:()=>Ne.balanza_jinete_500g.getWorldPosition(fe()),frasco_sal:()=>de.frasco_sal.localToWorld(fe(0,.03,.02)),frasco_arena:()=>de.frasco_arena.localToWorld(fe(0,.03,.02)),papel_pesar:()=>de.papel_pesar.localToWorld(fe(.022,.002,.022)),piseta:()=>de.piseta.localToWorld(fe(0,.06,.02)),probeta:()=>qe.probeta.localToWorld(fe(0,.15,.01)),agitador:()=>qe.agitador.localToWorld(fe(0,(w.agitador==="guia",.15),0)),papel_filtro:()=>w.papel_en_embudo&&w.papel_filtro==="embudo"?qe.embudo.localToWorld(fe(0,.12,.02)):de.papel_filtro.localToWorld(fe(0,w.dobleces>=3?.03:.002,w.dobleces>=2?.015:0)),embudo:()=>qe.embudo.localToWorld(fe(0,.115,.025)),anillo:()=>Ne.soporte_anillo.localToWorld(fe(.03,0,.11+.02)),vaso_mezcla:()=>qe.vasoA.localToWorld(fe(.02,.06,.03)),vaso_filtrado:()=>qe.vasoB.localToWorld(fe(-.02,.07,-.03)),capsula:()=>qe.capsula.localToWorld(fe(0,.02,.035)),tela:()=>Ne.tripie_tela.localToWorld(fe(.03,0,.03)),pinzas:()=>qe.pinzas.localToWorld(fe(-.06,.005,0)),cerillo:()=>w.cerillo==="guardado"?Ne.mechero_caja_cerillos.localToWorld(fe(0,.008,0)):Ot.cabezaMundo(),gas:()=>Ne.mechero_llave_palanca.localToWorld(fe(.02,.004,0)),aire:()=>Ne.mechero_collarin.localToWorld(fe(0,.01,0))};window.__separacion={sonda3d:()=>(Ft.render(Vt,Tt),Z_(performance.now(),!0).ultima),campoDebe:()=>!1,E:w,estado:iu,empezarDe:su,abrirGuia:Jo,abrirResumen:As,modoConocer:Zo,ficha:Qp,abrirRecorrido:K_,irA:Dr,irParte:ou,aviso:mt,refiltrar:j_,responder:W_,contenidos:()=>({A:xt,P:st,B:Kt,C:Xe}),guia:()=>({activa:ln?.G.activa,paso:ln?.G.paso,de:An?.guiame.length,id:An?.guiame[ln?.G.paso]?.id||null,control:gi?.control||null}),irPaso(i){ln.G.paso=i,ln.G.marcados=i,Ht()},prueba:()=>fa,reto:()=>fa?.actual()?.id,sesion:()=>JSON.parse(JSON.stringify(zi.datos())),guiasListas:()=>q_,fichas:()=>Ir.length,seleccion:()=>Wn?.actual()?.nombre||null,puntoQue(i,e){for(let t=0;t<=70;t+=4)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Ft.domElement)continue;let s=$o({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return null},pantallaControl(i){Tt.updateMatrixWorld();let e=kT[i];return e?this.puntoQue(yn(e()),t=>t.control===i):null},pantalla(i){if(Tt.updateMatrixWorld(),i==="boca")return yn(Ot.puntoBoca().clone());if(i==="llave_eje")return yn(Ne.mechero_llave_palanca.getWorldPosition(fe()));if(i.startsWith("llave_punta")){let e=Ne.mechero_llave_palanca,t=e.getWorldPosition(fe()),n=e.localToWorld(fe(1,0,0)).sub(t),r=i.includes(":")?+i.split(":")[1]*Math.PI/180:Math.atan2(n.z,n.x);return i.includes(":")?yn(t.clone().add(fe(Math.cos(r)*.038,.004,Math.sin(r)*.038))):{grados:r*180/Math.PI,...yn(t.clone().add(fe(Math.cos(r)*.038,.004,Math.sin(r)*.038)))}}return i==="bote"?yn(fe(Ve.bote.x,.08,Ve.bote.z)):i==="tarja"?yn(fe(Ve.tarja.x,.01,Ve.tarja.z)):i==="azulejo"?yn(fe(Ve.azulejo.x,.01,Ve.azulejo.z)):i==="platillo"?yn(Kp().clone()):i==="borde"?yn(OT()):i==="centro_capsula"?yn(qe.capsula.position.clone().setY(qe.capsula.position.y+.02)):null},aLaVista(i=gi?.control){if(!i||!ha[i])return null;let e=this.pantallaControl(i),t=Ft.domElement.getBoundingClientRect(),n=Gp(i),r=1/0,a=-1/0,s=1/0,l=-1/0,o=fe();for(let d of n){let p=d.geometry?.boundingBox||(d.geometry?.computeBoundingBox(),d.geometry?.boundingBox);if(!(!p||p.isEmpty())){d.updateWorldMatrix(!0,!1);for(let b=0;b<8;b++){o.set(b&1?p.max.x:p.min.x,b&2?p.max.y:p.min.y,b&4?p.max.z:p.min.z).applyMatrix4(d.matrixWorld).project(Tt);let g=t.left+(o.x+1)/2*t.width,m=t.top+(1-o.y)/2*t.height;r=Math.min(r,g),a=Math.max(a,g),s=Math.min(s,m),l=Math.max(l,m)}}}let c=Es?.el&&!Es.el.hidden?Es.el.getBoundingClientRect():null,u=c&&{x:c.left+c.width/2,y:c.bottom},h=u?u.x>=r-12&&u.x<=a+12&&u.y>=s-40&&u.y<=l:null,f=!!e&&e.x>=t.left&&e.x<=t.right&&e.y>=t.top&&e.y<=t.bottom;return{c:i,dentro:f,tocable:!!e,libre:!!e&&document.elementFromPoint(e.x,e.y)===Ft.domElement,flecha:h,punta:u&&[Math.round(u.x),Math.round(u.y)],pieza:[r,s,a,l].map(Math.round),x:e?Math.round(e.x):null,y:e?Math.round(e.y):null}},ejePesa(i){Tt.updateMatrixWorld();let e=J_(i),t=e.ux*e.ux+e.uy*e.uy||1;return{dx:e.ux/t,dy:e.uy/t,max:Vn[i].max,v:w[Vn[i].v]}},bajo:(i,e)=>$o({clientX:i,clientY:e}),ultimoGesto:()=>Hp,gesto:()=>Fe&&{control:Fe.control||null,conocer:!!Fe.conocer,id:Fe.id},liquidos:()=>Object.fromEntries(Object.entries({A:ru,B:au,P:qp,C:Xp}).map(([i,e])=>[i,{v:+e.volumen.toFixed(2),cap:+e.cap.toFixed(2),total:+e.total.toFixed(1),inc:+e.inclinacion.toFixed(2)}])),rayos:(i,e)=>(lu({clientX:i,clientY:e}),Qo.intersectObjects(Ts,!1).slice(0,6).map(t=>[t.object.name||t.object.userData.nombre,qo(t.object),Yo(t.object),+t.distance.toFixed(3),tf(t.object)])),listo:()=>!!ln,cambio:Ht,sonido:Ho,mq:()=>Ot,cam:()=>Tt.position.toArray().map(i=>+i.toFixed(5)),viajando:()=>!!Hn,camaraKit:()=>Ko,calidad:()=>ua.nivel,info:()=>Ft.info.render,cuadros:()=>Q_};Dp&&Dp!=="frio"&&ev();
