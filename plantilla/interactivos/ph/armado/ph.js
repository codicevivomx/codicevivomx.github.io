var Rr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Cr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Am=0,dh=1,Rm=2;var To=1,Cm=2,ns=3,Ii=0,qt=1,Xt=2,aa=0,wo=1,Ao=2,ph=3,fh=4,Pm=5;var is=100,Lm=101,Dm=102,Im=103,Nm=104,Om=200,Fm=201,Um=202,Bm=203,km=204,zm=205,Gm=206,Hm=207,Vm=208,jm=209,Wm=210,qm=211,Xm=212,Km=213,Ym=214,mh=0,gh=1,_h=2,xc=3,vh=4,bh=5,xh=6,yh=7,Jm=0,$m=1,Zm=2,Ni=0,Mh=1,Sh=2,Eh=3,Th=4,wh=5,Ah=6,Rh=7;var Ro=301,rs=302,yc=303,Mc=304,as=1e3,ss=1001,Sc=1002,hi=1003,Ec=1004;var sa=1005;var hn=1006,os=1007;var di=1008;var pi=1009,Qm=1010,eg=1011,Co=1012,Ch=1013,Pr=1014,cr=1015,Oi=1016,Ph=1017,Lh=1018,oa=1020,tg=35902,ng=35899,ig=1021,rg=1022,ur=1023,ls=1026,Lr=1027,ag=1028,Dh=1029,la=1030,Ih=1031;var Nh=1033,Tc=33776,wc=33777,Ac=33778,Rc=33779,Oh=35840,Fh=35841,Uh=35842,Bh=35843,kh=36196,zh=37492,Gh=37496,Hh=37488,Vh=37489,Cc=37490,jh=37491,Wh=37808,qh=37809,Xh=37810,Kh=37811,Yh=37812,Jh=37813,$h=37814,Zh=37815,Qh=37816,ed=37817,td=37818,nd=37819,id=37820,rd=37821,ad=36492,sd=36494,od=36495,ld=36283,cd=36284,Pc=36285,ud=36286;var hd=2300,Lc=2301;var dd=0,Po=1,cs=2;var pd=0,sg=1,ca="",Cn="srgb",Pn="srgb-linear",fd="linear",yt="srgb";var og=512,lg=513,cg=514,md=515,ug=516,hg=517,gd=518,_d=519;var vd="300 es",bd=2e3;function hv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dg(){let i=Ia("canvas");return i.style.display="block",i}var Df={},Na=null;function qs(...i){let e="THREE."+i.shift();Na?Na("log",e,...i):console.log(e,...i)}function pg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){let e="THREE."+(i=pg(i)).shift();if(Na)Na("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){let e="THREE."+(i=pg(i)).shift();if(Na)Na("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yr(...i){let e=i.join(" ");e in Df||(Df[e]=!0,De(...i))}function fg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var mg={[mh]:0,[_h]:6,[vh]:4,[xc]:5,[gh]:1,[xh]:2,[yh]:7,[bh]:3},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,La=Math.PI/180,Jr=180/Math.PI;function fi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(cn[255&i]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[255&e]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[63&t|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[255&n]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function xd(i,e){return(i%e+e)%e}function pv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function fv(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function mv(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function gv(i,e=1){return e-Math.abs(xd(i,2*e)-e)}function _v(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function vv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function bv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xv(i,e){return i+Math.random()*(e-i)}function yv(i){return i*(.5-Math.random())}function Mv(i){i!==void 0&&(If=i);let e=If+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Sv(i){return i*La}function Ev(i){return i*Jr}function Tv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Av(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),f=s((e-n)/2),d=a((n-e)/2),p=s((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Md(i,e){if(e.constructor===Float32Array)return i;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sd(i,e){if(e.constructor===Float32Array)return i;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var mi={DEG2RAD:La,RAD2DEG:Jr,generateUUID:fi,clamp:Xe,euclideanModulo:xd,mapLinear:pv,inverseLerp:fv,lerp:Vs,damp:mv,pingpong:gv,smoothstep:_v,smootherstep:vv,randInt:bv,randFloat:xv,randFloatSpread:yv,seededRandom:Mv,degToRad:Sv,radToDeg:Ev,isPowerOfTwo:Tv,ceilPowerOfTwo:wv,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Av,normalize:Sd,denormalize:Md},Rd=class Rd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rd.prototype.isVector2=!0;var ne=Rd,_t=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=a[s+0],d=a[s+1],p=a[s+2],_=a[s+3];if(h!==_||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);m=Math.sin(m*v)/b,l=l*m+f*(o=Math.sin(o*v)/b),c=c*m+d*o,u=u*m+p*o,h=h*m+_*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=a[s],f=a[s+1],d=a[s+2],p=a[s+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(a/2),f=l(n/2),d=l(r/2),p=l(a/2);switch(s){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(a-c)*d,this._z=(s-r)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(a-c)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(s-r)/d,this._x=(a+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-n*c,this._z=a*u+s*c+n*l-r*o,this._w=s*u-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cd=class Cd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),u=2*(o*t-a*r),h=2*(a*n-s*t);return this.x=t+l*c+s*h-o*u,this.y=n+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wu.copy(this).projectOnVector(e),this.sub(wu)}reflect(e){return this.sub(wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cd.prototype.isVector3=!0;var T=Cd,wu=new T,Nf=new _t,Pd=class Pd{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=r[0],g=r[3],m=r[6],v=r[1],b=r[4],x=r[7],y=r[2],M=r[5],S=r[8];return a[0]=s*_+o*v+l*y,a[3]=s*g+o*b+l*M,a[6]=s*m+o*x+l*S,a[1]=c*_+u*v+h*y,a[4]=c*g+u*b+h*M,a[7]=c*m+u*x+h*S,a[2]=f*_+d*v+p*y,a[5]=f*g+d*b+p*M,a[8]=f*m+d*x+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-n*a*u+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,f=o*l-u*a,d=c*a-s*l,p=t*h+n*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(o*n-r*s)*_,e[3]=f*_,e[4]=(u*t-r*l)*_,e[5]=(r*a-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Au.makeScale(e,t)),this}rotate(e){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Au.makeRotation(-e)),this}translate(e,t){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pd.prototype.isMatrix3=!0;var ke=Pd,Au=new ke,Of=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rv(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Da(r.r),r.g=Da(r.g),r.b=Da(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Cn]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var Ze=Rv();function nr(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Da(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var ba,zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ba===void 0&&(ba=Ia("canvas")),ba.width=e.width,ba.height=e.height;let r=ba.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ba}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*nr(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*nr(t[n]/255)):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cv=0,Oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Ru(r[s].image)):a.push(Ru(r[s]))}else a=Ru(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Pv=0,Cu=new T,Vt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=fi(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:De(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=300,Vt.DEFAULT_ANISOTROPY=1;var Ld=class Ld{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(d+1)/2,y=(m+1)/2,M=(u+f)/4,S=(h+_)/4,P=(p+g)/4;return b>x&&b>y?b<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(b),r=M/n,a=S/n):x>y?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=M/r,a=P/r):y<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),n=S/a,r=P/a),this.set(n,r,a,t),this}let v=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ld.prototype.isVector4=!0;var ft=Ld,Gl=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Vt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Oa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xs=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bc=class bc{constructor(e,t,n,r,a,s,o,l,c,u,h,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,u,h,f,d,p,_,g)}set(e,t,n,r,a,s,o,l,c,u,h,f,d,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xa.setFromMatrixColumn(e,0).length(),a=1/xa.setFromMatrixColumn(e,1).length(),s=1/xa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let f=s*u,d=s*h,p=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=p+d*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,_=c*h;t[0]=f+_*o,t[4]=p*o-d,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=d*o-p,t[6]=_+f*o,t[10]=s*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,_=c*h;t[0]=f-_*o,t[4]=-s*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=s*u,t[9]=_-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let f=s*u,d=s*h,p=o*u,_=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,d=s*c,p=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=p*h+d,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-_*h}else if(e.order==="XZY"){let f=s*l,d=s*c,p=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=s*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lv,e,Dv)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),br.crossVectors(n,On),br.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),br.crossVectors(n,On)),br.normalize(),ul.crossVectors(On,br),r[0]=br.x,r[4]=ul.x,r[8]=On.x,r[1]=br.y,r[5]=ul.y,r[9]=On.y,r[2]=br.z,r[6]=ul.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],b=n[7],x=n[11],y=n[15],M=r[0],S=r[4],P=r[8],I=r[12],R=r[1],V=r[5],O=r[9],B=r[13],j=r[2],Y=r[6],X=r[10],k=r[14],q=r[3],ae=r[7],le=r[11],be=r[15];return a[0]=s*M+o*R+l*j+c*q,a[4]=s*S+o*V+l*Y+c*ae,a[8]=s*P+o*O+l*X+c*le,a[12]=s*I+o*B+l*k+c*be,a[1]=u*M+h*R+f*j+d*q,a[5]=u*S+h*V+f*Y+d*ae,a[9]=u*P+h*O+f*X+d*le,a[13]=u*I+h*B+f*k+d*be,a[2]=p*M+_*R+g*j+m*q,a[6]=p*S+_*V+g*Y+m*ae,a[10]=p*P+_*O+g*X+m*le,a[14]=p*I+_*B+g*k+m*be,a[3]=v*M+b*R+x*j+y*q,a[7]=v*S+b*V+x*Y+y*ae,a[11]=v*P+b*O+x*X+y*le,a[15]=v*I+b*B+x*k+y*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*d-c*f,b=o*d-c*h,x=o*f-l*h,y=s*d-c*u,M=s*f-l*u,S=s*h-o*u;return t*(_*v-g*b+m*x)-n*(p*v-g*y+m*M)+r*(p*b-_*y+m*S)-a*(p*x-_*M+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-n*(a*u-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*o-n*s,b=t*l-r*s,x=t*c-a*s,y=n*l-r*o,M=n*c-a*o,S=r*c-a*l,P=u*_-h*p,I=u*g-f*p,R=u*m-d*p,V=h*g-f*_,O=h*m-d*_,B=f*m-d*g,j=v*B-b*O+x*V+y*R-M*I+S*P;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/j;return e[0]=(o*B-l*O+c*V)*Y,e[1]=(r*O-n*B-a*V)*Y,e[2]=(_*S-g*M+m*y)*Y,e[3]=(f*M-h*S-d*y)*Y,e[4]=(l*R-s*B-c*I)*Y,e[5]=(t*B-r*R+a*I)*Y,e[6]=(g*x-p*S-m*b)*Y,e[7]=(u*S-f*x+d*b)*Y,e[8]=(s*O-o*R+c*P)*Y,e[9]=(n*R-t*O-a*P)*Y,e[10]=(p*M-_*x+m*v)*Y,e[11]=(h*x-u*M-d*v)*Y,e[12]=(o*I-s*V-l*P)*Y,e[13]=(t*V-n*I+r*P)*Y,e[14]=(_*b-p*y-g*v)*Y,e[15]=(u*y-h*b+f*v)*Y,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,f=a*c,d=a*u,p=a*h,_=s*u,g=s*h,m=o*h,v=l*c,b=l*u,x=l*h,y=n.x,M=n.y,S=n.z;return r[0]=(1-(_+m))*y,r[1]=(d+x)*y,r[2]=(p-b)*y,r[3]=0,r[4]=(d-x)*M,r[5]=(1-(f+m))*M,r[6]=(g+v)*M,r[7]=0,r[8]=(p+b)*S,r[9]=(g-v)*S,r[10]=(1-(f+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=xa.set(r[0],r[1],r[2]).length(),o=xa.set(r[4],r[5],r[6]).length(),l=xa.set(r[8],r[9],r[10]).length();a<0&&(s=-s),oi.copy(this);let c=1/s,u=1/o,h=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),p,_;if(l)p=a/(s-a),_=s*a/(s-a);else if(o===2e3)p=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),_=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),p,_;if(l)p=1/(s-a),_=s/(s-a);else if(o===2e3)p=-2/(s-a),_=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(s-a),_=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};bc.prototype.isMatrix4=!0;var Ne=bc,xa=new T,oi=new Ne,Lv=new T(0,0,0),Dv=new T(1,1,1),br=new T,ul=new T,On=new T,Uf=new Ne,Bf=new _t,An=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,d),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Iv=0,kf=new T,ya=new _t,Xi=new Ne,hl=new T,Is=new T,Nv=new T,Ov=new _t,zf=new T(1,0,0),Gf=new T(0,1,0),Hf=new T(0,0,1),Vf={type:"added"},Fv={type:"removed"},Ma={type:"childadded",child:null},Pu={type:"childremoved",child:null},Nt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new An,n=new _t,r=new T(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ke}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hl.copy(e):hl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Is,hl,this.up):Xi.lookAt(hl,Is,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),ya.setFromRotationMatrix(Xi),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vf),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fv),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vf),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),d=s(e.animations),p=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new T(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uv={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ze.workingColorSpace){if(e=xd(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Lu(s,a,e+1/3),this.g=Lu(s,a,e),this.b=Lu(s,a,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=gg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Ze.workingToColorSpace(un.copy(this),e),65536*Math.round(Xe(255*un.r,0,255))+256*Math.round(Xe(255*un.g,0,255))+Math.round(Xe(255*un.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(un.copy(this),t);let n=un.r,r=un.g,a=un.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case n:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-n)/h+2;break;case a:l=(n-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e="srgb"){Ze.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,r=un.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(dl);let n=Vs(xr.h,dl.h,t),r=Vs(xr.s,dl.s,t),a=Vs(xr.l,dl.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Re;Re.NAMES=gg;var Ks=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new T,Ki=new T,Du=new T,Yi=new T,Sa=new T,Ea=new T,jf=new T,Iu=new T,Nu=new T,Ou=new T,Fu=new ft,Uu=new ft,Bu=new ft,Qi=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){li.subVectors(r,t),Ki.subVectors(n,t),Du.subVectors(e,t);let s=li.dot(li),o=li.dot(Ki),l=li.dot(Du),c=Ki.dot(Ki),u=Ki.dot(Du),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(s*u-o*l)*f;return a.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yi)!==null&&Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Yi.x),l.addScaledVector(s,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return Fu.setScalar(0),Uu.setScalar(0),Bu.setScalar(0),Fu.fromBufferAttribute(e,t),Uu.fromBufferAttribute(e,n),Bu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Fu,a.x),s.addScaledVector(Uu,a.y),s.addScaledVector(Bu,a.z),s}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),Ki.subVectors(e,t),li.cross(Ki).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),.5*li.cross(Ki).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Sa.subVectors(r,n),Ea.subVectors(a,n),Iu.subVectors(e,n);let l=Sa.dot(Iu),c=Ea.dot(Iu);if(l<=0&&c<=0)return t.copy(n);Nu.subVectors(e,r);let u=Sa.dot(Nu),h=Ea.dot(Nu);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(n).addScaledVector(Sa,s);Ou.subVectors(e,a);let d=Sa.dot(Ou),p=Ea.dot(Ou);if(p>=0&&d<=p)return t.copy(a);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ea,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return jf.subVectors(a,r),o=(h-u)/(h-u+(d-p)),t.copy(r).addScaledVector(jf,o);let m=1/(g+_+f);return s=_*m,o=f*m,t.copy(n).addScaledVector(Sa,s).addScaledVector(Ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ci):ci.fromBufferAttribute(a,s),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pl.copy(n.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),fl.subVectors(this.max,Ns),Ta.subVectors(e.a,Ns),wa.subVectors(e.b,Ns),Aa.subVectors(e.c,Ns),yr.subVectors(wa,Ta),Mr.subVectors(Aa,wa),Wr.subVectors(Ta,Aa);let t=[0,-yr.z,yr.y,0,-Mr.z,Mr.y,0,-Wr.z,Wr.y,yr.z,0,-yr.x,Mr.z,0,-Mr.x,Wr.z,0,-Wr.x,-yr.y,yr.x,0,-Mr.y,Mr.x,0,-Wr.y,Wr.x,0];return!!ku(t,Ta,wa,Aa,fl)&&(t=[1,0,0,0,1,0,0,0,1],!!ku(t,Ta,wa,Aa,fl)&&(ml.crossVectors(yr,Mr),t=[ml.x,ml.y,ml.z],ku(t,Ta,wa,Aa,fl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ci).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new T,new T,new T,new T,new T,new T,new T,new T],ci=new T,pl=new vt,Ta=new T,wa=new T,Aa=new T,yr=new T,Mr=new T,Wr=new T,Ns=new T,fl=new T,ml=new T,qr=new T;function ku(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){qr.fromArray(i,a);let o=r.x*Math.abs(qr.x)+r.y*Math.abs(qr.y)+r.z*Math.abs(qr.z),l=e.dot(qr),c=t.dot(qr),u=n.dot(qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Iw=Bv();function Bv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var zt=new T,gl=new ne,kv=0,rn=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sd(e,this.array)}};var Ys=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Js=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},zv=new vt,Os=new T,zu=new T,vn=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zv.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(zu)),this.expandByPoint(Os.copy(e.center).sub(zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gv=0,Xn=new Ne,Gu=new Nt,Ra=new T,Fn=new vt,Fs=new vt,tn=new T,dt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hv(e)?Js:Ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new ke().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Gu.lookAt(e),Gu.updateMatrix(),this.applyMatrix4(Gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Fn.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Fn.min,Fs.min),Fn.expandByPoint(tn),tn.addVectors(Fn.max,Fs.max),Fn.expandByPoint(tn)):(Fn.expandByPoint(Fs.min),Fn.expandByPoint(Fs.max))}Fn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)tn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)tn.fromBufferAttribute(o,c),l&&(Ra.fromBufferAttribute(e,c),tn.add(Ra)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new T,l[I]=new T;let u=new T,h=new T,f=new T,d=new ne,p=new ne,_=new ne,g=new T,m=new T;function v(I,R,V){c[I]=c[R]=c[V]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,V),d.fromBufferAttribute(a,I),p.fromBufferAttribute(a,R),_.fromBufferAttribute(a,V),h.sub(u),f.sub(u),p.sub(d),_.sub(d);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(O),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(O),o[I].add(g),o[R].add(g),o[V].add(g),l[I].add(m),l[R].add(m),l[V].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,R=b.length;I<R;++I){let V=b[I],O=V.start;for(let B=O,j=O+V.count;B<j;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new T,y=new T,M=new T,S=new T;function P(I){M.fromBufferAttribute(r,I),S.copy(M);let R=o[I];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),y.crossVectors(S,R);let V=y.dot(l[I])<0?-1:1;s.setXYZW(I,x.x,x.y,x.z,V)}for(let I=0,R=n.count;I<R;++I)c[I]&&P(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new T,a=new T,s=new T,o=new T,l=new T,c=new T,u=new T,h=new T;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let _=0,g=l.length;_<g;_++){d=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new rn(f,u,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){let f=e(c[u],n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new T,ka=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){qs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Md(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sd(e,this.data.array)}},Hu=new T,Hv=new T,Vv=new ke,_n=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hu.subVectors(n,t).cross(Hv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Hu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vv.getNormalMatrix(e),r=this.coplanarPoint(Hu).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var jv=0,Rn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:De(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Nw=new T,Ow=new T,Fw=new T,Uw=new ne,Bw=new ne,kw=new Ne,zw=new T,Gw=new T,Hw=new T,Vw=new ne,jw=new ne,Ww=new ne;var qw=new T,Xw=new T;var $i=new T,Vu=new T,_l=new T,vl=new T,Ci=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vu.copy(e).add(t).multiplyScalar(.5),_l.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(Vu);let a=.5*e.distanceTo(t),s=-this.direction.dot(_l),o=vl.dot(this.direction),l=-vl.dot(_l),c=vl.lengthSq(),u=Math.abs(1-s*s),h,f,d,p;if(u>0)if(h=s*l-o,f=s*o-l,p=a*u,h>=0)if(f>=-p)if(f<=p){let _=1/u;h*=_,f*=_,d=h*(h+s*f+2*o)+f*(s*h+f+2*l)+c}else f=a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;else f=-a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-s*a+o)),f=h>0?-a:Math.min(Math.max(-a,-l),a),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(h=Math.max(0,-(s*a+o)),f=h>0?a:Math.min(Math.max(-a,-l),a),d=-h*h+f*(f+2*l)+c);else f=s>0?-a:a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Vu).addScaledVector(_l,f),d}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),r=$i.dot($i)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-s.x,f=e.y-s.y,d=e.z-s.z,p=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=n.x-s.x,v=n.y-s.y,b=n.z-s.z,x=Math.abs(l),y=Math.abs(c),M=Math.abs(u),S,P,I,R,V,O,B,j,Y,X,k,q;if(x>=y&&x>=M?(I=l,O=h,Y=p,q=m,l>=0?(S=c,P=u,R=f,V=d,B=_,j=g,X=v,k=b):(S=u,P=c,R=d,V=f,B=g,j=_,X=b,k=v)):y>=M?(I=c,O=f,Y=_,q=v,c>=0?(S=u,P=l,R=d,V=h,B=g,j=p,X=b,k=m):(S=l,P=u,R=h,V=d,B=p,j=g,X=m,k=b)):(I=u,O=d,Y=g,q=b,u>=0?(S=l,P=c,R=h,V=f,B=p,j=_,X=m,k=v):(S=c,P=l,R=f,V=h,B=_,j=p,X=v,k=m)),I===0)return null;let ae=S/I,le=P/I,be=R-ae*O,J=V-le*O,ce=B-ae*Y,he=j-le*Y,de=X-ae*q,xe=k-le*q,fe=de*he-xe*ce,Ee=be*xe-J*de,Le=ce*J-he*be;if(r){if(fe<0||Ee<0||Le<0)return null}else if((fe<0||Ee<0||Le<0)&&(fe>0||Ee>0||Le>0))return null;let Ie=fe+Ee+Le;if(Ie===0)return null;let ie=1/I*(fe*O+Ee*Y+Le*q);return(Ie>0?ie<0:ie>0)?null:this.at(ie/Ie,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qf=new Ne,Xr=new Ci,bl=new vn,Xf=new T,xl=new T,yl=new T,Ml=new T,ju=new T,Sl=new T,Kf=new T,El=new T,ct=class extends Nt{constructor(e=new dt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Sl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],h=a[l];u!==0&&(ju.fromBufferAttribute(h,e),s?Sl.addScaledVector(ju,u):Sl.addScaledVector(ju.sub(t),u))}t.add(Sl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(a),Xr.copy(e.ray).recast(e.near),bl.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(bl,Xf)===null||Xr.origin.distanceToSquared(Xf)>(e.far-e.near)**2))return;qf.copy(a).invert(),Xr.copy(e.ray).applyMatrix4(qf),n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Xr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=s[g.materialIndex];for(let v=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));v<b;v+=3)r=Tl(this,m,e,n,c,u,h,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);p<_;p+=3)r=Tl(this,s,e,n,c,u,h,o.getX(p),o.getX(p+1),o.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=s[g.materialIndex];for(let v=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));v<b;v+=3)r=Tl(this,m,e,n,c,u,h,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);p<_;p+=3)r=Tl(this,s,e,n,c,u,h,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}};function Wv(i,e,t,n,r,a,s,o){let l;if(l=e.side===1?n.intersectTriangle(s,a,r,!0,o):n.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;El.copy(o),El.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(El);return c<t.near||c>t.far?null:{distance:c,point:El.clone(),object:i}}function Tl(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,xl),i.getVertexPosition(l,yl),i.getVertexPosition(c,Ml);let u=Wv(i,e,t,n,xl,yl,Ml,Kf);if(u){let h=new T;Qi.getBarycoord(Kf,xl,yl,Ml,h),r&&(u.uv=Qi.getInterpolatedAttribute(r,o,l,c,h,new ne)),a&&(u.uv1=Qi.getInterpolatedAttribute(a,o,l,c,h,new ne)),s&&(u.normal=Qi.getInterpolatedAttribute(s,o,l,c,h,new T),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new T,materialIndex:0};Qi.getNormal(xl,yl,Ml,f.normal),u.face=f,u.barycoord=h}return u}var Us=new ft,Yf=new ft,Jf=new ft,qv=new ft,$f=new Ne,wl=new T,Wu=new vn,Zf=new Ne,qu=new Ci,$s=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wl),this.boundingBox.expandByPoint(wl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wl),this.boundingSphere.expandByPoint(wl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wu.copy(this.boundingSphere),Wu.applyMatrix4(r),e.ray.intersectsSphere(Wu)!==!1&&(Zf.copy(r).invert(),qu.copy(e.ray).applyMatrix4(Zf),this.boundingBox!==null&&qu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,qu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Yf.fromBufferAttribute(r.attributes.skinIndex,e),Jf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Us.copy(t),t.set(0,0,0,0)):(Us.set(t.x,t.y,t.z,1),t.set(0,0,0)),Us.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Jf.getComponent(a);if(s!==0){let o=Yf.getComponent(a);$f.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(qv.copy(Us).applyMatrix4($f),s)}}return t.isVector4&&(t.w=Us.w),t.applyMatrix4(this.bindMatrixInverse)}},za=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ga=class extends Vt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,u=1003,h,f){super(null,s,o,l,c,u,r,a,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qf=new Ne,Xv=new Ne,Zs=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:Xv;Qf.multiplyMatrices(o,t[a]),Qf.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ga(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(De("Skeleton: No bone found with UUID:",a),s=new za),this.bones.push(s),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},ir=class extends rn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new Ne,em=new Ne,Al=[],tm=new vt,Kv=new Ne,Bs=new ct,ks=new vn,$r=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Kv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ca),tm.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ca),ks.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),e.ray.intersectsSphere(ks)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ca),em.multiplyMatrices(n,Ca),Bs.matrixWorld=em,Bs.raycast(e,Al);for(let s=0,o=Al.length;s<o;s++){let l=Al[s];l.instanceId=a,l.object=this,t.push(l)}Al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kr=new vn,Yv=new ne(.5,.5),Rl=new T,rr=class{constructor(e=new _n,t=new _n,n=new _n,r=new _n,a=new _n,s=new _n){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],f=a[6],d=a[7],p=a[8],_=a[9],g=a[10],m=a[11],v=a[12],b=a[13],x=a[14],y=a[15];if(r[0].setComponents(c-s,d-u,m-p,y-v).normalize(),r[1].setComponents(c+s,d+u,m+p,y+v).normalize(),r[2].setComponents(c+o,d+h,m+_,y+b).normalize(),r[3].setComponents(c-o,d-h,m-_,y-b).normalize(),n)r[4].setComponents(l,f,g,x).normalize(),r[5].setComponents(c-l,d-f,m-g,y-x).normalize();else if(r[4].setComponents(c-l,d-f,m-g,y-x).normalize(),t===2e3)r[5].setComponents(c+l,d+f,m+g,y+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,f,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);let t=Yv.distanceTo(e.center);return Kr.radius=.7071067811865476+t,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Rl.x=r.normal.x>0?e.max.x:e.min.x,Rl.y=r.normal.y>0?e.max.y:e.min.y,Rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nm=new Ne,Qs=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];nm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new rr),n[r].setFromProjectionMatrix(nm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var eh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Kw=new Ne,Yw=new Re(1,1,1),Jw=new rr,$w=new Qs,Zw=new vt,Qw=new vn,eA=new T,tA=new T,nA=new T,iA=new T,rA=new eh,aA=new ct;var Tr=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new T,jl=new T,im=new Ne,zs=new Ci,Cl=new vn,Xu=new T,rm=new T,Zr=class extends Nt{constructor(e=new dt,t=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)Vl.fromBufferAttribute(t,r-1),jl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Vl.distanceTo(jl);e.setAttribute("lineDistance",new Ue(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=a,e.ray.intersectsSphere(Cl)===!1)return;im.copy(r).invert(),zs.copy(e.ray).applyMatrix4(im);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let p=f,_=d-1;p<_;p+=c){let g=u.getX(p),m=u.getX(p+1),v=Pl(this,e,zs,l,g,m,p);v&&t.push(v)}if(this.isLineLoop){let p=u.getX(d-1),_=u.getX(f),g=Pl(this,e,zs,l,p,_,d-1);g&&t.push(g)}}else{let f=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let p=f,_=d-1;p<_;p+=c){let g=Pl(this,e,zs,l,p,p+1,p);g&&t.push(g)}if(this.isLineLoop){let p=Pl(this,e,zs,l,d-1,f,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Pl(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(Vl.fromBufferAttribute(o,r),jl.fromBufferAttribute(o,a),t.distanceSqToSegment(Vl,jl,Xu,rm)>n)return;Xu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xu);return l<e.near||l>e.far?void 0:{distance:l,point:rm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var am=new T,sm=new T,Qr=class extends Zr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)am.fromBufferAttribute(t,r),sm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+am.distanceTo(sm);e.setAttribute("lineDistance",new Ue(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},eo=class extends Zr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ha=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},om=new Ne,th=new Ci,Ll=new vn,Dl=new T,to=class extends Nt{constructor(e=new dt,t=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(r),Ll.radius+=a,e.ray.intersectsSphere(Ll)===!1)return;om.copy(r).invert(),th.copy(e.ray).applyMatrix4(om);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);h<f;h++){let d=c.getX(h);Dl.fromBufferAttribute(u,d),lm(Dl,d,l,r,e,t,this)}else for(let h=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);h<f;h++)Dl.fromBufferAttribute(u,h),lm(Dl,h,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function lm(i,e,t,n,r,a,s){let o=th.distanceSqToPoint(i);if(o<t){let l=new T;th.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var no=class extends Vt{constructor(e=[],t=301,n,r,a,s,o,l,c,u){super(e,t,n,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Va=class extends Vt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ar=class extends Vt{constructor(e,t,n=1014,r,a,s,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},io=class extends ar{constructor(e,t=1014,n=301,r,a,s=1003,o=1003,l,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ro=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bn=class i extends dt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=0,d=0;function p(_,g,m,v,b,x,y,M,S,P,I){let R=x/S,V=y/P,O=x/2,B=y/2,j=M/2,Y=S+1,X=P+1,k=0,q=0,ae=new T;for(let le=0;le<X;le++){let be=le*V-B;for(let J=0;J<Y;J++){let ce=J*R-O;ae[_]=ce*v,ae[g]=be*b,ae[m]=j,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[g]=0,ae[m]=M>0?1:-1,u.push(ae.x,ae.y,ae.z),h.push(J/S),h.push(1-le/P),k+=1}}for(let le=0;le<P;le++)for(let be=0;be<S;be++){let J=f+be+Y*le,ce=f+be+Y*(le+1),he=f+(be+1)+Y*(le+1),de=f+(be+1)+Y*le;l.push(J,ce,de),l.push(ce,he,de),q+=6}o.addGroup(d,q,I),d+=q,f+=k}p("z","y","x",-1,-1,n,t,e,s,a,0),p("z","y","x",1,-1,n,t,-e,s,a,1),p("x","z","y",1,1,e,n,t,r,s,2),p("x","z","y",1,-1,e,n,-t,r,s,3),p("x","y","z",1,-1,e,t,n,r,a,4),p("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wl=class i extends dt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=2*n+a,_=r+1,g=new T,m=new T;for(let v=0;v<=p;v++){let b=0,x=0,y=0,M=0;if(v<=n){let I=v/n,R=I*Math.PI/2;x=-u-e*Math.cos(R),y=e*Math.sin(R),M=-e*Math.cos(R),b=I*h}else if(v<=n+a){let I=(v-n)/a;x=I*t-u,y=e,M=0,b=h+I*f}else{let I=(v-n-a)/n,R=I*Math.PI/2;x=u+e*Math.sin(R),y=e*Math.cos(R),M=e*Math.sin(R),b=h+f+I*h}let S=Math.max(0,Math.min(1,b/d)),P=0;v===0?P=.5/r:v===p&&(P=-.5/r);for(let I=0;I<=r;I++){let R=I/r,V=R*Math.PI*2,O=Math.sin(V),B=Math.cos(V);m.x=-y*B,m.y=x,m.z=y*O,o.push(m.x,m.y,m.z),g.set(-y*B,M,y*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+P,S)}if(v>0){let I=(v-1)*_;for(let R=0;R<r;R++){let V=I+R,O=I+R+1,B=v*_+R,j=v*_+R+1;s.push(V,O,B),s.push(O,j,B)}}}this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ea=class i extends dt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new T,u=new ne;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wt=class i extends dt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],f=[],d=[],p=0,_=[],g=n/2,m=0;function v(b){let x=p,y=new ne,M=new T,S=0,P=b===!0?e:t,I=b===!0?1:-1;for(let V=1;V<=r;V++)h.push(0,g*I,0),f.push(0,I,0),d.push(.5,.5),p++;let R=p;for(let V=0;V<=r;V++){let O=V/r*l+o,B=Math.cos(O),j=Math.sin(O);M.x=P*j,M.y=g*I,M.z=P*B,h.push(M.x,M.y,M.z),f.push(0,I,0),y.x=.5*B+.5,y.y=.5*j*I+.5,d.push(y.x,y.y),p++}for(let V=0;V<r;V++){let O=x+V,B=R+V;b===!0?u.push(B,B+1,O):u.push(B+1,B,O),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}(function(){let b=new T,x=new T,y=0,M=(t-e)/n;for(let S=0;S<=a;S++){let P=[],I=S/a,R=I*(t-e)+e;for(let V=0;V<=r;V++){let O=V/r,B=O*l+o,j=Math.sin(B),Y=Math.cos(B);x.x=R*j,x.y=-I*n+g,x.z=R*Y,h.push(x.x,x.y,x.z),b.set(j,M,Y).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-I),P.push(p++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<a;P++){let I=_[P][S],R=_[P+1][S],V=_[P+1][S+1],O=_[P][S+1];(e>0||P!==0)&&(u.push(I,R,O),y+=3),(t>0||P!==a-1)&&(u.push(R,V,O),y+=3)}c.addGroup(m,y,0),m+=y})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ql=class i extends Wt{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class i extends dt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(d,p,_,g){let m=g+1,v=[];for(let b=0;b<=m;b++){v[b]=[];let x=d.clone().lerp(_,b/m),y=p.clone().lerp(_,b/m),M=m-b;for(let S=0;S<=M;S++)v[b][S]=S===0&&b===m?x:x.clone().lerp(y,S/M)}for(let b=0;b<m;b++)for(let x=0;x<2*(m-b)-1;x++){let y=Math.floor(x/2);x%2==0?(l(v[b][y+1]),l(v[b+1][y]),l(v[b][y])):(l(v[b][y+1]),l(v[b+1][y+1]),l(v[b+1][y]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let _=3*d;p.x=e[_+0],p.y=e[_+1],p.z=e[_+2]}function u(d,p,_,g){g<0&&d.x===1&&(s[p]=d.x-1),_.x===0&&_.z===0&&(s[p]=g/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}function f(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let p=new T,_=new T,g=new T;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],_),c(t[m+2],g),o(p,_,g,d)})(r),(function(d){let p=new T;for(let _=0;_<a.length;_+=3)p.x=a[_+0],p.y=a[_+1],p.z=a[_+2],p.normalize().multiplyScalar(d),a[_+0]=p.x,a[_+1]=p.y,a[_+2]=p.z})(n),(function(){let d=new T;for(let p=0;p<a.length;p+=3){d.x=a[p+0],d.y=a[p+1],d.z=a[p+2];let _=h(d)/2/Math.PI+.5,g=f(d)/Math.PI+.5;s.push(_,1-g)}(function(){let p=new T,_=new T,g=new T,m=new T,v=new ne,b=new ne,x=new ne;for(let y=0,M=0;y<a.length;y+=9,M+=6){p.set(a[y+0],a[y+1],a[y+2]),_.set(a[y+3],a[y+4],a[y+5]),g.set(a[y+6],a[y+7],a[y+8]),v.set(s[M+0],s[M+1]),b.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),m.copy(p).add(_).add(g).divideScalar(3);let S=h(m);u(v,M+0,p,S),u(b,M+2,_,S),u(x,M+4,g,S)}})(),(function(){for(let p=0;p<s.length;p+=6){let _=s[p+0],g=s[p+2],m=s[p+4],v=Math.max(_,g,m),b=Math.min(_,g,m);v>.9&&b<.1&&(_<.2&&(s[p+0]+=1),g<.2&&(s[p+2]+=1),m<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(a.slice(),3)),this.setAttribute("uv",new Ue(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Xl=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Il=new T,Nl=new T,Ku=new T,Ol=new Qi,ja=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(La*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:g,c:m}=Ol;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ol.getNormal(Ku),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let v=0;v<3;v++){let b=(v+1)%3,x=h[v],y=h[b],M=Ol[u[v]],S=Ol[u[b]],P=`${x}_${y}`,I=`${y}_${x}`,R=f.get(I);R?(Ku.dot(R.normal)<=a&&(d.push(M.x,M.y,M.z),d.push(S.x,S.y,S.z)),f.set(I,null)):f.has(P)||f.set(P,{index0:c[v],index1:c[b],normal:Ku.clone()})}}for(let p of f.values())if(p){let{index0:_,index1:g}=p;Il.fromBufferAttribute(o,_),Nl.fromBufferAttribute(o,g),d.push(Il.x,Il.y,Il.z),d.push(Nl.x,Nl.y,Nl.z)}this.setAttribute("position",new Ue(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ne:new T);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new T,r=[],a=[],s=[],o=new T,l=new Ne;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new T)}a[0]=new T,s[0]=new T;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Xe(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,p))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Xe(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wa=class extends kn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kl=class extends Wa{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Ed(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,h){let f=(s-a)/c-(o-a)/(c+u)+(o-s)/u,d=(o-s)/u-(l-s)/(u+h)+(l-o)/h;f*=u,d*=u,r(s,o,f,d)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var cm=new T,um=new T,Yu=new Ed,Ju=new Ed,$u=new Ed,ao=class extends kn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new T){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?o=r[(c-1)%a]:(um.subVectors(r[0],r[1]).add(r[0]),o=um);let h=r[c%a],f=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(cm.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=cm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(l),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Yu.initNonuniformCatmullRom(o.x,h.x,f.x,l.x,p,_,g),Ju.initNonuniformCatmullRom(o.y,h.y,f.y,l.y,p,_,g),$u.initNonuniformCatmullRom(o.z,h.z,f.z,l.z,p,_,g)}else this.curveType==="catmullrom"&&(Yu.initCatmullRom(o.x,h.x,f.x,l.x,this.tension),Ju.initCatmullRom(o.y,h.y,f.y,l.y,this.tension),$u.initCatmullRom(o.z,h.z,f.z,l.z,this.tension));return n.set(Yu.calc(u),Ju.calc(u),$u.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new T().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hm(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function Jv(i,e){let t=1-i;return t*t*e}function $v(i,e){return 2*(1-i)*i*e}function Zv(i,e){return i*i*e}function js(i,e,t,n){return Jv(i,e)+$v(i,t)+Zv(i,n)}function Qv(i,e){let t=1-i;return t*t*t*e}function eb(i,e){let t=1-i;return 3*t*t*i*e}function tb(i,e){return 3*(1-i)*i*i*e}function nb(i,e){return i*i*i*e}function Ws(i,e,t,n,r){return Qv(i,e)+eb(i,t)+tb(i,n)+nb(i,r)}var so=class extends kn{constructor(e=new ne,t=new ne,n=new ne,r=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ne){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ws(e,r.x,a.x,s.x,o.x),Ws(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends kn{constructor(e=new T,t=new T,n=new T,r=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new T){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ws(e,r.x,a.x,s.x,o.x),Ws(e,r.y,a.y,s.y,o.y),Ws(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends kn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends kn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends kn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(js(e,r.x,a.x,s.x),js(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends kn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(js(e,r.x,a.x,s.x),js(e,r.y,a.y,s.y),js(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(hm(o,l.x,c.x,u.x,h.x),hm(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ne().fromArray(r))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:ao,CubicBezierCurve:so,CubicBezierCurve3:Yl,EllipseCurve:Wa,LineCurve:oo,LineCurve3:Jl,QuadraticBezierCurve:lo,QuadraticBezierCurve3:co,SplineCurve:uo}),Zl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new $l[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ho=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oo(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new lo(this.currentPoint.clone(),new ne(e,t),new ne(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new so(this.currentPoint.clone(),new ne(e,t),new ne(n,r),new ne(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new Wa(e,t,n,r,a,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},po=class extends ho{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ho().fromJSON(r))}return this}};function ib(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=_g(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=lb(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<r;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return fo(a,s,t,o,l,c,0),s}function _g(i,e,t,n,r){let a;if(r===bb(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=dm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=dm(s/n|0,i[s],i[s+1],a);return a&&qa(a,a.next)&&(go(a),a=a.next),a}function ta(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!qa(n,n.next)&&It(n.prev,n,n.next)!==0)n=n.next;else{if(go(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function fo(i,e,t,n,r,a,s){if(!i)return;!s&&a&&pb(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?ab(i,n,r,a):rb(i))e.push(l.i,i.i,c.i),go(i),i=c.next,o=c.next;else if((i=c)===o){s?s===1?fo(i=sb(ta(i),e),e,t,n,r,a,2):s===2&&ob(i,e,t,n,r,a):fo(ta(i),e,t,n,r,a,1);break}}}function rb(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(o,l,c),f=Math.max(r,a,s),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Gs(r,o,a,l,s,c,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ab(i,e,t,n){let r=i.prev,a=i,s=i.next;if(It(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,h=a.y,f=s.y,d=Math.min(o,l,c),p=Math.min(u,h,f),_=Math.max(o,l,c),g=Math.max(u,h,f),m=nh(d,p,e,t,n),v=nh(_,g,e,t,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=m&&x&&x.z<=v;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==r&&b!==s&&Gs(o,u,l,h,c,f,b.x,b.y)&&It(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==r&&x!==s&&Gs(o,u,l,h,c,f,x.x,x.y)&&It(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==r&&b!==s&&Gs(o,u,l,h,c,f,b.x,b.y)&&It(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==r&&x!==s&&Gs(o,u,l,h,c,f,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function sb(i,e){let t=i;do{let n=t.prev,r=t.next.next;!qa(n,r)&&bg(n,t,t.next,r)&&mo(n,r)&&mo(r,n)&&(e.push(n.i,t.i,r.i),go(t),go(t.next),t=i=r),t=t.next}while(t!==i);return ta(t)}function ob(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&gb(s,o)){let l=xg(s,o);return s=ta(s,s.next),l=ta(l,l.next),fo(s,e,t,n,r,a,0),void fo(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function lb(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=_g(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),r.push(mb(o))}r.sort(cb);for(let a=0;a<r.length;a++)t=ub(r[a],t);return t}function cb(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function ub(i,e){let t=hb(i,e);if(!t)return e;let n=xg(t,i);return ta(n,n.next),ta(t,t.next)}function hb(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(qa(i,t))return t;do{if(qa(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vg(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);mo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&db(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function db(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function pb(i,e,t,n){let r=i;do r.z===0&&(r.z=nh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,fb(r)}function fb(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function nh(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function mb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vg(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Gs(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&vg(i,e,t,n,r,a,s,o)}function gb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_b(i,e)&&(mo(i,e)&&mo(e,i)&&vb(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||qa(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qa(i,e){return i.x===e.x&&i.y===e.y}function bg(i,e,t,n){let r=Ul(It(i,e,t)),a=Ul(It(i,e,n)),s=Ul(It(t,n,i)),o=Ul(It(t,n,e));return r!==a&&s!==o||!(r!==0||!Fl(i,t,e))||!(a!==0||!Fl(i,n,e))||!(s!==0||!Fl(t,i,n))||!(o!==0||!Fl(t,e,n))}function Fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ul(i){return i>0?1:i<0?-1:0}function _b(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mo(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function vb(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xg(i,e){let t=ih(i.i,i.x,i.y),n=ih(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function dm(i,e,t,n){let r=ih(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bb(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var rh=class{static triangulate(e,t,n=2){return ib(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];pm(e),fm(n,e);let s=e.length;t.forEach(pm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,fm(n,t[l]);let o=rh.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function pm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ql=class i extends dt{constructor(e=new po([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:xb,b,x,y,M,S,P=!1;if(m){b=m.getSpacedPoints(u),P=!0,f=!1;let ie=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(u,ie),y=new T,M=new T,S=new T}f||(g=0,d=0,p=0,_=0);let I=o.extractPoints(c),R=I.shape,V=I.holes;if(!Ai.isClockWise(R)){R=R.reverse();for(let ie=0,oe=V.length;ie<oe;ie++){let D=V[ie];Ai.isClockWise(D)&&(V[ie]=D.reverse())}}function O(ie){let oe=10000000000000001e-36,D=ie[0];for(let Z=1;Z<=ie.length;Z++){let w=Z%ie.length,E=ie[w],N=E.x-D.x,W=E.y-D.y,C=N*N+W*W,U=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(D.x),Math.abs(D.y));C<=oe*U*U?(ie.splice(w,1),Z--):D=E}}O(R),V.forEach(O);let B=V.length,j=R;for(let ie=0;ie<B;ie++){let oe=V[ie];R=R.concat(oe)}function Y(ie,oe,D){return oe||ze("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(oe,D)}let X=R.length;function k(ie,oe,D){let Z,w,E,N=ie.x-oe.x,W=ie.y-oe.y,C=D.x-ie.x,U=D.y-ie.y,z=N*N+W*W,L=N*U-W*C;if(Math.abs(L)>Number.EPSILON){let K=Math.sqrt(z),se=Math.sqrt(C*C+U*U),pe=oe.x-W/K,$=oe.y+N/K,we=((D.x-U/se-pe)*U-(D.y+C/se-$)*C)/(N*U-W*C);Z=pe+N*we-ie.x,w=$+W*we-ie.y;let me=Z*Z+w*w;if(me<=2)return new ne(Z,w);E=Math.sqrt(me/2)}else{let K=!1;N>Number.EPSILON?C>Number.EPSILON&&(K=!0):N<-Number.EPSILON?C<-Number.EPSILON&&(K=!0):Math.sign(W)===Math.sign(U)&&(K=!0),K?(Z=-W,w=N,E=Math.sqrt(z)):(Z=N,w=W,E=Math.sqrt(z/2))}return new ne(Z/E,w/E)}let q=[];for(let ie=0,oe=j.length,D=oe-1,Z=ie+1;ie<oe;ie++,D++,Z++)D===oe&&(D=0),Z===oe&&(Z=0),q[ie]=k(j[ie],j[D],j[Z]);let ae=[],le,be,J=q.concat();for(let ie=0,oe=B;ie<oe;ie++){let D=V[ie];le=[];for(let Z=0,w=D.length,E=w-1,N=Z+1;Z<w;Z++,E++,N++)E===w&&(E=0),N===w&&(N=0),le[Z]=k(D[Z],D[E],D[N]);ae.push(le),J=J.concat(le)}if(g===0)be=Ai.triangulateShape(j,V);else{let ie=[],oe=[];for(let D=0;D<g;D++){let Z=D/g,w=d*Math.cos(Z*Math.PI/2),E=p*Math.sin(Z*Math.PI/2)+_;for(let N=0,W=j.length;N<W;N++){let C=Y(j[N],q[N],E);xe(C.x,C.y,-w),Z===0&&ie.push(C)}for(let N=0,W=B;N<W;N++){let C=V[N];le=ae[N];let U=[];for(let z=0,L=C.length;z<L;z++){let K=Y(C[z],le[z],E);xe(K.x,K.y,-w),Z===0&&U.push(K)}Z===0&&oe.push(U)}}be=Ai.triangulateShape(ie,oe)}let ce=be.length,he=p+_;for(let ie=0;ie<X;ie++){let oe=f?Y(R[ie],J[ie],he):R[ie];P?(M.copy(x.normals[0]).multiplyScalar(oe.x),y.copy(x.binormals[0]).multiplyScalar(oe.y),S.copy(b[0]).add(M).add(y),xe(S.x,S.y,S.z)):xe(oe.x,oe.y,0)}for(let ie=1;ie<=u;ie++)for(let oe=0;oe<X;oe++){let D=f?Y(R[oe],J[oe],he):R[oe];P?(M.copy(x.normals[ie]).multiplyScalar(D.x),y.copy(x.binormals[ie]).multiplyScalar(D.y),S.copy(b[ie]).add(M).add(y),xe(S.x,S.y,S.z)):xe(D.x,D.y,h/u*ie)}for(let ie=g-1;ie>=0;ie--){let oe=ie/g,D=d*Math.cos(oe*Math.PI/2),Z=p*Math.sin(oe*Math.PI/2)+_;for(let w=0,E=j.length;w<E;w++){let N=Y(j[w],q[w],Z);xe(N.x,N.y,h+D)}for(let w=0,E=V.length;w<E;w++){let N=V[w];le=ae[w];for(let W=0,C=N.length;W<C;W++){let U=Y(N[W],le[W],Z);P?xe(U.x,U.y+b[u-1].y,b[u-1].x+D):xe(U.x,U.y,h+D)}}}function de(ie,oe){let D=ie.length;for(;--D>=0;){let Z=D,w=D-1;w<0&&(w=ie.length-1);for(let E=0,N=u+2*g;E<N;E++){let W=X*E,C=X*(E+1);Ee(oe+Z+W,oe+w+W,oe+w+C,oe+Z+C)}}}function xe(ie,oe,D){l.push(ie),l.push(oe),l.push(D)}function fe(ie,oe,D){Le(ie),Le(oe),Le(D);let Z=r.length/3,w=v.generateTopUV(n,r,Z-3,Z-2,Z-1);Ie(w[0]),Ie(w[1]),Ie(w[2])}function Ee(ie,oe,D,Z){Le(ie),Le(oe),Le(Z),Le(oe),Le(D),Le(Z);let w=r.length/3,E=v.generateSideWallUV(n,r,w-6,w-3,w-2,w-1);Ie(E[0]),Ie(E[1]),Ie(E[3]),Ie(E[1]),Ie(E[2]),Ie(E[3])}function Le(ie){r.push(l[3*ie+0]),r.push(l[3*ie+1]),r.push(l[3*ie+2])}function Ie(ie){a.push(ie.x),a.push(ie.y)}(function(){let ie=r.length/3;if(f){let oe=0,D=X*oe;for(let Z=0;Z<ce;Z++){let w=be[Z];fe(w[2]+D,w[1]+D,w[0]+D)}oe=u+2*g,D=X*oe;for(let Z=0;Z<ce;Z++){let w=be[Z];fe(w[0]+D,w[1]+D,w[2]+D)}}else{for(let oe=0;oe<ce;oe++){let D=be[oe];fe(D[2],D[1],D[0])}for(let oe=0;oe<ce;oe++){let D=be[oe];fe(D[0]+X*u,D[1]+X*u,D[2]+X*u)}}n.addGroup(ie,r.length/3-ie,0)})(),(function(){let ie=r.length/3,oe=0;de(j,oe),oe+=j.length;for(let D=0,Z=V.length;D<Z;D++){let w=V[D];de(w,oe),oe+=w.length}n.addGroup(ie,r.length/3-ie,1)})()}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return yb(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new $l[r.type]().fromJSON(r)),new i(n,e.options)}},xb={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new ne(a,s),new ne(o,l),new ne(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],f=e[3*r],d=e[3*r+1],p=e[3*r+2],_=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-u)<Math.abs(s-c)?[new ne(s,1-l),new ne(c,1-h),new ne(f,1-p),new ne(_,1-m)]:[new ne(o,1-l),new ne(u,1-h),new ne(d,1-p),new ne(g,1-m)]}};function yb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ec=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xa=class i extends dt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Xe(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],u=1/t,h=new T,f=new ne,d=new T,p=new T,_=new T,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=1*m,d.y=-g,d.z=0*m,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=1*m,d.y=-g,d.z=0*m,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=t;v++){let b=n+v*u*r,x=Math.sin(b),y=Math.cos(b);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*x,h.y=e[M].y,h.z=e[M].x*y,s.push(h.x,h.y,h.z),f.x=v/t,f.y=M/(e.length-1),o.push(f.x,f.y);let S=l[3*M+0]*x,P=l[3*M+1],I=l[3*M+0]*y;c.push(S,P,I)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let x=b+v*e.length,y=x,M=x+e.length,S=x+e.length+1,P=x+1;a.push(y,M,P),a.push(S,P,M)}this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},tc=class i extends wr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ka=class i extends dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let v=m*f-s;for(let b=0;b<c;b++){let x=b*h-a;p.push(x,-v,0),_.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,x=v+c*(m+1),y=v+1+c*(m+1),M=v+1+c*m;d.push(b,x,M),d.push(x,y,M)}this.setIndex(d),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},nc=class i extends dt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/(r=Math.max(1,r)),d=new T,p=new ne;for(let _=0;_<=r;_++){for(let g=0;g<=n;g++){let m=a+g/n*s;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let _=0;_<r;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,b=v,x=v+n+1,y=v+n+2,M=v+1;o.push(b,x,M),o.push(x,y,M)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ic=class i extends dt{constructor(e=new po([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;Ai.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ai.isClockWise(v)===!0&&(p[g]=v.reverse())}let _=Ai.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],b=v[0]+h,x=v[1]+h,y=v[2]+h;n.push(b,x,y),l+=3}}this.setIndex(n),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Mb(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function Mb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var na=class i extends dt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new T,f=new T,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,x=s+b*o,y=e*Math.cos(x),M=Math.sqrt(e*e-y*y),S=0;m===0&&s===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){let I=P/t,R=r+I*a;h.x=-M*Math.cos(R),h.y=y,h.z=M*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(I+S,1-b),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let b=u[m][v+1],x=u[m][v],y=u[m+1][v],M=u[m+1][v+1];(m!==0||s>0)&&d.push(b,x,M),(m!==n-1||l<Math.PI)&&d.push(x,y,M)}this.setIndex(d),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(_,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rc=class i extends wr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ac=class i extends dt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],f=new T,d=new T,p=new T;for(let _=0;_<=n;_++){let g=s+_/n*o;for(let m=0;m<=r;m++){let v=m/r*a;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/r),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,v=(r+1)*(_-1)+g-1,b=(r+1)*(_-1)+g,x=(r+1)*_+g;l.push(m,v,x),l.push(v,b,x)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},sc=class i extends dt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new T,f=new T,d=new T,p=new T,_=new T,g=new T,m=new T;for(let b=0;b<=n;++b){let x=b/n*a*Math.PI*2;v(x,a,s,e,d),v(x+.01,a,s,e,p),g.subVectors(p,d),m.addVectors(p,d),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let y=0;y<=r;++y){let M=y/r*Math.PI*2,S=-t*Math.cos(M),P=t*Math.sin(M);h.x=d.x+(S*m.x+P*_.x),h.y=d.y+(S*m.y+P*_.y),h.z=d.z+(S*m.z+P*_.z),l.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),c.push(f.x,f.y,f.z),u.push(b/n),u.push(y/r)}}for(let b=1;b<=n;b++)for(let x=1;x<=r;x++){let y=(r+1)*(b-1)+(x-1),M=(r+1)*b+(x-1),S=(r+1)*b+x,P=(r+1)*(b-1)+x;o.push(y,M,P),o.push(M,S,P)}function v(b,x,y,M,S){let P=Math.cos(b),I=Math.sin(b),R=y/x*b,V=Math.cos(R);S.x=M*(2+V)*.5*P,S.y=M*(2+V)*I*.5,S.z=M*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},_o=class i extends dt{constructor(e=new co(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new T,l=new T,c=new ne,u=new T,h=[],f=[],d=[],p=[];function _(g){u=e.getPointAt(g/t,u);let m=s.normals[g],v=s.binormals[g];for(let b=0;b<=r;b++){let x=b/r*Math.PI*2,y=Math.sin(x),M=-Math.cos(x);l.x=M*m.x+y*v.x,l.y=M*m.y+y*v.y,l.z=M*m.z+y*v.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)_(g);_(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,d.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let v=(r+1)*(g-1)+(m-1),b=(r+1)*g+(m-1),x=(r+1)*g+m,y=(r+1)*(g-1)+m;p.push(v,b,y),p.push(b,x,y)}})()})(),this.setIndex(p),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},oc=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new T,a=new T;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],f=h.start;for(let d=f,p=f+h.count;d<p;d+=3)for(let _=0;_<3;_++){let g=o.getX(d+_),m=o.getX(d+(_+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),mm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),mm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function mm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var sA=Object.freeze({__proto__:null,BoxGeometry:Bn,CapsuleGeometry:Wl,CircleGeometry:ea,ConeGeometry:ql,CylinderGeometry:Wt,DodecahedronGeometry:Xl,EdgesGeometry:ja,ExtrudeGeometry:Ql,IcosahedronGeometry:ec,LatheGeometry:Xa,OctahedronGeometry:tc,PlaneGeometry:Ka,PolyhedronGeometry:wr,RingGeometry:nc,ShapeGeometry:ic,SphereGeometry:na,TetrahedronGeometry:rc,TorusGeometry:ac,TorusKnotGeometry:sc,TubeGeometry:_o,WireframeGeometry:oc});function ua(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(gm(r))r.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(gm(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=ua(i[t]);for(let r in n)e[r]=n[r]}return e}function gm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Td(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var yg={clone:ua,merge:dn},Eb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eb,this.fragmentShader=Tb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=Sb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(r.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new T().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lc=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ia=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends ia{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var cc=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Hs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function wb(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function _m(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function Ab(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Pi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends Pi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-n;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*n-t;break;case 2402:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*_+.5*p,x=d*g-d*_;for(let y=0;y!==o;++y)a[y]=m*s[u+y]+v*s[c+y]+b*s[l+y]+x*s[h+y];return a}},dc=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)a[f]=s[c+f]*h+s[l+f]*u;return a}},pc=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends Pi{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(r-t),_=1-p;for(let g=0;g!==o;++g)a[g]=s[c+g]*_+s[l+g]*p;return a}let f=2*o,d=e-1;for(let p=0;p!==o;++p){let _=s[c+p],g=s[l+p],m=d*f+2*p,v=h[m],b=h[m+1],x=e*f+2*p,y=u[x],M=u[x+1],S=Cb(n,t,v,y,r);a[p]=Mg(S,_,b,M,g)}return a}};function Mg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function Rb(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function Cb(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=Mg(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Rb(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var wn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Hs(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Hs(this.settings)&&(vm(this.settings.inTangents,e),vm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Hs(this.settings)&&(bm(this.settings.inTangents,e),bm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){ze("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&dv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,f=u+n;for(let d=0;d!==n;++d){let p=t[u+d];if(p!==t[h+d]||p!==t[f+d]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*n,h=s*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Hs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function vm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="",wn.prototype.TimeBufferType=Float32Array,wn.prototype.ValueBufferType=Float32Array,wn.prototype.DefaultInterpolation=2301;var er=class extends wn{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="bool",er.prototype.ValueBufferType=Array,er.prototype.DefaultInterpolation=2300,er.prototype.InterpolantFactoryMethodLinear=void 0,er.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};vo.prototype.ValueTypeName="color";var sr=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};sr.prototype.ValueTypeName="number";var mc=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)_t.slerpFlat(a,0,s,c-o,s,c,l);return a}},Li=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion",Li.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends wn{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="string",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=2300,tr.prototype.InterpolantFactoryMethodLinear=void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};or.prototype.ValueTypeName="vector";var Ya=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Lb(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(wn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let u=wb(l);l=_m(l,1,u),c=_m(c,1,u),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new sr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(a);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Pb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return sr;case"vector":case"vector2":case"vector3":case"vector4":return or;case"color":return vo;case"quaternion":return Li;case"bool":case"boolean":return er;case"string":return tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Pb(i.type);if(i.times===void 0){let n=[],r=[];Ab(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),Hs(i.settings)&&(t.settings={inTangents:Er(i.settings.inTangents,Float32Array),outTangents:Er(i.settings.outTangents,Float32Array)}),t}var Ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var gc=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sg=new gc,Di=class{constructor(e){this.manager=e!==void 0?e:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},Ja=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ri.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Zi[e]!==void 0)return void Zi[e].push({onLoad:t,onProgress:n,onError:r});Zi[e]=[],Zi[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Zi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,_=0,g=new ReadableStream({start(m){(function v(){h.read().then(({done:b,value:x})=>{if(b)m.close();else{_+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let M=0,S=u.length;M<S;M++){let P=u[M];P.onProgress&&P.onProgress(y)}m.enqueue(x),v()}},b=>{m.error(b)})})()}});return new Response(g)}throw new ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(d=>f.decode(d))}}}).then(c=>{Ri.add(`file:${e}`,c);let u=Zi[e];delete Zi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Zi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pa=new WeakMap,_c=class extends Di{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ri.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=Pa.get(s);h===void 0&&(h=[],Pa.set(s,h)),h.push({onLoad:t,onError:r})}return s}let o=Ia("img");function l(){u(),t&&t(this);let h=Pa.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Pa.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),Ri.remove(`image:${e}`);let f=Pa.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Pa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ri.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var bo=class extends Di{constructor(e){super(e)}load(e,t,n,r){let a=new Vt,s=new _c(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},$a=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Zu=new Ne,ym=new T,Mm=new T,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(ym),Mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Zu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bl=new T,kl=new _t,wi=new T,Qa=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bl,kl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,kl,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Bl,kl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,kl,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sr=new T,Sm=new ne,Em=new ne,Ut=class extends Qa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Jr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*La*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Jr*Math.atan(Math.tan(.5*La*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,Sm,Em),t.subVectors(Em,Sm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*La*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sh=class extends Za{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Jr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xo=class extends $a{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},oh=class extends Za{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},yo=class extends $a{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new oh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ra=class extends Qa{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends Za{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var lr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Qu=new WeakMap,So=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ri.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{Qu.has(s)===!0?(r&&r(Qu.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ri.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Qu.set(l,c),Ri.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ri.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oA=new Ne,lA=new Ne,cA=new Ne;var es=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ut(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Ut(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Ut(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Ut(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new Ut(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Ut(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vc=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uA=new T,hA=new _t,dA=new T,pA=new T,fA=new T;var mA=new T,gA=new _t,_A=new T,vA=new T;var Db=new RegExp("[\\[\\]\\.:\\/]","g"),wd="[^\\[\\]\\.:\\/]",Ib="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Nb=/((?:WC+[\/:])*)/.source.replace("WC",wd),Ob=/(WCOD+)?/.source.replace("WCOD",Ib),Fb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),Ub=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),Bb=new RegExp("^"+Nb+Ob+Fb+Ub+"$"),kb=["material","materials","bones","map"],ch=class{constructor(e,t,n){let r=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Db,"")}static parseTrackName(e){let t=Bb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);kb.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void De("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void ze("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void ze("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void ze("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void ze("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=ch,xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray],xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bA=new Float32Array(1);var Tm=new Ne,Ar=class{constructor(e,t,n=0,r=1/0){this.ray=new Ci(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tm),this}intersectObject(e,t=!0,n=[]){return uh(e,this,n,t),n.sort(wm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)uh(e[r],this,n,t);return n.sort(wm),n}};function wm(i,e){return i.distance-e.distance}function uh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)uh(a[s],e,t,!0)}}var ts=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Dd=class Dd{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Dd.prototype.isMatrix2=!0;var hh=Dd,xA=new ne;var yA=new T,MA=new T,SA=new T,EA=new T,TA=new T,wA=new T,AA=new T;var RA=new T;var CA=new T,PA=new Ne,LA=new Ne;var DA=new T,IA=new Re,NA=new Re;var OA=new T,FA=new T,UA=new T;var BA=new T,kA=new Qa;var zA=new vt;var GA=new T;var Eo=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ad(i,e,t,n){let r=zb(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zb(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jg(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function jb(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=i.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=i.SHORT;else if(o instanceof Uint32Array)h=i.UNSIGNED_INT;else if(o instanceof Int32Array)h=i.INT;else if(o instanceof Int8Array)h=i.BYTE;else if(o instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort((h,f)=>h.start-f.start);let u=0;for(let h=1;h<c.length;h++){let f=c[u],d=c[h];d.start<=f.start+f.count+1?f.count=Math.max(f.count,d.start+d.count-f.start):(++u,c[u]=d)}c.length=u+1;for(let h=0,f=c.length;h<f;h++){let d=c[h];i.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Wb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qb=`#ifdef USE_ALPHAHASH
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
#endif`,Xb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$b=`#ifdef USE_AOMAP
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
#endif`,Zb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qb=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rx=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lx=`#ifdef USE_GRADIENTMAP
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
}`,Dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gx=`PhysicalMaterial material;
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
#endif`,Hx=`uniform sampler2D dfgLUT;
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
}`,Vx=`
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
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
#endif`,ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`#ifdef USE_MORPHTARGETS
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
#endif`,oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_y=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,by=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,By=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wy=`uniform sampler2D t2D;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xy=`uniform float backgroundBlurriness;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,$y=`#if DEPTH_PACKING == 3200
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
}`,Zy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,h1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,p1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,_1=`#define TOON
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
}`,v1=`uniform float size;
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
}`,b1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Wb,alphahash_pars_fragment:qb,alphamap_fragment:Xb,alphamap_pars_fragment:Kb,alphatest_fragment:Yb,alphatest_pars_fragment:Jb,aomap_fragment:$b,aomap_pars_fragment:Zb,batching_pars_vertex:Qb,batching_vertex:ex,begin_vertex:tx,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:rx,bumpmap_pars_fragment:ax,clipping_planes_fragment:sx,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:ux,color_pars_fragment:hx,color_pars_vertex:dx,color_vertex:px,common:fx,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:_x,emissivemap_fragment:vx,emissivemap_pars_fragment:bx,colorspace_fragment:xx,colorspace_pars_fragment:yx,envmap_fragment:Mx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:Ex,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Fx,envmap_vertex:wx,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Px,gradientmap_pars_fragment:Lx,lightmap_pars_fragment:Dx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Nx,lights_pars_begin:Ox,lights_toon_fragment:Ux,lights_toon_pars_fragment:Bx,lights_phong_fragment:kx,lights_phong_pars_fragment:zx,lights_physical_fragment:Gx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Vx,lights_fragment_maps:jx,lights_fragment_end:Wx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:Jx,map_fragment:$x,map_pars_fragment:Zx,map_particle_fragment:Qx,map_particle_pars_fragment:ey,metalnessmap_fragment:ty,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:ry,morphnormal_vertex:ay,morphtarget_pars_vertex:sy,morphtarget_vertex:oy,normal_fragment_begin:ly,normal_fragment_maps:cy,normal_pars_fragment:uy,normal_pars_vertex:hy,normal_vertex:dy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:fy,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:_y,opaque_fragment:vy,packing:by,premultiplied_alpha_fragment:xy,project_vertex:yy,dithering_fragment:My,dithering_pars_fragment:Sy,roughnessmap_fragment:Ey,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:wy,shadowmap_pars_vertex:Ay,shadowmap_vertex:Ry,shadowmask_pars_fragment:Cy,skinbase_vertex:Py,skinning_pars_vertex:Ly,skinning_vertex:Dy,skinnormal_vertex:Iy,specularmap_fragment:Ny,specularmap_pars_fragment:Oy,tonemapping_fragment:Fy,tonemapping_pars_fragment:Uy,transmission_fragment:By,transmission_pars_fragment:ky,uv_pars_fragment:zy,uv_pars_vertex:Gy,uv_vertex:Hy,worldpos_vertex:Vy,background_vert:jy,background_frag:Wy,backgroundCube_vert:qy,backgroundCube_frag:Xy,cube_vert:Ky,cube_frag:Yy,depth_vert:Jy,depth_frag:$y,distance_vert:Zy,distance_frag:Qy,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:r1,meshbasic_frag:a1,meshlambert_vert:s1,meshlambert_frag:o1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:u1,meshnormal_frag:h1,meshphong_vert:d1,meshphong_frag:p1,meshphysical_vert:f1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:_1,points_vert:v1,points_frag:b1,shadow_vert:x1,shadow_frag:y1,sprite_vert:M1,sprite_frag:S1},ye={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Ui={basic:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:dn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:dn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Re(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:dn([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:dn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:dn([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:dn([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:dn([ye.common,ye.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:dn([ye.lights,ye.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Ui.physical={uniforms:dn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ic={r:0,b:0,g:0},E1=new Ne,Wg=new ke;function T1(i,e,t,n,r,a){let s=new Re(0),o,l,c=r===!0?0:1,u=null,h=0,f=null;function d(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let m=_.backgroundBlurriness>0;g=e.get(g,m)}return g}function p(_,g){_.getRGB(Ic,Td(i)),t.buffers.color.setClear(Ic.r,Ic.g,Ic.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(_,g=1){s.set(_),c=g,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(s,c)},render:function(_){let g=!1,m=d(_);m===null?p(s,c):m&&m.isColor&&(p(m,1),g=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(_,g){let m=d(g);m&&m.isCubeTexture?(l===void 0&&(l=new ct(new Bn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ua(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wg),l.material.toneMapped=Ze.getTransfer(m.colorSpace)!==yt,u===m&&h===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new ct(new Ka(2,2),new an({name:"BackgroundMaterial",uniforms:ua(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=Ze.getTransfer(m.colorSpace)!==yt,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),u===m&&h===m.version&&f===i.toneMapping||(o.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function w1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let v=[],b=[],x=[];for(let y=0;y<t;y++)v[y]=0,b[y]=0,x[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:b,attributeDivisors:x,object:m,attributes:{},index:null}}function u(){let m=a.newAttributes;for(let v=0,b=m.length;v<b;v++)m[v]=0}function h(m){f(m,0)}function f(m,v){let b=a.newAttributes,x=a.enabledAttributes,y=a.attributeDivisors;b[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),y[m]!==v&&(i.vertexAttribDivisor(m,v),y[m]=v)}function d(){let m=a.newAttributes,v=a.enabledAttributes;for(let b=0,x=v.length;b<x;b++)v[b]!==m[b]&&(i.disableVertexAttribArray(b),v[b]=0)}function p(m,v,b,x,y,M,S){S===!0?i.vertexAttribIPointer(m,v,b,y,M):i.vertexAttribPointer(m,v,b,x,y,M)}function _(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,v,b,x,y){let M=!1,S=(function(P,I,R,V){let O=V.wireframe===!0,B=n[I.id];B===void 0&&(B={},n[I.id]=B);let j=P.isInstancedMesh===!0?P.id:0,Y=B[j];Y===void 0&&(Y={},B[j]=Y);let X=Y[R.id];X===void 0&&(X={},Y[R.id]=X);let k=X[O];return k===void 0&&(k=c(i.createVertexArray()),X[O]=k),k})(m,x,b,v);a!==S&&(a=S,o(a.object)),M=(function(P,I,R,V){let O=a.attributes,B=I.attributes,j=0,Y=R.getAttributes();for(let X in Y)if(Y[X].location>=0){let k=O[X],q=B[X];if(q===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),k===void 0||k.attribute!==q||q&&k.data!==q.data)return!0;j++}return a.attributesNum!==j||a.index!==V})(m,x,b,y),M&&(function(P,I,R,V){let O={},B=I.attributes,j=0,Y=R.getAttributes();for(let X in Y)if(Y[X].location>=0){let k=B[X];k===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(k=P.instanceColor));let q={};q.attribute=k,k&&k.data&&(q.data=k.data),O[X]=q,j++}a.attributes=O,a.attributesNum=j,a.index=V})(m,x,b,y),y!==null&&e.update(y,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(P,I,R,V){u();let O=V.attributes,B=R.getAttributes(),j=I.defaultAttributeValues;for(let Y in B){let X=B[Y];if(X.location>=0){let k=O[Y];if(k===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){let q=k.normalized,ae=k.itemSize,le=e.get(k);if(le===void 0)continue;let be=le.buffer,J=le.type,ce=le.bytesPerElement,he=J===i.INT||J===i.UNSIGNED_INT||k.gpuType===Ch;if(k.isInterleavedBufferAttribute){let de=k.data,xe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,fe=k.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ee=0;Ee<X.locationSize;Ee++)f(X.location+Ee,de.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ee=0;Ee<X.locationSize;Ee++)h(X.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,be);for(let Ee=0;Ee<X.locationSize;Ee++)p(X.location+Ee,ae/X.locationSize,J,q,xe*ce,(fe+ae/X.locationSize*Ee)*ce,he)}else{if(k.isInstancedBufferAttribute){for(let de=0;de<X.locationSize;de++)f(X.location+de,k.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let de=0;de<X.locationSize;de++)h(X.location+de);i.bindBuffer(i.ARRAY_BUFFER,be);for(let de=0;de<X.locationSize;de++)p(X.location+de,ae/X.locationSize,J,q,ae*ce,ae/X.locationSize*de*ce,he)}}else if(j!==void 0){let q=j[Y];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(X.location,q);break;case 3:i.vertexAttrib3fv(X.location,q);break;case 4:i.vertexAttrib4fv(X.location,q);break;default:i.vertexAttrib1fv(X.location,q)}}}}d()})(m,v,b,x),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let m in n){let v=n[m];for(let b in v){let x=v[b];for(let y in x){let M=x[y];for(let S in M)l(M[S].object),delete M[S];delete x[y]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let v=n[m.id];for(let b in v){let x=v[b];for(let y in x){let M=x[y];for(let S in M)l(M[S].object),delete M[S];delete x[y]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let v in n){let b=n[v],x=m.isInstancedMesh===!0?m.id:0,y=b[x];if(y!==void 0){for(let M in y){let S=y[M];for(let P in S)l(S[P].object),delete S[P];delete y[M]}delete b[x],Object.keys(b).length===0&&delete n[v]}}},releaseStatesOfProgram:function(m){for(let v in n){let b=n[v];for(let x in b){let y=b[x];if(y[m.id]===void 0)continue;let M=y[m.id];for(let S in M)l(M[S].object),delete M[S];delete y[m.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:d}}function A1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,n,1)}}function R1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(De("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===ur||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==pi&&u!==cr&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function C1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new _n,o=new ke,l={value:null,needsUpdate:!1};function c(u,h,f,d){let p=u!==null?u.length:0,_=null;if(p!==0){if(_=l.value,d!==!0||_===null){let g=f+4*p,m=h.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<g)&&(_=new Float32Array(g));for(let v=0,b=f;v!==p;++v,b+=4)s.copy(u[v]).applyMatrix4(m,o),s.normal.toArray(_,b),_[b+3]=s.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||r;return r=h,n=u.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let d=u.clippingPlanes,p=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!r||d===null||d.length===0||a&&!_)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,v=4*m,b=g.clippingState||null;l.value=b,b=c(d,h,v,f);for(let x=0;x!==v;++x)b[x]=t[x];g.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=m}}}Wg.set(-1,0,0,0,1,0,0,0,1);var Io=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new no(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bn(5,5,5),a=new an({name:"CubemapFromEquirect",uniforms:ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:aa});a.uniforms.tEquirect.value=t;let s=new ct(r,a),o=t.minFilter;return t.minFilter===di&&(t.minFilter=hn),new es(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var P1=new T,L1=new Re,Oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new es(1,10,null),this._boxMesh=new ct(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=P1}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(L1));let g=new es(n,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,yd(e))}_fromTexture(e,t){e.mapping===Ro||e.mapping===rs?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eg(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ro||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D1(),this._integrationMaterial=I1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=N1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function Eg(i,e,t){return new Io(i,{minFilter:di,generateMipmaps:e,type:Oi,colorSpace:Pn,depthBuffer:t})}function No(i,e,t){return new an({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:qt,blending:aa,depthTest:!1,depthWrite:!1})}function D1(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function I1(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function N1(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Tg(){return No("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wg(){return No("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(o,l){return l===yc?o.mapping=Ro:l===Mc&&(o.mapping=rs),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===yc||u===Mc,f=u===Ro||u===rs;if(h||f){let d=t.get(c),p=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return n===null&&(n=new Oc(i)),d=h?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{let _=c.image;return h&&_&&_.height>0||f&&_&&(function(g){let m=0,v=6;for(let b=0;b<v;b++)g[b]!==void 0&&m++;return m===v})(_)?(n===null&&(n=new Oc(i)),d=h?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",s),d.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===yc||u===Mc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let f=new Io(h.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",a),r(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function F1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yr("WebGLRenderer: "+n+" extension not supported."),r}}}function U1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function o(u){l(u.target)}function l(u){u.index!==null&&e.remove(u.index);for(let f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",o),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,f=u.attributes.position,d=0;if(f===void 0)return;let p=h!==null?h.array.length:f.array.length/3-1,_=new(f.count>=65535?Js:Ys)(6*Math.ceil(p/3),1),g=_.array;if(h!==null){let v=h.array;d=h.version;for(let b=0,x=0;b<p;b+=3){let y=v[b+0],M=v[b+1],S=v[b+2];g[x++]=y,g[x++]=M,g[x++]=M,g[x++]=S,g[x++]=S,g[x++]=y}}else{d=f.version;for(let v=0,b=0;v<p;v+=3){let x=v+0,y=v+1,M=v+2;g[b++]=x,g[b++]=y,g[b++]=y,g[b++]=M,g[b++]=M,g[b++]=x}}_.version=d;let m=a.get(u);m&&e.remove(m),a.set(u,_)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",o),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&l(h)}}}}function B1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){i.drawElements(n,o,r,s*a),t.update(o,n,1)},this.renderInstances=function(s,o,l){l!==0&&(i.drawElementsInstanced(n,o,r,s*a,l),t.update(o,n,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,s,0,l);let c=0;for(let u=0;u<l;u++)c+=o[u];t.update(c,n,1)}}function k1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:ze("WebGLInfo: Unknown draw mode:",n)}}}}function z1(i,e,t){let n=new WeakMap,r=new ft;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let f=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],v=0;f===!0&&(v=1),d===!0&&(v=2),p===!0&&(v=3);let b=s.attributes.position.count*v,x=1;b>e.maxTextureSize&&(x=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*x*4*u),M=new Xs(y,b,x,u);M.type=cr,M.needsUpdate=!0;let S=4*v;for(let P=0;P<u;P++){let I=_[P],R=g[P],V=m[P],O=b*x*4*P;for(let B=0;B<I.count;B++){let j=B*S;f===!0&&(r.fromBufferAttribute(I,B),y[O+j+0]=r.x,y[O+j+1]=r.y,y[O+j+2]=r.z,y[O+j+3]=0),d===!0&&(r.fromBufferAttribute(R,B),y[O+j+4]=r.x,y[O+j+5]=r.y,y[O+j+6]=r.z,y[O+j+7]=0),p===!0&&(r.fromBufferAttribute(V,B),y[O+j+8]=r.x,y[O+j+9]=r.y,y[O+j+10]=r.z,y[O+j+11]=V.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new ne(b,x)},n.set(s,h),s.addEventListener("dispose",function P(){M.dispose(),n.delete(s),s.removeEventListener("dispose",P)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let p=0;p<l.length;p++)f+=l[p];let d=s.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",d),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function G1(i,e,t,n,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,u=e.get(o,c);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let h=o.skeleton;a.get(h)!==l&&(h.update(),a.set(h,l))}return u},dispose:function(){a=new WeakMap}}}var H1={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Th]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function V1(i,e,t,n,r,a){let s=new Un(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new dt;u.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let h=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ct(u,h),d=new ra(-1,1,1,-1,0,1),p,_=null,g=null,m=!1,v=null,b=[],x=!1;this.setSize=function(y,M){s.setSize(y,M),o!==null&&o.setSize(y,M),l!==null&&l.setSize(y,M);for(let S=0;S<b.length;S++){let P=b[S];P.setSize&&P.setSize(y,M)}},this.setEffects=function(y){b=y,x=b.length>0&&b[0].isRenderPass===!0;let M=s.width,S=s.height;b.length>0&&o===null&&(o=new Un(M,S,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new Un(M,S,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&b.some(I=>I.needsDepthTexture===!0);P!==(s.depthTexture!==null)&&(P===!0&&c===null&&(c=new ar(M,S),a===!0&&(c.format=Lr,c.type=oa)),s.dispose(),s.depthTexture=P?c:null,s.resolveDepthBuffer=P,s.storeMultisampledDepthBuffer=P);for(let I=0;I<b.length;I++){let R=b[I];R.setSize&&R.setSize(M,S),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,M){if(m||y.toneMapping===Ni&&b.length===0)return!1;if(v=M,M!==null){let S=M.width,P=M.height;s.width===S&&s.height===P||this.setSize(S,P)}return x===!1&&y.setRenderTarget(s),p=y.toneMapping,y.toneMapping=Ni,!0},this.hasRenderPass=function(){return x},this.end=function(y,M){y.toneMapping=p,m=!0;let S=s,P=o;for(let I=0;I<b.length;I++){let R=b[I];R.enabled!==!1&&(R.render(y,P,S,M),R.needsSwap!==!1&&(S=P,P=P===o?l:o))}if(_!==y.outputColorSpace||g!==y.toneMapping){_=y.outputColorSpace,g=y.toneMapping,h.defines={},Ze.getTransfer(_)===yt&&(h.defines.SRGB_TRANSFER="");let I=H1[g];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(v),y.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var qg=new Vt,Xg=new ar(1,1),Kg=new io(1),Yg=new Xs,Jg=new Hl,$g=new no,Ag=[],Rg=[],Cg=new Float32Array(16),Pg=new Float32Array(9),Lg=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Ag[r];if(a===void 0&&(a=new Float32Array(r),Ag[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uc(i,e){let t=Rg[e];t===void 0&&(t=new Int32Array(e),Rg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function W1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function X1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function K1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;Lg.set(n),i.uniformMatrix2fv(this.addr,!1,Lg),Yt(t,n)}}function Y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;Pg.set(n),i.uniformMatrix3fv(this.addr,!1,Pg),Yt(t,n)}}function J1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;Cg.set(n),i.uniformMatrix4fv(this.addr,!1,Cg),Yt(t,n)}}function $1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Z1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function tM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Bc(i){return i.version===0&&(i.compareFunction=_d,i.needsUpdate=!0),i}function aM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?Bc(Xg):qg,t.setTexture2D(e||a,r)}function sM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Jg,r)}function oM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?Bc(Kg):$g,t.setTextureCube(e||a,r)}function lM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Yg,r)}function cM(i){switch(i){case 5126:return j1;case 35664:return W1;case 35665:return q1;case 35666:return X1;case 35674:return K1;case 35675:return Y1;case 35676:return J1;case 5124:case 35670:return $1;case 35667:case 35671:return Z1;case 35668:case 35672:return Q1;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return lM}}function uM(i,e){i.uniform1fv(this.addr,e)}function hM(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function dM(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function pM(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function fM(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mM(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gM(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _M(i,e){i.uniform1iv(this.addr,e)}function vM(i,e){i.uniform2iv(this.addr,e)}function bM(i,e){i.uniform3iv(this.addr,e)}function xM(i,e){i.uniform4iv(this.addr,e)}function yM(i,e){i.uniform1uiv(this.addr,e)}function MM(i,e){i.uniform2uiv(this.addr,e)}function SM(i,e){i.uniform3uiv(this.addr,e)}function EM(i,e){i.uniform4uiv(this.addr,e)}function TM(i,e,t){let n=this.cache,r=e.length,a=Uc(t,r),s;Kt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?Bc(Xg):qg;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function wM(i,e,t){let n=this.cache,r=e.length,a=Uc(t,r);Kt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Jg,a[s])}function AM(i,e,t){let n=this.cache,r=e.length,a=Uc(t,r),s;Kt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?Bc(Kg):$g;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function RM(i,e,t){let n=this.cache,r=e.length,a=Uc(t,r);Kt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Yg,a[s])}function CM(i){switch(i){case 5126:return uM;case 35664:return hM;case 35665:return dM;case 35666:return pM;case 35674:return fM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return _M;case 35667:case 35671:return vM;case 35668:case 35672:return bM;case 35669:case 35673:return xM;case 5125:return yM;case 36294:return MM;case 36295:return SM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return RM}}var Od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cM(t.type)}},Fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CM(t.type)}},Ud=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Id=/(\w+)(\])?(\[|\.)?/g;function Dg(i,e){i.seq.push(e),i.map[e.id]=e}function PM(i,e,t){let n=i.name,r=n.length;for(Id.lastIndex=0;;){let a=Id.exec(n),s=Id.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Dg(t,c===void 0?new Od(o,i,e):new Fd(o,i,e));break}{let u=t.map[o];u===void 0&&(u=new Ud(o),Dg(t,u)),t=u}}}var us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s);PM(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Ig(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var LM=0;function DM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var Ng=new ke;function IM(i){Ze._getMatrix(Ng,Ze.workingColorSpace,i);let e=`mat3( ${Ng.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case fd:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Og(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+DM(i.getShaderSource(e),s)}return r}function NM(i,e){let t=IM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var OM={[Mh]:"Linear",[Sh]:"Reinhard",[Eh]:"Cineon",[Th]:"ACESFilmic",[Ah]:"AgX",[Rh]:"Neutral",[wh]:"Custom"};function FM(i,e){let t=OM[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new T;function UM(){return Ze.getLuminanceCoefficients(Nc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Nc.x.toFixed(4)}, ${Nc.y.toFixed(4)}, ${Nc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function kM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Do(i){return i!==""}function Fg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ug(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(i){return i.replace(GM,HM)}function HM(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bd(t)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bg(i){return i.replace(VM,jM)}function jM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function kg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var WM={[To]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function qM(i){return WM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XM={[rs]:"ENVMAP_MODE_REFRACTION"};function KM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":XM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var YM={[Jm]:"ENVMAP_BLENDING_MULTIPLY",[$m]:"ENVMAP_BLENDING_MIX",[Zm]:"ENVMAP_BLENDING_ADD"};function JM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":YM[i.combine]||"ENVMAP_BLENDING_NONE"}function $M(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=qM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=KM(t),h=JM(t),f=BM(t),d=kM(a),p=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Do).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Do).join(`
`),g.length>0&&(g+=`
`)):(_=[kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),g=[kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ni?FM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,NM("linearToOutputTexel",t.outputColorSpace),UM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),s=Bd(s),s=Fg(s,t),s=Ug(s,t),o=Bd(o),o=Fg(o,t),o=Ug(o,t),s=Bg(s),o=Bg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+s,b=m+g+o,x=Ig(r,r.VERTEX_SHADER,v),y=Ig(r,r.FRAGMENT_SHADER,b);function M(R){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(p)||"",O=r.getShaderInfoLog(x)||"",B=r.getShaderInfoLog(y)||"",j=V.trim(),Y=O.trim(),X=B.trim(),k=!0,q=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,x,y);else{let ae=Og(r,x,"vertex"),le=Og(r,y,"fragment");ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+j+`
`+ae+`
`+le)}else j!==""?De("WebGLProgram: Program Info Log:",j):Y!==""&&X!==""||(q=!1);q&&(R.diagnostics={runnable:k,programLog:j,vertexShader:{log:Y,prefix:_},fragmentShader:{log:X,prefix:g}})}r.deleteShader(x),r.deleteShader(y),S=new us(r,p),P=zM(r,p)}let S,P;r.attachShader(p,x),r.attachShader(p,y),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return S===void 0&&M(this),S},this.getAttributes=function(){return P===void 0&&M(this),P};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(p,37297)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=LM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=y,this}var ZM=0,kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zd(e),t.set(e,n)),n}},zd=class{constructor(e){this.id=ZM++,this.code=e,this.usedTimes=0}};function QM(i){return i===la||i===Cc||i===Pc}function eS(i,e,t,n,r,a){let s=new Fa,o=new kd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,_,g,m,v,b){let x=m.fog,y=v.geometry,M=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?m.environment:null,S=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,P=e.get(p.envMap||M,S),I=f[p.type],R=n.precision;p.precision!==null&&(R=n.getMaxPrecision(p.precision),R!==p.precision&&De("WebGLProgram.getParameters:",p.precision,"not supported, using",R,"instead."));let V=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,O=V!==void 0?V.length:0,B,j,Y,X,k=0;if(y.morphAttributes.position!==void 0&&(k=1),y.morphAttributes.normal!==void 0&&(k=2),y.morphAttributes.color!==void 0&&(k=3),I){let At=Ui[I];B=At.vertexShader,j=At.fragmentShader}else{B=p.vertexShader,j=p.fragmentShader;let At=o.getVertexShaderStage(p),Qt=o.getFragmentShaderStage(p);o.update(p,At,Qt),Y=At.id,X=Qt.id}let q=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),le=v.isInstancedMesh===!0,be=v.isBatchedMesh===!0,J=!!p.map,ce=!!p.matcap,he=!!P,de=he&&P.isPMREMTexture===!0,xe=!!p.aoMap,fe=!!p.lightMap,Ee=!!p.bumpMap&&p.wireframe===!1,Le=!!p.normalMap,Ie=!!p.displacementMap,ie=!!p.emissiveMap,oe=!!p.metalnessMap,D=!!p.roughnessMap,Z=p.anisotropy>0,w=p.clearcoat>0,E=p.diffuseRoughness>0,N=p.dispersion>0,W=p.retroreflectivity>0,C=p.iridescence>0,U=p.sheen>0,z=p.transmission>0,L=Z&&!!p.anisotropyMap,K=w&&!!p.clearcoatMap,se=w&&!!p.clearcoatNormalMap,pe=w&&!!p.clearcoatRoughnessMap,$=E&&!!p.diffuseRoughnessMap,we=C&&!!p.iridescenceMap,me=C&&!!p.iridescenceThicknessMap,_e=U&&!!p.sheenColorMap,Ke=U&&!!p.sheenRoughnessMap,et=!!p.specularMap,ge=!!p.specularColorMap,Ce=!!p.specularIntensityMap,He=z&&!!p.transmissionMap,St=z&&!!p.thicknessMap,at=!!p.gradientMap,ot=!!p.alphaMap,ht=p.alphaTest>0,Me=!!p.alphaHash,We=!!p.extensions,Ve=Ni;p.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(Ve=i.toneMapping));let Ht=de?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Bt={shaderID:I,shaderType:p.type,shaderName:p.name,vertexShader:B,fragmentShader:j,defines:p.defines,customVertexShaderID:Y,customFragmentShaderID:X,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:R,batching:be,batchingColor:be&&v._colorsTexture!==null,instancing:le,instancingColor:le&&v.instanceColor!==null,instancingMorph:le&&v.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:J,matcap:ce,envMap:he,envMapMode:he&&P.mapping,envMapPMREM:de,envMapMaxLod:de?Ht.length-1:null,envMapSize:de?Ht[0].width:null,aoMap:xe,lightMap:fe,bumpMap:Ee,normalMap:Le,displacementMap:Ie,emissiveMap:ie,normalMapObjectSpace:Le&&p.normalMapType===sg,normalMapTangentSpace:Le&&p.normalMapType===pd,packedNormalMap:Le&&p.normalMapType===pd&&QM(p.normalMap.format),metalnessMap:oe,roughnessMap:D,anisotropy:Z,anisotropyMap:L,clearcoat:w,clearcoatMap:K,clearcoatNormalMap:se,clearcoatRoughnessMap:pe,diffuseRoughness:E,diffuseRoughnessMap:$,dispersion:N,retroreflection:W,iridescence:C,iridescenceMap:we,iridescenceThicknessMap:me,sheen:U,sheenColorMap:_e,sheenRoughnessMap:Ke,specularMap:et,specularColorMap:ge,specularIntensityMap:Ce,transmission:z,transmissionMap:He,thicknessMap:St,gradientMap:at,opaque:p.transparent===!1&&p.blending===wo&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Me,combine:p.combine,mapUv:J&&d(p.map.channel),aoMapUv:xe&&d(p.aoMap.channel),lightMapUv:fe&&d(p.lightMap.channel),bumpMapUv:Ee&&d(p.bumpMap.channel),normalMapUv:Le&&d(p.normalMap.channel),displacementMapUv:Ie&&d(p.displacementMap.channel),emissiveMapUv:ie&&d(p.emissiveMap.channel),metalnessMapUv:oe&&d(p.metalnessMap.channel),roughnessMapUv:D&&d(p.roughnessMap.channel),anisotropyMapUv:L&&d(p.anisotropyMap.channel),clearcoatMapUv:K&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:se&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:we&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&d(p.sheenRoughnessMap.channel),specularMapUv:et&&d(p.specularMap.channel),specularColorMapUv:ge&&d(p.specularColorMap.channel),specularIntensityMapUv:Ce&&d(p.specularIntensityMap.channel),transmissionMapUv:He&&d(p.transmissionMap.channel),thicknessMapUv:St&&d(p.thicknessMap.channel),alphaMapUv:ot&&d(p.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(Le||Z),vertexNormals:!!y.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!y.attributes.uv&&(J||ot),fog:!!x,useFog:p.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||y.attributes.normal===void 0&&Le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:k,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:b.filter(At=>At.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:J&&p.map.isVideoTexture===!0&&Ze.getTransfer(p.map.colorSpace)===yt,decodeVideoTextureEmissive:ie&&p.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(p.emissiveMap.colorSpace)===yt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Xt,flipSided:p.side===qt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:We&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&p.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt},getProgramCacheKey:function(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)_.push(g),_.push(p.defines[g]);return p.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(_,p),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(_,p),_.push(i.outputColorSpace)),_.push(p.customProgramCacheKey),_.join()},getUniforms:function(p){let _=f[p.type],g;if(_){let m=Ui[_];g=yg.clone(m.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,_){let g=u.get(_);return g!==void 0?++g.usedTimes:(g=new $M(i,_,p,r),c.push(g),u.set(_,g)),g},releaseProgram:function(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function tS(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function nS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gg(){let i=[],e=0,t=[],n=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,u,h,f){let d=i[e];return d===void 0?(d={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:u,renderOrder:o.renderOrder,z:h,group:f},i[e]=d):(d.id=o.id,d.object=o,d.geometry=l,d.material=c,d.materialVariant=a(o),d.groupOrder=u,d.renderOrder=o.renderOrder,d.z=h,d.group=f),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,l,c,u,h,f,d){d.reversedDepth===!0&&(h=-h);let p=s(o,l,c,u,h,f);c.transmission>0?n.push(p):c.transparent===!0?r.push(p):t.push(p)},unshift:function(o,l,c,u,h,f){let d=s(o,l,c,u,h,f);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||nS),n.length>1&&n.sort(l||zg),r.length>1&&r.sort(l||zg)}}}function iS(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Gg,i.set(e,[r])):t>=n.length?(r=new Gg,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function rS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new Re};break;case"SpotLight":t={position:new T,direction:new T,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new T,halfWidth:new T,halfHeight:new T}}return i[e.id]=t,t}}}function aS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var sS=0;function oS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lS(i){let e=new rS,t=aS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new T);let r=new T,a=new Ne,s=new Ne;return{setup:function(o){let l=0,c=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,f=0,d=0,p=0,_=0,g=0,m=0,v=0,b=0,x=0,y=0,M=0,S=0,P=0;o.sort(oS);for(let R=0,V=o.length;R<V;R++){let O=o[R],B=O.color,j=O.intensity,Y=O.distance,X=null;if(O.shadow&&O.shadow.map&&(X=O.shadow.map.texture.format===la?O.shadow.map.texture:O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)l+=B.r*j,c+=B.g*j,u+=B.b*j;else if(O.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(O.sh.coefficients[k],j);P++}else if(O.isSunLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let q=O.shadow,ae=t.get(O);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=ae,n.sunShadowMap[f]=X;let le=q.getViewportCount();for(let be=0;be<le;be++)n.sunShadowMatrix[d+be]=q.getMatrix(be),n.sunShadowCascade[d+be]=q._cascadeData[be];d+=le,f++}n.sun[h]=k,h++}else if(O.isDirectionalLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let q=O.shadow,ae=t.get(O);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,n.directionalShadow[p]=ae,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=O.shadow.matrix,b++}n.directional[p]=k,p++}else if(O.isSpotLight){let k=e.get(O);k.position.setFromMatrixPosition(O.matrixWorld),k.color.copy(B).multiplyScalar(j),k.distance=Y,k.coneCos=Math.cos(O.angle),k.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),k.decay=O.decay,n.spot[g]=k;let q=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,q.updateMatrices(O),O.castShadow&&S++),n.spotLightMatrix[g]=q.matrix,O.castShadow){let ae=t.get(O);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,n.spotShadow[g]=ae,n.spotShadowMap[g]=X,y++}g++}else if(O.isRectAreaLight){let k=e.get(O);k.color.copy(B).multiplyScalar(j),k.halfWidth.set(.5*O.width,0,0),k.halfHeight.set(0,.5*O.height,0),n.rectArea[m]=k,m++}else if(O.isPointLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),k.distance=O.distance,k.decay=O.decay,O.castShadow){let q=O.shadow,ae=t.get(O);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,ae.shadowCameraNear=q.camera.near,ae.shadowCameraFar=q.camera.far,n.pointShadow[_]=ae,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=O.shadow.matrix,x++}n.point[_]=k,_++}else if(O.isHemisphereLight){let k=e.get(O);k.skyColor.copy(O.color).multiplyScalar(j),k.groundColor.copy(O.groundColor).multiplyScalar(j),n.hemi[v]=k,v++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=u;let I=n.hash;I.sunLength===h&&I.directionalLength===p&&I.pointLength===_&&I.spotLength===g&&I.rectAreaLength===m&&I.hemiLength===v&&I.numSunShadows===f&&I.numDirectionalShadows===b&&I.numPointShadows===x&&I.numSpotShadows===y&&I.numSpotMaps===M&&I.numLightProbes===P||(n.sun.length=h,n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=v,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=P,I.sunLength=h,I.directionalLength=p,I.pointLength=_,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=v,I.numSunShadows=f,I.numDirectionalShadows=b,I.numPointShadows=x,I.numSpotShadows=y,I.numSpotMaps=M,I.numLightProbes=P,n.version=sS++)},setupView:function(o,l){let c=0,u=0,h=0,f=0,d=0,p=0,_=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isSunLight){let b=n.sun[c];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),c++}else if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),u++}else if(v.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),f++}else if(v.isRectAreaLight){let b=n.rectArea[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),s.identity(),a.copy(v.matrixWorld),a.premultiply(_),s.extractRotation(a),b.halfWidth.set(.5*v.width,0,0),b.halfHeight.set(0,.5*v.height,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),d++}else if(v.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),h++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),p++}}},state:n}}function Hg(i){let e=new lS(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function cS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Hg(i),e.set(t,[a])):n>=r.length?(a=new Hg(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var uS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hS=`uniform sampler2D shadow_pass;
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
}`,dS=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],pS=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],Vg=new Ne,Lo=new T,Nd=new T;function fS(i,e,t){let n=new rr,r=new ne,a=new ne,s=new ft,o=new cc,l=new uc,c={},u=t.maxTextureSize,h={[Ii]:qt,[qt]:Ii,[Xt]:Xt},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:uS,fragmentShader:hS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ct(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let m=this.type;function v(M,S){let P=e.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Un(r.x,r.y,{format:la,type:Oi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,P,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,P,d,_,null)}function b(M,S,P,I){let R=null,V=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(V!==void 0)R=V;else if(R=P.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=R.uuid,B=S.uuid,j=c[O];j===void 0&&(j={},c[O]=j);let Y=j[B];Y===void 0&&(Y=R.clone(),j[B]=Y,S.addEventListener("dispose",y)),R=Y}return R.visible=S.visible,R.wireframe=S.wireframe,R.side=I===ns?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,P.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=P),R}function x(M,S,P,I,R,V){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&V===ns)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let B=e.update(M),j=M.material;if(Array.isArray(j)){let Y=B.groups;for(let X=0,k=Y.length;X<k;X++){let q=Y[X],ae=j[q.materialIndex];if(ae&&ae.visible){let le=b(M,ae,I,V);M.onBeforeShadow(i,M,S,P,B,le,q),i.renderBufferDirect(P,null,B,le,M,q),M.onAfterShadow(i,M,S,P,B,le,q)}}}else if(j.visible){let Y=b(M,j,I,V);M.onBeforeShadow(i,M,S,P,B,Y,null),i.renderBufferDirect(P,null,B,Y,M,null),M.onAfterShadow(i,M,S,P,B,Y,null)}}let O=M.children;for(let B=0,j=O.length;B<j;B++)x(O[B],S,P,I,R,V)}function y(M){M.target.removeEventListener("dispose",y);for(let S in c){let P=c[S],I=M.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}this.render=function(M,S,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Cm&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),O=i.state;O.setBlending(aa),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=m!==this.type;B&&S.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(Y=>Y.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,Y=M.length;j<Y;j++){let X=M[j],k=X.shadow;if(k===void 0){De("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let q=k.getFrameExtents();r.multiply(q),a.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/q.x),r.x=a.x*q.x,k.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/q.y),r.y=a.y*q.y,k.mapSize.y=a.y));let ae=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ae,k.map===null||B===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ns){if(X.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Un(r.x,r.y,{format:la,type:Oi,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new ar(r.x,r.y,cr),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=ls,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hi,k.map.depthTexture.magFilter=hi}else X.isPointLight?(k.map=new Io(r.x),k.map.depthTexture=new io(r.x,Pr)):(k.map=new Un(r.x,r.y),k.map.depthTexture=new ar(r.x,r.y,Pr)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=ls,this.type===To?(k.map.depthTexture.compareFunction=ae?gd:md,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hi,k.map.depthTexture.magFilter=hi);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget===!0||k.map.width===r.x&&k.map.height===r.y||k.map.setSize(r.x,r.y);let le=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,P);let be=4294967294&k.camera.layers.mask?k.camera.layers:P.layers;for(let J=0;J<le;J++){let ce=k.getCamera(J);if(X.isPointLight){let he=k.camera,de=k.matrix,xe=X.distance||he.far;xe!==he.far&&(he.far=xe,he.updateProjectionMatrix()),Lo.setFromMatrixPosition(X.matrixWorld),he.position.copy(Lo),Nd.copy(he.position),Nd.add(dS[J]),he.up.copy(pS[J]),he.lookAt(Nd),he.updateMatrixWorld(),de.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Vg.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Vg,he.coordinateSystem,he.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,J),i.clear();else{J===0&&(i.setRenderTarget(k.map),i.clear());let he=k.getViewport(J);s.set(a.x*he.x,a.y*he.y,a.x*he.z,a.y*he.w),O.viewport(s)}n=k.getFrustum(J),x(S,P,ce,X,be,this.type)}k.isPointLightShadow!==!0&&this.type===ns&&v(k,P),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,V)}}function mS(i,e){let t=new function(){let D=!1,Z=new ft,w=null,E=new ft(0,0,0,0);return{setMask:function(N){w===N||D||(i.colorMask(N,N,N,N),w=N)},setLocked:function(N){D=N},setClear:function(N,W,C,U,z){z===!0&&(N*=U,W*=U,C*=U),Z.set(N,W,C,U),E.equals(Z)===!1&&(i.clearColor(N,W,C,U),E.copy(Z))},reset:function(){D=!1,w=null,E.set(-1,0,0,0)}}},n=new function(){let D=!1,Z=!1,w=null,E=null,N=null;return{setReversed:function(W){if(Z!==W){let C=e.get("EXT_clip_control");W?C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT):C.clipControlEXT(C.LOWER_LEFT_EXT,C.NEGATIVE_ONE_TO_ONE_EXT),Z=W;let U=N;N=null,this.setClear(U)}},getReversed:function(){return Z},setTest:function(W){W?de(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(W){w===W||D||(i.depthMask(W),w=W)},setFunc:function(W){if(Z&&(W=mg[W]),E!==W){switch(W){case mh:i.depthFunc(i.NEVER);break;case gh:i.depthFunc(i.ALWAYS);break;case _h:i.depthFunc(i.LESS);break;case xc:i.depthFunc(i.LEQUAL);break;case vh:i.depthFunc(i.EQUAL);break;case bh:i.depthFunc(i.GEQUAL);break;case xh:i.depthFunc(i.GREATER);break;case yh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=W}},setLocked:function(W){D=W},setClear:function(W){N!==W&&(N=W,Z&&(W=1-W),i.clearDepth(W))},reset:function(){D=!1,w=null,E=null,N=null,Z=!1}}},r=new function(){let D=!1,Z=null,w=null,E=null,N=null,W=null,C=null,U=null,z=null;return{setTest:function(L){D||(L?de(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(L){Z===L||D||(i.stencilMask(L),Z=L)},setFunc:function(L,K,se){w===L&&E===K&&N===se||(i.stencilFunc(L,K,se),w=L,E=K,N=se)},setOp:function(L,K,se){W===L&&C===K&&U===se||(i.stencilOp(L,K,se),W=L,C=K,U=se)},setLocked:function(L){D=L},setClear:function(L){z!==L&&(i.clearStencil(L),z=L)},reset:function(){D=!1,Z=null,w=null,E=null,N=null,W=null,C=null,U=null,z=null}}},a={},s=new WeakMap,o={},l={},c={},u=new WeakMap,h=[],f=null,d=!1,p=null,_=null,g=null,m=null,v=null,b=null,x=null,y=new Re(0,0,0),M=0,S=!1,P=null,I=null,R=null,V=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Y=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=Y>=2);let k=null,q={},ae=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),be=new ft().fromArray(ae),J=new ft().fromArray(le);function ce(D,Z,w,E){let N=new Uint8Array(4),W=i.createTexture();i.bindTexture(D,W),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let C=0;C<w;C++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(Z+C,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return W}let he={};function de(D){o[D]!==!0&&(i.enable(D),o[D]=!0)}function xe(D){o[D]!==!1&&(i.disable(D),o[D]=!1)}he[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),de(i.DEPTH_TEST),n.setFunc(xc),Ie(!1),ie(dh),de(i.CULL_FACE),Le(aa);let fe={[is]:i.FUNC_ADD,[Lm]:i.FUNC_SUBTRACT,[Dm]:i.FUNC_REVERSE_SUBTRACT};fe[Im]=i.MIN,fe[Nm]=i.MAX;let Ee={[Om]:i.ZERO,[Fm]:i.ONE,[Um]:i.SRC_COLOR,[km]:i.SRC_ALPHA,[Wm]:i.SRC_ALPHA_SATURATE,[Vm]:i.DST_COLOR,[Gm]:i.DST_ALPHA,[Bm]:i.ONE_MINUS_SRC_COLOR,[zm]:i.ONE_MINUS_SRC_ALPHA,[jm]:i.ONE_MINUS_DST_COLOR,[Hm]:i.ONE_MINUS_DST_ALPHA,[qm]:i.CONSTANT_COLOR,[Xm]:i.ONE_MINUS_CONSTANT_COLOR,[Km]:i.CONSTANT_ALPHA,[Ym]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(D,Z,w,E,N,W,C,U,z,L){if(D!==aa){if(d===!1&&(de(i.BLEND),d=!0),D===Pm)N=N||Z,W=W||w,C=C||E,Z===_&&N===v||(i.blendEquationSeparate(fe[Z],fe[N]),_=Z,v=N),w===g&&E===m&&W===b&&C===x||(i.blendFuncSeparate(Ee[w],Ee[E],Ee[W],Ee[C]),g=w,m=E,b=W,x=C),U.equals(y)!==!1&&z===M||(i.blendColor(U.r,U.g,U.b,z),y.copy(U),M=z),p=D,S=!1;else if(D!==p||L!==S){if(_===is&&v===is||(i.blendEquation(i.FUNC_ADD),_=is,v=is),L)switch(D){case wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ao:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",D)}else switch(D){case wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ph:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",D)}g=null,m=null,b=null,x=null,y.set(0,0,0),M=0,p=D,S=L}}else d===!0&&(xe(i.BLEND),d=!1)}function Ie(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function ie(D){D!==Am?(de(i.CULL_FACE),D!==I&&(D===dh?i.cullFace(i.BACK):D===Rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),I=D}function oe(D,Z,w){D?(de(i.POLYGON_OFFSET_FILL),V===Z&&O===w||(V=Z,O=w,n.getReversed()&&(Z=-Z,w=-w),i.polygonOffset(Z,w))):xe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:de,disable:xe,bindFramebuffer:function(D,Z){return c[D]!==Z&&(i.bindFramebuffer(D,Z),c[D]=Z,D===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Z),D===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Z),!0)},drawBuffers:function(D,Z){let w=h,E=!1;if(D){w=u.get(Z),w===void 0&&(w=[],u.set(Z,w));let N=D.textures;if(w.length!==N.length||w[0]!==i.COLOR_ATTACHMENT0){for(let W=0,C=N.length;W<C;W++)w[W]=i.COLOR_ATTACHMENT0+W;w.length=N.length,E=!0}}else w[0]!==i.BACK&&(w[0]=i.BACK,E=!0);E&&i.drawBuffers(w)},useProgram:function(D){return f!==D&&(i.useProgram(D),f=D,!0)},setBlending:Le,setMaterial:function(D,Z){D.side===Xt?xe(i.CULL_FACE):de(i.CULL_FACE);let w=D.side===qt;Z&&(w=!w),Ie(w),D.blending===wo&&D.transparent===!1?Le(aa):Le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),n.setFunc(D.depthFunc),n.setTest(D.depthTest),n.setMask(D.depthWrite),t.setMask(D.colorWrite);let E=D.stencilWrite;r.setTest(E),E&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Ie,setCullFace:ie,setLineWidth:function(D){D!==R&&(j&&i.lineWidth(D),R=D)},setPolygonOffset:oe,setScissorTest:function(D){D?de(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)},activeTexture:function(D){D===void 0&&(D=i.TEXTURE0+B-1),k!==D&&(i.activeTexture(D),k=D)},bindTexture:function(D,Z,w){w===void 0&&(w=k===null?i.TEXTURE0+B-1:k);let E=q[w];E===void 0&&(E={type:void 0,texture:void 0},q[w]=E),E.type===D&&E.texture===Z||(k!==w&&(i.activeTexture(w),k=w),i.bindTexture(D,Z||he[D]),E.type=D,E.texture=Z)},unbindTexture:function(){let D=q[k];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(D){ze("WebGLState:",D)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(D){ze("WebGLState:",D)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(D){ze("WebGLState:",D)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(D){ze("WebGLState:",D)}},pixelStorei:function(D,Z){l[D]!==Z&&(i.pixelStorei(D,Z),l[D]=Z)},getParameter:function(D){return l[D]!==void 0?l[D]:i.getParameter(D)},updateUBOMapping:function(D,Z){let w=s.get(Z);w===void 0&&(w=new WeakMap,s.set(Z,w));let E=w.get(D);E===void 0&&(E=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,E,E),w.set(D,E))},uniformBlockBinding:function(D,Z,w){let E=s.get(Z).get(D);a[E]!==w&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,w),a[E]=w)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(D){ze("WebGLState:",D)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(D){ze("WebGLState:",D)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}},scissor:function(D){be.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),be.copy(D))},viewport:function(D){J.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),J.copy(D))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},k=null,q={},c={},a={},u=new WeakMap,h=[],f=null,d=!1,p=null,_=null,g=null,m=null,v=null,b=null,x=null,y=new Re(0,0,0),M=0,S=!1,P=null,I=null,R=null,V=null,O=null,be.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function gS(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,E){return g?new OffscreenCanvas(w,E):Ia("canvas")}function v(w,E,N){let W=1,C=Z(w);if((C.width>N||C.height>N)&&(W=N/Math.max(C.width,C.height)),W<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let U=Math.floor(W*C.width),z=Math.floor(W*C.height);f===void 0&&(f=m(U,z));let L=E?m(U,z):f;return L.width=U,L.height=z,L.getContext("2d").drawImage(w,0,0,U,z),De("WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+U+"x"+z+")."),L}return"data"in w&&De("WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),w}return w}function b(w){return w.generateMipmaps}function x(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,E,N,W,C,U=!1){if(w!==null){if(i[w]!==void 0)return i[w];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let z;W&&(z=e.get("EXT_texture_norm16"),z||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let L=E;if(E===i.RED&&(N===i.FLOAT&&(L=i.R32F),N===i.HALF_FLOAT&&(L=i.R16F),N===i.UNSIGNED_BYTE&&(L=i.R8),N===i.UNSIGNED_SHORT&&z&&(L=z.R16_EXT),N===i.SHORT&&z&&(L=z.R16_SNORM_EXT)),E===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(L=i.R8UI),N===i.UNSIGNED_SHORT&&(L=i.R16UI),N===i.UNSIGNED_INT&&(L=i.R32UI),N===i.BYTE&&(L=i.R8I),N===i.SHORT&&(L=i.R16I),N===i.INT&&(L=i.R32I)),E===i.RG&&(N===i.FLOAT&&(L=i.RG32F),N===i.HALF_FLOAT&&(L=i.RG16F),N===i.UNSIGNED_BYTE&&(L=i.RG8),N===i.UNSIGNED_SHORT&&z&&(L=z.RG16_EXT),N===i.SHORT&&z&&(L=z.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(L=i.RG8UI),N===i.UNSIGNED_SHORT&&(L=i.RG16UI),N===i.UNSIGNED_INT&&(L=i.RG32UI),N===i.BYTE&&(L=i.RG8I),N===i.SHORT&&(L=i.RG16I),N===i.INT&&(L=i.RG32I)),E===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(L=i.RGB8UI),N===i.UNSIGNED_SHORT&&(L=i.RGB16UI),N===i.UNSIGNED_INT&&(L=i.RGB32UI),N===i.BYTE&&(L=i.RGB8I),N===i.SHORT&&(L=i.RGB16I),N===i.INT&&(L=i.RGB32I)),E===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),N===i.UNSIGNED_INT&&(L=i.RGBA32UI),N===i.BYTE&&(L=i.RGBA8I),N===i.SHORT&&(L=i.RGBA16I),N===i.INT&&(L=i.RGBA32I)),E===i.RGB&&(N===i.UNSIGNED_SHORT&&z&&(L=z.RGB16_EXT),N===i.SHORT&&z&&(L=z.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),E===i.RGBA){let K=U?fd:Ze.getTransfer(C);N===i.FLOAT&&(L=i.RGBA32F),N===i.HALF_FLOAT&&(L=i.RGBA16F),N===i.UNSIGNED_BYTE&&(L=K===yt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&z&&(L=z.RGBA16_EXT),N===i.SHORT&&z&&(L=z.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return L!==i.R16F&&L!==i.R32F&&L!==i.RG16F&&L!==i.RG32F&&L!==i.RGBA16F&&L!==i.RGBA32F||e.get("EXT_color_buffer_float"),L}function S(w,E){let N;return w?E===null||E===Pr||E===oa?N=i.DEPTH24_STENCIL8:E===cr?N=i.DEPTH32F_STENCIL8:E===Co&&(N=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pr||E===oa?N=i.DEPTH_COMPONENT24:E===cr?N=i.DEPTH_COMPONENT32F:E===Co&&(N=i.DEPTH_COMPONENT16),N}function P(w,E){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==hi&&w.minFilter!==hn?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function I(w){let E=new WeakRef(w);n.get(w).__ref=E,p.add(E),_.register(w,E,E)}function R(w){let E=n.get(w).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function V(w){B(w.target)}function O(w){j(w.target)}function B(w){w.removeEventListener("dispose",V),R(w),(function(E){let N=n.get(E);if(N.__webglInit===void 0)return;let W=E.source,C=d.get(W);if(C){let U=C[N.__cacheKey];U.usedTimes--,U.usedTimes===0&&Y(E),Object.keys(C).length===0&&d.delete(W)}n.remove(E)})(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function j(w){w.removeEventListener("dispose",O),R(w),(function(E){let N=n.get(E);N.__depthDisposeCallback&&N.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E&&B(W),E.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(N.__webglFramebuffer[U]))for(let z=0;z<N.__webglFramebuffer[U].length;z++)i.deleteFramebuffer(N.__webglFramebuffer[U][z]);else i.deleteFramebuffer(N.__webglFramebuffer[U]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[U])}else{if(Array.isArray(N.__webglFramebuffer))for(let U=0;U<N.__webglFramebuffer.length;U++)i.deleteFramebuffer(N.__webglFramebuffer[U]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let U=0;U<N.__webglColorRenderbuffer.length;U++)N.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[U]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let C=E.textures;for(let U=0,z=C.length;U<z;U++){let L=n.get(C[U]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),s.memory.textures--),n.remove(C[U])}n.remove(E)})(w)}function Y(w){let E=n.get(w);i.deleteTexture(E.__webglTexture);let N=w.source;delete d.get(N)[E.__cacheKey],s.memory.textures--}let X=0;function k(w,E){let N=n.get(w);if(w.isVideoTexture&&(function(W){let C=s.render.frame;u.get(W)!==C&&(u.set(W,C),W.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){let W=w.image;if(W===null)De("WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void de(N,w,E);De("WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+E)}function q(w,E){let N=n.get(w);w.version>0&&N.__version!==w.version?(function(W,C,U){if(C.image.length!==6)return;let z=ce(W,C),L=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+U);let K=n.get(L);if(L.version!==K.__version||z===!0){t.activeTexture(i.TEXTURE0+U);let se=Ze.getPrimaries(Ze.workingColorSpace),pe=C.colorSpace===ca?null:Ze.getPrimaries(C.colorSpace),$=C.colorSpace===ca||se===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let we=C.isCompressedTexture||C.image[0].isCompressedTexture,me=C.image[0]&&C.image[0].isDataTexture,_e=[];for(let Me=0;Me<6;Me++)_e[Me]=we||me?me?C.image[Me].image:C.image[Me]:v(C.image[Me],!0,r.maxCubemapSize),_e[Me]=D(C,_e[Me]);let Ke=_e[0],et=a.convert(C.format,C.colorSpace),ge=a.convert(C.type),Ce=M(C.internalFormat,et,ge,C.normalized,C.colorSpace),He=C.isVideoTexture!==!0,St=K.__version===void 0||z===!0,at=L.dataReady,ot,ht=P(C,Ke);if(J(i.TEXTURE_CUBE_MAP,C),C.isDepthTexture){if(Ce=S(C.format===Lr,C.type),St)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,Ke.width,Ke.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ce,Ke.width,Ke.height,0,et,ge,null)}else if(we){He&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Ce,Ke.width,Ke.height);for(let Me=0;Me<6;Me++){ot=_e[Me].mipmaps;for(let We=0;We<ot.length;We++){let Ve=ot[We];C.format!==ur?et!==null?He?at&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,We,0,0,Ve.width,Ve.height,et,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,We,Ce,Ve.width,Ve.height,0,Ve.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?at&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,We,0,0,Ve.width,Ve.height,et,ge,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,We,Ce,Ve.width,Ve.height,0,et,ge,Ve.data)}}}else{if(ot=C.mipmaps,He&&St){ot.length>0&&ht++;let Me=Z(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Ce,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(me){He?at&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,_e[Me].width,_e[Me].height,et,ge,_e[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ce,_e[Me].width,_e[Me].height,0,et,ge,_e[Me].data);for(let We=0;We<ot.length;We++){let Ve=ot[We].image[Me].image;He?at&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,We+1,0,0,Ve.width,Ve.height,et,ge,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,We+1,Ce,Ve.width,Ve.height,0,et,ge,Ve.data)}}else{He?at&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,et,ge,_e[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ce,et,ge,_e[Me]);for(let We=0;We<ot.length;We++){let Ve=ot[We];He?at&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,We+1,0,0,et,ge,Ve.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,We+1,Ce,et,ge,Ve.image[Me])}}}b(C)&&C.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),K.__version=L.version,C.onUpdate&&C.onUpdate(C)}W.__version=C.version})(N,w,E):t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+E)}let ae={[as]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Sc]:i.MIRRORED_REPEAT},le={[hi]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[os]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},be={[og]:i.NEVER,[_d]:i.ALWAYS,[lg]:i.LESS,[md]:i.LEQUAL,[cg]:i.EQUAL,[gd]:i.GEQUAL,[ug]:i.GREATER,[hg]:i.NOTEQUAL};function J(w,E){if(E.type!==cr||e.has("OES_texture_float_linear")!==!1||E.magFilter!==hn&&E.magFilter!==os&&E.magFilter!==sa&&E.magFilter!==di&&E.minFilter!==hn&&E.minFilter!==os&&E.minFilter!==sa&&E.minFilter!==di||De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ae[E.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ae[E.wrapT]),w!==i.TEXTURE_3D&&w!==i.TEXTURE_2D_ARRAY||i.texParameteri(w,i.TEXTURE_WRAP_R,ae[E.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,le[E.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hi||E.minFilter!==sa&&E.minFilter!==di||E.type===cr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(w,E){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",V),I(E));let W=E.source,C=d.get(W);C===void 0&&(C={},d.set(W,C));let U=(function(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.mipmapsAutoUpdate),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()})(E);if(U!==w.__cacheKey){C[U]===void 0&&(C[U]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,N=!0),C[U].usedTimes++;let z=C[w.__cacheKey];z!==void 0&&(C[w.__cacheKey].usedTimes--,z.usedTimes===0&&Y(E)),w.__cacheKey=U,w.__webglTexture=C[U].texture}return N}function he(w,E,N){return Math.floor(Math.floor(w/N)/E)}function de(w,E,N){let W=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(W=i.TEXTURE_3D);let C=ce(w,E),U=E.source;t.bindTexture(W,w.__webglTexture,i.TEXTURE0+N);let z=n.get(U);if(U.version!==z.__version||C===!0){if(t.activeTexture(i.TEXTURE0+N),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let ge=Ze.getPrimaries(Ze.workingColorSpace),Ce=E.colorSpace===ca?null:Ze.getPrimaries(E.colorSpace),He=E.colorSpace===ca||ge===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let L=v(E.image,!1,r.maxTextureSize);L=D(E,L);let K=a.convert(E.format,E.colorSpace),se=a.convert(E.type),pe,$=M(E.internalFormat,K,se,E.normalized,E.colorSpace,E.isVideoTexture);J(W,E);let we=E.mipmaps,me=E.isVideoTexture!==!0,_e=z.__version===void 0||C===!0,Ke=U.dataReady,et=P(E,L);if(E.isDepthTexture)$=S(E.format===Lr,E.type),_e&&(me?t.texStorage2D(i.TEXTURE_2D,1,$,L.width,L.height):t.texImage2D(i.TEXTURE_2D,0,$,L.width,L.height,0,K,se,null));else if(E.isDataTexture)if(we.length>0){me&&_e&&t.texStorage2D(i.TEXTURE_2D,et,$,we[0].width,we[0].height);for(let ge=0,Ce=we.length;ge<Ce;ge++)pe=we[ge],me?Ke&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,K,se,pe.data):t.texImage2D(i.TEXTURE_2D,ge,$,pe.width,pe.height,0,K,se,pe.data);E.generateMipmaps=!1}else me?(_e&&t.texStorage2D(i.TEXTURE_2D,et,$,L.width,L.height),Ke&&(function(ge,Ce,He,St){let at=ge.updateRanges;if(at.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce.width,Ce.height,He,St,Ce.data);else{at.sort((Ve,Ht)=>Ve.start-Ht.start);let ot=0;for(let Ve=1;Ve<at.length;Ve++){let Ht=at[ot],Bt=at[Ve],At=Ht.start+Ht.count,Qt=he(Bt.start,Ce.width,4),ii=he(Ht.start,Ce.width,4);Bt.start<=At+1&&Qt===ii&&he(Bt.start+Bt.count-1,Ce.width,4)===Qt?Ht.count=Math.max(Ht.count,Bt.start+Bt.count-Ht.start):(++ot,at[ot]=Bt)}at.length=ot+1;let ht=t.getParameter(i.UNPACK_ROW_LENGTH),Me=t.getParameter(i.UNPACK_SKIP_PIXELS),We=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Ce.width);for(let Ve=0,Ht=at.length;Ve<Ht;Ve++){let Bt=at[Ve],At=Math.floor(Bt.start/4),Qt=Math.ceil(Bt.count/4),ii=At%Ce.width,G=Math.floor(At/Ce.width),ll=Qt;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ii),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,ii,G,ll,1,He,St,Ce.data)}ge.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ht),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,We)}})(E,L,K,se)):t.texImage2D(i.TEXTURE_2D,0,$,L.width,L.height,0,K,se,L.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){me&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,$,we[0].width,we[0].height,L.depth);for(let ge=0,Ce=we.length;ge<Ce;ge++)if(pe=we[ge],E.format!==ur)if(K!==null)if(me){if(Ke)if(E.layerUpdates.size>0){let He=Ad(pe.width,pe.height,E.format,E.type);for(let St of E.layerUpdates){let at=pe.data.subarray(St*He/pe.data.BYTES_PER_ELEMENT,(St+1)*He/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,St,pe.width,pe.height,1,K,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,pe.width,pe.height,L.depth,K,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,$,pe.width,pe.height,L.depth,0,pe.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,pe.width,pe.height,L.depth,K,se,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,$,pe.width,pe.height,L.depth,0,K,se,pe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{me&&_e&&t.texStorage2D(i.TEXTURE_2D,et,$,we[0].width,we[0].height);for(let ge=0,Ce=we.length;ge<Ce;ge++)pe=we[ge],E.format!==ur?K!==null?me?Ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,K,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,$,pe.width,pe.height,0,pe.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ke&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,K,se,pe.data):t.texImage2D(i.TEXTURE_2D,ge,$,pe.width,pe.height,0,K,se,pe.data)}else if(E.isDataArrayTexture)if(me){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,$,L.width,L.height,L.depth),Ke)if(E.layerUpdates.size>0){let ge=Ad(L.width,L.height,E.format,E.type);for(let Ce of E.layerUpdates){let He=L.data.subarray(Ce*ge/L.data.BYTES_PER_ELEMENT,(Ce+1)*ge/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,L.width,L.height,1,K,se,He)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,K,se,L.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,L.width,L.height,L.depth,0,K,se,L.data);else if(E.isData3DTexture)me?(_e&&t.texStorage3D(i.TEXTURE_3D,et,$,L.width,L.height,L.depth),Ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,K,se,L.data)):t.texImage3D(i.TEXTURE_3D,0,$,L.width,L.height,L.depth,0,K,se,L.data);else if(E.isFramebufferTexture){if(_e)if(me)t.texStorage2D(i.TEXTURE_2D,et,$,L.width,L.height);else{let ge=L.width,Ce=L.height;for(let He=0;He<et;He++)t.texImage2D(i.TEXTURE_2D,He,$,ge,Ce,0,K,se,null),ge>>=1,Ce>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),L.parentNode!==ge)return ge.appendChild(L),h.add(E),ge.onpaint=Ce=>{let He=Ce.changedElements;for(let St of h)He.includes(St.image)&&(St.needsUpdate=!0)},void ge.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,L);else{let He=i.RGBA,St=i.RGBA,at=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,He,St,at,L)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(me&&_e){let ge=Z(we[0]);t.texStorage2D(i.TEXTURE_2D,et,$,ge.width,ge.height)}for(let ge=0,Ce=we.length;ge<Ce;ge++)pe=we[ge],me?Ke&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,K,se,pe):t.texImage2D(i.TEXTURE_2D,ge,$,K,se,pe);E.generateMipmaps=!1}else if(me){if(_e){let ge=Z(L);t.texStorage2D(i.TEXTURE_2D,et,$,ge.width,ge.height)}Ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K,se,L)}else t.texImage2D(i.TEXTURE_2D,0,$,K,se,L);b(E)&&E.mipmapsAutoUpdate===!0&&x(W),z.__version=U.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function xe(w,E,N,W,C,U){let z=a.convert(N.format,N.colorSpace),L=a.convert(N.type),K=M(N.internalFormat,z,L,N.normalized,N.colorSpace),se=n.get(E),pe=n.get(N);if(pe.__renderTarget=E,!se.__hasExternalTextures){let $=Math.max(1,E.width>>U),we=Math.max(1,E.height>>U);C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?t.texImage3D(C,U,K,$,we,E.depth,0,z,L,null):t.texImage2D(C,U,K,$,we,0,z,L,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,C,pe.__webglTexture,0,ie(E)):(C===i.TEXTURE_2D||C>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,C,pe.__webglTexture,U),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(w,E,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),E.depthBuffer){let W=E.depthTexture,C=W&&W.isDepthTexture?W.type:null,U=S(E.stencilBuffer,C),z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(E),U,E.width,E.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(E),U,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,U,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,w)}else{let W=E.textures;for(let C=0;C<W.length;C++){let U=W[C],z=a.convert(U.format,U.colorSpace),L=a.convert(U.type),K=M(U.internalFormat,z,L,U.normalized,U.colorSpace);oe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(E),K,E.width,E.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(w,E,N){let W=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let C=n.get(E.depthTexture);C.__renderTarget=E;let U=W?E.depthTexture.image[0]:E.depthTexture.image;C.__webglTexture&&U.width===E.width&&U.height===E.height||(U.width=E.width,U.height=E.height,E.depthTexture.needsUpdate=!0),W?q(E.depthTexture,0):k(E.depthTexture,0);let z=C.__webglTexture,L=ie(E),K=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,se=E.depthTexture.format===Lr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ls)oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,K,z,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,se,K,z,0);else{if(E.depthTexture.format!==Lr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,K,z,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,se,K,z,0)}}function Le(w){let E=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==w.depthTexture){let W=w.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),W){let C=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,W.removeEventListener("dispose",C)};W.addEventListener("dispose",C),E.__depthDisposeCallback=C}E.__boundDepthTexture=W}if(w.depthTexture&&!E.__autoAllocateDepthBuffer)if(N)for(let W=0;W<6;W++)Ee(E.__webglFramebuffer[W],w,W);else w.texture.mipmaps.length>0?Ee(E.__webglFramebuffer[0],w,0):Ee(E.__webglFramebuffer,w,0);else if(N){E.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[W]),E.__webglDepthbuffer[W]===void 0)E.__webglDepthbuffer[W]=i.createRenderbuffer(),fe(E.__webglDepthbuffer[W],w,!1);else{let C=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,C,i.RENDERBUFFER,U)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),fe(E.__webglDepthbuffer,w,!1);else{let W=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,C)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Ie=[];function ie(w){return Math.min(r.maxSamples,w.samples)}function oe(w){let E=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function D(w,E){let N=w.colorSpace,W=w.format,C=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==Pn&&N!==ca&&(Ze.getTransfer(N)===yt?W===ur&&C===pi||De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",N)),E}function Z(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=X;return w>=r.maxTextures&&De("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,w},this.resetTextureUnits=function(){X=0},this.getTextureUnits=function(){return X},this.setTextureUnits=function(w){X=w},this.setTexture2D=k,this.setTexture2DArray=function(w,E){let N=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version?de(N,w,E):(w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(w,E){let N=n.get(w);w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version?de(N,w,E):t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=q,this.rebindTextures=function(w,E,N){let W=n.get(w);E!==void 0&&xe(W.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Le(w)},this.setupRenderTarget=function(w){let E=w.texture,N=n.get(w),W=n.get(E);w.addEventListener("dispose",O),I(w);let C=w.textures,U=w.isWebGLCubeRenderTarget===!0,z=C.length>1;if(z||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=E.version,s.memory.textures++),U){N.__webglFramebuffer=[];for(let L=0;L<6;L++)if(E.mipmaps.length>0){N.__webglFramebuffer[L]=[];for(let K=0;K<E.mipmaps.length;K++)N.__webglFramebuffer[L][K]=i.createFramebuffer()}else N.__webglFramebuffer[L]=i.createFramebuffer()}else{if(E.mipmaps.length>0){N.__webglFramebuffer=[];for(let L=0;L<E.mipmaps.length;L++)N.__webglFramebuffer[L]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(z)for(let L=0,K=C.length;L<K;L++){let se=n.get(C[L]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),s.memory.textures++)}if(w.samples>0&&oe(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let L=0;L<C.length;L++){let K=C[L];N.__webglColorRenderbuffer[L]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[L]);let se=a.convert(K.format,K.colorSpace),pe=a.convert(K.type),$=M(K.internalFormat,se,pe,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),we=ie(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,N.__webglColorRenderbuffer[L])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(N.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let L=0;L<6;L++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)xe(N.__webglFramebuffer[L][K],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,K);else xe(N.__webglFramebuffer[L],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);b(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(z){for(let L=0,K=C.length;L<K;L++){let se=C[L],pe=n.get(se),$=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,pe.__webglTexture),J($,se),xe(N.__webglFramebuffer,w,se,i.COLOR_ATTACHMENT0+L,$,0),b(se)&&x($)}t.unbindTexture()}else{let L=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(L=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,W.__webglTexture),J(L,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)xe(N.__webglFramebuffer[K],w,E,i.COLOR_ATTACHMENT0,L,K);else xe(N.__webglFramebuffer,w,E,i.COLOR_ATTACHMENT0,L,0);b(E)?x(L):E.mipmaps.length>0&&i.texParameteri(L,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Le(w)},this.updateRenderTargetMipmap=function(w){let E=w.textures;for(let N=0,W=E.length;N<W;N++){let C=E[N];if(b(C)&&C.mipmapsAutoUpdate===!0){let U=y(w),z=n.get(C).__webglTexture;t.bindTexture(U,z),x(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(oe(w)===!1){let E=w.textures,N=w.width,W=w.height,C=i.COLOR_BUFFER_BIT,U=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(w),L=E.length>1;if(L)for(let K=0;K<E.length;K++)t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let K=0;K<E.length;K++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(C|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(C|=i.STENCIL_BUFFER_BIT)),L){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let se=n.get(E[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,N,W,0,0,N,W,C,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+K),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ie.push(U),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),L)for(let K=0;K<E.length;K++){t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let se=n.get(E[K]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let E=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=oe,this.dispose=function(){for(let w of p){let E=w.deref();E!==void 0&&(E.isRenderTarget===!0?j(E):B(E))}p.clear(),h.clear()}}function _S(i,e){return{convert:function(t,n=ca){let r,a=Ze.getTransfer(n);if(t===pi)return i.UNSIGNED_BYTE;if(t===Ph)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Lh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===tg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===ng)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Qm)return i.BYTE;if(t===eg)return i.SHORT;if(t===Co)return i.UNSIGNED_SHORT;if(t===Ch)return i.INT;if(t===Pr)return i.UNSIGNED_INT;if(t===cr)return i.FLOAT;if(t===Oi)return i.HALF_FLOAT;if(t===ig)return i.ALPHA;if(t===rg)return i.RGB;if(t===ur)return i.RGBA;if(t===ls)return i.DEPTH_COMPONENT;if(t===Lr)return i.DEPTH_STENCIL;if(t===ag)return i.RED;if(t===Dh)return i.RED_INTEGER;if(t===la)return i.RG;if(t===Ih)return i.RG_INTEGER;if(t===Nh)return i.RGBA_INTEGER;if(t===Tc||t===wc||t===Ac||t===Rc)if(a===yt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Oh||t===Fh||t===Uh||t===Bh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===kh||t===zh||t===Gh||t===Hh||t===Vh||t===Cc||t===jh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===kh||t===zh)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Gh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===Hh)return r.COMPRESSED_R11_EAC;if(t===Vh)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Cc)return r.COMPRESSED_RG11_EAC;if(t===jh)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===Wh||t===qh||t===Xh||t===Kh||t===Yh||t===Jh||t===$h||t===Zh||t===Qh||t===ed||t===td||t===nd||t===id||t===rd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Wh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===qh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Xh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Kh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Yh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Jh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===$h)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Zh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Qh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===ed)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===td)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===nd)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===id)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===rd)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ad||t===sd||t===od){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===ad)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===sd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===od)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===ld||t===cd||t===Pc||t===ud){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===ld)return r.COMPRESSED_RED_RGTC1_EXT;if(t===cd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===oa?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var vS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bS=`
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

}`,Gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ro(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:vS,fragmentShader:bS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Ka(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hd=class extends ui{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Gd,m={},v=t.getContextAttributes(),b=null,x=null,y=[],M=[],S=new ne,P=null,I=null,R=new Ut;R.viewport=new ft;let V=new Ut;V.viewport=new ft;let O=[R,V],B=new vc,j=null,Y=null;function X(J){let ce=M.indexOf(J.inputSource);if(ce===-1)return;let he=y[ce];he!==void 0&&(he.update(J.inputSource,J.frame,c||s),he.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",q);for(let J=0;J<y.length;J++){let ce=M[J];ce!==null&&(M[J]=null,y[J].disconnect(ce))}j=null,Y=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(b),d=null,f=null,h=null,r=null,x=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(S.width,S.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}function q(J){for(let ce=0;ce<J.removed.length;ce++){let he=J.removed[ce],de=M.indexOf(he);de>=0&&(M[de]=null,y[de].disconnect(he))}for(let ce=0;ce<J.added.length;ce++){let he=J.added[ce],de=M.indexOf(he);if(de===-1){for(let fe=0;fe<y.length;fe++){if(fe>=M.length){M.push(he),de=fe;break}if(M[fe]===null){M[fe]=he,de=fe;break}}if(de===-1)break}let xe=y[de];xe&&xe.connect(he)}}function ae(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=y[J];return ce===void 0&&(ce=new Ua,y[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=y[J];return ce===void 0&&(ce=new Ua,y[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=y[J];return ce===void 0&&(ce=new Ua,y[J]=ce),ce.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,he=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=v.stencil?Lr:ls,he=v.stencil?oa:Pr);let xe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};h=this.getBinding(),f=h.createProjectionLayer(xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Un(f.textureWidth,f.textureHeight,{format:ur,type:pi,depthTexture:new ar(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Un(d.framebufferWidth,d.framebufferHeight,{format:ur,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(J){if(r===null)return;let ce=J.near,he=J.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(he=g.depthFar)),B.near=V.near=R.near=ce,B.far=V.far=R.far=he,j===B.near&&Y===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),j=B.near,Y=B.far),B.layers.mask=6|J.layers.mask,R.layers.mask=-5&B.layers.mask,V.layers.mask=-3&B.layers.mask;let de=J.parent,xe=B.cameras;ae(B,de);for(let fe=0;fe<xe.length;fe++)ae(xe[fe],de);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),(function(fe,Ee,Le){Le===null?fe.matrix.copy(Ee.matrixWorld):(fe.matrix.copy(Le.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Ee.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Ee.projectionMatrix),fe.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=2*Jr*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)})(J,B,de)},this.getCamera=function(){return B},this.getFoveation=function(){if(f!==null||d!==null)return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(J){return m[J]};let le=null,be=new jg;be.setAnimationLoop(function(J,ce){if(u=ce.getViewerPose(c||s),p=ce,u!==null){let he=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let de=!1;he.length!==B.cameras.length&&(B.cameras.length=0,de=!0);for(let fe=0;fe<he.length;fe++){let Ee=he[fe],Le=null;if(d!==null)Le=d.getViewport(Ee);else{let ie=h.getViewSubImage(f,Ee);Le=ie.viewport,fe===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let Ie=O[fe];Ie===void 0&&(Ie=new Ut,Ie.layers.enable(fe),Ie.viewport=new ft,O[fe]=Ie),Ie.matrix.fromArray(Ee.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ee.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Le.x,Le.y,Le.width,Le.height),fe===0&&(B.matrix.copy(Ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),de===!0&&B.cameras.push(Ie)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let fe=h.getDepthInformation(he[0]);fe&&fe.isValid&&fe.texture&&g.init(fe,r.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let fe=0;fe<he.length;fe++){let Ee=he[fe].camera;if(Ee){let Le=m[Ee];Le||(Le=new ro,m[Ee]=Le);let Ie=h.getCameraImage(Ee);Le.sourceTexture=Ie}}}}for(let he=0;he<y.length;he++){let de=M[he],xe=y[he];de!==null&&xe!==void 0&&xe.update(de,ce,c||s)}le&&le(J,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}},xS=new Ne,Zg=new ke;function yS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===qt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===qt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(xS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Zg),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Td(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===qt&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,f){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*f,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function MS(i,e,t,n){let r={},a={};function s(h,f,d,p){if((function(_,g,m,v){let b=_.value,x=g+"_"+m;if(Array.isArray(b)){v[x]===void 0&&(v[x]=[]);let y=v[x],M=!1;for(let S=0;S<b.length;S++)l(b[S],y,S)===!0&&(M=!0);return M}return l(b,v,x)})(h,f,d,p)===!0){let _=h.__offset,g=h.value;if(Array.isArray(g)){let m=0;for(let v=0;v<g.length;v++){let b=g[v],x=c(b,!0);o(b,h.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,h.__data)}}function o(h,f,d){typeof h=="number"||typeof h=="boolean"?f[d]=h:h.isMatrix3?(f[d]=h.elements[0],f[d+1]=h.elements[1],f[d+2]=h.elements[2],f[d+3]=0,f[d+4]=h.elements[3],f[d+5]=h.elements[4],f[d+6]=h.elements[5],f[d+7]=0,f[d+8]=h.elements[6],f[d+9]=h.elements[7],f[d+10]=h.elements[8],f[d+11]=0):ArrayBuffer.isView(h)?f.set(h.subarray(0,f.length-d),d):h.toArray(f,d)}function l(h,f,d){if(f[d]===void 0)return typeof h=="number"||typeof h=="boolean"?f[d]=h:ArrayBuffer.isView(h)?f[d]=h.slice():f[d]=h.clone(),!0;{let p=f[d];if(typeof h=="number"||typeof h=="boolean"){if(p!==h)return f[d]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(p.equals(h)===!1)return p.copy(h),!0}}return!1}function c(h,f){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=16,d.storage=48):h.isMatrix4?(d.boundary=16,d.storage=64):h.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(d.boundary=16,d.storage=h.byteLength):De("WebGLRenderer: Unsupported uniform value type.",h),f===!0&&(d.boundary=16,d.storage=16*Math.ceil(d.storage/16)),d}function u(h){let f=h.target;f.removeEventListener("dispose",u),i.deleteBuffer(r[f.id]),delete r[f.id],delete a[f.id]}return{bind:function(h,f){let d=f.program;n.uniformBlockBinding(h,d,r[h.id])},update:function(h,f){let d=r[h.id];d===void 0&&((function(g){let m=g.uniforms,v=0,b=16;for(let y=0,M=m.length;y<M;y++){let S=Array.isArray(m[y])?m[y]:[m[y]];for(let P=0,I=S.length;P<I;P++){let R=S[P],V=Array.isArray(R.value)?R.value:[R.value],O=Array.isArray(m[y])||Array.isArray(R.value),B=v;for(let Y=0,X=V.length;Y<X;Y++){let k=c(V[Y],O),q=v%b,ae=q%k.boundary,le=q+ae;v+=ae,le!==0&&b-le<k.storage&&(v+=b-le),Y===0&&(B=v),v+=k.storage}let j=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new j((v-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let x=v%b;x>0&&(v+=b-x),g.__size=v,g.__cache={}})(h),d=(function(g){let m=i.createBuffer(),v=g.__size,b=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(h),r[h.id]=d,h.addEventListener("dispose",u));let p=f.program;n.updateUBOMapping(h,p);let _=e.render.frame;a[h.id]!==_&&((function(g){let m=r[g.id],v=g.uniforms,b=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,y=v.length;x<y;x++){let M=v[x];if(Array.isArray(M))for(let S=0,P=M.length;S<P;S++)s(M[S],x,S,b);else s(M,x,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=_)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}Zg.set(-1,0,0,0,1,0,0,0,1);var SS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function ES(){return Fi===null&&(Fi=new Ga(SS,16,16,la,Oi),Fi.name="DFG_LUT",Fi.minFilter=hn,Fi.magFilter=hn,Fi.wrapS=ss,Fi.wrapT=ss,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Fc=class{constructor(e={}){let{canvas:t=dg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pi}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let _=d,g=new Set([Nh,Ih,Dh]),m=new Set([pi,Pr,Co,oa,Ph,Lh]),v=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,M=null,S=[],P=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,V=!1,O=null,B=null,j=null,Y=null;this._outputColorSpace=Cn;let X=0,k=0,q=null,ae=-1,le=null,be=new ft,J=new ft,ce=null,he=new Re(0),de=0,xe=t.width,fe=t.height,Ee=1,Le=null,Ie=null,ie=new ft(0,0,xe,fe),oe=new ft(0,0,xe,fe),D=!1,Z=new rr,w=new Qs,E=!1,N=!1,W=new Ne,C=new T,U=new ft,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function K(){return q===null?Ee:1}let se,pe,$,we,me,_e,Ke,et,ge,Ce,He,St,at,ot,ht,Me,We,Ve,Ht,Bt,At,Qt,ii,G=n;function ll(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",mu,!1),t.addEventListener("webglcontextrestored",gu,!1),t.addEventListener("webglcontextcreationerror",_u,!1),G===null){let H="webgl2";if(G=ll(H,A),G===null)throw ll(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fu()}catch(A){throw t.removeEventListener("webglcontextlost",mu,!1),t.removeEventListener("webglcontextrestored",gu,!1),t.removeEventListener("webglcontextcreationerror",_u,!1),ze("WebGLRenderer: "+A.message),A}function fu(){se=new F1(G),se.init(),At=new _S(G,se),pe=new R1(G,se,e,At),$=new mS(G,se),pe.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),B=G.createFramebuffer(),j=G.createFramebuffer(),Y=G.createFramebuffer(),we=new k1(G),me=new tS,_e=new gS(G,se,$,me,pe,At,we),Ke=new O1(R),et=new jb(G),Qt=new w1(G,et),ge=new U1(G,et,we,Qt),Ce=new G1(G,ge,et,Qt,we),Ve=new z1(G,pe,_e),ht=new C1(me),He=new eS(R,Ke,se,pe,Qt,ht),St=new yS(R,me),at=new iS,ot=new cS(se),We=new T1(R,Ke,$,Ce,p,l),Me=new fS(R,Ce,pe),ii=new MS(G,we,pe,$),Ht=new A1(G,se,we),Bt=new B1(G,se,we),we.programs=He.programs,R.capabilities=pe,R.extensions=se,R.properties=me,R.renderLists=at,R.shadowMap=Me,R.state=$,R.info=we}_!==pi&&(I=new V1(_,t.width,t.height,o,r,a));let kt=new Hd(R,G);function mu(A){A.preventDefault(),qs("WebGLRenderer: Context Lost."),V=!0}function gu(){qs("WebGLRenderer: Context Restored."),V=!1;let A=we.autoReset,H=Me.enabled,Q=Me.autoUpdate,te=Me.needsUpdate,ee=Me.type;fu(),we.autoReset=A,Me.enabled=H,Me.autoUpdate=Q,Me.needsUpdate=te,Me.type=ee}function _u(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _f(A){let H=A.target;H.removeEventListener("dispose",_f),(function(Q){(function(te){let ee=me.get(te).programs;ee!==void 0&&(ee.forEach(function(ve){He.releaseProgram(ve)}),te.isShaderMaterial&&He.releaseShaderCache(te))})(Q),me.remove(Q)})(H)}function vf(A,H,Q,te){O!==null&&A.isNodeMaterial&&O.setObject(te,A),E===!0&&ht.setState(A,Q,!1),A.transparent===!0&&A.side===Xt&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,As(A,H,te),A.side=Ii,A.needsUpdate=!0,As(A,H,te),A.side=Xt):As(A,H,te)}this.xr=kt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(A){A!==void 0&&(Ee=A,this.setSize(xe,fe,!1))},this.getSize=function(A){return A.set(xe,fe)},this.setSize=function(A,H,Q=!0){kt.isPresenting?De("WebGLRenderer: Can't change size while VR device is presenting."):(xe=A,fe=H,t.width=Math.floor(A*Ee),t.height=Math.floor(H*Ee),Q===!0&&(t.style.width=A+"px",t.style.height=H+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,H))},this.getDrawingBufferSize=function(A){return A.set(xe*Ee,fe*Ee).floor()},this.setDrawingBufferSize=function(A,H,Q){xe=A,fe=H,Ee=Q,t.width=Math.floor(A*Q),t.height=Math.floor(H*Q),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(_!==pi){if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])}else ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(be)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,H,Q,te){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,H,Q,te),$.viewport(be.copy(ie).multiplyScalar(K()).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,H,Q,te){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,H,Q,te),$.scissor(J.copy(oe).multiplyScalar(K()).round())},this.getScissorTest=function(){return D},this.setScissorTest=function(A){$.setScissorTest(D=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){Ie=A},this.getClearColor=function(A){return A.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Q=!0){let te=0;if(A){let ee=!1;if(q!==null){let ve=q.texture.format;ee=g.has(ve)}if(ee){let ve=q.texture.type,Se=m.has(ve),Te=We.getClearColor(),Ae=We.getClearAlpha(),Fe=Te.r,st=Te.g,lt=Te.b;Se?(v[0]=Fe,v[1]=st,v[2]=lt,v[3]=Ae,G.clearBufferuiv(G.COLOR,0,v)):(b[0]=Fe,b[1]=st,b[2]=lt,b[3]=Ae,G.clearBufferiv(G.COLOR,0,b))}else te|=G.COLOR_BUFFER_BIT}H&&(te|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(te|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&G.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",mu,!1),t.removeEventListener("webglcontextrestored",gu,!1),t.removeEventListener("webglcontextcreationerror",_u,!1),We.dispose(),at.dispose(),ot.dispose(),_e.dispose(),me.dispose(),Ke.dispose(),Ce.dispose(),ge.dispose(),Qt.dispose(),ii.dispose(),He.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",bf),kt.removeEventListener("sessionend",xf),Vr.stop()},this.renderBufferDirect=function(A,H,Q,te,ee,ve){H===null&&(H=z);let Se=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Te=(function(it,Rt,ln,je,qe){Rt.isScene!==!0&&(Rt=z),_e.resetTextureUnits();let ri=Rt.fog,xu=je.isMeshStandardMaterial||je.isMeshLambertMaterial||je.isMeshPhongMaterial?Rt.environment:null,Rs=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ze.workingColorSpace,Cs=je.isMeshStandardMaterial||je.isMeshLambertMaterial&&!je.envMap||je.isMeshPhongMaterial&&!je.envMap,Ti=Ke.get(je.envMap||xu,Cs),_a=je.vertexColors===!0&&!!ln.attributes.color&&ln.attributes.color.itemSize===4,Wi=!!ln.attributes.tangent&&(!!je.normalMap||je.anisotropy>0),yu=!!ln.morphAttributes.position,va=!!ln.morphAttributes.normal,cv=!!ln.morphAttributes.color,Mu=Ni;je.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(Mu=R.toneMapping));let Rf=ln.morphAttributes.position||ln.morphAttributes.normal||ln.morphAttributes.color,uv=Rf!==void 0?Rf.length:0,Ye=me.get(je),qi=M.state.lights;if(E===!0&&(N===!0||it!==le)){let Mt=it===le&&je.id===ae;ht.setState(je,it,Mt)}let ai=!1,Su=!1;je.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==qi.state.version||qe.isBatchedMesh&&Ye.batching===!1?ai=!0:qe.isBatchedMesh||Ye.batching!==!0?qe.isBatchedMesh&&Ye.batchingColor===!0&&qe._colorsTexture===null||qe.isBatchedMesh&&Ye.batchingColor===!1&&qe._colorsTexture!==null||qe.isInstancedMesh&&Ye.instancing===!1?ai=!0:qe.isInstancedMesh||Ye.instancing!==!0?qe.isSkinnedMesh&&Ye.skinning===!1?ai=!0:qe.isSkinnedMesh||Ye.skinning!==!0?qe.isInstancedMesh&&Ye.instancingColor===!0&&qe.instanceColor===null||qe.isInstancedMesh&&Ye.instancingColor===!1&&qe.instanceColor!==null||qe.isInstancedMesh&&Ye.instancingMorph===!0&&qe.morphTexture===null||qe.isInstancedMesh&&Ye.instancingMorph===!1&&qe.morphTexture!==null||Ye.envMap!==Ti||je.fog===!0&&Ye.fog!==ri?ai=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===ht.numPlanes&&Ye.numIntersection===ht.numIntersection?Ye.vertexAlphas!==_a||Ye.vertexTangents!==Wi||Ye.morphTargets!==yu||Ye.morphNormals!==va||Ye.morphColors!==cv||Ye.morphTargetsCount!==uv||Ye.numLightProbeGrids!==Ef(M.state.lightProbeGridArray)?ai=!0:Ye.outputColorSpace===Rs&&Ye.toneMapping===Mu||(Su=!0):ai=!0:ai=!0:ai=!0:ai=!0:(ai=!0,Ye.__version=je.version);let vr=Ye.currentProgram;ai!==!0&&Su!==!0||(vr=Su===!0?(function(Mt,qn,si,Ls,Pf){let jr=me.get(Mt),Lf=jr.currentProgram.id+","+Ls+","+Pf,Ds=jr.programVariants.get(Lf);return Ds===void 0?(Ds=As(Mt,qn,si),jr.programVariants.set(Lf,Ds)):(jr.currentProgram=Ds,jr.uniformsList=null,jr.outputColorSpace=Ls,jr.toneMapping=Pf),Ds})(je,Rt,qe,Rs,Mu):As(je,Rt,qe),O&&je.isNodeMaterial&&O.onUpdateProgram(je,vr,Ye));let Cf=!1,Ps=!1,Eu=!1,Ct=vr.getUniforms(),jn=Ye.uniforms;if($.useProgram(vr.program)&&(Cf=!0,Ps=!0,Eu=!0),je.id!==ae&&(ae=je.id,Ps=!0),Cf||le!==it){$.buffers.depth.getReversed()&&it.reversedDepth!==!0&&(it._reversedDepth=!0,it.updateProjectionMatrix()),Ct.setValue(G,"projectionMatrix",it.projectionMatrix),Ct.setValue(G,"viewMatrix",it.matrixWorldInverse);let Mt=Ct.map.cameraPosition;Mt!==void 0&&Mt.setValue(G,C.setFromMatrixPosition(it.matrixWorld)),pe.logarithmicDepthBuffer&&Ct.setValue(G,"logDepthBufFC",2/(Math.log(it.far+1)/Math.LN2)),(je.isMeshPhongMaterial||je.isMeshToonMaterial||je.isMeshLambertMaterial||je.isMeshBasicMaterial||je.isMeshStandardMaterial||je.isShaderMaterial)&&Ct.setValue(G,"isOrthographic",it.isOrthographicCamera===!0),le!==it&&(le=it,Ps=!0,Eu=!0)}if(Ye.needsLights&&(qi.state.sunShadowMap.length>0&&Ct.setValue(G,"sunShadowMap",qi.state.sunShadowMap,_e),qi.state.directionalShadowMap.length>0&&Ct.setValue(G,"directionalShadowMap",qi.state.directionalShadowMap,_e),qi.state.spotShadowMap.length>0&&Ct.setValue(G,"spotShadowMap",qi.state.spotShadowMap,_e),qi.state.pointShadowMap.length>0&&Ct.setValue(G,"pointShadowMap",qi.state.pointShadowMap,_e)),qe.isSkinnedMesh){Ct.setOptional(G,qe,"bindMatrix"),Ct.setOptional(G,qe,"bindMatrixInverse");let Mt=qe.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),Ct.setValue(G,"boneTexture",Mt.boneTexture,_e))}qe.isBatchedMesh&&(Ct.setOptional(G,qe,"batchingTexture"),Ct.setValue(G,"batchingTexture",qe._matricesTexture,_e),Ct.setOptional(G,qe,"batchingIdTexture"),Ct.setValue(G,"batchingIdTexture",qe._indirectTexture,_e),Ct.setOptional(G,qe,"batchingColorTexture"),qe._colorsTexture!==null&&Ct.setValue(G,"batchingColorTexture",qe._colorsTexture,_e));let Tu=ln.morphAttributes;if(Tu.position===void 0&&Tu.normal===void 0&&Tu.color===void 0||Ve.update(qe,ln,vr),(Ps||Ye.receiveShadow!==qe.receiveShadow)&&(Ye.receiveShadow=qe.receiveShadow,Ct.setValue(G,"receiveShadow",qe.receiveShadow)),(je.isMeshStandardMaterial||je.isMeshLambertMaterial||je.isMeshPhongMaterial)&&je.envMap===null&&Rt.environment!==null&&(jn.envMapIntensity.value=Rt.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=ES()),Ps){if(Ct.setValue(G,"toneMappingExposure",R.toneMappingExposure),Ye.needsLights&&(Nn=Eu,(Wn=jn).ambientLightColor.needsUpdate=Nn,Wn.lightProbe.needsUpdate=Nn,Wn.sunLights.needsUpdate=Nn,Wn.sunLightShadows.needsUpdate=Nn,Wn.directionalLights.needsUpdate=Nn,Wn.directionalLightShadows.needsUpdate=Nn,Wn.pointLights.needsUpdate=Nn,Wn.pointLightShadows.needsUpdate=Nn,Wn.spotLights.needsUpdate=Nn,Wn.spotLightShadows.needsUpdate=Nn,Wn.rectAreaLights.needsUpdate=Nn,Wn.hemisphereLights.needsUpdate=Nn),ri&&je.fog===!0&&St.refreshFogUniforms(jn,ri),St.refreshMaterialUniforms(jn,je,Ee,fe,M.state.transmissionRenderTarget[it.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Mt=x,qn=0;for(let si of M.state.lightProbeGridArray)si.texture!==null&&(Mt.textures[qn]=si.texture,Mt.min[qn]=si.boundingBox.min,Mt.max[qn]=si.boundingBox.max,Mt.resolution[qn]=si.resolution,qn++);for(let si in Mt)Mt[si].length=qn;jn.probesSH.value=Mt.textures,jn.probesMin.value=Mt.min,jn.probesMax.value=Mt.max,jn.probesResolution.value=Mt.resolution}us.upload(G,Tf(Ye),jn,_e)}var Wn,Nn;if(je.isShaderMaterial&&je.uniformsNeedUpdate===!0&&(us.upload(G,Tf(Ye),jn,_e),je.uniformsNeedUpdate=!1),je.isSpriteMaterial&&Ct.setValue(G,"center",qe.center),Ct.setValue(G,"modelViewMatrix",qe.modelViewMatrix),Ct.setValue(G,"normalMatrix",qe.normalMatrix),Ct.setValue(G,"modelMatrix",qe.matrixWorld),je.uniformsGroups!==void 0){let Mt=je.uniformsGroups;for(let qn=0,si=Mt.length;qn<si;qn++){let Ls=Mt[qn];ii.update(Ls,vr),ii.bind(Ls,vr)}}return vr})(A,H,Q,te,ee);$.setMaterial(te,Se);let Ae=Q.index,Fe=1;if(te.wireframe===!0){if(Ae=ge.getWireframeAttribute(Q),Ae===void 0)return;Fe=2}let st=Q.drawRange,lt=Q.attributes.position,Pe=st.start*Fe,nt=(st.start+st.count)*Fe;ve!==null&&(Pe=Math.max(Pe,ve.start*Fe),nt=Math.min(nt,(ve.start+ve.count)*Fe)),Ae!==null?(Pe=Math.max(Pe,0),nt=Math.min(nt,Ae.count)):lt!=null&&(Pe=Math.max(Pe,0),nt=Math.min(nt,lt.count));let en=nt-Pe;if(en<0||en===1/0)return;let Lt;Qt.setup(ee,te,Te,Q,Ae);let Dt=Ht;if(Ae!==null&&(Lt=et.get(Ae),Dt=Bt,Dt.setIndex(Lt)),ee.isMesh)te.wireframe===!0?($.setLineWidth(te.wireframeLinewidth*K()),Dt.setMode(G.LINES)):Dt.setMode(G.TRIANGLES);else if(ee.isLine){let it=te.linewidth;it===void 0&&(it=1),$.setLineWidth(it*K()),ee.isLineSegments?Dt.setMode(G.LINES):ee.isLineLoop?Dt.setMode(G.LINE_LOOP):Dt.setMode(G.LINE_STRIP)}else ee.isPoints?Dt.setMode(G.POINTS):ee.isSprite&&Dt.setMode(G.TRIANGLES);if(ee.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let it=ee._multiDrawStarts,Rt=ee._multiDrawCounts,ln=ee._multiDrawCount,je=Ae?et.get(Ae).bytesPerElement:1,qe=me.get(te).currentProgram.getUniforms();for(let ri=0;ri<ln;ri++)qe.setValue(G,"_gl_DrawID",ri),Dt.render(it[ri]/je,Rt[ri])}else if(ee.isInstancedMesh)Dt.renderInstances(Pe,en,ee.count);else if(Q.isInstancedBufferGeometry){let it=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Rt=Math.min(Q.instanceCount,it);Dt.renderInstances(Pe,en,Rt)}else Dt.render(Pe,en)},this.compile=function(A,H,Q=null){Q===null&&(Q=A),O!==null&&O.renderStart(A,H,Q),M=ot.get(Q),M.init(H),P.push(M),Q.traverseVisible(function(ee){ee.isLight&&ee.layers.test(H.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),A!==Q&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(H.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),N=this.localClippingEnabled,E=ht.init(this.clippingPlanes,N),E===!0&&ht.setGlobalState(this.clippingPlanes,H),O!==null&&Me.render(M.state.shadowsArray,Q,H);let te=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ve=ee.material;if(ve)if(Array.isArray(ve))for(let Se=0;Se<ve.length;Se++){let Te=ve[Se];vf(Te,Q,H,ee),te.add(Te)}else vf(ve,Q,H,ee),te.add(ve)}),M=P.pop(),O!==null&&O.renderEnd(),te},this.compileAsync=function(A,H,Q=null){let te=this.compile(A,H,Q);return new Promise(ee=>{function ve(){te.forEach(function(Se){let Te=me.get(Se).currentProgram;(Te===void 0||Te.isReady())&&te.delete(Se)}),te.size!==0?setTimeout(ve,10):ee(A)}se.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let vu=null;function bf(){Vr.stop()}function xf(){Vr.start()}let Vr=new jg;function bu(A,H,Q,te){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let ve=H.isArrayCamera?w:Z;if(!A.frustumCulled||A.intersectsFrustum(ve)){te&&U.setFromMatrixPosition(A.matrixWorld).applyMatrix4(W);let Se=Ce.update(A),Te=A.material;Te.visible&&y.push(A,Se,Te,Q,U.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let ve=H.isArrayCamera?w:Z;if(!A.frustumCulled||A.intersectsFrustum(ve)){let Se=Ce.update(A),Te=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),U.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),U.copy(Se.boundingSphere.center)),U.applyMatrix4(A.matrixWorld).applyMatrix4(W)),Array.isArray(Te)){let Ae=Se.groups;for(let Fe=0,st=Ae.length;Fe<st;Fe++){let lt=Ae[Fe],Pe=Te[lt.materialIndex];Pe&&Pe.visible&&y.push(A,Se,Pe,Q,U.z,lt,H)}}else Te.visible&&y.push(A,Se,Te,Q,U.z,null,H)}}}let ee=A.children;for(let ve=0,Se=ee.length;ve<Se;ve++)bu(ee[ve],H,Q,te)}function yf(A,H,Q,te){let{opaque:ee,transmissive:ve,transparent:Se}=A;M.setupLightsView(Q),E===!0&&ht.setGlobalState(R.clippingPlanes,Q),te&&$.viewport(be.copy(te)),ee.length>0&&cl(ee,H,Q),ve.length>0&&cl(ve,H,Q),Se.length>0&&cl(Se,H,Q),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Mf(A,H,Q,te){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[te.id]===void 0){let lt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[te.id]=new Un(1,1,{generateMipmaps:!0,type:lt?Oi:pi,minFilter:di,samples:Math.max(4,pe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ee=M.state.transmissionRenderTarget[te.id],ve=te.viewport||be;ee.setSize(ve.z*R.transmissionResolutionScale,ve.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Te=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(ee),R.getClearColor(he),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),L&&We.render(Q);let Fe=R.toneMapping;R.toneMapping=Ni;let st=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),M.setupLightsView(te),E===!0&&ht.setGlobalState(R.clippingPlanes,te),cl(A,Q,te),_e.updateMultisampleRenderTarget(ee),_e.updateRenderTargetMipmap(ee),se.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Pe=0,nt=H.length;Pe<nt;Pe++){let en=H[Pe],{object:Lt,geometry:Dt,material:it,group:Rt}=en;if(it.side===Xt&&Lt.layers.test(te.layers)){let ln=it.side;it.side=qt,it.needsUpdate=!0,Sf(Lt,Q,te,Dt,it,Rt),it.side=ln,it.needsUpdate=!0,lt=!0}}lt===!0&&(_e.updateMultisampleRenderTarget(ee),_e.updateRenderTargetMipmap(ee))}R.setRenderTarget(Se,Te,Ae),R.setClearColor(he,de),st!==void 0&&(te.viewport=st),R.toneMapping=Fe}function cl(A,H,Q){let te=H.isScene===!0?H.overrideMaterial:null;for(let ee=0,ve=A.length;ee<ve;ee++){let Se=A[ee],{object:Te,geometry:Ae,group:Fe}=Se,st=Se.material;st.allowOverride===!0&&te!==null&&(st=te),Te.layers.test(Q.layers)&&Sf(Te,H,Q,Ae,st,Fe)}}function Sf(A,H,Q,te,ee,ve){O!==null&&ee.isNodeMaterial&&O.setObject(A,ee),A.onBeforeRender(R,H,Q,te,ee,ve),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(R,H,Q,te,A,ve),ee.transparent===!0&&ee.side===Xt&&ee.forceSinglePass===!1?(ee.side=qt,ee.needsUpdate=!0,R.renderBufferDirect(Q,H,te,ee,A,ve),ee.side=Ii,ee.needsUpdate=!0,R.renderBufferDirect(Q,H,te,ee,A,ve),ee.side=Xt):R.renderBufferDirect(Q,H,te,ee,A,ve),A.onAfterRender(R,H,Q,te,ee,ve)}function Ef(A){let H=0;for(let Q of A)Q.texture!==null&&H++;return H}function As(A,H,Q){H.isScene!==!0&&(H=z);let te=me.get(A),ee=M.state.lights,ve=M.state.shadowsArray,Se=ee.state.version,Te=He.getParameters(A,ee.state,ve,H,Q,M.state.lightProbeGridArray),Ae=He.getProgramCacheKey(Te),Fe=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,te.fog=H.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=Ke.get(A.envMap||te.environment,st),te.envMapRotation=te.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",_f),Fe=new Map,te.programs=Fe,te.programVariants=new Map);let lt=Fe.get(Ae);if(lt!==void 0){if(te.currentProgram===lt&&te.lightsStateVersion===Se)return wf(A,Te),lt}else Te.uniforms=He.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,Q,Te),A.onBeforeCompile(Te,R),lt=He.acquireProgram(Te,Ae),Fe.set(Ae,lt),te.uniforms=Te.uniforms;let Pe=te.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Pe.clippingPlanes=ht.uniform),wf(A,Te),te.needsLights=(function(nt){return nt.isMeshLambertMaterial||nt.isMeshToonMaterial||nt.isMeshPhongMaterial||nt.isMeshStandardMaterial||nt.isShadowMaterial||nt.isShaderMaterial&&nt.lights===!0})(A),te.lightsStateVersion=Se,te.needsLights&&(Pe.ambientLightColor.value=ee.state.ambient,Pe.lightProbe.value=ee.state.probe,Pe.sunLights.value=ee.state.sun,Pe.sunLightShadows.value=ee.state.sunShadow,Pe.directionalLights.value=ee.state.directional,Pe.directionalLightShadows.value=ee.state.directionalShadow,Pe.spotLights.value=ee.state.spot,Pe.spotLightShadows.value=ee.state.spotShadow,Pe.rectAreaLights.value=ee.state.rectArea,Pe.ltc_1.value=ee.state.rectAreaLTC1,Pe.ltc_2.value=ee.state.rectAreaLTC2,Pe.pointLights.value=ee.state.point,Pe.pointLightShadows.value=ee.state.pointShadow,Pe.hemisphereLights.value=ee.state.hemi,Pe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Pe.sunShadowCascade.value=ee.state.sunShadowCascade,Pe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Pe.spotLightMatrix.value=ee.state.spotLightMatrix,Pe.spotLightMap.value=ee.state.spotLightMap,Pe.pointShadowMatrix.value=ee.state.pointShadowMatrix),te.numLightProbeGrids=Ef(M.state.lightProbeGridArray),te.currentProgram=lt,te.uniformsList=null,lt}function Tf(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=us.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function wf(A,H){let Q=me.get(A);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Af(A){let H=me.get(A);return H.__readFormat===A.format&&H.__readType===A.type||(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=pe.textureFormatReadable(A.format),H.__typeReadable=pe.textureTypeReadable(A.type)),H}Vr.setAnimationLoop(function(A){vu&&vu(A)}),typeof self<"u"&&Vr.setContext(self),this.setAnimationLoop=function(A){vu=A,kt.setAnimationLoop(A),A===null?Vr.stop():Vr.start()},kt.addEventListener("sessionstart",bf),kt.addEventListener("sessionend",xf),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0)return void ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(V===!0)return;O!==null&&O.renderStart(A,H);let Q=kt.enabled===!0&&kt.isPresenting===!0,te=I!==null&&(q===null||Q)&&I.begin(R,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),kt.enabled!==!0||kt.isPresenting!==!0||I!==null&&I.isCompositing()!==!1||(kt.cameraAutoUpdate===!0&&kt.updateCamera(H),H=kt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,q),M=ot.get(A,P.length),M.init(H),M.state.textureUnits=_e.getTextureUnits(),P.push(M),W.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?w.setFromArrayCamera(H):Z.setFromProjectionMatrix(W,bd,H.reversedDepth),N=this.localClippingEnabled,E=ht.init(this.clippingPlanes,N),y=at.get(A,S.length),y.init(),S.push(y),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let ve=R.xr.getDepthSensingMesh();ve!==null&&bu(ve,H,-1/0,R.sortObjects)}bu(A,H,0,R.sortObjects),y.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&y.sort(Le,Ie),L=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,L&&We.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),E===!0&&ht.beginShadows();let ee=M.state.shadowsArray;if(Me.render(ee,A,H),E===!0&&ht.endShadows(),(te&&I.hasRenderPass())===!1){let ve=y.opaque,Se=y.transmissive;if(M.setupLights(),H.isArrayCamera){let Te=H.cameras;if(Se.length>0)for(let Ae=0,Fe=Te.length;Ae<Fe;Ae++)Mf(ve,Se,A,Te[Ae]);L&&We.render(A);for(let Ae=0,Fe=Te.length;Ae<Fe;Ae++){let st=Te[Ae];yf(y,A,st,st.viewport)}}else Se.length>0&&Mf(ve,Se,A,H),L&&We.render(A),yf(y,A,H)}q!==null&&k===0&&(_e.updateMultisampleRenderTarget(q),_e.updateRenderTargetMipmap(q)),te&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),Qt.resetDefaultState(),ae=-1,le=null,P.pop(),P.length>0?(M=P[P.length-1],_e.setTextureUnits(M.state.textureUnits),E===!0&&ht.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),y=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,H,Q){let te=me.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),me.get(A.texture).__webglTexture=H,me.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:Q,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let Q=me.get(A);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Q=0){q=A,X=H,k=Q;let te=null,ee=!1,ve=!1;if(A){let Se=me.get(A);if(Se.__useDefaultFramebuffer!==void 0)return $.bindFramebuffer(G.FRAMEBUFFER,Se.__webglFramebuffer),be.copy(A.viewport),J.copy(A.scissor),ce=A.scissorTest,$.viewport(be),$.scissor(J),$.setScissorTest(ce),void(ae=-1);if(Se.__webglFramebuffer===void 0)_e.setupRenderTarget(A);else if(Se.__hasExternalTextures)_e.rebindTextures(A,me.get(A.texture).__webglTexture,me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Fe=A.depthTexture;if(Se.__boundDepthTexture!==Fe){if(Fe!==null&&me.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ve=!0);let Ae=me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(te=Array.isArray(Ae[H])?Ae[H][Q]:Ae[H],ee=!0):te=A.samples>0&&_e.useMultisampledRTT(A)===!1?me.get(A).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[Q]:Ae,be.copy(A.viewport),J.copy(A.scissor),ce=A.scissorTest}else be.copy(ie).multiplyScalar(Ee).floor(),J.copy(oe).multiplyScalar(Ee).floor(),ce=D;if(Q!==0&&(te=B),$.bindFramebuffer(G.FRAMEBUFFER,te)&&$.drawBuffers(A,te),$.viewport(be),$.scissor(J),$.setScissorTest(ce),ee){let Se=me.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Se.__webglTexture,Q)}else if(ve){let Se=H;for(let Te=0;Te<A.textures.length;Te++){let Ae=me.get(A.textures[Te]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Te,Ae.__webglTexture,Q,Se)}}else if(A!==null&&Q!==0){let Se=me.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,Q)}ae=-1},this.readRenderTargetPixels=function(A,H,Q,te,ee,ve,Se,Te=0){if(!A||!A.isWebGLRenderTarget)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){$.bindFramebuffer(G.FRAMEBUFFER,Ae);try{let Fe=A.textures[Te],st=Fe.format,lt=Fe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Te);let Pe=Af(Fe);if(Pe.__formatReadable===!1)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=A.width-te&&Q>=0&&Q<=A.height-ee&&G.readPixels(H,Q,te,ee,At.convert(st),At.convert(lt),ve)}finally{let Fe=q!==null?me.get(q).__webglFramebuffer:null;$.bindFramebuffer(G.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,H,Q,te,ee,ve,Se,Te=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){if(H>=0&&H<=A.width-te&&Q>=0&&Q<=A.height-ee){$.bindFramebuffer(G.FRAMEBUFFER,Ae);let Fe=A.textures[Te],st=Fe.format,lt=Fe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Te);let Pe=Af(Fe);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,nt),G.bufferData(G.PIXEL_PACK_BUFFER,ve.byteLength,G.STREAM_READ),G.readPixels(H,Q,te,ee,At.convert(st),At.convert(lt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let en=q!==null?me.get(q).__webglFramebuffer:null;$.bindFramebuffer(G.FRAMEBUFFER,en);let Lt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await fg(G,Lt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,nt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ve),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(nt),G.deleteSync(Lt),ve}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,Q=0){let te=Math.pow(2,-Q),ee=Math.floor(A.image.width*te),ve=Math.floor(A.image.height*te),Se=H!==null?H.x:0,Te=H!==null?H.y:0;_e.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Se,Te,ee,ve),$.unbindTexture()},this.copyTextureToTexture=function(A,H,Q=null,te=null,ee=0,ve=0){let Se,Te,Ae,Fe,st,lt,Pe,nt,en,Lt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Q!==null)Se=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,Ae=Q.isBox3?Q.max.z-Q.min.z:1,Fe=Q.min.x,st=Q.min.y,lt=Q.isBox3?Q.min.z:0;else{let Ti=Math.pow(2,-ee);Se=Math.floor(Lt.width*Ti),Te=Math.floor(Lt.height*Ti),Ae=A.isDataArrayTexture?Lt.depth:A.isData3DTexture?Math.floor(Lt.depth*Ti):1,Fe=0,st=0,lt=0}te!==null?(Pe=te.x,nt=te.y,en=te.z):(Pe=0,nt=0,en=0);let Dt=At.convert(H.format),it=At.convert(H.type),Rt;H.isData3DTexture?(_e.setTexture3D(H,0),Rt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(_e.setTexture2DArray(H,0),Rt=G.TEXTURE_2D_ARRAY):(_e.setTexture2D(H,0),Rt=G.TEXTURE_2D),$.activeTexture(G.TEXTURE0),$.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),$.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),$.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let ln=$.getParameter(G.UNPACK_ROW_LENGTH),je=$.getParameter(G.UNPACK_IMAGE_HEIGHT),qe=$.getParameter(G.UNPACK_SKIP_PIXELS),ri=$.getParameter(G.UNPACK_SKIP_ROWS),xu=$.getParameter(G.UNPACK_SKIP_IMAGES);$.pixelStorei(G.UNPACK_ROW_LENGTH,Lt.width),$.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt.height),$.pixelStorei(G.UNPACK_SKIP_PIXELS,Fe),$.pixelStorei(G.UNPACK_SKIP_ROWS,st),$.pixelStorei(G.UNPACK_SKIP_IMAGES,lt);let Rs=A.isDataArrayTexture||A.isData3DTexture,Cs=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Ti=me.get(A),_a=me.get(H),Wi=me.get(Ti.__renderTarget),yu=me.get(_a.__renderTarget);$.bindFramebuffer(G.READ_FRAMEBUFFER,Wi.__webglFramebuffer),$.bindFramebuffer(G.DRAW_FRAMEBUFFER,yu.__webglFramebuffer);for(let va=0;va<Ae;va++)Rs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,me.get(A).__webglTexture,ee,lt+va),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,me.get(H).__webglTexture,ve,en+va)),G.blitFramebuffer(Fe,st,Fe+Se,st+Te,Pe,nt,Pe+Se,nt+Te,G.DEPTH_BUFFER_BIT,G.NEAREST);$.bindFramebuffer(G.READ_FRAMEBUFFER,null),$.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||me.has(A)){let Ti=me.get(A),_a=me.get(H);$.bindFramebuffer(G.READ_FRAMEBUFFER,j),$.bindFramebuffer(G.DRAW_FRAMEBUFFER,Y);for(let Wi=0;Wi<Ae;Wi++)Rs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ti.__webglTexture,ee,lt+Wi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ti.__webglTexture,ee),Cs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_a.__webglTexture,ve,en+Wi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_a.__webglTexture,ve),ee!==0?G.blitFramebuffer(Fe,st,Fe+Se,st+Te,Pe,nt,Pe+Se,nt+Te,G.COLOR_BUFFER_BIT,G.NEAREST):Cs?G.copyTexSubImage3D(Rt,ve,Pe,nt,en+Wi,Fe,st,Se,Te):G.copyTexSubImage2D(Rt,ve,Pe,nt,Fe,st,Se,Te);$.bindFramebuffer(G.READ_FRAMEBUFFER,null),$.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Cs?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Rt,ve,Pe,nt,en,Se,Te,Ae,Dt,it,Lt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Rt,ve,Pe,nt,en,Se,Te,Ae,Dt,Lt.data):G.texSubImage3D(Rt,ve,Pe,nt,en,Se,Te,Ae,Dt,it,Lt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ve,Pe,nt,Se,Te,Dt,it,Lt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ve,Pe,nt,Lt.width,Lt.height,Dt,Lt.data):G.texSubImage2D(G.TEXTURE_2D,ve,Pe,nt,Se,Te,Dt,it,Lt);$.pixelStorei(G.UNPACK_ROW_LENGTH,ln),$.pixelStorei(G.UNPACK_IMAGE_HEIGHT,je),$.pixelStorei(G.UNPACK_SKIP_PIXELS,qe),$.pixelStorei(G.UNPACK_SKIP_ROWS,ri),$.pixelStorei(G.UNPACK_SKIP_IMAGES,xu),ve===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Rt),$.unbindTexture()},this.initRenderTarget=function(A){me.get(A).__webglFramebuffer===void 0&&_e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?_e.setTextureCube(A,0):A.isData3DTexture?_e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?_e.setTexture2DArray(A,0):_e.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){X=0,k=0,q=null,$.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function Vd(i,e){if(e===dd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===cs||e===Po){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===cs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Qg(i){let e=new Map,t=new Map,n=i.clone();return e0(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function e0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)e0(i.children[n],e.children[n],t)}var kc=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new zc(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new up(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=lr.extractUrlBase(e);s=lr.resolveURL(c,this.path)}else s=lr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Ja(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===a0){try{s[Qe.KHR_BINARY_GLTF]=new hp(e)}catch(h){r&&r(h);return}a=JSON.parse(s[Qe.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new vp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],f=a.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:s[h]=new Kd;break;case Qe.KHR_DRACO_MESH_COMPRESSION:s[h]=new dp(a,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:s[h]=new pp;break;case Qe.KHR_MESH_QUANTIZATION:s[h]=new fp;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function TS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ot(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xd=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Re(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Pn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yo(u),c.distance=h;break;case"spot":c=new xo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Kd=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let r=[];e.color=new Re(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Pn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,Cn))}return Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(a,a)}return Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Cn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},np=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Pn),Promise.all(r)}},ip=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},rp=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Pn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Cn)),Promise.all(r)}},ap=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},sp=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},op=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},lp=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},cp=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},up=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let _=new Ne,g=new T,m=new _t,v=new T(1,1,1),b=new $r(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),b.setMatrixAt(y,_.compose(g,m,v));let x=null;for(let y in l)if(y==="_COLOR_0"){let M=l[y];b.instanceColor=new ir(M.array,M.itemSize,M.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(x===null){let S=b.geometry;x=new dt,x.name=S.name;for(let P in S.attributes)x.setAttribute(P,S.attributes[P]);for(let P in S.morphAttributes)x.morphAttributes[P]=S.morphAttributes[P];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let P of S.groups)x.addGroup(P.start,P.count,P.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),b.geometry=x}let M=l[y];x.setAttribute(y,new ir(M.array,M.itemSize,M.normalized))}Nt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},a0="glTF",Oo=12,t0={JSON:1313821514,BIN:5130562},hp=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==a0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Oo,a=new DataView(e,Oo),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===t0.JSON){let c=new Uint8Array(e,Oo+s,o);this.content=n.decode(c)}else if(l===t0.BIN){let c=Oo+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let u in s){let h=gp[u]||u.toLowerCase();o[h]=s[u]}for(let u in e.attributes){let h=gp[u]||u.toLowerCase();if(s[u]!==void 0){let f=n.accessors[e.attributes[u]],d=ps[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let p in d.attributes){let _=d.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}h(d)},o,c,Pn,f)})})}},pp=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},fp=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Gc=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,_=p-c,g=-2*d+3*f,m=d-f,v=1-g,b=m-f+h;for(let x=0;x!==o;x++){let y=s[_+x+o],M=s[_+x+l]*u,S=s[p+x+o],P=s[p+x]*u;a[x]=v*y+b*M+g*S+m*P}return a}},wS=new _t,mp=class extends Gc{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return wS.fromArray(a).normalize().toArray(a),a}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n0={9728:hi,9729:hn,9984:Ec,9985:os,9986:sa,9987:di},i0={33071:ss,33648:Sc,10497:as},jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},AS={CUBICSPLINE:void 0,LINEAR:Lc,STEP:hd},Wd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ia({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),i.DefaultMaterial}function ha(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(a){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function PS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LS(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qd(t.attributes):e=i.indices+":"+qd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+qd(i.targets[n]);return e}function qd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _p(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function DS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var IS=new Ne,vp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new TS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new bo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new So(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ja(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return ha(a,o,r),Bi(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,u]of s.children.entries())a(u,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(lr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=jd[r.type],o=ps[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new rn(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=jd[r.type],c=ps[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,_,g;if(d&&d!==h){let m=Math.floor(f/d),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,b=t.cache.get(v);b||(_=new c(o,m*d,r.count*d/u),b=new Ba(_,d/u),t.cache.add(v,b)),g=new ka(b,l,f%d/u,p)}else o===null?_=new c(r.count*l):_=new c(o,f,r.count*l),g=new rn(_,l,p);if(r.sparse!==void 0){let m=jd.SCALAR,v=ps[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,y=new v(s[1],b,r.sparse.count*m),M=new c(s[2],x,r.sparse.count*l);o!==null&&(g=new rn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,P=y.length;S<P;S++){let I=y[S];if(g.setX(I,M[S*l]),l>=2&&g.setY(I,M[S*l+1]),l>=3&&g.setZ(I,M[S*l+2]),l>=4&&g.setW(I,M[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(a.samplers||{})[s.sampler]||{};return u.magFilter=n0[f.magFilter]||hn,u.minFilter=n0[f.minFilter]||di,u.wrapS=i0[f.wrapS]||as,u.wrapT=i0[f.wrapT]||as,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hi&&u.minFilter!==hn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=n.getDependency("bufferView",s.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){let m=new Vt(g);m.needsUpdate=!0,d(m)}),t.load(lr.resolveURL(f,a.path),_,void 0,p)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),Bi(f,s),f.userData.mimeType=s.mimeType||DS(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ha,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Tr,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ia}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let h=r[Qe.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{let h=a.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Pn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Cn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Xt);let u=a.alphaMode||Wd.OPAQUE;if(u===Wd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Wd.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==jt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ne(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==jt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==jt){let h=a.emissiveFactor;o.emissive=new Re().setRGB(h[0],h[1],h[2],Pn)}return a.emissiveTexture!==void 0&&s!==jt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Cn)),Promise.all(c).then(function(){let h=new s(o);return a.name&&(h.name=a.name),Bi(h,a),t.associations.set(h,{materials:e}),a.extensions&&ha(r,h,a),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return r0(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=LS(c),h=r[u];if(h)s.push(h.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=r0(new dt,c,t),c.mode===Kn.TRIANGLE_STRIP?f=f.then(d=>Vd(d,Po)):c.mode===Kn.TRIANGLE_FAN&&(f=f.then(d=>Vd(d,cs))),r[u]={primitive:c,promise:f},s.push(f)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let u=s[l].material===void 0?RS(this.cache):this.getDependency("material",s[l].material);o.push(u)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let _=u[d],g=s[d],m,v=c[d];if(g.mode===Kn.TRIANGLES||g.mode===Kn.TRIANGLE_STRIP||g.mode===Kn.TRIANGLE_FAN||g.mode===void 0){let b=a.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&x?new $s(_,v):new ct(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Kn.LINES)m=new Qr(_,v);else if(g.mode===Kn.LINE_STRIP)m=new Zr(_,v);else if(g.mode===Kn.LINE_LOOP)m=new eo(_,v);else if(g.mode===Kn.POINTS)m=new to(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&PS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Bi(m,a),g.extensions&&ha(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return a.extensions&&ha(r,h[0],a),h[0];let f=new nn;a.extensions&&ha(r,f,a),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(mi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ra(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){o.push(h);let f=new Ne;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Zs(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],p=r.samplers[d.sampler],_=d.target,g=_.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,v=r.parameters!==void 0?r.parameters[p.output]:p.output;_.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(_))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],_=h[3],g=h[4],m=[];for(let b=0,x=f.length;b<x;b++){let y=f[b],M=d[b],S=p[b],P=_[b],I=g[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=n._createAnimationTracks(y,M,S,P,I);if(R)for(let V=0;V<R.length;V++)m.push(R[V])}let v=new Ya(a,void 0,m);return Bi(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,IS)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new T().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new za:c.length>1?u=new nn:c.length===1?u=c[0]:u=new Nt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),Bi(u,a),a.extensions&&ha(n,u,a),a.matrix!==void 0){let h=new Ne;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new nn;n.name&&(a.name=r.createUniqueName(n.name)),Bi(a,n),n.extensions&&ha(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?a.add(Qg(f)):a.add(f)}let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Rn||f instanceof Vt)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Dr[a.path]===Dr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Dr[a.path]){case Dr.weights:u=sr;break;case Dr.rotation:u=Li;break;case Dr.translation:case Dr.scale:u=or;break;default:n.itemSize===1?u=sr:u=or;break}let h=r.interpolation!==void 0?AS[r.interpolation]:Lc,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let _=new u(l[d]+"."+Dr[a.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),s.push(_)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_p(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Li?mp:Gc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function NS(i,e,t){let n=e.attributes,r=new vt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),o.normalized){let u=_p(ps[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new T,l=new T;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let _=_p(ps[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new vn;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function r0(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=gp[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return Ze.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Bi(i,e),NS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?CS(i,e.targets,t):i})}var s0={type:"change"},xp={type:"start"},l0={type:"end"},Hc=new Ci,o0=new _n,OS=Math.cos(70*mi.DEG2RAD),Jt=new T,Ln=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bp=1e-6,Vc=class extends Eo{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rr.ROTATE,MIDDLE:Rr.DOLLY,RIGHT:Rr.PAN},this.touches={ONE:Cr.ROTATE,TWO:Cr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new _t,this._lastTargetPosition=new T,this._quat=new _t().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ts,this._sphericalDelta=new ts,this._scale=1,this._panOffset=new T,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new T,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=US.bind(this),this._onPointerDown=FS.bind(this),this._onPointerUp=BS.bind(this),this._onContextMenu=WS.bind(this),this._onMouseWheel=GS.bind(this),this._onKeyDown=HS.bind(this),this._onTouchStart=VS.bind(this),this._onTouchMove=jS.bind(this),this._onMouseDown=kS.bind(this),this._onMouseMove=zS.bind(this),this._interceptControlDown=qS.bind(this),this._interceptControlUp=XS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ut.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(s0),this.update(),this.state=ut.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),r<-Math.PI?r+=Ln:r>Math.PI&&(r-=Ln),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Jt.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new T(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Hc.origin.copy(this.object.position),Hc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hc.direction))<OS?this.object.lookAt(this.target):(o0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hc.intersectPlane(o0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>bp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bp||this._lastTargetPosition.distanceToSquared(this.target)>bp?(this.dispatchEvent(s0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Jt.copy(r).sub(this.target);let a=Jt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,o=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function FS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function US(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function BS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(l0),this.state=ut.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function kS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Rr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ut.DOLLY;break;case Rr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ut.ROTATE}break;case Rr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(xp)}function zS(i){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function GS(i){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(i.preventDefault(),this.dispatchEvent(xp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(l0))}function HS(i){this.enabled!==!1&&this._handleKeyDown(i)}function VS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Cr.ROTATE:if(this.enableRotate===!1){this.state=ut.NONE;break}this._handleTouchStartRotate(i),this.state=ut.TOUCH_ROTATE;break;case Cr.PAN:if(this.enablePan===!1){this.state=ut.NONE;break}this._handleTouchStartPan(i),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case Cr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ut.TOUCH_DOLLY_PAN;break;case Cr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(xp)}function jS(i){switch(this._trackPointer(i),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ut.NONE}}function WS(i){this.enabled!==!1&&i.preventDefault()}function qS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function XS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var c0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),b=0;b<m.length;++b){var x=m.charCodeAt(b);v[b]=x>96?x-97:x>64?x-39:x+4}for(var y=0,b=0;b<m.length;++b)v[y++]=v[b]<60?n[v[b]]:(v[b]-60)*64+v[++b];return v.buffer.slice(0,y)}function l(m,v,b,x,y,M,S){var P=m.exports.sbrk,I=x+3&-4,R=P(I*y),V=P(M.length),O=new Uint8Array(m.exports.memory.buffer);O.set(M,V);var B=v(R,x,y,V,M.length);if(B==0&&S&&S(R,I,y),b.set(O.subarray(R,R+x*y)),P(R-P(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(b){var x=b.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),b=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(b),y=h.length;y<m;++y)h[y]=d(x);for(var y=m;y<h.length;++y)h[y].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function _(m,v,b,x,y){for(var M=h[0],S=1;S<h.length;++S)h[S].pending<M.pending&&(M=h[S]);return new Promise(function(P,I){var R=new Uint8Array(b),V=++f;M.pending+=m,M.requests[V]={resolve:P,reject:I},M.object.postMessage({id:V,count:m,size:v,source:R,mode:x,filter:y},[R.buffer])})}function g(m){var v=m.data;self.ready.then(function(b){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(b,b.exports[v.mode],x,v.count,v.size,v.source,b.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:v.id,count:v.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,b,x,y){l(a,a.exports.meshopt_decodeVertexBuffer,m,v,b,x,a.exports[c[y]])},decodeIndexBuffer:function(m,v,b,x){l(a,a.exports.meshopt_decodeIndexBuffer,m,v,b,x)},decodeIndexSequence:function(m,v,b,x){l(a,a.exports.meshopt_decodeIndexSequence,m,v,b,x)},decodeGltfBuffer:function(m,v,b,x,y,M){l(a,a.exports[u[y]],m,v,b,x,a.exports[c[M]])},decodeGltfBufferAsync:function(m,v,b,x,y){return h.length>0?_(m,v,b,u[x],c[y]):s.then(function(){var M=new Uint8Array(m*v);return l(a,a.exports[u[x]],M,m,v,b,a.exports[c[y]]),M})}}})();var KS=[new T(0,1,0),new T(1,.35,0).normalize(),new T(-.3,.4,1).normalize()],YS=["#vistas",".barra","#pasos","#b-sonido"],JS=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],u0=["#pasos"];function h0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{}}){let f={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function d(){let C=t.getBoundingClientRect();if(!C.width||!C.height)return null;let U=pe=>{let $=document.querySelector(pe);if(!$||$.hidden||$.closest("[hidden]"))return null;let we=$.getBoundingClientRect(),me=C.left+C.width*.3,_e=C.right-C.width*.3;return we.width&&we.height&&we.right>me&&we.left<_e&&we.bottom>C.top&&we.top<C.bottom?we:null},z=C.top+C.height*.5,L=pe=>(pe.top+pe.bottom)/2,K=pe=>{let $=0,we=C.height;for(let me of YS){let _e=u0.includes(me);if(_e&&!pe)continue;let Ke=U(me);Ke&&(_e?L(Ke)<z:Ke.top-C.top<C.height*.5)&&($=Math.max($,Ke.bottom-C.top+6))}for(let me of JS){let _e=u0.includes(me);if(_e&&!pe)continue;let Ke=U(me);Ke&&(_e?L(Ke)>=z:Ke.bottom-C.top>C.height*.5)&&(we=Math.min(we,Ke.top-C.top-6))}return{a:$,b:we}},se=K(!0);return se.b-se.a<C.height*.3&&(se=K(!1)),se.b-se.a<C.height*.3?{a:0,b:C.height}:se}function p(){let C=t.clientWidth,U=t.clientHeight;if(!(!C||!U)){if(f.a<=.5&&Math.abs(f.b-U)<=.5)i.clearViewOffset(),i.aspect=C/U,f.puesto=!1;else{let z=Math.max(1,f.b-f.a);i.aspect=C/z,i.setViewOffset(C,z,0,-f.a,C,U),f.puesto=!0}f.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function _(C){if(C-f.t>160){f.t=C;let K=d();K&&(f.b||(f.a=K.a,f.b=K.b),f.ta=K.a,f.tb=K.b)}let U=(K,se)=>Math.abs(K-se)<.5,z=U(f.a,f.ta)?f.ta:f.a+(f.ta-f.a)*.22,L=U(f.b,f.tb)?f.tb:f.b+(f.tb-f.b)*.22;(z!==f.a||L!==f.b||Math.abs(i.aspect-f.aspecto)>1e-6)&&(f.a=z,f.b=L,p())}function g(){f.a=0,f.b=0,f.t=-1e9,f.puesto&&(i.clearViewOffset(),f.puesto=!1)}let m=new Ar,v=new T,b=new T,x=new vt,y={rescates:0,dobles:0,encuadres:0},M=!1,S=0,P=0,I=-1e9,R=null;e.zoomToCursor=!0,t.addEventListener("pointerdown",C=>{e.enablePan=C.pointerType==="mouse"},{capture:!0});let V=new T(1e9,0,0);function O(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function B(C,U,z){b.subVectors(U,C);let L=b.length();return m.set(C,b.divideScalar(L)),m.near=0,m.far=L,m.intersectObjects(z,!1).length}function j(C=n(),U=i.position){if(!C.length)return!1;for(let z of KS)if(v.copy(U).addScaledVector(z,4),B(v,U,C)<=B(U,v,C))return!1;return!0}function Y(C=n()){return C.length?(i.getWorldDirection(b),m.set(i.position,b),m.near=0,m.far=c,m.intersectObjects(C,!1).length>0):!1}function X(){let C=n(),U=new vt,z=new T,L=new Ar,K={dentro:null,pegada:null};for(let se of C){if(U.setFromObject(se),U.isEmpty())continue;let pe=U.max.x-U.min.x>.03&&U.max.z-U.min.z>.03;U.getCenter(z),L.set(z.clone().setY(U.max.y+.05),new T(0,-1,0));let $=L.intersectObject(se,!1)[0];L.set(z.clone().setY(U.min.y-.05),new T(0,1,0));let we=L.intersectObject(se,!1)[0];if($){if(!K.pegada&&pe&&(K.pegada={p:[$.point.x+5e-4,$.point.y+.012,$.point.z],t:[$.point.x,$.point.y-.2,$.point.z]}),!K.dentro&&we&&$.point.y-we.point.y>.004){let me=$.point.clone().lerp(we.point,.5);j(C,me)&&(K.dentro={p:me.toArray(),t:[me.x+.1,me.y-.08,me.z+.08]})}if(K.dentro&&K.pegada)break}}return K}let k=(C,U)=>!!o({clientX:C,clientY:U}),q=()=>i.position.distanceTo(e.target);function ae(C){if(u&&_(C),R){Ee(C);return}if(C-I>2e3){I=C,x.makeEmpty();for(let z of n())x.expandByObject(z);x.isEmpty()||x.expandByScalar(x.getSize(v).length()*.1)}if(x.isEmpty()||e.target.clamp(x.min,x.max),M||!s()||C-S<220||(S=C,V.distanceToSquared(i.position)<1e-10&&!P))return;V.copy(i.position);let U=n();j(U)||Y(U)?++P>=2&&(P=0,y.rescates++,a()):P=0}e.addEventListener("start",()=>{M=!0,R=null}),e.addEventListener("end",()=>{M=!1,V.set(1e9,0,0)});let le=new Set,be=null,J=null;t.addEventListener("pointerdown",C=>{le.add(C.pointerId),be=le.size===1?{x:C.clientX,y:C.clientY,t:performance.now(),id:C.pointerId}:null,le.size>1&&(J=null)});let ce=C=>{le.delete(C.pointerId),be?.id===C.pointerId&&(be=null)};t.addEventListener("pointercancel",ce),t.addEventListener("pointerup",C=>{let U=be;ce(C);let z=performance.now();if(!U||U.id!==C.pointerId||z-U.t>300||Math.hypot(C.clientX-U.x,C.clientY-U.y)>10){J=null;return}let L=C.pointerType==="mouse";if(J&&z-J.t<380&&Math.hypot(C.clientX-J.x,C.clientY-J.y)<36){J=null;let K=L?fe(C.clientX,C.clientY):null;(K||o(C))&&setTimeout(()=>{s()!==!1&&(K?Le(K):(y.dobles++,a()))},0);return}J=L||o(C)?{x:C.clientX,y:C.clientY,t:z}:null});let he=new vt,de=C=>he.setFromObject(C).isEmpty()?0:he.getSize(v).length();function xe(C){he.makeEmpty();for(let L of n())he.expandByObject(L);let U=he.isEmpty()?0:he.getSize(v).length(),z=C;for(;z.parent&&!z.parent.isScene;)z=z.parent;if(U&&de(z)>U*.6)for(z=C;z.parent&&!z.parent.isScene&&de(z.parent)<U*.3;)z=z.parent;return z}function fe(C,U){let z=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ne((C-z.left)/z.width*2-1,-(U-z.top)/z.height*2+1),i);let L=m.intersectObjects(n(),!1)[0];return L?xe(L.object):null}function Ee(C){let U=R;U.inicio==null&&(U.inicio=C);let z=U.dur?Math.min(1,(C-U.inicio)/U.dur):1,L=1-Math.pow(1-z,3);i.position.lerpVectors(U.p0,U.p,L),e.target.lerpVectors(U.t0,U.t,L),i.lookAt(e.target),z>=1&&(R=null,$S(e)),h()}function Le(C){let U=N({objetos:[C],margen:.8});if(!U)return;let z=Math.max(U.d,e.minDistance*1.02),L=i.position.clone().sub(e.target).normalize();y.encuadres++,Ie({p:U.t.clone().addScaledVector(L,z),t:U.t})}function Ie(C,U=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),R={p0:i.position.clone(),t0:e.target.clone(),p:C.p.clone(),t:C.t.clone(),inicio:null,dur:U},h()}function ie(C){let U=t.getBoundingClientRect(),z=1/0,L=1/0,K=-1/0,se=-1/0;i.updateMatrixWorld();for(let pe of E([C])){D.copy(pe).project(i);let $=U.left+(D.x+1)/2*U.width,we=U.top+(1-D.y)/2*U.height;z=Math.min(z,$),K=Math.max(K,$),L=Math.min(L,we),se=Math.max(se,we)}return[z,L,K,se]}let oe=new Ut,D=new T,Z=new vt;function w(C=[]){let U=t.getBoundingClientRect(),z=d()||{a:0,b:U.height};for(let L of C)for(let K of document.querySelectorAll(L)){if(K.hidden||K.closest("[hidden]"))continue;let se=K.getBoundingClientRect();!se.width||!se.height||se.bottom<=U.top||se.top>=U.bottom||((se.top+se.bottom)/2<U.top+U.height/2?z.a=Math.max(z.a,se.bottom-U.top+6):z.b=Math.min(z.b,se.top-U.top-6))}return z.b-z.a<U.height*.3?{a:0,b:U.height}:z}let E=C=>{let U=[];for(let z of C)if(z&&(Z.setFromObject(z),!Z.isEmpty()))for(let L=0;L<8;L++)U.push(new T(L&1?Z.max.x:Z.min.x,L&2?Z.max.y:Z.min.y,L&4?Z.max.z:Z.min.z));return U};function N({objetos:C=n(),dir:U=null,margen:z=.92,evitar:L=[]}={}){let K=E(C);if(!K.length)return null;let se=new vt().setFromPoints(K),pe=se.getCenter(new T),$=U?new T(...U).normalize():i.position.clone().sub(e.target).normalize(),we=t.clientWidth,me=t.clientHeight,_e=w(L),Ke=Math.max(1,_e.b-_e.a);oe.fov=i.fov,oe.aspect=we/Ke,oe.near=.005,oe.far=50,oe.updateProjectionMatrix();let et=at=>{let ot=We=>(oe.position.copy(at).addScaledVector($,We),oe.lookAt(at),oe.updateMatrixWorld(),K.every(Ve=>(D.copy(Ve).project(oe),D.z<1&&Math.abs(D.x)<=z&&Math.abs(D.y)<=z))),ht=.02,Me=20;for(let We=0;We<36;We++){let Ve=(ht+Me)/2;ot(Ve)?Me=Ve:ht=Ve}return ot(Me),Me},ge=pe.clone(),Ce=et(ge);for(let at=0;at<4;at++){let ot=1/0,ht=-1/0,Me=1/0,We=-1/0;for(let ii of K)D.copy(ii).project(oe),ot=Math.min(ot,D.x),ht=Math.max(ht,D.x),Me=Math.min(Me,D.y),We=Math.max(We,D.y);let Ve=(ot+ht)/2,Ht=(Me+We)/2;if(Math.abs(Ve)<.01&&Math.abs(Ht)<.01)break;let Bt=2*Math.tan(mi.degToRad(oe.fov)/2)*Ce,At=new T().setFromMatrixColumn(oe.matrixWorld,0),Qt=new T().setFromMatrixColumn(oe.matrixWorld,1);ge.addScaledVector(At,Ve*Bt*oe.aspect/2).addScaledVector(Qt,Ht*Bt/2),Ce=et(ge)}let He=u?d()||{a:0,b:me}:{a:0,b:me},St=Math.max(1,He.b-He.a);if(Math.abs(_e.a-He.a)>.5||Math.abs(_e.b-He.b)>.5){Ce=Ce*St/Ke;let at=new T().setFromMatrixColumn(oe.matrixWorld,1),ot=2*Math.tan(mi.degToRad(i.fov)/2)*Ce;ge.addScaledVector(at,((_e.a+_e.b)/2-(He.a+He.b)/2)/St*ot)}return Ce*1.02>e.maxDistance&&(e.maxDistance=Ce*1.05),{p:ge.clone().addScaledVector($,Ce),t:ge,d:Ce}}function W({objetos:C=n(),evitar:U=[],holgura:z=2}={}){let L=t.getBoundingClientRect(),K=w(U),se=[];i.updateMatrixWorld();for(let pe of C)if(pe)for(let $ of E([pe])){D.copy($).project(i);let we=(D.x+1)/2*L.width,me=(1-D.y)/2*L.height;if(D.z>1||we<-z||we>L.width+z||me<K.a-z||me>K.b+z){se.push(pe.name||"(sin nombre)");break}}return se}return O(),Object.assign(y,{limites:O,revisar:ae,sinMarco:g,dentro:j,pegada:Y,posesDePrueba:X,libreEn:k,distancia:q,marco:()=>({a:f.a,b:f.b}),medirMarco:d,verTodo:N,cortadas:W,mallas:n,objetoDe:xe,objetoEn:fe,pantallaDe:ie,ir:Ie,viajando:()=>!!R})}function $S(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var N2=new Ut;function d0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new T,a=[],s=[],o=null,l=null,c=0;function u(_){l=null,cancelAnimationFrame(c),delete n.dataset.viaja,o=_&&_.length?_:null,o||(n.hidden=!0)}function h(_){let g=typeof _=="function"?_():_;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function f(_,{hacia:g=null,ciclo:m=1700}={}){if(o=null,cancelAnimationFrame(c),l=_?{que:_,hacia:g,ciclo:m,t0:performance.now()}:null,!l){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let v=()=>{l&&(d(),c=requestAnimationFrame(v))};v()}function d(_=performance.now()){let g=h(l.que),m=l.hacia?h(l.hacia):null;if(!g){n.hidden=!0;return}let v=g.x,b=g.y-6;if(m){let M=(_-l.t0)%l.ciclo/l.ciclo,S=Math.min(1,Math.max(0,(M-.15)/.6)),P=S*S*(3-2*S);v=g.x+(m.x-g.x)*P,b=g.y-6+(m.y-g.y)*P}let x=(n.parentElement||i).getBoundingClientRect(),y=22;v=Math.min(x.right-y,Math.max(x.left+y,v)),b=Math.min(x.bottom-4,Math.max(x.top+50,b)),n.hidden=!1,n.style.left=`${v-x.left}px`,n.style.top=`${b-x.top}px`,n.style.setProperty("--giro","0deg")}function p(){if(l){d();return}if(!o||!e||!t){n.hidden=!0;return}a.length=0;for(let R of o)R.traverse(V=>{var j;let O=V.geometry;if(!O?.attributes?.position)return;O.boundingBox||O.computeBoundingBox();let B=O.boundingBox;if(!B.isEmpty()){V.updateWorldMatrix(!0,!1);for(let Y=0;Y<8;Y++){let X=s[j=a.length]||(s[j]=new T);a.push(X.set(Y&1?B.max.x:B.min.x,Y&2?B.max.y:B.min.y,Y&4?B.max.z:B.min.z).applyMatrix4(V.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let _=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!_.width||!_.height){n.hidden=!0;return}let m=1/0,v=-1/0,b=1/0,x=-1/0,y=0;for(let R of a){if(r.copy(R).project(e),r.z>1){y++;continue}let V=(r.x+1)/2*_.width,O=(1-r.y)/2*_.height;m=Math.min(m,V),v=Math.max(v,V),b=Math.min(b,O),x=Math.max(x,O)}if(y===a.length){n.hidden=!0;return}let M=(m+v)/2,S=Math.max(b-10,(b+x)/2-24),P=0,I=30;if(M<I||M>_.width-I||S<I+26||S>_.height-I){let R=_.width/2,V=_.height/2,O=Math.min(_.width-I,Math.max(I,M)),B=Math.min(_.height-I,Math.max(I+26,S));(O!==M||B!==S+0)&&(P=Math.atan2(S-V,M-R)*180/Math.PI-90),M=O,S=B}n.hidden=!1,n.style.left=`${_.left-g.left+M}px`,n.style.top=`${_.top-g.top+S}px`,n.style.setProperty("--giro",`${P}deg`)}return{apuntar:u,apuntar2D:f,colocar:p,el:n,en2D:()=>!!l}}var ZS={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function p0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],o=document.createElement("section");o.className="kit-bienvenida",o.id="bienvenida",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","bienvenida-titulo"),o.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(o);let l=f=>o.querySelector("#"+f),c=0,u=()=>{let f=s[c];l("bienvenida-dibujo").innerHTML=ZS[f.dibujo]||"",l("bienvenida-num").textContent=`${c+1} de ${s.length}`,l("bienvenida-titulo").textContent=f.titulo,l("bienvenida-texto").textContent=f.texto,l("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",l("bienvenida-saltar").hidden=c===s.length-1},h=f=>{o.remove();try{localStorage.setItem(i,"1")}catch{}n?.(f)};return l("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?h(!0):(c++,u())}),l("bienvenida-saltar").addEventListener("click",()=>h(!1)),o.addEventListener("keydown",f=>{f.key==="Escape"&&h(!1)}),u(),l("bienvenida-sig").focus(),{cerrar:h,el:o}}var QS=`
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
}`,eE=`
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
}`,m0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,g0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var tE=`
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
}`,nE=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,iE={value:0},Ir={value:new T},fs={value:0},yp=new Map,B2=new Re("#fff3c4"),rE=new Re("#c9c2ae"),aE={led:null};function sE(i){let e=new Re("#"+i),t={};return e.getHSL(t,Cn),new Re().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,Cn)}var f0=!1;var oE={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function Mp(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(yp.has(i.name))return yp.get(i.name);let r;if(t==="flama"||t==="luz")r=new an({vertexShader:tE,fragmentShader:nE,transparent:!0,depthWrite:!1,blending:Ao,side:Xt,uniforms:{uColor:{value:new Re("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:iE,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new jt({color:"#"+n}),t==="led"&&(aE.led=r,r.color.copy(rE));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new an({vertexShader:QS,fragmentShader:eE,uniforms:{uColor:{value:new Re("#"+n)},uSol:Ir,uSombra:{value:new T(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:fs,...f0?{uPapel:{value:t==="toon"?oE[n]??.2:0}}:{}},...f0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:Xt})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,yp.set(i.name,r),r}function ms(i,e,t=null){let n=new ct(i.geometry,t||new an({vertexShader:m0,fragmentShader:g0,side:qt,uniforms:{uGrosor:{value:e},uColor:{value:sE(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function Fo(i="#a8323e"){return new an({vertexShader:m0,fragmentShader:g0,side:qt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Re(i)}}})}var Oe=null,gi=null,ko=null,M0=null,Uo=null,zn=!1,lE=!1,S0="codice-volumen",Nr=(()=>{try{let i=parseFloat(localStorage.getItem(S0));return i>=0&&i<=1?i:.6}catch{return .6}})(),E0=()=>Nr,T0=i=>i*i*1.1;function cE(i){Nr=Math.min(1,Math.max(0,i));try{localStorage.setItem(S0,String(Nr))}catch{}ko&&ko.gain.setTargetAtTime(T0(Nr),Oe.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Nr*100)&&(e.value=Math.round(Nr*100))}var Wc=()=>zn;function w0(){if(!Oe){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Oe=new i,gi=Oe.createGain(),gi.gain.value=0;let e=Oe.createBiquadFilter(),t=Oe.createBiquadFilter(),n=Oe.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,ko=Oe.createGain(),ko.gain.value=T0(Nr),gi.connect(e).connect(t).connect(n).connect(ko).connect(Oe.destination);let r=Oe.sampleRate,a=Oe.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;M0=a}zn=!zn,zn&&(Oe.resume?.(),yE()),gi.gain.setTargetAtTime(zn?1:0,Oe.currentTime,.015),SE();for(let i of Object.keys(Tp))L0(i);return zn}var A0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),uE=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],zo={},Tp={},jc={},hE=.2;function dE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,hE/n):1}var R0={},Bo={};function pE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let f=0;f<r;f++){let d=0;for(let p=f*n;p<(f+1)*n;p++)d+=e[p]*e[p];a[f]=Math.sqrt(d/n),s=Math.max(s,a[f])}let o=s*.02,l=18,c=[],u=-1,h=0;for(let f=0;f<=r;f++)if(f<r&&a[f]>o)u<0&&(u=f),h=0;else if(u>=0&&(++h>=l||f===r)){let p=f-h+1;(p-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(p-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function fE(i){let e=R0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(Bo[i]??-1)&&Bo[i]!==void 0&&t++,Bo[i]=t%e.length,e[Bo[i]]}var mE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),gE="codice-sonidos-elegidos",C0={},_E=i=>i.includes("/")?new URL(i+".mp3",mE):new URL(i+".mp3",A0),vE=i=>C0[i]||P0[i]?.archivo;function bE(){let i={};try{i=JSON.parse(localStorage.getItem(gE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",A0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{C0={...e.elecciones||{},...i}})}var _0=!1,xE=null;function v0(i){return!i||zo[i]||Sp[i]?Sp[i]:Sp[i]=fetch(_E(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Oe.decodeAudioData(e,t,n))).then(e=>{zo[i]=e,jc[i]=dE(e);let t=pE(e);t&&(R0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(Tp))L0(n)}).catch(()=>{})}var Sp={};function yE(){if(!(_0||!Oe)){_0=!0;for(let i of uE)v0(i);(xE=bE()).then(()=>{for(let i of Object.keys(P0))v0(vE(i))})}}var P0={};function hr(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=zo[i];if(!o)return!1;if(Or>=D0)return!0;e*=jc[i]||1;let l=Oe.currentTime+a,c=Oe.createBufferSource(),u=Oe.createGain();c.buffer=o,c.playbackRate.value=t,Or++,c.onended=()=>{Or--};let h=s?fE(i):null;if(h){let f=h[1]/t;return u.gain.setValueAtTime(e,l),u.gain.setValueAtTime(e,l+Math.max(0,f-.012)),u.gain.linearRampToValueAtTime(1e-4,l+f),c.connect(u).connect(gi),c.start(l,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${Bo[i]}`),!0}return r?(u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(e,l+.04),u.gain.setValueAtTime(e,l+r-.08),u.gain.linearRampToValueAtTime(1e-4,l+r)):u.gain.value=e,c.connect(u).connect(gi),r?c.start(l,n,r+.02):c.start(l,n),!0}function L0(i){let e=Tp[i];if(!e||!Oe)return;let t=zn&&e.on&&zo[i];if(t&&!e.nodo){let n=Oe.createBufferSource(),r=Oe.createGain(),a=zo[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Oe.currentTime),r.gain.setTargetAtTime(e.vol*.6*(jc[i]||1),Oe.currentTime,.12),n.connect(r).connect(gi),n.start(0,.15),e.nodo={f:n,g:r},xn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(jc[i]||1),Oe.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Oe.currentTime,.08),n.stop(Oe.currentTime+.5)}}function xn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var D0=8,b0={},Or=0;function ME(i,e){let t=performance.now();return t-(b0[i]??-1e9)<e?!1:(b0[i]=t,!0)}function pn(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Oe.createBufferSource(),o=Oe.createBiquadFilter(),l=Oe.createGain();s.buffer=M0,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(o).connect(l).connect(gi),Or++,s.onended=()=>{Or--},s.start(i,Math.random()*.5,n+.02)}function da(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Oe.createOscillator(),s=Oe.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(gi),Or++,a.onended=()=>{Or--},a.start(i),a.stop(i+t+.02)}var Dn=(i,e=90)=>zn&&Oe&&Oe.state!=="closed"&&Or<D0&&ME(i,e),fn={revolver(){if(!Dn("revolver",150)||(xn("revolver"),hr("clic",{gan:.8,tono:.8})))return;let i=Oe.currentTime;pn(i,{f:2600,q:5,dur:.025,gan:.55}),da(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),pn(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!Dn("trinquete",45)||(xn("trinquete"),hr("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Oe.currentTime;pn(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!Dn("interruptor",90)||(xn("interruptor"),hr("interruptor",{gan:.8})))return;let i=Oe.currentTime;pn(i,{f:1800,q:2,dur:.02,gan:.5}),da(i,{f:180,dur:.05,gan:.25}),pn(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!Dn("pinza",120)||(xn("pinza"),hr("clic",{gan:.6,tono:1.15})))return;let i=Oe.currentTime;pn(i,{f:3e3,q:4,dur:.02,gan:.5}),da(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),pn(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!Dn("vidrio",200)||(xn("vidrio"),hr("vidrio",{gan:.6})))return;let i=Oe.currentTime;pn(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])da(i+.003,{f:e,dur:n,gan:t});pn(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!Dn("crujido",500))return;xn("crujido");let i=Oe.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;pn(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}da(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!Dn("pesa",90)||(xn("pesa"),hr("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Oe.currentTime;pn(i,{f:1500,q:4,dur:.018,gan:.45}),da(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!Dn("tope",120))return;xn("tope");let e=Oe.currentTime;pn(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),da(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!Dn("gota",70))return;xn("gota");let e=Oe.currentTime,t=Oe.createOscillator(),n=Oe.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(gi),t.start(e),t.stop(e+.09)},verter(i=.5){if(!Dn("verter",100)||(xn("verter"),hr("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Oe.currentTime,t=Math.min(1,i);pn(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!Dn("hervor",250))return;xn("hervor");let i=Oe.currentTime;for(let e=0;e<3;e++)pn(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(Dn("servir",1200)&&(xn("servir"),!hr("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)pn(Oe.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!Dn("vertido",400))return;xn("vertido");let i=Oe.currentTime;pn(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function SE(){if(!Oe)return;let i=zn&&lE;if(i&&!Uo){let e=Oe.createOscillator(),t=Oe.createOscillator(),n=Oe.createBiquadFilter(),r=Oe.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Oe.currentTime),r.gain.linearRampToValueAtTime(.012,Oe.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(gi),e.start(),t.start(),Uo={o:e,o2:t,g:r},xn("zumbido")}else if(!i&&Uo){let e=Uo,t=Oe.currentTime;Uo=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function _i(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var gs=!1,x0=0;function pa(i){gs=i,clearTimeout(x0),i&&(x0=setTimeout(()=>pa(!1),6e3)),Ep()}function Ep(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=zn&&gs&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function y0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(Nr*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{cE(+n.value/100),pa(!0)}),n.addEventListener("change",()=>{Dn("prueba-volumen",250)&&hr("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(zn&&!gs){a.stopImmediatePropagation(),a.preventDefault(),pa(!0);return}if(zn&&gs){pa(!1);return}setTimeout(()=>pa(zn),0)},!0),addEventListener("pointerdown",a=>{gs&&!e.contains(a.target)&&!i.contains(a.target)&&pa(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&gs&&pa(!1)}),new MutationObserver(Ep).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Ep)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",y0):y0());var EE=new URL("./",new URL("../../sonidos-piezas/sonidos.js",import.meta.url).href),TE=.2,Gn=null,Go=null,I0=new Set,Ap=new Set,wp={},O0={},N0={},wE=i=>i*i*1.1;function AE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,TE/n):1}function RE(){for(let i of Ap)I0.has(i)||(I0.add(i),fetch(new URL(i+".mp3",EE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Gn.decodeAudioData(e,t,n))).then(e=>{wp[i]=e,O0[i]=AE(e),(window.__sonidosPiezas||(window.__sonidosPiezas=[])).push(i)}).catch(()=>{}))}function F0(){if(!Wc())return!1;if(!Gn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Gn=new i;let e=Gn.createBiquadFilter(),t=Gn.createBiquadFilter(),n=Gn.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,Go=Gn.createGain(),e.connect(t).connect(n).connect(Go).connect(Gn.destination),Go.entrada=e}return Gn.state==="suspended"&&Gn.resume?.(),Go.gain.setTargetAtTime(wE(E0()),Gn.currentTime,.03),RE(),!0}function U0(i){for(let t of i)Ap.add(t);let e=()=>{F0()&&removeEventListener("pointerdown",e,!0)};addEventListener("pointerdown",e,!0)}function Ho(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(N0[i]??-1e9)<n||(N0[i]=r,(window.__sonidos||(window.__sonidos=[])).push("pieza:"+i),Ap.add(i),!F0()||!wp[i]))return;let a=Gn.createBufferSource(),s=Gn.createGain();a.buffer=wp[i],a.playbackRate.value=t,s.gain.value=e*(O0[i]||1),a.connect(s).connect(Go.entrada),a.start()}var B0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},CE=new Set(["y","o","no"]),k0="A-Za-z_áéíóúñÁÉÍÓÚÑ",Rp=`\\w${k0.slice(7)}`,PE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Rp}])|(?![${Rp}.]))|([${k0}\\d][${Rp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function LE(i){let e=[],t=PE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(CE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Cp(i){if(typeof i!="string")return null;let e=LE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=o();for(;a("p","o");){t++;let m=o(),v=g;g=b=>v(b)||m(b)}return g}function o(){let g=l();for(;a("p","y");){t++;let m=l(),v=g;g=b=>v(b)&&m(b)}return g}function l(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],v=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(v)m={n:+v[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let b=null;return x=>{let y=x.__t??globalThis.performance.now();return g(x)?(b??(b=y),y-b>=m.n*1e3):(b=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return u()}function u(){let g=f(),m=r();if(a("id","entre")){t++;let v=f();if(!a("p","y"))throw 0;t++;let b=f();return x=>{let y=g(x);return y>=v(x)-1e-9&&y<=b(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let v=f(),b=m.op,x=h();if(x&&(b==="=="||b==="!="))return b==="=="?M=>Math.abs(g(M)-v(M))<=x(M)+1e-9:M=>Math.abs(g(M)-v(M))>x(M)+1e-9;if(x)throw 0;let y=(M,S)=>typeof M=="number"&&typeof S=="number"?Math.abs(M-S)<1e-9:M===S;return{"==":M=>y(g(M),v(M)),"!=":M=>!y(g(M),v(M)),"<":M=>g(M)<v(M)-1e-9,">":M=>g(M)>v(M)+1e-9,"<=":M=>g(M)<=v(M)+1e-9,">=":M=>g(M)>=v(M)-1e-9}[b]}return g}function h(){if(a("op","±"))return t++,f();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=f();if(!a("op",")"))throw 0;return t++,g}return null}function f(){let g=d();for(;a("op","+")||a("op","-");){let m=e[t++].op,v=d(),b=g;g=m==="+"?x=>b(x)+v(x):x=>b(x)-v(x)}return g}function d(){let g=p();for(;a("op","*")||a("op","/");){let m=e[t++].op,v=p(),b=g;g=m==="*"?x=>b(x)*v(x):x=>b(x)/v(x)}return g}function p(){if(a("op","-")){t++;let g=p();return m=>-g(m)}return _()}function _(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&B0[g.id]){let v=B0[g.id];t++;let b=[];if(!a("op",")"))for(b.push(s());a("op",",");)t++,b.push(s());if(!a("op",")"))throw 0;return t++,x=>v(...b.map(y=>y(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:v=>m in v?v[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var Pp=["secundaria","prepa","examen"],DE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function G0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return OE(await t.json(),e)}function z0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var IE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function NE(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return Pp.includes(i)?i:"secundaria"}function OE(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=NE()}={}){let a=DE.filter(S=>!(S in i)),s=[],o=Pp.indexOf(r),l=S=>Pp.indexOf(S.nivel||"secundaria")<=o,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),u=(i.derivadas||[]).map(S=>{let P=t[S.id]||Cp(S.formula);return!P&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,P]});function h(S){let P={...S};for(let[I,R]of u)R&&(P[I]=R(P));return P}let f=(S,P,I,R)=>{if(I)return I;let V=Cp(P);if(!V)return s.push(`${R} ${S}: ${P}`),null;let O=B=>!!V(h(B));return O.durante=V.durante,O},d=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),p=(S,P,I)=>{let R=S.id||`${I}${P+1}`,V=f(R,S.se_cumple,e[R],"paso"),O=(S.textos||[]).map((X,k)=>({f:f(`${R}.textos${k+1}`,X.si,null,"texto"),texto:X.texto})).filter(X=>X.f),B=S.pide_respuesta,j=typeof B=="object"&&B?B:{},Y=B?{variable:j.variable||"respuesta",unidad:j.unidad??IE(S.se_cumple),etiqueta:j.etiqueta||S.titulo||z0(S.texto),opciones:j.opciones||S.opciones||null,boton:j.boton||null}:null;return{id:R,titulo:S.titulo||z0(S.texto),corto:S.corto,apunta:S.apunta||null,texto:O.length?X=>O.find(k=>k.f(X))?.texto??S.texto:S.texto,control:S.control||(S.apunta?d[S.apunta]||S.apunta:null),hecho:V||(()=>!1),manual:!V,cadaCuadro:!!V?.durante,pide:Y}},_=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:f(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(l).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((P,I)=>{let R=typeof P=="string",V=R?P:P.texto,O=!R&&P.se_cumple?f(`${S.id}.${I+1}`,P.se_cumple,null,"reto"):null;return{...R?{}:P,texto:V,f:O,manual:!O}})})),m=(i.guia||[]).map((S,P)=>p(S,P,"paso")),v={antes:(i.cuidado?.antes||[]).map((S,P)=>p(S,P,"antes")),despues:(i.cuidado?.despues||[]).map((S,P)=>p(S,P,"despues")),seguridad:i.cuidado?.seguridad||[]},b=Object.fromEntries([...v.antes,...m,...v.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])b[S]||a.push(`orden_guiame: ${S}`);let{nota:y,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(P=>[P,S.nodo]))),controles:i.controles||[],controlDe:d,pasos:m,cuidado:v,guiame:x?x.filter(S=>b[S]).map(S=>b[S]):m,arranqueGuia:M,errores:_,resumenErrores:_.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(l).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Yn=i=>document.getElementById(i),Dp=()=>innerWidth<600,Fr=i=>!!i&&!i.hidden&&i.getClientRects().length>0,Vo={guia:0,conocer:0,avisos:0},qc=()=>{let i=Yn("pasos");return Fr(i)&&!i.classList.contains("minimizada")},Xc=()=>Fr(Yn("conocer-banda"))||Yn("b-conocer")?.getAttribute("aria-pressed")==="true";function H0(){let i=Yn("pasos");!Dp()||!qc()||!Yn("pasos-pastilla")||(i.classList.add("minimizada"),Vo.guia++)}function FE(){if(!Dp()||!Xc())return;let i=Yn("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),Vo.conocer++):Fr(Yn("ficha"))&&(Yn("ficha").hidden=!0,Vo.conocer++)}var UE="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function Lp(i){if(!Dp()||!Fr(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(UE)].filter(o=>!i.contains(o)&&!o.closest(".aviso")&&Fr(o)&&!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0&&o.right>n.left&&o.left<n.right),a=o=>r.some(l=>l.bottom>o-4&&l.top<o+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let o=8;o<=t.height;o+=8)for(let l of[n.top+o,n.top-o])if(!(l<t.top+4||l>s||a(l))){i.style.top=`${Math.round(l-t.top)}px`,Vo.avisos++;return}}var V0=!1;function BE(){if(V0||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;V0=!0,window.__paneles=Vo,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=Yn("pasos"),t=Yn("conocer-banda"),n=Yn("ficha"),r={guia:qc(),conocer:Xc(),ficha:Fr(n)},a=()=>{let l={guia:qc(),conocer:Xc(),ficha:Fr(n)};l.guia&&!r.guia?FE():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&H0(),r={guia:qc(),conocer:Xc(),ficha:Fr(n)}},s=new MutationObserver(a);for(let l of[e,t,n,Yn("b-conocer")])l&&s.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let o=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>Lp(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),Lp(l))};document.querySelectorAll(".aviso").forEach(o),new MutationObserver(l=>{for(let c of l)for(let u of c.addedNodes)u.nodeType===1&&(u.matches?.(".aviso")&&o(u),u.querySelectorAll?.(".aviso").forEach(o))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(Lp)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}BE();var kE=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function j0(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},o=p=>t.includes(p.id),l=[...i].sort((p,_)=>o(_)-o(p)||p.x-_.x||p.y-_.y),c=p=>[p.y+n,p.y-n-p.h,p.y+n+p.h+2,p.y-n-2*p.h-2].map(_=>({x:p.x-p.w/2,y:_})),u=p=>(a||c)(p).map((_,g)=>{let m=Math.min(Math.max(_.x,s.x0),Math.max(s.x0,s.x1-p.w));return{x:m,y:_.y,lugar:g,x0:m,y0:_.y,x1:m+p.w,y1:_.y+p.h}}),h=[],f={},d=!1;for(let p of l){let _=u(p),g=_.filter(v=>v.y0>=s.y0&&v.y1<=s.y1),m=(g.length?g:_).find(v=>h.every(b=>!kE(v,b,r)));if(m)h.push(m),f[p.id]={x:m.x,y:m.y,lugar:m.lugar};else if(o(p)){let v=g[0]||_[0];h.push(v),f[p.id]={x:v.x,y:v.y,lugar:v.lugar},d=!0}else f[p.id]=null,d=!0}if(d)for(let p of i)o(p)||(f[p.id]=null);return f}var W0=!1;function zE({cada:i=120}={}){if(W0||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;W0=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let o=document.getElementById("rotulos");if(!o||o.hidden||!o.getClientRects().length)return;let l=o.getBoundingClientRect(),c=[],u=new Map,h=0;for(let p of o.querySelectorAll(".rotulo")){if(p.hidden||p.style.display==="none"){p.classList.remove("kit-encimado");continue}let _=p.getBoundingClientRect();if(!_.width||!_.height)continue;let g=p.__kx||0,m=p.__ky||0,v="r"+h++;c.push({id:v,x:_.left-g+_.width/2,y:_.top-m,w:_.width,h:_.height}),u.set(v,p)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let f=[];for(let p of c)u.get(p.id).matches(".elegida, .del-paso, [data-elegida]")&&f.push(p.id);if(t&&s-t.t<4e3){let p=null,_=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<_&&(_=m,p=g.id)}p&&!f.includes(p)&&f.push(p)}let d=j0(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:f,margen:2,lugares:p=>[0,1,2,3].map(_=>({x:p.x-p.w/2,y:p.y+_*(p.h+3)}))});for(let p of c){let _=u.get(p.id),g=d[p.id];if(_.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(p.x-p.w/2)),v=Math.round(g.y-p.y);(m||v)&&r.corridos++,(m!==(_.__kx||0)||v!==(_.__ky||0))&&(_.__kx=m,_.__ky=v,_.style.translate=m||v?`${m}px ${v}px`:"")}}requestAnimationFrame(a)}zE();var ki=i=>document.getElementById(i),q0=(i,e,t)=>Math.min(t,Math.max(e,i));function X0(i){ki("ficha-titulo").textContent=i[0],ki("ficha-sirve").textContent=i[1],ki("ficha-uso").textContent=i[2],ki("ficha-error").textContent=i[3],ki("ficha").hidden=!1}function K0({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=Fo(),f=new Tr({color:h.uniforms.uColor.value}),d=null,p={nombre:null,t:0,i:0,f:.4};function _(x){if(d?.nombre===x)return;g();let y=i[x];if(!y)return;let M=[];y.traverse(R=>{R.isMesh&&R.material.userData?.tipo&&e(R)===x&&M.push(R)});let S=[],P=new Map;for(let R of M){if(R.material.userData.tipo==="vidrio"){let V=new Qr(new ja(R.geometry,30),f);V.renderOrder=3,R.add(V),S.push(V)}else{let V=ms(R,u,h);V.renderOrder=3,S.push(V)}if(R.material.isShaderMaterial){if(!P.has(R.material)){let V=R.material.clone();V.uniforms.uSol=Ir,V.uniforms.uAtenuar={value:0},P.set(R.material,V)}R.userData.materialOriginal=R.material,R.material=P.get(R.material)}}let I=[];y.traverse(R=>{R.userData?.cvJunta&&R.material.uniforms?.uElegida&&e(R)===x&&(R.material.uniforms.uElegida.value=1,I.push(R))}),d={nombre:x,base:M,extras:S,juntas:I},ki("etiqueta").textContent=o(x),c()}function g(){if(d){for(let x of d.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of d.juntas)x.material.uniforms.uElegida.value=0;for(let x of d.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);d=null,ki("etiqueta").hidden=!0,ki("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,y){let M=1/0,S=1/0,P=-1/0,I=-1/0;for(let R=0;R<8;R++){let V=new T(R&1?x.max.x:x.min.x,R&2?x.max.y:x.min.y,R&4?x.max.z:x.min.z).project(n),O=(V.x+1)/2*y.width,B=(1-V.y)/2*y.height;M=Math.min(M,O),P=Math.max(P,O),S=Math.min(S,B),I=Math.max(I,B)}return{x0:M,y0:S,x1:P,y1:I}}function v(){let x=new vt;for(let y of d.base)x.expandByObject(y);return x}function b(){let x=ki("etiqueta"),y=ki("etiqueta-linea");if(!d||!l()){x.hidden=!0,y.toggleAttribute("hidden",!0);return}let M=v(),S=M.getCenter(new T).project(n),{r:P,arriba:I,abajo:R}=s(),V=a.getBoundingClientRect(),O=(S.x+1)/2*P.width,B=(1-S.y)/2*P.height;if(S.z>1||O<0||O>P.width||B<0||B>P.height){x.hidden=!0,y.toggleAttribute("hidden",!0);return}x.hidden=!1,y.toggleAttribute("hidden",!1);let j=x.offsetWidth,Y=x.offsetHeight,X=8,k=26,q=m(M,P),ae=(Ie,ie)=>Ie+p.f*(ie-Ie),le=[{lx:q.x1+k+j/2,ly:B,aire:P.width-X-(q.x1+k+j),dx:ae(O,q.x1),dy:B},{lx:q.x0-k-j/2,ly:B,aire:q.x0-k-j-X,dx:ae(O,q.x0),dy:B},{lx:O,ly:q.y0-k-Y/2,aire:q.y0-k-Y-I,dx:O,dy:ae(B,q.y0)},{lx:O,ly:q.y1+k+Y/2,aire:R-(q.y1+k+Y),dx:O,dy:ae(B,q.y1)}],be=Ie=>[q0(Ie.lx,j/2+X,P.width-j/2-X),q0(Ie.ly,I+Y/2,Math.max(I+Y/2,R-Y/2))],J=performance.now();if(p.nombre!==d.nombre||J-p.t>250){let Ie=C=>{let[U,z]=be(C);return[-.4,0,.4].every(L=>!t({clientX:P.left+U+L*j,clientY:P.top+z}))},ie=(C,U)=>U.aire>C.aire?U:C,oe=le.map((C,U)=>({q:C,i:U})).filter(C=>C.q.aire>=0),D=oe.filter(C=>Ie(C.q)),Z=C=>C.find(U=>U.i<2)||(C.length?C.reduce((U,z)=>ie(U.q,z.q)===z.q?z:U):null),w=Z(D)||Z(oe);p.i=w?w.i:le.indexOf(ie(ie(le[0],le[1]),ie(le[2],le[3])));let E=le[p.i],N=p.i===0?q.x1:p.i===1?q.x0:O,W=p.i<2?B:p.i===2?q.y0:q.y1;p.f=[.4,.6,.2,0,.8].find(C=>t({clientX:P.left+O+C*(N-O),clientY:P.top+B+C*(W-B)})===d.nombre)??.4,p.nombre=d.nombre,p.t=J,le[p.i]={...E,dx:O+p.f*(N-O),dy:B+p.f*(W-B)}}let ce=le[p.i],[he,de]=be(ce);x.dataset.lado=String(le.indexOf(ce));let xe=P.left-V.left,fe=P.top-V.top;x.style.left=`${xe+he}px`,x.style.top=`${fe+de}px`;let Ee=y.querySelector("line"),Le=y.querySelector("circle");Ee.setAttribute("x1",he),Ee.setAttribute("y1",de),Ee.setAttribute("x2",ce.dx),Ee.setAttribute("y2",ce.dy),Le.setAttribute("cx",ce.dx),Le.setAttribute("cy",ce.dy)}return{seleccionar:_,quitar:g,colocar:b,caja:v,rectPantalla:m,material:h,actual:()=>d}}function GE(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function Kc(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let f=e(h);return typeof f=="string"?r(f):f!==!1&&(r(""),t.reset()),f};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let f of i.opciones){let d=document.createElement("button");d.type="button",d.className="boton",d.textContent=String(f),d.dataset.valor=String(f),d.addEventListener("click",()=>a(f)),h.append(d)}return t.append(h,n),t.addEventListener("submit",f=>f.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=i.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(o,l,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(s,u,n),t.addEventListener("submit",h=>{h.preventDefault();let f=GE(l.value);if(!Number.isFinite(f)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(f)}),t}var Ur=i=>document.getElementById(i),Y0=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function J0({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(d){l.activa=d,l.paso=0,l.marcados=0,l.usado={};let p=Ur("paso-acciones");p&&(p.dataset.paso=""),d&&o&&o({...s||{}})}function u(d){if(!l.activa)return;for(;l.paso<i.length&&i[l.paso].hecho(d);)l.paso++;let p=Math.min(l.paso+1,i.length),_=l.paso>=i.length;Ur("paso-num").textContent=_?"¡Listo!":`Paso ${p} de ${i.length}`,_&&n?.(),Ur("paso-texto").textContent=_?t:Y0(i[l.paso],d);let g=_?null:i[l.paso],m=g?.acciones,v=Ur("paso-acciones");if(v.dataset.paso!==String(_?-1:l.paso)){v.dataset.paso=String(_?-1:l.paso);let b=(m||[]).map(([x,y])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=x,M.addEventListener("click",y),M});g?.pide&&a&&b.push(Kc(g.pide,x=>a(g.pide.variable,x,g))),v.replaceChildren(...b),v.hidden=!b.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),Ur("pasos-barra-txt").textContent=`${p}/${i.length}`,Ur("pasos-relleno").style.width=`${Math.min(l.paso,i.length)/i.length*100}%`,Ur("pasos-pastilla").textContent=_?"¡Listo!":`Paso ${p} · ${i[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((b,x)=>{b.dataset.estado=x<l.paso?"hecho":x===l.paso?"actual":"",b.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<l.paso?" (hecho)":""}`)})}function h(d){let p=i[l.paso];return p?{paso:p,n:l.paso+1,de:i.length,texto:Y0(p,d),control:typeof p.control=="function"?p.control(d):p.control,sentido:p.sentido?.(d)??0,cadaCuadro:!!p.cadaCuadro}:null}function f(d=Ur("pasos-lista")){d.replaceChildren(...i.map((p,_)=>{let g=document.createElement("li");return g.textContent=p.titulo,g.dataset.corto=p.corto||p.titulo,g.dataset.k=String(_),g}))}return{G:l,reiniciar:c,evaluar:u,actual:h,llenarLista:f,pasos:i}}var Yc=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function $0(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function Z0(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([o,l])=>[l,String(i.errores[o]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":Yc(a)]]}function Q0(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}function e_(i,{sesion:e,alEntrar:t,alSalir:n}={}){let r=i.filter(a=>a.f).map(a=>({e:a,activo:!1}));return{revisar(a){let s=[];for(let o of r){let l=!!o.e.f(a);l&&!o.activo?(o.e.cuenta&&e?.error(o.e.id),s.push(o.e),t?.(o.e,a)):!l&&o.activo&&n?.(o.e,a),o.activo=l}return s},reiniciar(){for(let a of r)a.activo=!1},activos:()=>r.filter(a=>a.activo).map(a=>a.e.id)}}var vi=i=>document.getElementById(i);function Jn(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function t_({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},f={activo:!1,t0:0,reloj:0,i:0},d=t?.length?t:e?[e]:[],p=()=>d[f.i],_=new Proxy({},{get:(B,j)=>p()?.[j]});function g(B=!0,j="preguntas"){vi("prueba").hidden=!B,B&&(j==="preguntas"&&(h.i=0,h.aciertos=0,m()),vi("prueba-cerrar").focus())}function m(){let[B,j,Y,X]=i[h.i],k=vi("prueba-cuerpo"),q=document.createElement("p");q.className="prueba-num",q.textContent=`Pregunta ${h.i+1} de ${i.length}`;let ae=document.createElement("p");ae.className="prueba-pregunta",ae.textContent=B,ae.id="prueba-q";let le=document.createElement("div");le.className="prueba-ops",le.setAttribute("role","group"),le.setAttribute("aria-labelledby","prueba-q");let be=document.createElement("p");be.className="prueba-explica",be.hidden=!0;let J=document.createElement("div");J.className="prueba-botones";let ce=j.map((he,de)=>de);if(c)for(let he=ce.length-1;he>0;he--){let de=Math.floor(Math.random()*(he+1));[ce[he],ce[de]]=[ce[de],ce[he]]}ce.forEach(he=>{let de=j[he],xe=document.createElement("button");xe.type="button",xe.className="prueba-op",xe.textContent=de,xe.dataset.k=String(he),xe.addEventListener("click",()=>{let fe=he===Y;fe&&h.aciertos++,n?.pregunta(fe),le.querySelectorAll("button").forEach(Le=>{Le.disabled=!0,+Le.dataset.k===Y&&(Le.dataset.estado="bien")}),fe||(xe.dataset.estado="mal"),be.textContent=(fe?"¡Correcto! ":`No: es «${j[Y]}». `)+X,be.hidden=!1;let Ee=h.i===i.length-1;J.replaceChildren(Jn(Ee?"Ver resultado":"Siguiente",()=>{Ee?v():(h.i++,m())},!0)),J.querySelector("button").focus()}),le.appendChild(xe)}),J.append(Jn("Saltar al reto",b)),h.i===0&&r&&J.append(Jn("Resumen de la sesión",()=>{g(!1),r(!0)})),k.replaceChildren(q,ae,le,be,J)}function v(){n?.examen(h.aciertos,i.length);let B=document.createElement("p");B.className="prueba-resultado",B.textContent=`${h.aciertos} de ${i.length} bien`;let j=document.createElement("p");j.className="prueba-explica",j.textContent=h.aciertos===i.length?a:s;let Y=document.createElement("div");Y.className="prueba-botones",Y.append(Jn("Reto práctico",b,!0),Jn("Repetir preguntas",()=>g(!0))),vi("prueba-cuerpo").replaceChildren(B,j,Y)}function b(){let B=document.createElement("p");B.className="prueba-pregunta",B.textContent=_.titulo;let j=document.createElement("p");j.className="prueba-explica",j.textContent=_.texto;let Y=document.createElement("div");Y.className="prueba-botones",Y.append(Jn(_.boton,R,!0));let X=[B,j,Y];if(d.length>1){let k=document.createElement("p");k.className="prueba-num",k.textContent=`Reto ${f.i+1} de ${d.length}`,X.unshift(k),Y.append(Jn("Otro reto",()=>{I(f.i+1),b()}))}vi("prueba-cuerpo").replaceChildren(...X)}let x=null,y=null,M=document.documentElement;function S(){y?.disconnect(),y=null,x?.remove(),x=null,M.style.removeProperty("--reto-alto")}function P(){S();let B=p(),j=B?.pide;if(!u||!j)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let Y=document.createElement("p");Y.className="paso-texto",Y.textContent=B.datos?.texto||B.texto;let X=document.createElement("div");X.className="kit-reto-respuesta",X.append(Kc({etiqueta:j.etiqueta,unidad:j.unidad,opciones:j.opciones,boton:j.boton||"Listo"},q=>u.alResponder(j.variable,q,B))),x.append(Y,X),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let k=()=>{x&&M.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};k(),typeof ResizeObserver=="function"&&(y=new ResizeObserver(k),y.observe(x))}function I(B){return!f.activo&&d.length&&(f.i=(B%d.length+d.length)%d.length),p()}function R(){g(!1),l&&p().arranque&&l({...p().arranque}),p().empezar?.(p()),Object.assign(f,{activo:!0,t0:performance.now()}),vi("reto-reloj").hidden=!1,clearInterval(f.reloj),f.reloj=setInterval(()=>{let B=_.limite-(performance.now()-f.t0);vi("reto-reloj").textContent=`Reto · ${Yc(Math.max(0,B))}`,vi("reto-reloj").classList.toggle("poco",B<2e4),B<=0&&O(!1,_.fueraDeTiempo,"tiempo")},250),P(),p().alEmpezar?.(p())}function V(B,{final:j=!1}={}){if(!f.activo)return null;let Y=(p().condiciones||[]).find(X=>X.f&&!X.f(B));return Y?j?(O(!1,`Faltó: ${Y.texto.charAt(0).toLowerCase()}${Y.texto.slice(1)}.`,"condicion"),!1):null:(O(!0),!0)}function O(B,j="",Y=B?"logrado":"tiempo"){if(!f.activo)return;let X=performance.now()-f.t0;f.activo=!1,clearInterval(f.reloj),vi("reto-reloj").hidden=!0,S();let k=p();n?.reto({ok:B,ms:Math.round(X),motivo:Y,...k.id?{reto:k.id}:{}});let q=document.createElement("p");q.className="prueba-resultado",q.textContent=B?`¡Lo lograste en ${Yc(X)}!`:"Esta vez no";let ae=document.createElement("p");ae.className="prueba-explica",ae.textContent=B?typeof k.bien=="function"?k.bien(X):k.bien:j;let le=document.createElement("div");le.className="prueba-botones",B&&d.length>1?le.append(Jn("Siguiente reto",()=>{I(f.i+1),b()},!0),Jn("Repetir reto",R)):le.append(Jn("Repetir reto",R,!0)),le.append(Jn("Cerrar",()=>g(!1))),n&&r&&le.append(Jn("Resumen de la sesión",()=>{g(!1),r(!0)})),vi("prueba-cuerpo").replaceChildren(q,ae,le),vi("prueba").hidden=!1,le.querySelector("button").focus(),B&&o(30)}return{abrir:g,mostrarReto:b,empezarReto:R,terminarReto:O,revisar:V,irReto:I,actual:p,retos:d,reto:f,estado:h,campo:()=>x}}function n_(i,e={}){let t=(i.condiciones||[]).map(n=>n.texto.charAt(0).toLowerCase()+n.texto.slice(1)).join("; ");return{id:i.id,titulo:i.titulo||"Reto",texto:t?`${i.texto} Debes cumplir: ${t}.`:i.texto,boton:`Empezar reto (${i.tiempo_s} s)`,limite:i.tiempo_s*1e3,arranque:i.arranque||{},condiciones:i.condiciones||[],pide:i.pide||null,bien:"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo.",datos:i,...e}}var HE=1e6,Ip=1e6,VE=`
varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,jE=`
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
}`;function WE({color:i="8CC4EC",opacidad:e=.55}={}){let t={uColor:{value:new Re("#"+i)},uOpacidad:{value:e},uNivel:{value:Ip},uSol:Ir,uAtenuar:fs},n=r=>{let a=new an({vertexShader:VE,fragmentShader:jE,transparent:!0,depthWrite:!1,side:r?qt:Ii,uniforms:{...t,uFondo:{value:r?1:0}}});return a.userData.tipo="liquido",a.userData.hex=i,a};return{frente:n(!1),fondo:n(!0),uniforms:t}}function i_(i,e){e?.color&&(i.uColor.value.set("#"+e.color),i.uOpacidad.value=Math.min(1,e.opacidad??.55))}function qE(i){let e=i.attributes.position,t=i.index,n=new T,r=t?t.count:e.count,a=new Float32Array(r*3);for(let s=0;s<r;s++)n.fromBufferAttribute(e,t?t.getX(s):s),a[s*3]=n.x,a[s*3+1]=n.y,a[s*3+2]=n.z;return a}function XE(i,e,t,n){let r=0,a=[[0,0,0],[0,0,0],[0,0,0]],s=[];for(let o=0;o<i.length;o+=9){for(let l=0;l<3;l++)a[l][0]=i[o+l*3]-t,a[l][1]=i[o+l*3+1]-e,a[l][2]=i[o+l*3+2]-n;if(!(a[0][1]>=0&&a[1][1]>=0&&a[2][1]>=0)){s.length=0;for(let l=0;l<3;l++){let c=a[l],u=a[(l+1)%3];if(c[1]<=0&&s.push(c),c[1]<=0!=u[1]<=0){let h=c[1]/(c[1]-u[1]);s.push([c[0]+(u[0]-c[0])*h,0,c[2]+(u[2]-c[2])*h])}}for(let l=1;l+1<s.length;l++){let c=s[0],u=s[l],h=s[l+1];r+=c[0]*(u[1]*h[2]-u[2]*h[1])-c[1]*(u[0]*h[2]-u[2]*h[0])+c[2]*(u[0]*h[1]-u[1]*h[0])}}}return r/6}function Np(i,{contenido:e=null,tabla:t=null,raiz:n=null}={}){let r=i.isMesh?i:null;if(r||i.traverse(y=>{!r&&y.isMesh&&(r=y)}),!r)throw new Error(`${i.name}: no tiene malla`);r.updateWorldMatrix(!0,!1);let a=WE();r.material=a.frente,r.renderOrder=-1;let s=new ct(r.geometry,a.fondo);s.renderOrder=-2,s.raycast=()=>{},r.add(s);let o=qE(r.geometry),l=new Float32Array(o.length),c=-1/0;for(let y=1;y<o.length;y+=3)c=Math.max(c,o[y]);let u=[];for(let y=0;y<o.length;y+=3)o[y+1]>c-2e-4&&u.push(new T(o[y],o[y+1],o[y+2]));let h=new Ne().set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),f=1,d={nodo:i,malla:r,contenido:e,tabla:t,uniforms:a.uniforms,nivel:Ip,total:0,cap:0,pico:new T,centro:new T,eje:new T(0,1,0),radio:0,calibracion:1,bocaY:0,inclinacion:0,_v:-1,get volumen(){return e?e.volumen:d._manual??0},set volumen(y){if(e)throw new Error("con contenido, el volumen cambia con agregar/sacar");d._manual=y},actualizar(y=!1){r.updateWorldMatrix(!0,!1);let M=r.matrixWorld,S=y||!M.equals(h);S&&(h.copy(M),v());let P=d.volumen;return(S||Math.abs(P-d._v)>1e-6)&&(d._v=P,d.nivel=x(P),a.uniforms.uNivel.value=d.nivel),r.visible=P>.005,e?.apariencia&&i_(a.uniforms,e.apariencia()),d},capacidad:()=>d.cap,exceso:()=>Math.max(0,d.volumen-d.cap),alturaDe:y=>x(y),pintar:y=>i_(a.uniforms,y)},p=0,_=0,g=0,m=0;function v(){let y=r.matrixWorld.elements;p=1/0,_=-1/0,g=0,m=0;for(let I=0;I<o.length;I+=3){let R=o[I],V=o[I+1],O=o[I+2],B=y[0]*R+y[4]*V+y[8]*O+y[12],j=y[1]*R+y[5]*V+y[9]*O+y[13],Y=y[2]*R+y[6]*V+y[10]*O+y[14];l[I]=B,l[I+1]=j,l[I+2]=Y,g+=B,m+=Y,j<p&&(p=j),j>_&&(_=j)}g/=o.length/3,m/=o.length/3,d.total=b(_+1),d.centro.set(0,0,0);let M=1/0,S=new T;for(let I of u)S.copy(I).applyMatrix4(r.matrixWorld),d.centro.add(S),S.y<M&&(M=S.y,d.pico.copy(S));d.centro.divideScalar(u.length||1),d.radio=0;for(let I of u)S.copy(I).applyMatrix4(r.matrixWorld),d.radio=Math.max(d.radio,Math.hypot(S.x-d.centro.x,S.z-d.centro.z));d.bocaY=d.centro.y,d.fondoY=p;let P=new T(0,1,0).applyMatrix3(new ke().setFromMatrix4(r.matrixWorld)).normalize();d.inclinacion=Math.acos(Math.min(1,Math.max(-1,P.y))),d.cap=Math.min(d.total,b(M)),d.eje.set(0,1,0).applyMatrix3(new ke().setFromMatrix4(r.matrixWorld)).normalize()}function b(y){return Math.abs(XE(l,y,g,m))*HE*f}function x(y){if(!(y>0))return-Ip;if(y>=d.total)return _+1e-4;let M=p,S=_;for(let P=0;P<32;P++){let I=(M+S)/2;b(I)<y?M=I:S=I}return(M+S)/2}if(d.actualizar(!0),t?.length>1&&d.inclinacion<.02){if(!n){let I=i.name.replace(/_liquido$/,"");for(let R=i.parent;R&&!n;R=R.parent)R.name===I&&(n=R)}n||(n=i.parent);let[y,M]=t[Math.round((t.length-1)*.6)],S=n.localToWorld(new T(0,M,0)).y,P=b(S);P>0&&y>0&&(f=y/P,d.calibracion=f,d.actualizar(!0))}return d}var KE=`
varying vec3 vN; varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,YE=`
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
}`;function Op(i="E6BE4A"){let e=new an({vertexShader:KE,fragmentShader:YE,side:Xt,uniforms:{uSeco:{value:new Re("#"+i)},uMojado:{value:new Re("#"+i)},uCentro:{value:new T},uRadio:{value:0},uSol:Ir,uAtenuar:fs}});return e.userData.tipo="mancha",e.userData.hex=i,e.userData.anim=null,e}function _s(i,e,t,{radio:n=.012,dur:r=1.5}={}){let a=i.uniforms;a.uMojado.value.set("#"+t),a.uCentro.value.copy(e),a.uRadio.value=0,i.userData.anim={t:0,dur:r,radio:n}}function Fp(i,e){let t=i.userData.anim;if(!t)return!1;t.t+=e;let n=Math.min(1,t.t/t.dur);return i.uniforms.uRadio.value=t.radio*(1-(1-n)**2),n>=1&&(i.userData.anim=null),!0}function jo(i){i.uniforms.uRadio.value=0,i.userData.anim=null}var JE=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,$E=i=>i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055,ZE=i=>{let e=parseInt(String(i).replace("#",""),16);return[e>>16&255,e>>8&255,e&255].map(t=>JE(t/255))},QE=i=>i.map(e=>Math.round(Math.min(1,Math.max(0,$E(e)))*255).toString(16).padStart(2,"0")).join("").toUpperCase();function r_(i){let e=0,t=[0,0,0];for(let[n,r]of i){if(!(r>0)||!n)continue;let a=ZE(n);for(let s=0;s<3;s++)t[s]+=a[s]*r;e+=r}return e?QE(t.map(n=>n/e)):null}function Up(i,e){let t=Object.keys(e?.colores||{}).map(Number).sort((r,a)=>r-a);if(!t.length||i==null)return e?.papel_seco||null;let n=t.reduce((r,a)=>Math.abs(a-i)<Math.abs(r-i)?a:r,t[0]);return e.colores[String(n)]}function a_(i){let e=Array.isArray(i)?i:i?.sustancias||[];return Object.fromEntries(e.map(t=>[t.id,t]))}var s_=44668359215096343e-23,eT=10**-10.33,o_=.033,tT=1.2;function l_(i,e,t){let n=10**-i,r=1e-14/n;return t?e*n/(r-n)-n:n*(n-r)/(e-n+r)}var nT=(i,e)=>i/(i+e);function Bp(i){let e=i*i,t=s_*i,n=s_*eT,r=e+t+n;return[e/r,t/r,n/r]}function c_(i){let e={};for(let[r,a]of Object.entries(i)){let s=a.acido_neto_mol_L;r==="bicarbonato"?e[r]={tipo:"bicarbonato",C:-s}:s>0?e[r]={tipo:"acido",C:s,Ka:l_(a.ph,s,!1)}:s<0?e[r]={tipo:"sal",C:-s,Ka:l_(a.ph,-s,!0)}:e[r]={tipo:"nada",C:0}}function t(r,a,s,o){if(!(o>0))return null;let l=h=>{let f=10**h,[,d,p]=Bp(f),_=1e-14/f+s/o*(d+2*p);for(let[g,m]of r)_+=g/o*nT(m,f);return f+a/o-_},c=-14.5,u=.5;for(let h=0;h<60;h++){let f=(c+u)/2;l(f)>0?u=f:c=f}return 10**((c+u)/2)}function n(r={}){let a={mL:{},co2:0,burbujas:0,get volumen(){let s=0;for(let o in this.mL)s+=this.mL[o];return s},agregar(s,o){return o>0&&e[s]&&(this.mL[s]=(this.mL[s]||0)+o),this},sumar(s,o){let l=s.volumen;if(!(l>0)||!(o>0))return this;let c=Math.min(1,o/l);for(let u in s.mL)this.mL[u]=(this.mL[u]||0)+s.mL[u]*c;return this.co2+=s.co2*c,this},vaciar(){return this.mL={},this.co2=0,this.burbujas=0,this},sacar(s){let o=this.volumen,l=n();if(!(o>0)||!(s>0))return l;let c=Math.min(1,s/o);for(let h in this.mL){let f=this.mL[h]*c;l.mL[h]=f,this.mL[h]-=f,this.mL[h]<1e-9&&delete this.mL[h]}let u=this.co2*c;return l.co2=u,this.co2-=u,l},composicion(){let s=[],o=0,l=-this.co2;for(let[c,u]of Object.entries(this.mL)){let h=e[c],f=h.C*u/1e3;h.tipo==="acido"?s.push([f,h.Ka]):h.tipo==="sal"?(s.push([f,h.Ka]),o+=f):h.tipo==="bicarbonato"&&(o+=f,l+=f)}return{debiles:s,na:o,carb:Math.max(0,l),V:this.volumen/1e3}},h(){let s=this.composicion();return t(s.debiles,s.na,s.carb,s.V)},ph(){let s=this.h();return s?-Math.log10(s):null},paso(s){let o=this.composicion();if(!(o.V>0)||!(o.carb>0))return this.burbujas=0,0;let l=t(o.debiles,o.na,o.carb,o.V),c=o.carb/o.V*Bp(l)[0],h=Math.max(0,c-o_)*o.V*(1-Math.exp(-s/tT));return this.co2+=h,this.burbujas=s>0?h/s:0,this.burbujas},efervescente(){let s=this.composicion();if(!(s.V>0)||!(s.carb>0))return!1;let o=t(s.debiles,s.na,s.carb,s.V);return s.carb/s.V*Bp(o)[0]>o_*1.02},principal(){let s=null;for(let o in this.mL)(!s||this.mL[o]>this.mL[s])&&(s=o);return s},mezclada(){return Object.values(this.mL).filter(s=>s>1e-9).length>1},clonar(){let s=n();return s.mL={...this.mL},s.co2=this.co2,s}};for(let[s,o]of Object.entries(r))a.agregar(s,o);return a}return{mezcla:n,especies:e}}var kp=i=>i==null?null:Math.min(14,Math.max(1,Math.round(i)));var f_={1:"rojo",2:"rojo",3:"rojo anaranjado",4:"naranja",5:"amarillo anaranjado",6:"amarillo",7:"verde",8:"verde azulado",9:"azul",10:"azul",11:"azul violeta",12:"violeta",13:"violeta",14:"morado"},u_="#1d2433",zp="#5b6576",iT="#f6f3ea",Wo="#e2554f",m_="#3f51b5",h_=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,rT=i=>i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055;function bi(i,e,t){let n=parseInt(i,16),r=parseInt(e,16),a=[n>>16&255,n>>8&255,n&255],s=[r>>16&255,r>>8&255,r&255];return a.map((o,l)=>Math.round(rT(h_(o/255)*(1-t)+h_(s[l]/255)*t)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}function aT(i,e){let t=Math.round(i*.045),n=i-2*t,r=n/7,a=Math.min(r*.62,e*.13),s=Math.max(13,r*.3),o=Math.min(a*1.55,e*.19),l=t+s*1.6,c=l+a+o+s*1.5,u=[l,c],h=[];for(let d=1;d<=14;d++){let p=d<=7?0:1,_=(d-1)%7,g=t+_*r;h.push({n:d,x0:g+r*.06,x1:g+r*.94,y0:u[p],y1:u[p]+a,cx:g+r/2,rielY:u[p]+a})}let f=c+a+o+s*.4;return{m:t,fw:r,fh:a,num:s,riel:o,filas:u,campos:h,espera:{cx:i/2,y:f},alto:e}}function Gp(i,e){let t=i.fw*.5;if(e>=1&&e<=14){let n=i.campos[e-1];return{x:n.cx-t/2,y:n.rielY+i.fh*.08,ancho:t}}return{x:i.espera.cx-t/2,y:i.espera.y,ancho:t}}function g_(i,e,t,n){let r=aT(e,t);i.clearRect(0,0,e,t),i.fillStyle=iT,Hp(i,r.m*.4,r.m*.4,e-r.m*.8,r.filas[1]+r.fh+r.riel+r.num*.6-r.m*.4,14),i.fill(),i.strokeStyle="rgba(29,36,51,.18)",i.lineWidth=1.5,i.stroke(),i.textAlign="center",i.textBaseline="alphabetic";for(let c of r.campos)i.fillStyle="#"+n.colores[String(c.n)],Hp(i,c.x0,c.y0,c.x1-c.x0,c.y1-c.y0,4),i.fill(),i.fillStyle=u_,i.font=`700 ${Math.round(r.num)}px system-ui, sans-serif`,i.fillText(String(c.n),c.cx,c.y0-r.num*.35);let a=(c,u,h,f,d)=>{let p=r.campos[c-1],_=r.campos[u-1],g=r.filas[f]+r.fh+r.riel-r.num*.25;i.strokeStyle=d?Wo:"rgba(29,36,51,.35)",i.lineWidth=d?3:1.2,i.beginPath(),i.moveTo(p.x0+2,g-r.num*.9),i.lineTo(p.x0+2,g-r.num*.6),i.lineTo(_.x1-2,g-r.num*.6),i.lineTo(_.x1-2,g-r.num*.9),i.stroke(),i.fillStyle=d?Wo:zp,i.font=`${d?800:600} ${Math.round(r.num*.82)}px system-ui, sans-serif`,i.fillText(h,(p.x0+_.x1)/2,g+r.num*.25)};if(a(1,6,"ácido (menos de 7)",0,n.escala),a(7,7,"neutro",0,n.escala),a(8,14,"básico (más de 7)",1,n.escala),n.pos>=1&&!n.arrastre){let c=r.campos[n.pos-1];i.strokeStyle=u_,i.lineWidth=3,Hp(i,c.x0-3,c.y0-3,c.x1-c.x0+6,c.y1-c.y0+6,6),i.stroke()}if(n.fantasma>=1){let c=Gp(r,n.fantasma);if(i.save(),i.globalAlpha=.9,d_(i,c.x,c.y,c.ancho,r.fh*1.25,n.tira,n.papel,!0),i.restore(),p_(i,"Aquí va",c.x+c.ancho/2,c.y+r.fh*1.25+r.num*.9,r.num*.8,m_),n.pos>=1&&!n.arrastre){let u=Gp(r,n.pos);p_(i,"Elegiste",u.x+u.ancho/2,u.y+r.fh*1.25+r.num*.9,r.num*.8,Wo)}}let s=Gp(r,n.pos);n.arrastre&&(s={...s,x:n.arrastre.x-s.ancho/2,y:n.arrastre.y-r.fh*.3});let o=n.pos>=1&&!n.arrastre?r.fh*1.25:r.fh*1.9;if(d_(i,s.x,s.y,s.ancho,o,n.tira,n.papel,!1),n.pos===0&&!n.arrastre&&(i.fillStyle=zp,i.font=`600 ${Math.round(r.num*.85)}px system-ui, sans-serif`,i.textAlign="left",i.fillText("Tu tira: arrástrala",s.x+s.ancho+r.num*.6,s.y+r.num*.9),i.fillText("junto a su color",s.x+s.ancho+r.num*.6,s.y+r.num*2),i.textAlign="center"),n.guia&&!n.arrastre){let c=.5+.5*Math.sin((n.t||0)/220),u=s.x+s.ancho/2,h=s.y-r.num*(.4+.35*c);i.fillStyle=Wo,i.beginPath(),i.moveTo(u,h),i.lineTo(u-r.num*.6,h-r.num*.9),i.lineTo(u+r.num*.6,h-r.num*.9),i.closePath(),i.fill()}if(n.segundos!=null&&!n.tira.seca){let c=n.segundos>30;i.textAlign="right",i.fillStyle=c?Wo:zp,i.font=`${c?800:600} ${Math.round(r.num*.85)}px system-ui, sans-serif`,i.textBaseline="bottom",i.fillText(c?"Más de 30 s: ya se corrió":`Mojada hace ${Math.floor(n.segundos)} s`,e-r.m,t-r.m*.5),i.textBaseline="alphabetic",i.textAlign="center"}let l={x0:s.x-r.fw*.25,x1:s.x+s.ancho+r.fw*.25,y0:s.y-r.fh*.3,y1:s.y+o+r.fh*.2};return{...r,tira:l}}function d_(i,e,t,n,r,a,s,o){let l=Math.min(r*.45,n*1.3);i.fillStyle="#"+(a.deslavado?bi(s,"F4F1E6",.35):s),i.fillRect(e,t,n,r);let c=a.hex||s;if(a.deslavado&&(c=bi(c,"F4F1E6",Math.min(.55,a.deslavado))),a.hex2?(i.fillStyle="#"+c,i.fillRect(e,t,n/2,l),i.fillStyle="#"+a.hex2,i.fillRect(e+n/2,t,n/2,l),i.fillStyle="#"+bi(c,a.hex2,.5),i.fillRect(e+n*.3,t,n*.4,l)):(i.fillStyle="#"+c,i.fillRect(e,t,n,l)),a.corrido){let u=i.createLinearGradient(0,t+l,0,t+l+r*.5*Math.min(1,a.corrido));u.addColorStop(0,"#"+c),u.addColorStop(1,"#"+s),i.fillStyle=u,i.fillRect(e,t+l,n,r*.5*Math.min(1,a.corrido))}a.mancha&&(i.fillStyle="#E8852C",i.beginPath(),i.ellipse(e+n*.55,t+l*.55,n*.32,l*.3,.4,0,Math.PI*2),i.fill()),i.lineWidth=o?2:1.4,i.strokeStyle=o?m_:"rgba(29,36,51,.55)",o&&i.setLineDash([5,4]),i.strokeRect(e,t,n,r),i.setLineDash([])}function p_(i,e,t,n,r,a){i.fillStyle=a,i.font=`800 ${Math.round(r)}px system-ui, sans-serif`,i.fillText(e,t,n)}function Hp(i,e,t,n,r,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function __(i,e,t){if(t>i.filas[1]+i.fh+i.riel+i.num*.6)return 0;let n=0,r=1/0;for(let a of i.campos){let s=Math.hypot(e-a.cx,(t-(a.y0+a.y1)/2)*.8);s<r&&(r=s,n=a.n)}return n}var v_=new Set,b_=window.__avisosError||(window.__avisosError=[]),Vp="",dr=null,vs=null,sT=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,oT=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function $n(i,e=""){let t=oT(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),v_.has(n)||(v_.add(n),console.error(`[${Vp||"kit"}] ${e}`,i),sT.test(t))?!1:(b_.push(n),y_(),!0)}function x_(i=""){if(Vp=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&$n(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}$n(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>$n(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>$n("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function y_(){if(!document.body){addEventListener("DOMContentLoaded",y_,{once:!0});return}if(!dr){document.getElementById("aviso-error")?.remove(),dr=document.createElement("div"),dr.id="aviso-error",dr.setAttribute("role","alert"),dr.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",vs=document.createElement("div"),vs.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{dr.hidden=!0}),dr.append(e,vs,t),document.body.append(dr)}vs.textContent="";for(let e of b_.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,vs.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${Vp||"instrumento"} · ${lT()}`,vs.append(i),dr.hidden=!1}function lT(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var S_="codice-lienzo-seguro",cT=4096,uT=()=>{try{return localStorage.getItem(S_)==="1"}catch{return!1}},Wp=new URLSearchParams(location.search).get("seguro");if(Wp==="0")try{localStorage.removeItem(S_)}catch{}var hT={activo:Wp==="1"||Wp!=="0"&&uT(),porVigia:!1};function E_(i,e=hT.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var M_=i=>Math.max(1,Math.min(cT,Math.round(i)));function dT(i,e=i){let t=document.createElement("canvas");return t.width=M_(i),t.height=M_(e),E_(t,!0),t}var jp=null;function pT(i,e=.6){try{if(!i||!i.width||!i.height)return null;jp||(jp=dT(16,16));let t=E_(jp,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,o=255;for(let l=0;l<r.length;l+=4){let c=(r[l]+r[l+1]+r[l+2])/3;a+=c,c>s&&(s=c),c<o&&(o=c)}return{media:a/256,max:s,min:o}}catch{return null}}var fT=(i,e=14)=>!!i&&i.max<=e;function T_({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,o=0,l=!0,c={fallas:0,ultima:null},u=()=>{s=0;let f=!1;try{f=!!t()}catch{return}if(!f||!l)return;let d=e(),p=pT(d);if(c.ultima=p,!fT(p)||(c.fallas=++o,o>2))return;let _="";try{_=n?.()||""}catch{}$n(`${i} quedó en negro${o>1?" también en modo seguro":""}${_?` (${_})`:""}`,o>1?"campo, 2.ª vez":"campo");try{r?.(o)}catch(g){$n(g,"modo seguro")}},h=()=>{clearTimeout(s);try{l=!!t()}catch{l=!1}s=setTimeout(u,a)};return h.ahora=()=>{l=!0,u()},h.estado=c,h.debe=()=>{try{return!!t()}catch{return!1}},h}function w_({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,o=!1,l={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),o||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return l;r=u;try{if(!t())return l;let f=e();if(!f||!f.width||f.getBoundingClientRect().width<2)return l;let d=f.getContext("webgl2")||f.getContext("webgl");if(!d||d.isContextLost())return l;let p=[255,255,255,255],_=[0,0,0,0],g=d.drawingBufferWidth,m=d.drawingBufferHeight,v=new Uint8Array(Math.max(g,m)*4),b=y=>{for(let M=0;M<y*4;M++){let S=M&3;v[M]<p[S]&&(p[S]=v[M]),v[M]>_[S]&&(_[S]=v[M])}};for(let y=0;y<12;y++)d.readPixels(0,Math.floor(m*(y+.5)/12),g,1,d.RGBA,d.UNSIGNED_BYTE,v),b(g),d.readPixels(Math.floor(g*(y+.5)/12),0,1,m,d.RGBA,d.UNSIGNED_BYTE,v),b(m);let x=_.every((y,M)=>y-p[M]<=4);if(a++,l.revisiones=a,l.ultima={plano:x,alfa:_[3]},!x)return s=0,l;if(l.planas++,++s>=2){o=!0;let y="";try{y=n?.()||""}catch{}$n(`${i} quedó vacía${y?` (${y})`:""}`,"3D")}}catch{}return l};return c.estado=l,c}var mT=1.25,gT=160;function A_({holgura:i=1.25,cuadros:e=160}={}){mT=Math.max(1,i),gT=Math.max(8,e|0)}var Jc=["ligera","media","alta"],$c={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},_T=1e3/24,vT=1e3/12,bT=45,xT=250,yT=3e3;function MT(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var ST=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,ET=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function TT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function wT({gl:i,nav:e=globalThis.navigator||{}}={}){let t=MT(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return ST.test(t)?(s="ligera",o=`dibujo por software (${t})`):n&&n<=2?(s="ligera",o=`memoria de ${n} GB`):ET.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:n??null,nucleos:r}}function R_({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=Jc.includes(n)?n:null,a=wT({gl:i?.getContext?.()||TT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return $c[s.nivel]},dpr(p=globalThis.devicePixelRatio||1){return Math.min(p,$c[s.nivel].dpr)},dprCampo(p=globalThis.devicePixelRatio||1){return Math.min(p,$c[s.nivel].dprCampo)},poner:h,bajar:f,cuadro:d,cps:0},o=0,l=[],c=0;function u(p=!1){let _=$c[s.nivel];if(A_({holgura:_.holgura,cuadros:_.cuadros}),!p)try{e?.(_,s)}catch(g){console.warn("calidad:",g)}}function h(p,_=""){return!Jc.includes(p)||p===s.nivel?!1:(s.nivel=p,s.historia.push({nivel:p,razon:_,t:Math.round(performance.now())}),u(),!0)}function f(p="cuadros lentos"){let _=Jc.indexOf(s.nivel);return _>0?h(Jc[_-1],p):!1}function d(p=performance.now()){let _=p-o;if(o=p,!(_>0)||_>xT||(l.push(_),l.length<bT))return;let g=[...l].sort((v,b)=>v-b),m=g[g.length>>1];s.cps=Math.round(1e3/m),l=[],!(s.forzada||p-c<yT)&&(m>vT&&s.nivel!=="ligera"?(c=p,h("ligera",`${s.cps} cuadros por segundo`)):m>_T&&(c=p,f(`${s.cps} cuadros por segundo`)))}return u(!0),globalThis.__calidad=s,s}function C_(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let u=e/Math.max(l,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(l*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(o,0,0,h.width,h.height),s.image=h,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function qp(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);n.visible!==o&&(n.visible=o),o||t++}),t}U0(["gotero","tira"]);x_("ph");var ue=i=>document.getElementById(i),z_=(i,e,t)=>Math.min(t,Math.max(e,i)),fa=i=>i*i*(3-2*i),Xp=new URLSearchParams(location.search).get("captura"),AT=["tiras-ph","gotero"],RT=AT.map(i=>fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})),CT=G0("ph.json"),PT=fetch("sustancias.json").then(i=>i.json()),LT=fetch("tiras-ph.json").then(i=>i.json()),Zt=["vinagre","limon","agua","agua_jabonosa","bicarbonato"],Hi={vinagre:"Vinagre",limon:"Limón",agua:"Agua",agua_jabonosa:"Agua con jabón",bicarbonato:"Bicarbonato",mezcla:"Vaso chico"},$o={vinagre:"el vinagre",limon:"el limón",agua:"el agua",agua_jabonosa:"el agua con jabón",bicarbonato:"el bicarbonato",mezcla:"la mezcla del vaso chico"},DT={vinagre:["VINAGRE"],limon:["JUGO DE","LIMÓN"],agua:["AGUA"],agua_jabonosa:["AGUA CON","JABÓN"],bicarbonato:["AGUA CON","BICARBO-","NATO"]},eu=.05,P_=[-.1,-.05,0,.05,.1],zr=-.06,Qp=20,yi={x:0,z:.035,lado:.09,alto:.006},Pt={x:.108,z:.03,r:.0125,alto:.07},mt={x:-.108,z:.068,r:.0125,alto:.04},Et={x:-.14,z:.12,r:.019,alto:.034},L_={x:.03,z:.125},bs=30,F={modo:"normal",conocer:!1,tabla:{},orden:[],fantasma:0,escala:0,gotas_desde_lectura:0},G_=null,wt=null,Ss={},tu=null,In=null,tt={},gt={m:null,liq:null},Be={muestra:null,hex:null,hex2:null,mancha:!1,tMojada:0,gotas:0};function Es(){let i={};for(let e of Object.keys(wt?.inicial||{}))e in F&&(i[e]=F[e]);return wt?wt.derivar(i):i}var ma=R_({alCambiar:(i,e)=>{Ft.setPixelRatio(e.dpr()),i.contornoMin>0&&Gt.children.length&&qp(Gt,i.contornoMin),Qo(),Ge()}}),Ft=new Fc({antialias:ma.p.antialias,alpha:!0,preserveDrawingBuffer:Xp==="portada"});Ft.setPixelRatio(ma.dpr());Ft.setClearColor(0,0);var Gt=new Ks,bt=new Ut(30,1,.005,10),IT=new T(-.5,.78,.55).normalize(),En,Zo=null,ys=null,yn=null,ou="completa",Ts=!1,xi=!0,Ge=()=>{xi=!0};function H_(i){let e=mi.degToRad(bt.fov),t=2*Math.atan(Math.tan(e/2)*bt.aspect);return i/Math.sin(Math.min(e,t)/2)*(bt.aspect<1?.72:1.04)}function Kp(i){let e=(t,n,r,a)=>{let s=new T(...t);return{p:s.clone().addScaledVector(new T(...n).normalize(),H_(bt.aspect<1&&a||r)),t:s}};return i==="frascos"?e([0,.045,-.055],[0,.42,1],.115,.105):i==="tira"?e([.01,.005,.06],[0,1.25,1],.085,.08):e([0,bt.aspect<1?.012:.02,.03],[0,.95,1],.17,.142)}function V_(i){bt.position.copy(i.p),En&&(En.target.copy(i.t),En.update()),bt.lookAt(i.t)}function j_(i,e){if(!e){V_(i),yn=null;return}yn={t0:performance.now(),dur:e,p0:bt.position.clone(),p1:i.p,q0:En.target.clone(),q1:i.t}}function gr(i,e=!1){Qo(),Ts=!1,ou=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),j_(Kp(i),e?0:850)}function Qo(){let i=ue("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Ft.setSize(e,t,!1),Ft.domElement.style.width=`${e}px`,Ft.domElement.style.height=`${t}px`,bt.aspect=e/t,bt.updateProjectionMatrix(),Ge()}var Gi={},lu=[],ef=[],zi={},pr={},Qn=[],tf=null,rt=null,NT=null,OT=[],ni=null,Gr=null,Ei=.07,_r=.008,Ms=null,Vi=null,Ko=null,nu=[],xs=null,Tn=null,mr=null,fr=null,Hn=null,Si=(i,e,t="toon")=>Mp({name:i,userData:{cv_tipo:t,cv_hex:e}});function Br(i,e,t=6e-4){let n=new ct(i,e);return t&&ms(n,t),n}var Yp=(i,e=28)=>new Xa(i.map(([t,n])=>new ne(t,n)),e),kr=(i,e,t,n)=>{let r=new ct(i,new jt({visible:!1}));return n&&r.position.copy(n),r.userData.nombre=e,t.add(r),ef.push(r),r};var FT=new Set(["tira","envase","envase_tapa","pipeta","carta","vaso_chico","bote","azulejo"]),UT=i=>FT.has(i)||Zt.some(e=>i===`frasco_${e}`||i===`gotero_${e}`);function BT(i){for(;i;){let e=i.userData?.nombre;if(e&&UT(e))return e;i=i.parent}return null}function kT(i){let e=document.createElement("canvas");e.width=256,e.height=200;let t=e.getContext("2d");t.fillStyle="#f6f3ea",t.fillRect(0,0,256,200),t.fillStyle="#1d2433",t.textAlign="center",t.textBaseline="middle";let n=i.length>2?46:54;t.font=`800 ${n}px system-ui, sans-serif`,i.forEach((a,s)=>t.fillText(a,128,100+(s-(i.length-1)/2)*n*1.08,236));let r=new Va(e);return r.colorSpace=Cn,r.anisotropy=4,r}function zT(){let i=new nn;i.name="envase",i.userData.nombre="envase";let e=Br(new Wt(Pt.r,Pt.r,Pt.alto,28),Si("envase_blanco","F1EFE8"));e.position.y=Pt.alto/2,i.add(e);let t=Br(new Wt(Pt.r+3e-4,Pt.r+3e-4,.012,28,1,!0),Si("envase_franja","6DB64A"),0);t.position.y=Pt.alto*.45,i.add(t);let n=new nn;n.userData.nombre="envase_tapa";let r=Br(new Wt(Pt.r+.0012,Pt.r+.0012,.012,28),Si("envase_tapa","E2554F"));return r.position.y=.006,n.add(r),n.position.y=Pt.alto,i.add(n),kr(new Wt(.019,.019,.018,10),"envase_tapa",n,new T(0,.006,0)),kr(new Wt(.02,.02,Pt.alto+.02,10),"envase",i,new T(0,Pt.alto/2,0)),i.position.set(Pt.x,0,Pt.z),{g:i,tapa:n}}function GT(){let i=new nn;i.name="bote",i.userData.nombre="bote";let e=Si("bote","8E9AA8"),t=Br(new Wt(Et.r,Et.r*.85,Et.alto,28,1,!0),e);t.position.y=Et.alto/2,t.material=t.material.clone(),t.material.side=Xt,i.add(t);let n=Br(new ea(Et.r*.85,28),Si("bote_fondo","6F7B89"),0);return n.rotation.x=-Math.PI/2,n.position.y=.001,i.add(n),kr(new Wt(Et.r*1.15,Et.r*1.15,Et.alto,10),"bote",i,new T(0,Et.alto/2,0)),i.position.set(Et.x,0,Et.z),i}function HT(){let i=new nn;i.name="vaso_chico",i.userData.nombre="vaso_chico";let e=new ct(Yp([[0,0],[mt.r,0],[mt.r+4e-4,mt.alto],[mt.r-.0011,mt.alto],[mt.r-.0013,.0016],[0,.0016]],32),Si("vaso_chico_vidrio","D6EAF7","vidrio"));i.add(e);let t=new ct(Yp([[0,.0017],[mt.r-.0014,.0017],[mt.r-.0012,mt.alto-5e-4],[0,mt.alto-5e-4]],32));return t.name="vaso_chico_liquido",i.add(t),kr(new Wt(mt.r*1.4,mt.r*1.4,mt.alto,10),"vaso_chico",i,new T(0,mt.alto/2,0)),i.position.set(mt.x,0,mt.z),{g:i,interior:t}}function VT(){let i=new nn;i.name="pipeta",i.userData.nombre="pipeta";let e=Si("pipeta_plastico","EEF1F3");i.add(Br(Yp([[7e-4,0],[.0011,0],[.0029,.014],[.0029,.112],[.0055,.118],[.0075,.13],[.0072,.145],[.004,.152],[0,.153]]),e));for(let t=1;t<=3;t++){let n=Br(new Wt(.00295,.00295,5e-4,16),Si("pipeta_raya","7D8796"),0);n.position.y=.03+t*.012,i.add(n)}return kr(new Wt(.012,.012,.16,10),"pipeta",i,new T(0,.08,0)),i}function jT([i,e]){i.traverse(c=>{/^tiras_ph/.test(c.name)&&(Gi[c.name]=c)});let t=Gi.tiras_ph_carta;i.position.set(L_.x-t.position.x,0,L_.z-t.position.z),Gt.add(i),i.updateMatrixWorld(!0),rt=Gi.tiras_ph_tira,Gt.attach(rt),rt.userData.nombre="tira",t.userData.nombre="carta",rt.rotation.set(0,0,0),rt.position.set(0,0,0),rt.updateMatrixWorld(!0);let n=new vt().setFromObject(rt),r=new vt().setFromObject(Gi.tiras_ph_zona);Ei=n.max.x-n.min.x,_r=Math.max(.004,r.max.x-r.min.x),ni=Op(In.papel_seco),Gr=Op(In.papel_seco),rt.traverse(c=>{if(!c.isMesh||c.parent?.isMesh&&c.geometry===c.parent.geometry)return;let u=c,h=!1;for(;u;)u===Gi.tiras_ph_zona&&(h=!0),u=u.parent;c.material=h?ni:Gr,h?NT=c:OT.push(c)}),kr(new Bn(Ei+.012,.01,.026),"tira",rt,new T((n.min.x+n.max.x)/2,.004,0)),Zt.forEach((c,u)=>{let h=u===0?e:e.clone(!0),f={};h.traverse(d=>{/^gotero/.test(d.name)&&(f[d.name]=d)}),h.position.set(P_[u],0,zr),h.userData.nombre=`frasco_${c}`,h.userData.id=c,f.gotero_tapa.userData.nombre=`gotero_${c}`,Gt.add(h),tt[c]={m:tu.mezcla({[c]:Qp}),raiz:h,tapa:f.gotero_tapa,bulbo:f.gotero_bulbo,gota:f.gotero_gota,liquido:f.gotero_liquido,x:P_[u],contaminado:!1,tinte:null,tapa0:f.gotero_tapa.position.clone(),punta:-f.gotero_gota.position.y,nodos:f},kr(new Wt(.021,.021,.085,10),`frasco_${c}`,h,new T(0,.0425,0)),kr(new Wt(.011,.011,.05,10),`gotero_${c}`,f.gotero_tapa,new T(0,.012,0))});let a=Br(new Bn(yi.lado,yi.alto,yi.lado),Si("azulejo","FBFBF8"));a.position.set(yi.x,yi.alto/2,yi.z),a.userData.nombre="azulejo",Gt.add(a);let s=new ct(new Bn(.42,.002,.3),Si("mesa_ph","C9CFD8"));s.position.set(0,-.0011,.035),Gt.add(s),{g:Ms,tapa:Vi}=zT(),Gt.add(Ms),Ko=GT(),Gt.add(Ko);let o=HT();xs=o.g,Gt.add(xs),Tn=VT(),Gt.add(Tn),mr=new ct(new na(.0019,12,8),new jt({color:"#6aa7d8"})),mr.visible=!1,mr.raycast=()=>{},Gt.add(mr),Hn=new ct(new ea(.012,24),new jt({color:"#c9b46a",transparent:!0,opacity:.45,depthWrite:!1})),Hn.rotation.x=-Math.PI/2,Hn.visible=!1,Hn.raycast=()=>{},Gt.add(Hn),fr=new $r(new na(8e-4,8,6),new jt({color:"#ffffff",transparent:!0,opacity:.85}),28),fr.count=0,fr.raycast=()=>{},fr.renderOrder=2,xs.add(fr);let l=[];for(let c of[i,rt,...Zt.map(u=>tt[u].raiz),Ms,Ko,xs,Tn])c.traverse(u=>{u.isMesh&&u.material?.visible!==!1&&!l.includes(u)&&l.push(u)});for(let c of l){if(c.parent?.isMesh&&c.geometry===c.parent.geometry||c===fr)continue;!c.material.isShaderMaterial&&!c.material.userData?.tipo&&(c.material=Mp(c.material));let u=c.material.userData?.tipo;u==="liquido"||c.name==="vaso_chico_liquido"||(lu.push(c),u==="toon"&&!c.children.some(h=>h.isMesh&&h.geometry===c.geometry)&&ms(c,6e-4))}for(let c of Zt){let u=tt[c],h=[];u.raiz.traverse(v=>{v.isMesh&&v.material?.name==="etiqueta"&&h.push(v)}),u.raiz.updateMatrixWorld(!0);let f=new vt;h.forEach(v=>f.expandByObject(v));let d=f.isEmpty()?.024:(f.max.y-f.min.y)*.92,p=f.isEmpty()?.03:(f.max.y+f.min.y)/2,_=f.isEmpty()?.0168:(f.max.z-f.min.z)/2+4e-4,g=new Wt(_,_,d,24,1,!0,-.62,1.24),m=new ct(g,new jt({map:kT(DT[c]),transparent:!1}));m.position.set(0,p,0),m.rotation.y=0,m.raycast=()=>{},u.raiz.add(m),u.rotulo=m}for(let c of Zt){let u=tt[c];u.liq=Np(u.liquido,{tabla:wt.datos.tabla_gotero||WT})}gt.liq=Np(o.interior,{}),qT()}var WT=[[0,.0025],[5,.01074],[10,.01831],[15,.02588],[20,.03345],[25,.04102],[30,.04859]];function qT(){let i=(t,n,r=()=>!0)=>{zi[t]||(zi[t]={material:Fo(),mallas:[]});for(let a of n)a.traverse(s=>{if(!s.isMesh||s.parent?.isMesh&&s.geometry===s.parent.geometry||s.material?.visible===!1)return;let o=s.material.userData?.tipo;if(o!=="toon"&&o!=="metal"&&o!=="mancha"||!r(s))return;let l=ms(s,.0015,zi[t].material);l.visible=!1,l.renderOrder=2,zi[t].mallas.push(l)})},e=(t,n,r=[.02,.03,.02])=>{let a=new ct(new Bn(...r),new jt({visible:!1}));a.position.copy(n),a.raycast=()=>{};let s=new nn;return s.add(a),t.add(s),a};i("envase",[Ms],t=>{let n=t;for(;n&&n!==Vi;)n=n.parent;return!n}),i("tapa",[Vi]),pr.tapa=[e(Vi,new T(0,.006,0),[.03,.012,.03])],pr.envase=[e(Ms,new T(0,Pt.alto*.6,0))],i("tira",[rt]),pr.tira=[e(rt,new T(Ei*.55,.004,0),[Ei*.6,.006,.012])],i("pipeta",[Tn]),pr.pipeta=[e(Tn,new T(0,.13,0))],i("bote",[Ko]),zi.vaso={material:Fo(),mallas:[]},pr.vaso=[e(xs,new T(0,mt.alto*.6,0))];for(let t of Zt){let n=tt[t];i(`frasco_${t}`,[n.raiz],r=>r.material.name==="etiqueta"),pr[`frasco_${t}`]=[e(n.raiz,new T(0,.03,0))],i(`gotero_${t}`,[n.tapa]),pr[`gotero_${t}`]=[e(n.tapa,new T(0,.03,0),[.015,.03,.015])]}}var re={id:null,pose:"cerrado",k:1,de:null,a:null,t0:0,dur:450,activo:!1,pend:0,tSig:0,tHold:0,gota:null,sucio:null,otro:null},V3=new T;function ei(){return rt.updateMatrixWorld(!0),rt.localToWorld(new T(_r*.5,4e-4,0))}var nf=()=>new T(mt.x+.003,mt.alto,mt.z),cu=()=>gt.liq?.nivel>0&&gt.m.volumen>.004?gt.liq.nivel:.0017;function W_(i,e){let t=tt[i];return new T(e.x-t.x,e.y+t.punta,e.z-zr)}function q_(i,e,t){let n=tt[i];if(e==="cerrado")return n.tapa0.clone();if(e==="otro"){let a=tt[re.otro];return new T(a.x-n.x,n.tapa0.y+.006,0)}let r=t==="la_tira"?ei():nf();return e==="bajo"?r.y=t==="la_tira"?yi.alto+.0012:cu()-.004:r.y+=.022,W_(i,r)}function ji(i,e,t=F.gotero_sobre,n=450){let r=tt[i];re.id=i,re.de=r.tapa.position.clone(),re.a=q_(i,e,t),re.pose=e,re.k=0,re.t0=performance.now(),re.dur=n,e!=="cerrado"&&(F.gotero_sobre=t),Ge()}function XT(i,e,t){let n=Math.max(i.y,e.y,.142);if(Math.abs(i.x-e.x)+Math.abs(i.z-e.z)<.002)return new T().lerpVectors(i,e,fa(t));if(t<.3){let a=fa(t/.3);return new T(i.x,i.y+(n-i.y)*a,i.z)}if(t<.72){let a=fa((t-.3)/.42);return new T(i.x+(e.x-i.x)*a,n,i.z+(e.z-i.z)*a)}let r=fa((t-.72)/.28);return new T(e.x,n+(e.y-n)*r,e.z)}var uu=()=>re.id&&re.k>=1&&re.pose==="fuera";function rf(i,e=!1){if(F.gotero_fuera!=="nada"&&F.gotero_fuera!==i){if(!e){Vn(`Primero regresa el gotero ${$o[F.gotero_fuera].replace(/^el /,"del ").replace(/^la /,"de la ")} a su frasco: toca ese frasco.`);return}il(F.gotero_fuera,!0)}if(re.de&&re.k<1&&re.pose!=="cerrado")return;let t=F.tira==="seca"||F.tira==="mojada"&&Be.muestra&&F.tira_de===i?"la_tira":"el_vaso";F.gotero_fuera=i,fn.vidrio(),_i(6),ji(i,"fuera",t)}function il(i=re.id,e=!1){if(!i)return;let t=tt[i];re.sucio&&(t.m.sumar(re.sucio,.1),t.contaminado=!0,t.tinte=re.sucio.tinte||t.tinte,re.sucio=null,rl()),e?(t.tapa.position.copy(t.tapa0),re.k=1,re.pose="cerrado",re.de=null,re.id=null):ji(i,"cerrado"),re.activo=!1,re.pend=0,re.gota=null,F.gotero_fuera="nada",F.gotero_sobre="nada",F.punta_toco=!1,F.gotero_cambiado=!1,fn.vidrio(),Ge()}function KT(i=performance.now()){uu()&&(re.activo=!0,re.pend=Math.max(re.pend,1),re.tHold=i,re.tSig=i)}function YT(){re.activo=!1,Ge()}function JT(){re.gota&&re.gota.fase==="crece"&&(re.gota=null,tt[re.id].gota.visible=!1),re.activo=!1,re.pend=0}function D_(i){if(!(!uu()&&re.pose!=="bajo"))if(i){ji(re.id,"bajo",F.gotero_sobre,260),F.punta_toco=!0;let e=F.gotero_sobre;e==="el_vaso"&&gt.m.volumen>0?(re.sucio=gt.m.clonar(),re.sucio=re.sucio.sacar(.1)):e==="la_tira"&&(Be.muestra&&(re.sucio=Be.muestra.clonar()),re.sucio||(re.sucio=tu.mezcla({agua:.01})),re.sucio.tinte=Be.hex||In.papel_seco,du(F.gotero_fuera,1)),_i(20)}else ji(re.id,"fuera",F.gotero_sobre,260)}function $T(i){let e=re.id,t=tt[i];re.otro=i,ji(e,"otro",F.gotero_sobre,500),setTimeout(()=>{t.m.sumar(tt[e].m.clonar(),.3),t.contaminado=!0,rl(),F.gotero_cambiado=!0,fn.vidrio(),Ge(),setTimeout(()=>{re.id===e&&re.pose==="otro"&&(F.gotero_cambiado=!1,ji(e,"cerrado"),F.gotero_fuera="nada",F.gotero_sobre="nada")},2600)},520)}function rl(){F.frascos_contaminados=Zt.filter(i=>tt[i].contaminado).length}function X_(i,e,t,n,r){re.gota={fase:"cae",t0:performance.now(),de:e.clone(),a:t.clone(),dur:Math.max(160,900*Math.sqrt(Math.max(.001,e.y-t.y))),alLlegar:n},mr.material.color.set("#"+bi(r||"8CC4EC","4F86C6",.35))}function ZT(i){let e=tt[i];e.tapa.updateMatrixWorld(!0);let t=e.gota.getWorldPosition(new T),n=F.gotero_sobre,r=n==="la_tira"?ei():new T(t.x,cu(),t.z);X_(i,t,r,()=>{let a=e.m.sacar(eu);n==="la_tira"?(du(i,1,a),Ho("gotero")):(gt.m.sumar(a,eu),i==="vinagre"?F.vaso_vinagre_gotas++:i==="bicarbonato"&&(F.vaso_bicarbonato_gotas++,F.gotas_desde_lectura++),Ho("gotero",{gan:.7})),_i(4),F.respondio=!1,Ge()},hf(e.m))}var $e={pose:"envase",de:null,t0:0,dur:600,arr:null,a:null};function af(i){return i==="envase"?{p:new T(Pt.x,Pt.alto-.01,Pt.z),q:new _t().setFromEuler(new An(0,0,Math.PI/2))}:i==="bote"?{p:new T(Et.x-.02,.012+nu.length*6e-4,Et.z),q:new _t().setFromEuler(new An(0,.4,.15))}:{p:new T(yi.x-Ei/2,yi.alto+3e-4,yi.z),q:new _t}}function hu(i,e=600,t=null){$e.de=t||{p:rt.position.clone(),q:rt.quaternion.clone()},$e.a=i,$e.pose=i,$e.t0=performance.now(),$e.dur=e,Ge()}function sf(){if(F.tira!=="ninguna"){Vn(F.tira==="seca"?"Ya hay una tira nueva en el azulejo: ponle una gota.":"Primero tira la usada al bote: arrástrala hasta el bote, al frente a la izquierda.");return}F.envase_cerrado=!1,fn.pinza(),Object.assign(Be,{muestra:null,hex:null,hex2:null,mancha:!1,tMojada:0,gotas:0}),Object.assign(F,{tira:"seca",tira_de:"nada",gotas_en_la_tira:0,tiempo_mojada_s:0,ph_de_la_tira:0,posicion_en_la_carta:0,sumergio:!1,tira_reusada:!1,zona_tocada:!1,respondio:!1,respuesta:"nada"}),F.fantasma=0,F.escala=0,jo(ni),jo(Gr),iu(ni,In.papel_seco),iu(Gr,In.papel_seco),Hn.visible=!1,rt.visible=!0,hu("azulejo",650,af("envase")),Ge()}function K_(){F.envase_cerrado||(F.envase_cerrado=!0,fn.pinza(),_i(6),Ge())}function iu(i,e){i.uniforms.uSeco.value.set("#"+e),i.userData.hex=e}function du(i,e=1,t=null){if(F.tira==="ninguna")return;let n=t||tt[i]?.m.clonar()||gt.m.clonar(),r=i==="mezcla"?"mezcla":i,a=n.ph(),s=Up(a,In);Be.muestra&&F.tira_de!==r?(Be.hex2=s,F.tira_reusada=!0,F.tiras_reusadas++,_s(ni,ei(),bi(Be.hex,s,.5),{radio:_r*1.3,dur:1.2})):Be.muestra||(Be.muestra=n,Be.hex=s,Be.tMojada=performance.now(),F.tira_de=r,F.tira="mojada",r==="mezcla"&&F.tiras_vaso++,_s(ni,ei(),s,{radio:_r*1.05,dur:1.5})),Be.gotas+=e,F.gotas_en_la_tira=Be.gotas,Be.gotas>3&&!F.tira_reusada&&(_s(Gr,ei(),s,{radio:Math.min(Ei*.6,.006*(Be.gotas-2)),dur:1.2}),Hn.visible=!0,Hn.position.copy(ei()).setY(yi.alto+2e-4),Hn.position.z+=.008,Hn.material.color.set("#"+bi(s,"FFFFFF",.4)),Hn.scale.setScalar(.6+Math.min(1.4,Be.gotas*.12))),of()}function of(){let i=Be.muestra?.ph();F.ph_de_la_tira=!Be.muestra||F.tira_reusada||Be.gotas>3||Be.mancha?0:kp(i)}function lf(){F.tira!=="ninguna"&&(F.modo==="ocular"&&Hr(),hu("bote",550),setTimeout(()=>{let i=new ct(new Bn(.007,Ei*.8,4e-4),Si("tira_usada",Be.hex||In.papel_seco)),e=Math.random()*Math.PI*2;i.position.set(Et.x+Math.cos(e)*Et.r*.35,Ei*.36,Et.z+Math.sin(e)*Et.r*.35),i.rotation.set(0,-e,.28),i.raycast=()=>{},Gt.add(i),nu.push(i),rt.visible=!1},560),Object.assign(F,{tira:"ninguna",tira_de:"nada",gotas_en_la_tira:0,tiempo_mojada_s:0,ph_de_la_tira:0,posicion_en_la_carta:0,sumergio:!1,tira_reusada:!1,zona_tocada:!1,respondio:!1}),F.fantasma=0,F.escala=0,Hn.visible=!1,Object.assign(Be,{muestra:null,hex:null,hex2:null,mancha:!1,gotas:0}),re.id&&F.gotero_sobre==="la_tira"&&F.gotero_fuera!=="nada"&&ji(re.id,"fuera","el_vaso"),Ho("tira"),Ge())}function QT(i){let e=tt[i];$e.pose="frasco",$e.de={p:rt.position.clone(),q:rt.quaternion.clone()},$e.a={p:new T(e.x-.003,.02,zr),q:new _t().setFromEuler(new An(0,0,-Math.PI/2))},$e.t0=performance.now(),$e.dur=450,$e.espera=!0,setTimeout(()=>{e.contaminado=!0,e.tinte=Be.hex||"D98A3A",rl(),F.sumergio=!0,Be.muestra&&F.tira_de!==i?(Be.hex2=Up(e.m.ph(),In),_s(ni,ei(),bi(Be.hex,Be.hex2,.5),{radio:_r*1.3,dur:1.2}),of()):du(i,2),fn.gota(.3),_i(25),setTimeout(()=>{$e.espera=!1,hu("azulejo",500)},700),Ge()},460)}function ew(i){F.zona_tocada=!0,Be.mancha=!0,Be.muestra||_s(ni,i||ei(),"E8852C",{radio:_r*.6,dur:.8}),of(),Ge()}var Tt={fase:"casa",t0:0,dur:0,de:null,a:null,cola:[]};function Y_(i){let e=new T(mt.x-.004,.0035,mt.z-.002),t=new _t().setFromEuler(new An(.12,0,.16));if(i==="casa")return{p:e,q:t};if(i==="arriba")return{p:new T(mt.x,mt.alto+.03,mt.z),q:new _t};if(i==="carga")return{p:new T(mt.x,Math.max(.0035,cu()-.006),mt.z),q:new _t};let n=ei();return n.y+=.02,{p:n,q:new _t}}function cf(){if(Tt.fase==="casa"){if(gt.m.volumen<.04){Vn("El vaso chico está vacío: primero pon gotas de vinagre (toca el frasco del vinagre).");return}if(F.tira==="ninguna"){Vn("Primero saca una tira nueva: toca el envase de tiras, al frente a la derecha.");return}Tt.cola=["arriba","carga","arriba","tira","gota","arriba","casa"],uf()}}function uf(){let i=Tt.cola.shift();if(!i){Tt.fase="casa",Ge();return}if(i==="gota"){Tn.updateMatrixWorld(!0);let e=Tn.localToWorld(new T(0,-.001,0));Tt.fase="gota",X_("pipeta",e,ei(),()=>{du("mezcla",1,gt.m.sacar(eu)),Ho("gotero"),_i(4),uf(),Ge()},hf(gt.m));return}Tt.de={p:Tn.position.clone(),q:Tn.quaternion.clone()},Tt.a=Y_(i),Tt.fase=i,Tt.t0=performance.now(),Tt.dur=i==="tira"?520:i==="casa"?420:300,i==="carga"&&fn.gota(.2),Ge()}function hf(i){return r_(Object.entries(i.mL).map(([e,t])=>[Ss[e]?.color||"8CC4EC",t]))||"8CC4EC"}function I_(i,e){let t=i.volumen;if(!(t>0))return{color:"8CC4EC",opacidad:.55};let n=hf(i);e&&(n=bi(n,e,.55));let r=Object.entries(i.mL).reduce((a,[s,o])=>a+(Ss[s]?.opacidad??.55)*o,0)/t;return{color:n,opacidad:Math.min(.85,r+.12)}}var N_=0;function tw(i,e){if(!rt)return;let t=e/1e3;for(let s of Zt){let o=tt[s];re.id===s&&re.de&&re.k<=1&&(re.k=Math.min(1,(i-re.t0)/re.dur),o.tapa.position.copy(XT(re.de,re.a,re.k)),re.pose==="fuera"&&re.k>=1&&o.tapa.position.copy(q_(s,"fuera",F.gotero_sobre)),re.k>=1&&re.pose==="cerrado"&&(re.de=null,re.id=null));let l=re.id===s&&re.gota?.fase==="crece"?1-.4*Math.sin(Math.min(1,(i-re.gota.t0)/140)*Math.PI):1;o.bulbo.scale.set(l,1,l),o.liq.volumen=o.m.volumen,o.liq.actualizar(),o.liq.pintar(I_(o.m,o.tinte))}let n=re.gota;if(n?.fase==="crece"){let s=tt[re.id];s.gota.visible=!0;let o=Math.min(1,(i-n.t0)/140);s.gota.scale.setScalar(.3+.7*o),o>=1&&(s.gota.visible=!1,ZT(re.id))}else re.id&&(tt[re.id].gota.visible=!1);if(re.gota?.fase==="cae"){let s=Math.min(1,(i-re.gota.t0)/re.gota.dur);if(mr.visible=!0,mr.position.lerpVectors(re.gota.de,re.gota.a,s*s),s>=1){let o=re.gota.alLlegar;re.gota=null,mr.visible=!1,o?.()}}if(!$e.arr&&$e.de){let s=Math.min(1,(i-$e.t0)/$e.dur),o=fa(s),l=typeof $e.a=="string"?af($e.a):$e.a;rt.position.lerpVectors($e.de.p,l.p,o),rt.position.y+=Math.sin(s*Math.PI)*.03,rt.quaternion.slerpQuaternions($e.de.q,l.q,o),s>=1&&($e.de=null)}if(rt.visible=F.tira!=="ninguna"||$e.pose==="bote"&&!!$e.de||Sn.activo,Fp(ni,t)|Fp(Gr,t)&&(xi=!0),Be.muestra&&F.tiempo_mojada_s>bs){let s=Math.min(.55,(F.tiempo_mojada_s-bs)/40);ni.uniforms.uMojado.value.set("#"+bi(Be.hex2?bi(Be.hex,Be.hex2,.5):Be.hex,"F4F1E6",s))}if(F.envase_cerrado?(Vi.position.set(0,Pt.alto,0),Vi.rotation.set(0,0,0)):(Vi.position.set(.027,.012,.006),Vi.rotation.set(Math.PI,0,0)),Tt.de&&Tt.fase!=="gota"){let s=Math.min(1,(i-Tt.t0)/Tt.dur),o=fa(s);Tn.position.lerpVectors(Tt.de.p,Tt.a.p,o),Tn.quaternion.slerpQuaternions(Tt.de.q,Tt.a.q,o),s>=1&&(Tt.de=null,uf())}else if(Tt.fase==="casa"&&!Tt.de){let s=Y_("casa");Tn.position.copy(s.p),Tn.quaternion.copy(s.q)}gt.liq.volumen=gt.m.volumen,gt.liq.actualizar(),gt.liq.pintar(I_(gt.m));let r=gt.m.burbujas,a=Math.min(28,Math.round(r*4e6));if(fr.count=a,a){let s=Math.max(.003,cu()),o=new Ne;for(let l=0;l<a;l++){let c=(i/900+l*.137)%1,u=l*2.39996,h=.0035+l%5*.0014;o.makeTranslation(Math.cos(u)*h,.002+(s-.003)*c,Math.sin(u)*h),fr.setMatrixAt(l,o)}fr.instanceMatrix.needsUpdate=!0,i-N_>280&&(fn.hervor(),N_=i)}}function nw(i,e){let t=!1;if(Be.muestra&&F.tira!=="ninguna"&&(F.tiempo_mojada_s=(e-Be.tMojada)/1e3,t=!0),uu()&&!re.gota&&(re.pend>0||re.activo&&e>=re.tSig)){re.pend>0&&re.pend--;let n=Math.max(100,330-230*Math.min(1,(e-re.tHold)/2e3));re.tSig=e+n,re.gota={fase:"crece",t0:e}}return(re.gota||re.de&&re.k<1||re.activo)&&(t=!0),gt.m.volumen>0&&(gt.m.paso(i/1e3),gt.m.burbujas>0&&(t=!0)),($e.de||$e.arr||Tt.fase!=="casa"||yn)&&(t=!0),F.fantasma&&e>F.fantasmaHasta&&(F.fantasma=0,t=!0),F.escala&&e>F.escalaHasta&&(F.escala=0,t=!0),t}var J_=4500,ru=0;function Vn(i,e=J_){let t=F.modo==="ocular"?ue("o-aviso"):ue("aviso");F.modo==="ocular"?t.textContent=i:ue("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(ru),ru=setTimeout(ws,e)}function ws(){ue("aviso").hidden=!0,ue("o-aviso").hidden=!0}var df=null,$_=[],iw={sumergir:()=>"¡Metiste la tira al frasco! El tinte se soltó y el líquido quedó pintado: ese frasco ya no sirve. Pide frascos nuevos en «Material».",reusar:()=>"Esa tira ya tenía otra sustancia: los dos colores se mezclaron y no coinciden con ningún campo. Tírala al bote y usa una nueva.",chorro:()=>"¡Chorro! La tira se empapó y el color se corrió por el papel: ya no se puede leer. Un solo toque al gotero es una gota.",dedos:()=>"Tocaste con el dedo la punta que se moja: quedó una mancha naranja. Esa tira ya no sirve; tómala de la punta seca.",tocar_con_la_punta:()=>"La punta del gotero tocó lo de abajo: se lleva esa sustancia a su frasco. Deja caer la gota desde arriba.",gotero_cambiado:()=>"Ese gotero no es de ese frasco: las dos sustancias se mezclaron y ese frasco ya marca otro pH. Cada gotero a su frasco."},rw={leer_tarde:()=>"Pasaron más de 30 segundos: el color se deslavó y se corrió. Esa lectura no vale: usa una tira nueva y compara enseguida.",color_equivocado:()=>"Ese color no es el de tu tira: mira las dos lado a lado. Busca el campo que más se parece.",clasificar_mal:i=>`Tu tira marca ${i.ph_de_la_tira}: ${i.ph_de_la_tira<7?"menos de 7 es ácido":i.ph_de_la_tira>7?"más de 7 es básico":"el 7 es neutro"}. Mira la escala iluminada.`},aw=["leer_tarde","color_equivocado","clasificar_mal"];function sw(i,e){Vn(iw[i.id]?.(e)||i.consecuencia,6500),_i(30),fn.tope(.4),Ge()}function Z_(i){if(F.tira==="ninguna"||!Be.muestra)return"Primero moja una tira con una gota.";if(F.tira==="anotada")return"Esta tira ya está anotada. Tírala al bote y usa una nueva para la siguiente.";if(!(F.posicion_en_la_carta>=1))return"Primero arrastra la tira junto al color que más se le parece.";let e=!!ti?.reto.activo,t=wt.derivar({...Es(),respuesta:i,respondio:!0});if(t.ph_de_la_tira===0)return fn.tope(.4),Be.mancha?"La tira tiene la mancha del dedo: no se puede leer. Usa una nueva.":F.tira_reusada?"La tira tiene dos sustancias: no coincide con ningún campo. Usa una nueva.":"La tira está empapada y corrida: no se puede leer. Usa una nueva con una sola gota.";let n=aw.map(o=>$_.find(l=>l.id===o)).filter(o=>o&&o.f(t));for(let o of n)Mi.error(o.id);let r=Be.muestra.ph();if(Mi.anotar("lecturas",{sustancia:F.tira_de,leido:F.posicion_en_la_carta,real:+r.toFixed(2),dif:F.posicion_en_la_carta-kp(r),clas:i,reto:e?ti.actual().id:null}),n.some(o=>o.id==="color_equivocado")&&(F.fantasma=t.ph_de_la_tira,F.fantasmaHasta=performance.now()+9e3),n.some(o=>o.id==="clasificar_mal")&&(F.escala=1,F.escalaHasta=performance.now()+7e3),n.length)return _i(30),fn.tope(.4),Ge(),rw[n[0].id](t);if(F.posicion_en_la_carta!==t.ph_de_la_tira)return Ge(),"Casi: compara con los campos de junto, ¿cuál se parece más?";F.respuesta=i,F.respondio=!0,F.tira="anotada";let a={ph:F.posicion_en_la_carta,clas:i,contaminado:F.tira_de!=="mezcla"&&tt[F.tira_de]?.contaminado};F.tira_de==="mezcla"?(F.lectura_vaso=a.ph,F.gotas_desde_lectura=0,F.tabla.mezcla={...a,bic:F.vaso_bicarbonato_gotas}):(F.tabla[F.tira_de]=a,F[`medido_${F.tira_de}`]=!0,F.sustancias_medidas=Zt.filter(o=>F[`medido_${o}`]).length);let s={acido:"ácido",neutro:"neutro",basico:"básico"}[i];return Vn(F.tira_de==="mezcla"?a.ph===7?`¡Marca 7: neutralizaste el vinagre! (${F.vaso_bicarbonato_gotas} gotas de bicarbonato)`:`Anotado: la mezcla marca ${a.ph}, ${s}. ${a.ph<7?"Agrega más bicarbonato.":""}`:`Anotado: ${$o[F.tira_de]} marca ${a.ph}, ${s}.`,3500),fn.revolver?.(),_i(10),e&&ti.actual().id==="neutralizar"&&a.ph>=7&&F.tira_de==="mezcla"&&ti.revisar(Es(),{final:!0}),Ge(),!0}var on=null,Mn=null,ti=null,Mi=null,sn=null,Yo=0,Xo=0,Jp=new Set(["comparar","anotar","comparar2","jabon_anotar","comparar3","leer_vaso","hasta_7"]),ow=new Set(["comparar","comparar2","comparar3"]);function lw(){let{nota:i,...e}=wt.datos.arranque_usar||{};return{...G_,...wt.inicial,...e,modo:F.modo,conocer:F.conocer,tabla:{},orden:[],fantasma:0,escala:0,gotas_desde_lectura:0}}function au(i){let{nota:e,frascos_nuevos:t,...n}=i||{};F.modo==="ocular"&&Hr(),Object.assign(F,lw(),n);for(let r of Zt){let a=tt[r];a.m.vaciar().agregar(r,Qp),a.contaminado=!1,a.tinte=null,a.tapa.position.copy(a.tapa0),a.gota.visible=!1,a.bulbo.scale.set(1,1,1)}Object.assign(re,{id:null,pose:"cerrado",k:1,de:null,activo:!1,pend:0,gota:null,sucio:null,otro:null}),gt.m.vaciar(),F.vaso_vinagre_gotas>0&&gt.m.agregar("vinagre",F.vaso_vinagre_gotas*eu),Object.assign(Be,{muestra:null,hex:null,hex2:null,mancha:!1,tMojada:0,gotas:0}),jo(ni),jo(Gr),iu(ni,In.papel_seco),iu(Gr,In.papel_seco),$e.de=null,$e.arr=null,$e.espera=!1,$e.pose="envase",rt.visible=!1,Hn.visible=!1;for(let r of nu)Gt.remove(r);nu.length=0,Object.assign(Tt,{fase:"casa",de:null,cola:[]}),mr.visible=!1,rl(),df?.reiniciar(),Ge()}function cw(i,e){let t=e.gotero_fuera,n=a=>t!=="nada"&&t!==a?`frasco_${t}`:null,r=a=>e.tira==="ninguna"?"envase":e.tira==="seca"?null:e.tira_de!==a||e.tira==="anotada"?"tira":null;if(i==="jabon"){if(n("agua_jabonosa"))return n("agua_jabonosa");let a=r("agua_jabonosa");return a&&!(e.tira==="mojada"&&e.tira_de==="agua_jabonosa")?a:e.tira==="mojada"&&e.tira_de==="agua_jabonosa"?t==="agua_jabonosa"?"frasco_agua_jabonosa":"tira":t==="agua_jabonosa"?"gotero":"frasco_agua_jabonosa"}return i==="vinagre_al_vaso"?e.tira!=="ninguna"?"tira":n("vinagre")?n("vinagre"):t==="vinagre"&&e.gotero_sobre==="el_vaso"?"gotero":"frasco_vinagre":i==="bicarbonato_al_vaso"?n("bicarbonato")?n("bicarbonato"):t==="bicarbonato"?"gotero":"frasco_bicarbonato":i==="medir_vaso"?t!=="nada"?`frasco_${t}`:e.tira==="ninguna"?"envase":e.tira!=="seca"?"tira":"pipeta":i==="hasta_7"?t!=="nada"&&t!=="bicarbonato"?`frasco_${t}`:t==="bicarbonato"?F.gotas_desde_lectura<3?"gotero":"frasco_bicarbonato":e.tira==="anotada"||e.tira==="mojada"&&e.tira_de!=="mezcla"?"tira":e.tira==="ninguna"?F.gotas_desde_lectura===0?"frasco_bicarbonato":"envase":e.tira==="seca"?"pipeta":"tira":i==="limpiar"?e.tira!=="ninguna"?"tira":t!=="nada"?`frasco_${t}`:"tapa":i==="anotar"||i==="jabon_anotar"||i==="leer_vaso"?"tira":null}function uw(i){let e=i.gotero_fuera;return i.lectura_vaso===7?"¡Marca 7! La mezcla quedó neutra.":e!=="nada"&&e!=="bicarbonato"?"Toca el frasco del gotero que quedó fuera para regresarlo.":e==="bicarbonato"?F.gotas_desde_lectura<3?"Aún no marca 7: mantén el dedo en la perilla del gotero para echar unas gotas más de bicarbonato al vaso.":"Toca el frasco del bicarbonato para regresar su gotero.":i.tira==="anotada"||i.tira==="mojada"&&i.tira_de!=="mezcla"?"Aún no marca 7: arrastra la tira usada al bote.":i.tira==="ninguna"?F.gotas_desde_lectura===0?"Toca el frasco del bicarbonato: su gotero queda sobre el vaso chico.":"Toca el envase de tiras: sale una tira nueva para medir otra vez.":i.tira==="seca"?"Toca el gotero de plástico, junto al vaso chico: una gota de la mezcla en la tira.":i.de_cerca?i.posicion_en_la_carta!==i.ph_de_la_tira?"Arrastra la tira junto al color de la carta que más se le parece.":"Toca tu respuesta abajo de la carta para anotarla.":"Toca la tira para verla de cerca, junto a la carta."}var hw=(i,e)=>i==="gotero"?e.gotero_fuera!=="nada"?`gotero_${e.gotero_fuera}`:null:i;function dw(){$_=wt.errores.filter(n=>n.al_responder&&n.f);let i=wt.errores.filter(n=>n.f&&n.cuenta).map(n=>n.id);Mi=$0("ph-sesion-v1",i),window.__sesion=Mi,df=e_(wt.errores.filter(n=>!n.al_responder),{sesion:Mi,alEntrar:sw});for(let n of wt.guiame){let r=n.control;["hasta_7","limpiar","anotar","jabon_anotar","leer_vaso"].includes(n.id)?n.control=a=>cw(n.id,a):n.control=()=>r,n.id==="hasta_7"&&(n.texto=uw)}on=J0({pasos:wt.guiame,sesion:Mi,arranque:wt.arranqueGuia,aplicar:n=>au(n),listo:"Mediste como en el laboratorio: una tira nueva para cada sustancia, una sola gota y comparando enseguida. Y neutralizaste el vinagre con bicarbonato.",alListo:()=>{Yo||(Yo=setTimeout(()=>{Yo=0,on.G.paso>=wt.guiame.length&&el(!1)},J_))}}),on.llenarLista(),Mn=K0({partes:Gi,parteDe:mw,parteEn:ff,camara:bt,lienzo:Ft.domElement,escena:ue("escena"),zonaLibre:_w,titulo:()=>tf?.f[0]||"",activo:()=>F.modo==="normal",cambio:Ge,grosor:9e-4});let e={cinco:n=>`Las cinco medidas y en orden: limón, vinagre, agua, bicarbonato y jabón (${Math.round(n/1e3)} s).`,neutralizar:n=>`El vinagre quedó neutro: el bicarbonato se llevó su acidez y salió CO₂ en burbujas (${Math.round(n/1e3)} s).`},t=wt.retos.filter(n=>n.condiciones.length&&n.condiciones.every(r=>r.f)).map(n=>n_(n,{empezar:()=>{on.G.activa&&el(!1),F.modo==="ocular"&&Hr(),gr("completa"),Ge()},alEmpezar:r=>{Vn(`¡Reto! ${r.datos.texto}`),Ge()},bien:e[n.id]||"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo. Recuerda: una tira nueva para cada medida, una sola gota y comparar enseguida."}));ti=t_({preguntas:wt.preguntas,retos:t,sesion:Mi,abrirResumen:al,vibrar:_i,barajar:!0,aplicar:n=>au(n),perfecto:"¡Perfecto! Ahora demuéstralo en la mesa.",repaso:"Repasa con «Conocer» o sigue con el reto práctico."})}function al(i=!0){if(ue("resumen").hidden=!i,!i)return;let e=Mi.datos(),t=e.lecturas||[],n=Z0(e,wt.resumenErrores.filter(([r])=>wt.errores.some(a=>a.id===r&&a.f)),wt.preguntas.length);n.push(["Lecturas anotadas / bien al primer intento",t.length?`${t.length} / ${t.filter(r=>r.dif===0).length}`:"—"]),Q0(ue("resumen-lista"),n),ue("resumen-ok").focus()}function el(i=!0){clearTimeout(Yo),Yo=0,ws(),i&&F.modo==="ocular"&&Hr(),on.reiniciar(i),ue("pasos").hidden=!i,ue("b-guia").setAttribute("aria-pressed",String(i)),i?(ue("ficha").hidden=!0,ue("pista").hidden=!0,Mn.quitar(),F.modo==="normal"&&gr("completa")):ue("pista").hidden=!1,Ge()}function pw(i){let e=on.actual(i);return e?{control:hw(e.control,i),id:e.paso.id,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}var O_="";function fw(){let i=sn?`${F.modo}:${on.G.paso}`:"";i!==O_&&(O_=i,sn&&F.modo==="normal"&&!Sn.activo&&(ou!=="completa"||Ts)&&gr("completa"))}var pf=null;function mw(i){for(;i;){if(Qn.some(e=>e.nodo===i.name)||i.userData?.nombre&&Qn.some(e=>e.nodo===i.userData.nombre))return Qn.some(e=>e.nodo===i.name)?i.name:i.userData.nombre;i=i.parent}return null}function ff(i){su(i);let e=tl.intersectObjects([...lu,...ef],!1).find(r=>tv(r.object));if(!e)return null;let t=e.object,n=null;for(;t&&!n;)Qn.some(r=>r.nodo===t.name)?n=t.name:/^frasco_/.test(t.userData?.nombre||"")?n="gotero_frasco":/^gotero_/.test(t.userData?.nombre||"")?n="gotero_tapa":Qn.some(r=>r.nodo===t.userData?.nombre)?n=t.userData.nombre:t.userData?.nombre==="tira"?n="tiras_ph_tira":t.userData?.nombre==="carta"&&(n="tiras_ph_carta"),n||(t=t.parent);return n?(pf=e.object,n):null}function gw(i){if(i==="gotero_frasco"||i==="gotero_tapa"){let e=pf,t=null;for(;e&&!t;)t=e.userData?.id||/^gotero_(.+)$/.exec(e.userData?.nombre||"")?.[1],e=e.parent;let n=tt[t&&tt[t]?t:"vinagre"];Gi[i]=i==="gotero_frasco"?n.nodos.gotero_frasco:n.tapa}else i==="envase"?Gi.envase=Ms:i==="vaso_chico"?Gi.vaso_chico=xs:i==="bote"&&(Gi.bote=Ko)}function mf(i,e=Qn.find(t=>t.nodo===i)){F.modo!=="normal"||!e||(tf=e,gw(e.nodo),X0(e.f),ue("pista").hidden=!0,Mn.quitar(),Mn.seleccionar(e.nodo),ue("etiqueta").textContent=e.f[0])}function sl(i=!F.conocer){F.conocer=i,ue("b-conocer").setAttribute("aria-pressed",String(i)),ue("conocer-banda").hidden=!i,ue("pista").hidden=i||on.G.activa,i||(ev(!1),ue("ficha").hidden=!0,Mn.quitar(),tf=null)}var Sn={activo:!1,i:0};function pu(i){Sn.i=z_(i,0,Qn.length-1);let e=Qn[Sn.i];if((e.nodo==="tiras_ph_tira"||e.nodo==="tiras_ph_zona")&&F.tira==="ninguna"){rt.visible=!0,$e.pose="azulejo";let a=af("azulejo");rt.position.copy(a.p),rt.quaternion.copy(a.q)}pf=null,mf(e.nodo,e),ue("rec-num").textContent=`${Sn.i+1} de ${Qn.length}`,ue("rec-ant").disabled=Sn.i===0,ue("rec-sig").disabled=Sn.i===Qn.length-1;let t=Mn.caja(),n=t.getCenter(new T),r=Math.min(.12,t.getSize(new T).length());Ts=!1,j_({p:n.clone().addScaledVector(new T(.35,.55,1.1).normalize(),Math.max(H_(Math.max(r*.55,.025))*1.35,.11)),t:n},900)}function Q_(){F.modo==="normal"&&(F.conocer||sl(!0),Sn.activo=!0,ue("conocer-banda").hidden=!0,ue("recorrido").hidden=!1,ue("escena").classList.add("enfoque"),pu(0))}function ev(i=!0){Sn.activo&&(Sn.activo=!1,ue("recorrido").hidden=!0,ue("escena").classList.remove("enfoque"),ue("conocer-banda").hidden=!F.conocer,ue("ficha").hidden=!0,Mn.quitar(),F.tira==="ninguna"&&(rt.visible=!1),i&&gr("completa"))}function _w(){let i=Ft.domElement.getBoundingClientRect(),e=0;for(let r of[ue("vistas"),document.querySelector(".barra"),ue("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var tl=new Ar,F_=new ne;function su(i){let e=Ft.domElement.getBoundingClientRect();F_.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),tl.setFromCamera(F_,bt)}var tv=i=>{for(;i;i=i.parent)if(!i.visible)return!1;return!0};function Jo(i){su(i);for(let e of tl.intersectObjects([...lu,...ef],!1)){if(!tv(e.object))continue;let t=BT(e.object);if(!t)continue;let n;if(n=/^gotero_(.+)$/.exec(t))return F.gotero_fuera===n[1]?{control:"gotero",id:n[1],punto:e.point}:{control:"frasco",id:n[1],punto:e.point};if(n=/^frasco_(.+)$/.exec(t))return{control:"frasco",id:n[1],punto:e.point};if(t==="tira"&&F.tira!=="ninguna")return{control:"tira",punto:e.point};if(t==="envase_tapa")return{control:F.envase_cerrado?"envase":"tapa",punto:e.point};if(t==="envase"||t==="pipeta"||t==="carta")return{control:t,punto:e.point};if(t==="vaso_chico")return{control:"vaso",punto:e.point};if(t==="bote"||t==="azulejo")return null}return null}function mn(i){let e=Ft.domElement.getBoundingClientRect(),t=i.clone().project(bt);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}var nl=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);function nv(i,e,t=42){let n=null,r=t;for(let a of Zt){let s=Math.min(nl({x:i,y:e},mn(new T(tt[a].x,.08,zr))),nl({x:i,y:e},mn(new T(tt[a].x,.04,zr))));s<r&&(r=s,n=a)}return n}var pt=null,Zc=new _n,qo=new T;function vw(){let i=Ft.domElement;i.addEventListener("pointerdown",t=>{if(F.modo!=="normal"||pt)return;let n=F.conocer?null:Jo(t);if(!n){pt={conocer:!0,x0:t.clientX,y0:t.clientY,pid:t.pointerId};return}if(pt={...n,x0:t.clientX,y0:t.clientY,movio:!1,t0:performance.now(),pid:t.pointerId},n.control==="gotero"&&KT(),n.control==="tira"&&!$e.de){rt.updateMatrixWorld(!0);let r=rt.worldToLocal(n.punto.clone());pt.zona=r.x<_r*1.6}En.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}Ge()}),i.addEventListener("pointermove",t=>{if(!pt||pt.conocer||t.pointerId!==pt.pid)return;let n=t.clientX-pt.x0,r=t.clientY-pt.y0;!pt.movio&&Math.hypot(n,r)>9&&(pt.movio=!0,pt.control==="gotero"&&(JT(),pt.modo=r>0&&Math.abs(r)>1.4*Math.abs(n)?"bajar":"mover",pt.modo==="bajar"?D_(!0):(Zc.set(new T(0,1,0),-.1),re.de=null)),pt.control==="tira"&&F.tira!=="ninguna"&&!$e.de&&(pt.zona&&ew(pt.punto),Zc.set(new T(0,1,0),-.025),$e.arr=!0)),pt.movio&&(pt.control==="gotero"&&pt.modo==="mover"?(su(t),tl.ray.intersectPlane(Zc,qo)&&(tt[pt.id].tapa.position.copy(W_(pt.id,qo.clone().setY(.1))),Ge())):pt.control==="tira"&&$e.arr&&(su(t),tl.ray.intersectPlane(Zc,qo)&&(rt.position.set(qo.x-Ei*.5,.025,qo.z),rt.quaternion.identity(),Ge())))});let e=t=>{if(!pt||t.pointerId!==pt.pid)return;let n=pt;if(pt=null,En.enabled=!0,n.control==="gotero"){if(n.modo==="bajar"){D_(!1),Ge();return}if(n.modo==="mover"){xw(t.clientX,t.clientY),Ge();return}YT()}if(n.control==="tira"&&$e.arr){$e.arr=null,yw(t.clientX,t.clientY,n.zona),Ge();return}if(Ge(),!(n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>9)){if(n.conocer){let r=ff(t);r&&F.conocer&&mf(r);return}bw(n)}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{pt&&t.pointerId===pt.pid&&e(t)})}function bw(i){if(i.control==="frasco")if(F.gotero_fuera===i.id)il(i.id);else{if(re.de&&re.id&&re.pose==="otro")return;rf(i.id)}else i.control==="envase"?sf():i.control==="tapa"?K_():i.control==="pipeta"?cf():i.control==="tira"||i.control==="carta"?F.tira==="mojada"||F.tira==="anotada"?gf():Vn(F.tira==="seca"?"La tira todavía está seca: toca un frasco para sacar su gotero y ponle una gota.":"Primero saca una tira: toca el envase de tiras, al frente a la derecha."):i.control==="vaso"&&Vn(Mw())}function xw(i,e){let t=re.id;if(!t)return;let n=nv(i,e);if(n===t){il(t);return}if(n){$T(n);return}if(F.tira!=="ninguna"&&nl({x:i,y:e},mn(ei()))<60){ji(t,"fuera","la_tira",300);return}if(nl({x:i,y:e},mn(nf()))<55){ji(t,"fuera","el_vaso",300);return}ji(t,"fuera",F.gotero_sobre,300),Vn("Suelta el gotero sobre la tira, sobre el vaso chico o en su frasco.",2500)}function yw(i,e,t=!1){let n=mn(new T(Et.x,Et.alto,Et.z));if(nl({x:i,y:e},n)<58){lf();return}let r=nv(i,e,38);if(r){QT(r);return}hu("azulejo",350),!t&&(F.tira==="mojada"||F.tira==="anotada")&&Vn("Para tirarla, suéltala sobre el bote, al frente a la izquierda.",2500)}var Mw=()=>gt.m.volumen<.01?"El vaso chico está vacío.":`Vaso chico: ${F.vaso_vinagre_gotas} gotas de vinagre y ${F.vaso_bicarbonato_gotas} de bicarbonato${gt.m.burbujas>0?" (todavía hace burbujas)":""}.`,$t=ue("campo"),Sw=$t.getContext("2d"),iv=T_({nombre:"la carta de colores de cerca",lienzo:()=>$t,debeVerse:()=>F.modo==="ocular"&&$t.getBoundingClientRect().width>0,detalle:()=>`lado ${$t.width}×${$t.height}`}),rv=w_({nombre:"la vista 3D de el pH",lienzo:()=>Ft.domElement,debeVerse:()=>ue("cargando").hidden}),Zn=null,$p=null,av=0;function Ew(i){let e=(Be.hex2,Be.hex);return{colores:In.colores,papel:In.papel_seco,pos:F.posicion_en_la_carta,arrastre:$p,fantasma:F.fantasma,escala:!!F.escala,tira:{hex:e,hex2:Be.hex2,corrido:Be.gotas>3?1:F.tiempo_mojada_s>bs?Math.min(1,(F.tiempo_mojada_s-bs)/30):0,deslavado:F.tiempo_mojada_s>bs?(F.tiempo_mojada_s-bs)/40:0,mancha:Be.mancha,seca:!Be.muestra},guia:!!sn&&(ow.has(sn.id)||Jp.has(sn.id)&&F.posicion_en_la_carta===0),segundos:Be.muestra?F.tiempo_mojada_s:null,t:i}}function Tw(i){let e=$t.getBoundingClientRect(),t=ma.dprCampo(),n=Math.round((e.width||640)*t),r=Math.round((e.height||440)*t);($t.width!==n||$t.height!==r)&&($t.width=n,$t.height=r),Zn=g_(Sw,n,r,Ew(i)),Zn.dpr=n/(e.width||640);let a=F.posicion_en_la_carta;ue("ocular-info").textContent=a>=1?`La tira de ${$o[F.tira_de]||"la sustancia"} está junto al ${a} (${f_[a]}).`:`La tira de ${$o[F.tira_de]||"la sustancia"} está abajo de la carta: arrástrala junto a un color.`}function ww(){let i=n=>{let r=$t.getBoundingClientRect();return{x:(n.clientX-r.left)*Zn.dpr,y:(n.clientY-r.top)*Zn.dpr}},e=null;$t.addEventListener("pointerdown",n=>{if(!Zn||F.tira==="ninguna")return;let r=i(n),a=Zn.tira;e={id:n.pointerId,x0:n.clientX,y0:n.clientY,tira:r.x>=a.x0&&r.x<=a.x1&&r.y>=a.y0&&r.y<=a.y1,movio:!1};try{$t.setPointerCapture(n.pointerId)}catch{}}),$t.addEventListener("pointermove",n=>{!e||n.pointerId!==e.id||(!e.movio&&Math.hypot(n.clientX-e.x0,n.clientY-e.y0)>6&&(e.movio=!0),e.movio&&e.tira&&F.tira!=="anotada"&&($p=i(n),Ge()))});let t=n=>{if(!e||n.pointerId!==e.id)return;let r=i(n);if(F.tira!=="anotada"&&(e.movio&&e.tira||!e.movio)){let a=__(Zn,r.x,r.y);(e.movio||a>=1)&&Zp(a)}$p=null,e=null,Ge()};$t.addEventListener("pointerup",t),$t.addEventListener("pointercancel",t),$t.addEventListener("keydown",n=>{(n.key==="ArrowRight"||n.key==="ArrowLeft")&&(n.preventDefault(),Zp(z_((F.posicion_en_la_carta||(n.key==="ArrowRight"?0:15))+(n.key==="ArrowRight"?1:-1),1,14)))})}function Zp(i){F.tira==="anotada"||i===F.posicion_en_la_carta||(F.posicion_en_la_carta=i,F.respondio=!1,F.fantasma=0,i>=1&&fn.pinza(),Ge())}function gf(){if(F.modo!=="ocular"){if(!(F.tira==="mojada"||F.tira==="anotada")){Vn("Primero moja una tira con una gota.");return}av=performance.now(),F.modo="ocular",F.de_cerca=!0,ws(),F.conocer&&sl(!1),Mn?.quitar(),ue("escena").hidden=!0,ue("ocular").hidden=!1,Ge()}}function Hr(){F.modo==="ocular"&&(F.modo="normal",F.de_cerca=!1,ws(),Xo=0,ue("ocular").hidden=!0,ue("escena").hidden=!1,Qo(),Ge())}function Aw(i){let e=Z_(i);typeof e=="string"&&(ue("o-aviso").textContent=e,ue("o-aviso").hidden=!1,clearTimeout(ru),ru=setTimeout(ws,6500))}function ga(i=!0){if(ue("tabla").hidden=!i,!i)return;let e=[...Zt,"mezcla"].map(r=>{let a=F.tabla[r],s=document.createElement("tr"),o=l=>{let c=document.createElement("td");return c.textContent=l,c};return s.append(o(r==="mezcla"?a?`Vaso chico (vinagre + ${a.bic} gotas de bicarbonato)`:"Vaso chico (mezcla)":Hi[r]),o(a?String(a.ph):"—"),o(a?{acido:"ácido",neutro:"neutro",basico:"básico"}[a.clas]:"—")),a?.contaminado&&s.classList.add("contaminada"),s.dataset.sustancia=r,s});ue("tabla-filas").replaceChildren(...e);let t=ue("tabla-escala");t.replaceChildren();for(let r=1;r<=14;r++){let a=document.createElement("div");a.className="esc-campo",a.style.setProperty("--c","#"+In.colores[String(r)]);let s=document.createElement("b");s.textContent=String(r),a.append(s);for(let o of[...Zt,"mezcla"])if(F.tabla[o]?.ph===r){let l=document.createElement("small");l.textContent=o==="mezcla"?"Vaso":Hi[o].replace("Agua con ",""),a.append(l)}t.append(a)}let n=ue("tabla-orden");n.replaceChildren();for(let r of Zt){let a=document.createElement("button");a.type="button",a.className="boton",a.dataset.sustancia=r;let s=F.orden.indexOf(r);a.textContent=s>=0?`${s+1}. ${Hi[r]}`:Hi[r],a.setAttribute("aria-pressed",String(s>=0)),a.disabled=!F.tabla[r],a.addEventListener("click",()=>sv(r)),n.append(a)}ue("tabla-orden-nota").textContent=F.sustancias_medidas<5?`Mide y anota las cinco para ordenarlas (llevas ${F.sustancias_medidas}).`:F.orden.length<5?"Toca las sustancias de la más ácida a la más básica.":F.orden_correcto?"¡Orden correcto!":"Revisa el orden: del número más chico al más grande."}function sv(i){if(!(F.orden.includes(i)||F.sustancias_medidas<5)){if(F.orden.push(i),F.orden.length===5){let e=[...Zt].sort((t,n)=>Ss[t].ph-Ss[n].ph);if(F.orden_correcto=F.orden.every((t,n)=>t===e[n]),Mi.anotar("orden",{bien:F.orden_correcto,orden:[...F.orden]}),ti?.reto.activo&&ti.actual().id==="cinco"){ga(!1),ti.revisar(Es(),{final:!0}),Ge();return}}ga(!0),Ge()}}function ol(i=!0){if(ue("cajon").hidden=!i,!i)return;let e=(n,r,a,s)=>{let o=document.createElement("button");o.type="button",o.className="laminilla",o.dataset.accion=n;let l=document.createElement("strong");l.textContent=r;let c=document.createElement("span");return c.className="laminilla-ve",c.textContent=a,o.append(l,c),o.addEventListener("click",()=>{s(),ol(!1)}),o},t=()=>F.tira==="seca"||F.tira==="mojada"?"en la tira":"en el vaso chico";ue("cajon-lista").replaceChildren(e("tira","Tira nueva",F.tira==="ninguna"?"Sale del envase al azulejo.":"Primero tira la que está en el azulejo.",sf),...Zt.map(n=>e(`gota-${n}`,`Una gota de ${Hi[n].toLowerCase()}`,t(),()=>ov(n))),e("gota-vaso","Una gota del vaso chico","En la tira, con el gotero de plástico.",cf),e("tirar","Tirar la tira al bote","Cada sustancia lleva una tira nueva.",lf),e("cerrar","Cerrar el envase de tiras",F.envase_cerrado?"Ya está cerrado.":"Que no les entre humedad.",K_),e("frascos","Frascos nuevos",F.frascos_contaminados?`${F.frascos_contaminados} contaminado(s): avisa a tu maestra o maestro.`:"Los cinco, limpios y llenos.",()=>{for(let n of Zt)tt[n].m.vaciar().agregar(n,Qp),tt[n].contaminado=!1,tt[n].tinte=null;rl(),fn.vidrio(),Ge()}),e("lavar","Lavar el vaso chico","Lo deja vacío y limpio.",()=>{gt.m.vaciar(),F.vaso_vinagre_gotas=0,F.vaso_bicarbonato_gotas=0,F.gotas_desde_lectura=0,fn.servir(),Ge()})),ue("cajon-cerrar").focus()}function ov(i){F.gotero_fuera!==i&&rf(i,!0);let e=()=>{if(re.pend>0||re.gota){setTimeout(e,80);return}F.gotero_fuera===i&&il(i)},t=()=>{if(!uu()){setTimeout(t,80);return}re.pend=1,re.activo=!1,re.tHold=performance.now(),setTimeout(e,120)};t()}var Qc=[];function Rw(){let i=[...Zt.map(e=>[Hi[e],new T(tt[e].x,0,zr+.026)]),["Vaso chico",new T(mt.x,0,mt.z+.021)],["Tiras",new T(Pt.x,0,Pt.z+.022)],["Bote",new T(Et.x,0,Et.z+.03)]];for(let[e,t]of i){let n=document.createElement("span");n.className="rotulo",n.textContent=e,n.setAttribute("aria-hidden","true"),ue("rotulos").append(n),Qc.push({el:n,p:t})}}function Cw(){let i=Ft.domElement.getBoundingClientRect(),e=ue("escena").getBoundingClientRect(),t=F.modo==="normal"&&!Sn.activo;Zt.forEach((r,a)=>{let s=Qc[a],o=!!tt[r]?.contaminado;s&&s.c!==o&&(s.c=o,s.el.classList.toggle("contaminado",o),s.el.textContent=o?`${Hi[r]} · contaminado`:Hi[r])});for(let r of Qc){let a=r.p.clone().project(bt),s=a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05;r.el.hidden=!t||!s,r.el.hidden||(r.x=i.left-e.left+(a.x+1)/2*i.width,r.y=i.top-e.top+(1-a.y)/2*i.height)}let n=[];for(let r of Qc.filter(a=>!a.el.hidden).sort((a,s)=>a.y-s.y||a.x-s.x)){let a=r.el.offsetWidth||60,s=r.el.offsetHeight||16,o=Math.min(Math.max(r.x,a/2+4),e.width-a/2-4),l=r.y;for(let c=0;c<8;c++){let u=n.find(h=>Math.abs(h.cx-o)<(h.w+a)/2+3&&l<h.y+h.h+2&&l+s>h.y-2);if(!u)break;l=u.y+u.h+3}n.push({cx:o,y:l,w:a,h:s}),r.el.style.left=`${o}px`,r.el.style.top=`${l}px`}}function Pw(i){let e={ninguna:"Sin tira",seca:"Tira nueva, seca",mojada:`Tira con ${$o[i.tira_de]||"una gota"}`,anotada:"Tira anotada"}[i.tira],t=Hi[i.gotero_fuera]?` · gotero de ${Hi[i.gotero_fuera].toLowerCase()} fuera`:"";return`${e}${t}`}function Lw(i){return F.tira==="anotada"?"Anotada. Vuelve a la mesa y arrastra la tira al bote.":i.posicion_en_la_carta>=1?`Tu tira está junto al ${i.posicion_en_la_carta}. ¿Es ácido, neutro o básico? Toca tu respuesta.`:"Arrastra la tira junto al color de la carta que más se le parece."}var U_=0;function Dw(i){let e=Math.min(100,i-(U_||i));if(U_=i,Zo&&F.modo==="normal"&&Zo.revisar(i),yn){let a=Math.min(1,(i-yn.t0)/yn.dur),s=fa(a);bt.position.lerpVectors(yn.p0,yn.p1,s);let o=new T().lerpVectors(yn.q0,yn.q1,s);En.target.copy(o),bt.lookAt(o),a>=1&&(yn=null),xi=!0}else F.modo==="normal"&&En?.update()&&(xi=!0);if(wt&&nw(e,i)&&(xi=!0),!xi)return;if(xi=!1,on){let a=Es();df.revisar(a),on.evaluar(a),sn=on.G.activa?pw(a):null,fw()}let t=Es();ue("estado").textContent=Pw(t),tw(i,e);let n=sn&&!(Jp.has(sn.id)&&F.tira==="mojada");F.modo==="ocular"&&n?(Xo?i>=Xo&&Hr():Xo=i+1800,xi=!0):Xo=0;let r=F.modo==="normal"?sn?.control:null;for(let[a,s]of Object.entries(zi)){let o=r===a;for(let l of s.mallas)l.visible=o}if(ys?.apuntar(r&&!Sn.activo?pr[r]||zi[r]?.mallas:null),document.querySelectorAll(".guiada").forEach(a=>a.classList.remove("guiada")),F.modo==="ocular"&&sn&&Jp.has(sn.id)&&F.posicion_en_la_carta>=1&&F.tira==="mojada"&&document.querySelectorAll(".o-anotar").forEach(a=>a.classList.add("guiada")),ue("o-pista-guia").textContent=sn?sn.texto:Lw(t),Mn?.actual()&&(Mn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),fs.value=Mn?.actual()&&F.modo==="normal"?1:0,F.modo==="ocular"){try{Tw(i)}catch(a){$n(a,"pintar la carta")}iv(),(sn||Be.muestra)&&(xi=!0)}else bt.updateMatrixWorld(),Ir.value.copy(IT).transformDirection(bt.matrixWorldInverse),Ft.render(Gt,bt),ma.cuadro(i),rv(i),ys?.colocar(),Mn?.colocar(),Cw(),Mn?.actual()&&(xi=!0)}var B_=!1;function lv(){if(B_)return;B_=!0,ue("b-sonido").hidden=!1,ue("portada").hidden=!0,ue("escena").hidden=!1,ue("lienzo").appendChild(Ft.domElement),Qo(),new ResizeObserver(()=>{Qo(),Zo?.limites(),F.modo==="normal"&&!Ts&&!yn&&V_(Kp(ou))}).observe(ue("lienzo")),new ResizeObserver(Ge).observe($t),En=new Vc(bt,Ft.domElement),Object.assign(En,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.45,rotateSpeed:.8}),En.addEventListener("start",()=>{Ts=!0}),ys=d0({contenedor:ue("escena"),camara:bt,lienzo:Ft.domElement}),Zo=h0({camara:bt,controles:En,lienzo:Ft.domElement,mallas:()=>lu,volver:()=>gr("completa"),lejos:()=>Math.max(...["completa","frascos"].map(e=>{let t=Kp(e);return t.p.distanceTo(t.t)})),marco:!0,cambio:Ge,activo:()=>F.modo==="normal"&&!yn&&!pt,libre:e=>!Jo(e)&&!(F.conocer&&ff(e))}),gr("completa",!0),vw(),ww();let i=e=>{ue("cargando").textContent="No se pudo cargar la mesa.",k_(e)};Promise.all([Promise.all(RT),CT,PT,LT]).then(([e,t,n,r])=>{wt=t,Ss=a_(n),tu=c_(Ss),In=r.carta_de_colores,window.__ph.L=wt,G_={...F},Qn=wt.datos.partes.map(s=>({key:s.nodo,nodo:s.nodo,f:[s.nombre,s.para_que,s.como,s.error]})),gt.m=tu.mezcla();let a=new kc().setMeshoptDecoder(c0);return Promise.all(e.map(s=>new Promise((o,l)=>a.parse(s,"",c=>o(c.scene),l)))).then(s=>{jT(s),Rw(),dw(),au(null),ue("cargando").hidden=!0,gr("completa",!0),Ge(),C_(Gt,ma.p.texturas),ma.p.contornoMin>0&&qp(Gt,ma.p.contornoMin),document.dispatchEvent(new Event("ph-listo")),p0({clave:"ph-bienvenida-v1",tarjetas:[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta a la mesa. Con dos dedos la acercas o la alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se usa con tu mano",texto:"Toca el envase blanco para sacar una tira. Toca un frasco para sacar su gotero y tócalo para dejar caer una gota."},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}]})})}).catch(i),Ft.setAnimationLoop(e=>{try{Dw(e)}catch(t){k_(t),xi=!0}})}function k_(i){$n(i,"ph")}ue("empezar").addEventListener("click",lv);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>gr(i.dataset.vista)));ue("b-ocular").addEventListener("click",gf);ue("o-volver").addEventListener("click",Hr);ue("ocular").addEventListener("click",i=>{performance.now()-av<450&&(i.stopPropagation(),i.preventDefault())},!0);document.querySelectorAll(".o-anotar").forEach(i=>i.addEventListener("click",()=>Aw(i.dataset.clas)));ue("b-tabla").addEventListener("click",()=>ga(!0));ue("tabla-cerrar").addEventListener("click",()=>ga(!1));ue("tabla-borrar").addEventListener("click",()=>{F.orden=[],F.orden_correcto=!1,ga(!0),Ge()});ue("b-laminilla").addEventListener("click",()=>ol());ue("cajon-cerrar").addEventListener("click",()=>ol(!1));ue("b-guia").addEventListener("click",()=>el(!on.G.activa));ue("pasos-cerrar").addEventListener("click",()=>el(!1));ue("pasos-barra").addEventListener("click",()=>{let i=!ue("pasos").classList.contains("desplegada");ue("pasos").classList.toggle("desplegada",i),ue("pasos-barra").setAttribute("aria-expanded",String(i))});ue("pasos-min").addEventListener("click",()=>ue("pasos").classList.add("minimizada"));ue("pasos-pastilla").addEventListener("click",()=>ue("pasos").classList.remove("minimizada"));ue("b-conocer").addEventListener("click",()=>sl());ue("b-usar").addEventListener("click",()=>sl(!1));ue("b-recorrido").addEventListener("click",Q_);ue("rec-ant").addEventListener("click",()=>pu(Sn.i-1));ue("rec-sig").addEventListener("click",()=>pu(Sn.i+1));ue("ficha-cerrar").addEventListener("click",()=>{Sn.activo?ev():(ue("ficha").hidden=!0,Mn.quitar())});ue("b-prueba").addEventListener("click",()=>ti?.abrir(!0));ue("prueba-cerrar").addEventListener("click",()=>ti?.abrir(!1));ue("resumen-ok").addEventListener("click",()=>al(!1));ue("resumen-cerrar").addEventListener("click",()=>al(!1));ue("resumen-nueva").addEventListener("click",()=>{Mi.reiniciar(),al(!0)});ue("aviso-cerrar").addEventListener("click",ws);ue("b-sonido").addEventListener("click",()=>{let i=w0();ue("b-sonido").dataset.activo=String(i),ue("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(ue("tabla").hidden?ue("cajon").hidden?F.modo==="ocular"&&Hr():ol(!1):ga(!1))});window.__ph={sonda3d:()=>(Ft.render(Gt,bt),rv(performance.now(),!0).ultima),campoDebe:()=>iv.debe(),E:F,G:re,T:$e,P:Tt,TIRA:Be,FR:tt,VC:gt,estado:Es,empezarDe:au,abrirCerca:gf,cerrarCerca:Hr,anotar:Z_,nuevaTira:sf,tirarTira:lf,sacarGotero:rf,regresarGotero:il,medirVaso:cf,unaGotaDe:ov,ponerEnCarta:Zp,abrirGuia:el,abrirTabla:ga,abrirCajon:ol,modoConocer:sl,ficha:mf,abrirRecorrido:Q_,irA:gr,irParte:pu,abrirResumen:al,aviso:Vn,ordenar:sv,guia:()=>({activa:on?.G.activa,paso:on?.G.paso,de:wt?.guiame.length,id:wt?.guiame[on?.G.paso]?.id||null,control:sn?.control||null}),prueba:()=>ti,reto:()=>ti?.actual()?.id,sesion:()=>JSON.parse(JSON.stringify(Mi.datos())),seleccion:()=>Mn?.actual()?.nombre||null,fichas:()=>Qn.length,ph:i=>i==="mezcla"?gt.m.ph():tt[i].m.ph(),puntoQue(i,e){for(let t=0;t<=60;t+=3)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Ft.domElement)continue;let s=Jo({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return null},pantalla(i){bt.updateMatrixWorld(),Gt.updateMatrixWorld(!0);let[e,t]=i.split(":");if(e==="frasco")return this.puntoQue(mn(new T(tt[t].x,.035,zr)),n=>n.control==="frasco"&&n.id===t);if(e==="gotero"){let n=tt[F.gotero_fuera];return n&&this.puntoQue(mn(n.bulbo.getWorldPosition(new T)),r=>r.control==="gotero")}return e==="envase"?this.puntoQue(mn(new T(Pt.x,Pt.alto*.5,Pt.z)),n=>n.control==="envase"):e==="tira"?this.puntoQue(mn(rt.localToWorld(new T(Ei*.7,.002,0))),n=>n.control==="tira"):e==="zona"?this.puntoQue(mn(rt.localToWorld(new T(_r*.4,.002,0))),n=>n.control==="tira"):e==="pipeta"?(Tn.updateMatrixWorld(!0),this.puntoQue(mn(Tn.localToWorld(new T(0,.12,0))),n=>n.control==="pipeta")):e==="tapa"?(Vi.updateMatrixWorld(!0),this.puntoQue(mn(Vi.localToWorld(new T(0,.006,0))),n=>n.control==="tapa")):e==="vaso"?mn(nf()):e==="bote"?mn(new T(Et.x,Et.alto,Et.z)):e==="boca"?mn(new T(tt[t].x,.08,zr)):e==="punto_tira"?mn(ei()):null},aLaVista(){let i=F.modo==="normal"?sn?.control:null;if(!i)return null;let e=/^(frasco|gotero)_(.+)$/.exec(i),t=e?e[1]==="frasco"?`frasco:${e[2]}`:"gotero":i,n=b=>e?e[1]==="frasco"?b.control==="frasco"&&b.id===e[2]:b.control==="gotero":b.control===i,r=this.pantalla(t);if(!r)return{id:sn.id,c:i,dentro:!1,tocable:!1,libre:!1,flecha:null};let a=Ft.domElement.getBoundingClientRect(),s=Jo({clientX:r.x,clientY:r.y}),o=r.x>=a.left&&r.x<=a.right&&r.y>=a.top&&r.y<=a.bottom,l=!!s&&n(s),c=document.elementFromPoint(r.x,r.y)===Ft.domElement,u=new vt;for(let b of zi[i]?.mallas?.length?zi[i].mallas:pr[i]||[])u.expandByObject(b);let h=1/0,f=-1/0,d=1/0,p=-1/0,_=new T;if(bt.updateMatrixWorld(),!u.isEmpty())for(let b=0;b<8;b++){_.set(b&1?u.max.x:u.min.x,b&2?u.max.y:u.min.y,b&4?u.max.z:u.min.z).project(bt);let x=a.left+(_.x+1)/2*a.width,y=a.top+(1-_.y)/2*a.height;h=Math.min(h,x),f=Math.max(f,x),d=Math.min(d,y),p=Math.max(p,y)}let g=ys?.el&&!ys.el.hidden?ys.el.getBoundingClientRect():null,m=g&&{x:g.left+g.width/2,y:g.bottom},v=m?m.x>=h-12&&m.x<=f+12&&m.y>=d-40&&m.y<=p:null;return{id:sn.id,c:i,dentro:o,tocable:l,libre:c,flecha:v,punta:m&&[Math.round(m.x),Math.round(m.y)],pieza:[h,d,f,p].map(Math.round),x:Math.round(r.x),y:Math.round(r.y)}},pantallaCarta(i){if(!Zn)return null;let e=$t.getBoundingClientRect(),t=Zn.dpr;if(i==="tira"){let r=Zn.tira;return{x:e.left+(r.x0+r.x1)/2/t,y:e.top+(r.y0+(r.y1-r.y0)*.35)/t}}let n=Zn.campos[i-1];return{x:e.left+n.cx/t,y:e.top+(n.rielY+Zn.fh*.5)/t}},bajo:(i,e)=>Jo({clientX:i,clientY:e}),listo:()=>!!on,cambio:Ge,sonido:Wc,cam:()=>bt.position.toArray().map(i=>+i.toFixed(5)),irPaso(i){on.G.paso=i,on.G.marcados=i,Ge()},camaraKit:()=>Zo,ponerCam(i,e){bt.position.set(...i),e&&En.target.set(...e),En.update(),Ts=!0,Ge()},objetivo:()=>En.target.toArray(),viajando:()=>!!yn,vista:()=>ou,quieto:()=>!yn&&!re.gota&&re.k>=1&&!$e.de&&!$e.espera&&Tt.fase==="casa",medidas:()=>({TIRA_LARGO:Ei,ZONA_LARGO:_r,vaso:gt.liq?.total,frasco:tt.agua?.liq.total})};Xp&&Xp!=="frio"&&lv();
