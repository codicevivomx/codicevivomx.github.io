var xr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vm=0,hh=1,xm=2;var Lo=1,ym=2,as=3,Ai=0,ln=1,Sn=2,Zr=0,Qr=1,En=2,dh=3,ph=4,Mm=5;var ss=100,Sm=101,Em=102,Tm=103,wm=104,Am=200,Rm=201,Cm=202,Pm=203,Lm=204,Im=205,Dm=206,Nm=207,Om=208,Fm=209,Um=210,Bm=211,km=212,zm=213,Gm=214,fh=0,mh=1,gh=2,Tc=3,_h=4,bh=5,vh=6,xh=7,Hm=0,Vm=1,jm=2,Ri=0,yh=1,Mh=2,Sh=3,Eh=4,Th=5,wh=6,Ah=7;var Io=301,os=302,wc=303,Ac=304,ls=1e3,cs=1001,Rc=1002,hi=1003,Cc=1004;var ea=1005;var fn=1006,us=1007;var di=1008;var pi=1009,Wm=1010,qm=1011,Do=1012,Rh=1013,Mr=1014,ir=1015,Ci=1016,Ch=1017,Ph=1018,ta=1020,Xm=35902,Ym=35899,Km=1021,Jm=1022,rr=1023,hs=1026,Sr=1027,$m=1028,Lh=1029,na=1030,Ih=1031;var Dh=1033,Pc=33776,Lc=33777,Ic=33778,Dc=33779,Nh=35840,Oh=35841,Fh=35842,Uh=35843,Bh=36196,kh=37492,zh=37496,Gh=37488,Hh=37489,Nc=37490,Vh=37491,jh=37808,Wh=37809,qh=37810,Xh=37811,Yh=37812,Kh=37813,Jh=37814,$h=37815,Zh=37816,Qh=37817,ed=37818,td=37819,nd=37820,id=37821,rd=36492,ad=36494,sd=36495,od=36283,ld=36284,Oc=36285,cd=36286;var ud=2300,Fc=2301;var hd=0,No=1,ds=2;var dd=0,Zm=1,ia="",Ln="srgb",In="srgb-linear",pd="linear",Mt="srgb";var Qm=512,eg=513,tg=514,fd=515,ng=516,ig=517,md=518,gd=519;var _d="300 es",bd=2e3;function Q_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function eb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rg(){let i=Ba("canvas");return i.style.display="block",i}var Mf={},ka=null;function eo(...i){let e="THREE."+i.shift();ka?ka("log",e,...i):console.log(e,...i)}function ag(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){let e="THREE."+(i=ag(i)).shift();if(ka)ka("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){let e="THREE."+(i=ag(i)).shift();if(ka)ka("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vr(...i){let e=i.join(" ");e in Mf||(Mf[e]=!0,Fe(...i))}function sg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var og={[fh]:0,[gh]:6,[_h]:4,[Tc]:5,[mh]:1,[vh]:2,[xh]:7,[bh]:3},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,Fa=Math.PI/180,jr=180/Math.PI;function fi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(hn[255&i]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[255&e]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[63&t|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[255&n]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function vd(i,e){return(i%e+e)%e}function tb(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function nb(i,e,t){return i!==e?(t-i)/(e-i):0}function $s(i,e,t){return(1-t)*i+t*e}function ib(i,e,t,n){return $s(i,e,1-Math.exp(-t*n))}function rb(i,e=1){return e-Math.abs(vd(i,2*e)-e)}function ab(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function sb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function ob(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lb(i,e){return i+Math.random()*(e-i)}function cb(i){return i*(.5-Math.random())}function ub(i){i!==void 0&&(Sf=i);let e=Sf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function hb(i){return i*Fa}function db(i){return i*jr}function pb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mb(i,e,t,n,r){let a=Math.cos,s=Math.sin,l=a(t/2),o=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),f=s((e-n)/2),p=a((n-e)/2),d=s((n-e)/2);switch(r){case"XYX":i.set(l*u,o*h,o*f,l*c);break;case"YZY":i.set(o*f,l*u,o*h,l*c);break;case"ZXZ":i.set(o*h,o*f,l*u,l*c);break;case"XZX":i.set(l*u,o*d,o*p,l*c);break;case"YXY":i.set(o*p,l*u,o*d,l*c);break;case"ZYZ":i.set(o*d,o*p,l*u,l*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,e){if(e.constructor===Float32Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Md(i,e){if(e.constructor===Float32Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var mn={DEG2RAD:Fa,RAD2DEG:jr,generateUUID:fi,clamp:Je,euclideanModulo:vd,mapLinear:tb,inverseLerp:nb,lerp:$s,damp:ib,pingpong:rb,smoothstep:ab,smootherstep:sb,randInt:ob,randFloat:lb,randFloatSpread:cb,seededRandom:ub,degToRad:hb,radToDeg:db,isPowerOfTwo:pb,ceilPowerOfTwo:fb,floorPowerOfTwo:xd,setQuaternionFromProperEuler:mb,normalize:Md,denormalize:yd},Ad=class Ad{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ad.prototype.isVector2=!0;var ae=Ad,_t=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,l){let o=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=a[s+0],p=a[s+1],d=a[s+2],_=a[s+3];if(h!==_||o!==f||c!==p||u!==d){let g=o*f+c*p+u*d+h*_;g<0&&(f=-f,p=-p,d=-d,_=-_,g=-g);let m=1-l;if(g<.9995){let b=Math.acos(g),v=Math.sin(b);m=Math.sin(m*b)/v,o=o*m+f*(l=Math.sin(l*b)/v),c=c*m+p*l,u=u*m+d*l,h=h*m+_*l}else{o=o*m+f*l,c=c*m+p*l,u=u*m+d*l,h=h*m+_*l;let b=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=b,c*=b,u*=b,h*=b}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let l=n[r],o=n[r+1],c=n[r+2],u=n[r+3],h=a[s],f=a[s+1],p=a[s+2],d=a[s+3];return e[t]=l*d+u*h+o*p-c*f,e[t+1]=o*d+u*f+c*h-l*p,e[t+2]=c*d+u*p+l*f-o*h,e[t+3]=u*d-l*h-o*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(r/2),h=l(a/2),f=o(n/2),p=o(r/2),d=o(a/2);switch(s){case"XYZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"YZX":this._x=f*u*h+c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h-f*p*d;break;case"XZY":this._x=f*u*h-c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h+f*p*d;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],f=n+l+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-o)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>l&&n>h){let p=2*Math.sqrt(1+n-l-h);this._w=(u-o)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(l>h){let p=2*Math.sqrt(1+l-n-h);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(o+u)/p}else{let p=2*Math.sqrt(1+h-n-l);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(o+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+s*l+r*c-a*o,this._y=r*u+s*o+a*l-n*c,this._z=a*u+s*c+n*o-r*l,this._w=s*u-n*l-r*o-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,a=-a,s=-s,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rd=class Rd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,l=e.z,o=e.w,c=2*(s*r-l*n),u=2*(l*t-a*r),h=2*(a*n-s*t);return this.x=t+o*c+s*h-l*u,this.y=n+o*u+l*c-a*h,this.z=r+o*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,l=t.y,o=t.z;return this.x=r*o-a*l,this.y=a*s-n*o,this.z=n*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eu.copy(this).projectOnVector(e),this.sub(Eu)}reflect(e){return this.sub(Eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rd.prototype.isVector3=!0;var w=Rd,Eu=new w,Ef=new _t,Cd=class Cd{constructor(e,t,n,r,a,s,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c)}set(e,t,n,r,a,s,l,o,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=a,u[5]=o,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],d=n[8],_=r[0],g=r[3],m=r[6],b=r[1],v=r[4],x=r[7],M=r[2],y=r[5],S=r[8];return a[0]=s*_+l*b+o*M,a[3]=s*g+l*v+o*y,a[6]=s*m+l*x+o*S,a[1]=c*_+u*b+h*M,a[4]=c*g+u*v+h*y,a[7]=c*m+u*x+h*S,a[2]=f*_+p*b+d*M,a[5]=f*g+p*v+d*y,a[8]=f*m+p*x+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*s*u-t*l*c-n*a*u+n*l*o+r*a*c-r*s*o}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*s-l*c,f=l*o-u*a,p=c*a-s*o,d=t*h+n*f+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(l*n-r*s)*_,e[3]=f*_,e[4]=(u*t-r*o)*_,e[5]=(r*a-l*t)*_,e[6]=p*_,e[7]=(n*o-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,l){let o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*s+c*l)+s+e,-r*c,r*o,-r*(-c*s+o*l)+l+t,0,0,1),this}scale(e,t){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tu.makeScale(e,t)),this}rotate(e){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tu.makeRotation(-e)),this}translate(e,t){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cd.prototype.isMatrix3=!0;var je=Cd,Tu=new je,Tf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gb(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Ua(r.r),r.g=Ua(r.g),r.b=Ua(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Tf,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Ln]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Tf,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var it=gb();function Ki(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ua(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var xa,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xa===void 0&&(xa=Ba("canvas")),xa.width=e.width,xa.height=e.height;let r=xa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=xa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Ki(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ki(t[n]/255)):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_b=0,za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(wu(r[s].image)):a.push(wu(r[s]))}else a=wu(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var bb=0,Au=new w,Wt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,l=1023,o=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=fi(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Au).x}get height(){return this.source.getSize(Au).y}get depth(){return this.source.getSize(Au).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Fe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=300,Wt.DEFAULT_ANISOTROPY=1;var Pd=class Pd{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,o=e.elements,c=o[0],u=o[4],h=o[8],f=o[1],p=o[5],d=o[9],_=o[2],g=o[6],m=o[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(p+1)/2,M=(m+1)/2,y=(u+f)/4,S=(h+_)/4,C=(d+g)/4;return v>x&&v>M?v<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(v),r=y/n,a=S/n):x>M?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=y/r,a=C/r):M<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),n=S/a,r=C/a),this.set(n,r,a,t),this}let b=Math.sqrt((g-d)*(g-d)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(h-_)/b,this.z=(f-u)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pd.prototype.isVector4=!0;var xt=Pd,Hl=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Wt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new za(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},to=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ec=class Ec{constructor(e,t,n,r,a,s,l,o,c,u,h,f,p,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c,u,h,f,p,d,_,g)}set(e,t,n,r,a,s,l,o,c,u,h,f,p,d,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=l,m[13]=o,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ya.setFromMatrixColumn(e,0).length(),a=1/ya.setFromMatrixColumn(e,1).length(),s=1/ya.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),l=Math.sin(n),o=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let f=s*u,p=s*h,d=l*u,_=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=p+d*c,t[5]=f-_*c,t[9]=-l*o,t[2]=_-f*c,t[6]=d+p*c,t[10]=s*o}else if(e.order==="YXZ"){let f=o*u,p=o*h,d=c*u,_=c*h;t[0]=f+_*l,t[4]=d*l-p,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-l,t[2]=p*l-d,t[6]=_+f*l,t[10]=s*o}else if(e.order==="ZXY"){let f=o*u,p=o*h,d=c*u,_=c*h;t[0]=f-_*l,t[4]=-s*h,t[8]=d+p*l,t[1]=p+d*l,t[5]=s*u,t[9]=_-f*l,t[2]=-s*c,t[6]=l,t[10]=s*o}else if(e.order==="ZYX"){let f=s*u,p=s*h,d=l*u,_=l*h;t[0]=o*u,t[4]=d*c-p,t[8]=f*c+_,t[1]=o*h,t[5]=_*c+f,t[9]=p*c-d,t[2]=-c,t[6]=l*o,t[10]=s*o}else if(e.order==="YZX"){let f=s*o,p=s*c,d=l*o,_=l*c;t[0]=o*u,t[4]=_-f*h,t[8]=d*h+p,t[1]=h,t[5]=s*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*h+d,t[10]=f-_*h}else if(e.order==="XZY"){let f=s*o,p=s*c,d=l*o,_=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=s*u,t[9]=p*h-d,t[2]=d*h-p,t[6]=l*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vb,e,xb)}lookAt(e,t,n){let r=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),hr.crossVectors(n,kn),hr.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),hr.crossVectors(n,kn)),hr.normalize(),ll.crossVectors(kn,hr),r[0]=hr.x,r[4]=ll.x,r[8]=kn.x,r[1]=hr.y,r[5]=ll.y,r[9]=kn.y,r[2]=hr.z,r[6]=ll.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],d=n[2],_=n[6],g=n[10],m=n[14],b=n[3],v=n[7],x=n[11],M=n[15],y=r[0],S=r[4],C=r[8],N=r[12],A=r[1],z=r[5],D=r[9],O=r[13],G=r[2],K=r[6],q=r[10],U=r[14],j=r[3],ue=r[7],de=r[11],be=r[15];return a[0]=s*y+l*A+o*G+c*j,a[4]=s*S+l*z+o*K+c*ue,a[8]=s*C+l*D+o*q+c*de,a[12]=s*N+l*O+o*U+c*be,a[1]=u*y+h*A+f*G+p*j,a[5]=u*S+h*z+f*K+p*ue,a[9]=u*C+h*D+f*q+p*de,a[13]=u*N+h*O+f*U+p*be,a[2]=d*y+_*A+g*G+m*j,a[6]=d*S+_*z+g*K+m*ue,a[10]=d*C+_*D+g*q+m*de,a[14]=d*N+_*O+g*U+m*be,a[3]=b*y+v*A+x*G+M*j,a[7]=b*S+v*z+x*K+M*ue,a[11]=b*C+v*D+x*q+M*de,a[15]=b*N+v*O+x*U+M*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],d=e[3],_=e[7],g=e[11],m=e[15],b=o*p-c*f,v=l*p-c*h,x=l*f-o*h,M=s*p-c*u,y=s*f-o*u,S=s*h-l*u;return t*(_*b-g*v+m*x)-n*(d*b-g*M+m*y)+r*(d*v-_*M+m*S)-a*(d*x-_*y+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(s*u-l*c)-n*(a*u-l*o)+r*(a*c-s*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],d=e[12],_=e[13],g=e[14],m=e[15],b=t*l-n*s,v=t*o-r*s,x=t*c-a*s,M=n*o-r*l,y=n*c-a*l,S=r*c-a*o,C=u*_-h*d,N=u*g-f*d,A=u*m-p*d,z=h*g-f*_,D=h*m-p*_,O=f*m-p*g,G=b*O-v*D+x*z+M*A-y*N+S*C;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/G;return e[0]=(l*O-o*D+c*z)*K,e[1]=(r*D-n*O-a*z)*K,e[2]=(_*S-g*y+m*M)*K,e[3]=(f*y-h*S-p*M)*K,e[4]=(o*A-s*O-c*N)*K,e[5]=(t*O-r*A+a*N)*K,e[6]=(g*x-d*S-m*v)*K,e[7]=(u*S-f*x+p*v)*K,e[8]=(s*D-l*A+c*C)*K,e[9]=(n*A-t*D-a*C)*K,e[10]=(d*y-_*x+m*b)*K,e[11]=(h*x-u*y-p*b)*K,e[12]=(l*N-s*z-o*C)*K,e[13]=(t*z-n*N+r*C)*K,e[14]=(_*v-d*M-g*b)*K,e[15]=(u*M-h*v+f*b)*K,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,l=e.y,o=e.z,c=a*s,u=a*l;return this.set(c*s+n,c*l-r*o,c*o+r*l,0,c*l+r*o,u*l+n,u*o-r*s,0,c*o-r*l,u*o+r*s,a*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,l=t._z,o=t._w,c=a+a,u=s+s,h=l+l,f=a*c,p=a*u,d=a*h,_=s*u,g=s*h,m=l*h,b=o*c,v=o*u,x=o*h,M=n.x,y=n.y,S=n.z;return r[0]=(1-(_+m))*M,r[1]=(p+x)*M,r[2]=(d-v)*M,r[3]=0,r[4]=(p-x)*y,r[5]=(1-(f+m))*y,r[6]=(g+b)*y,r[7]=0,r[8]=(d+v)*S,r[9]=(g-b)*S,r[10]=(1-(f+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=ya.set(r[0],r[1],r[2]).length(),l=ya.set(r[4],r[5],r[6]).length(),o=ya.set(r[8],r[9],r[10]).length();a<0&&(s=-s),oi.copy(this);let c=1/s,u=1/l,h=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),n.x=s,n.y=l,n.z=o,this}makePerspective(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),d,_;if(o)d=a/(s-a),_=s*a/(s-a);else if(l===2e3)d=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);d=-s/(s-a),_=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),d,_;if(o)d=1/(s-a),_=s/(s-a);else if(l===2e3)d=-2/(s-a),_=-(s+a)/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);d=-1/(s-a),_=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ec.prototype.isMatrix4=!0;var Ue=Ec,ya=new w,oi=new Ue,vb=new w(0,0,0),xb=new w(1,1,1),hr=new w,ll=new w,kn=new w,Af=new Ue,Rf=new _t,Jn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],o=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yb=0,Cf=new w,Ma=new _t,Gi=new Ue,cl=new w,Bs=new w,Mb=new w,Sb=new _t,Pf=new w(1,0,0),Lf=new w(0,1,0),If=new w(0,0,1),Df={type:"added"},Eb={type:"removed"},Sa={type:"childadded",child:null},Ru={type:"childremoved",child:null},Lt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Jn,n=new _t,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new je}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cl.copy(e):cl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Bs,cl,this.up):Gi.lookAt(cl,Bs,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),Ma.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eb),Ru.child=e,this.dispatchEvent(Ru),Ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Mb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Sb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];a(e.shapes,h)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];r.animations.push(a(e.animations,o))}}if(t){let l=s(e.geometries),o=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),p=s(e.animations),d=s(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=r,n;function s(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Lt.DEFAULT_UP=new w(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tb={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Tb)))}return l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},ul={h:0,s:0,l:0};function Cu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=vd(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Cu(s,a,e+1/3),this.g=Cu(s,a,e),this.b=Cu(s,a,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=lg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return it.workingToColorSpace(dn.copy(this),e),65536*Math.round(Je(255*dn.r,0,255))+256*Math.round(Je(255*dn.g,0,255))+Math.round(Je(255*dn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(dn.copy(this),t);let n=dn.r,r=dn.g,a=dn.b,s=Math.max(n,r,a),l=Math.min(n,r,a),o,c,u=(l+s)/2;if(l===s)o=0,c=0;else{let h=s-l;switch(c=u<=.5?h/(s+l):h/(2-s-l),s){case n:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-n)/h+2;break;case a:o=(n-r)/h+4}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e="srgb"){it.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,r=dn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(ul);let n=$s(dr.h,ul.h,t),r=$s(dr.s,ul.s,t),a=$s(dr.l,ul.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Ne;Ne.NAMES=lg;var no=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new w,Hi=new w,Pu=new w,Vi=new w,Ea=new w,Ta=new w,Nf=new w,Lu=new w,Iu=new w,Du=new w,Nu=new xt,Ou=new xt,Fu=new xt,vi=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){li.subVectors(r,t),Hi.subVectors(n,t),Pu.subVectors(e,t);let s=li.dot(li),l=li.dot(Hi),o=li.dot(Pu),c=Hi.dot(Hi),u=Hi.dot(Pu),h=s*c-l*l;if(h===0)return a.set(0,0,0),null;let f=1/h,p=(c*o-l*u)*f,d=(s*u-l*o)*f;return a.set(1-p-d,d,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vi)!==null&&Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,r,a,s,l,o){return this.getBarycoord(e,t,n,r,Vi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Vi.x),o.addScaledVector(s,Vi.y),o.addScaledVector(l,Vi.z),o)}static getInterpolatedAttribute(e,t,n,r,a,s){return Nu.setScalar(0),Ou.setScalar(0),Fu.setScalar(0),Nu.fromBufferAttribute(e,t),Ou.fromBufferAttribute(e,n),Fu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Nu,a.x),s.addScaledVector(Ou,a.y),s.addScaledVector(Fu,a.z),s}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),Hi.subVectors(e,t),li.cross(Hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),.5*li.cross(Hi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,l;Ea.subVectors(r,n),Ta.subVectors(a,n),Lu.subVectors(e,n);let o=Ea.dot(Lu),c=Ta.dot(Lu);if(o<=0&&c<=0)return t.copy(n);Iu.subVectors(e,r);let u=Ea.dot(Iu),h=Ta.dot(Iu);if(u>=0&&h<=u)return t.copy(r);let f=o*h-u*c;if(f<=0&&o>=0&&u<=0&&o-u>0)return s=o/(o-u),t.copy(n).addScaledVector(Ea,s);Du.subVectors(e,a);let p=Ea.dot(Du),d=Ta.dot(Du);if(d>=0&&p<=d)return t.copy(a);let _=p*c-o*d;if(_<=0&&c>=0&&d<=0)return l=c/(c-d),t.copy(n).addScaledVector(Ta,l);let g=u*d-p*h;if(g<=0&&h-u>=0&&p-d>=0)return Nf.subVectors(a,r),l=(h-u)/(h-u+(p-d)),t.copy(r).addScaledVector(Nf,l);let m=1/(g+_+f);return s=_*m,l=f*m,t.copy(n).addScaledVector(Ea,s).addScaledVector(Ta,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,ci):ci.fromBufferAttribute(a,s),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),dl.subVectors(this.max,ks),wa.subVectors(e.a,ks),Aa.subVectors(e.b,ks),Ra.subVectors(e.c,ks),pr.subVectors(Aa,wa),fr.subVectors(Ra,Aa),kr.subVectors(wa,Ra);let t=[0,-pr.z,pr.y,0,-fr.z,fr.y,0,-kr.z,kr.y,pr.z,0,-pr.x,fr.z,0,-fr.x,kr.z,0,-kr.x,-pr.y,pr.x,0,-fr.y,fr.x,0,-kr.y,kr.x,0];return!!Uu(t,wa,Aa,Ra,dl)&&(t=[1,0,0,0,1,0,0,0,1],!!Uu(t,wa,Aa,Ra,dl)&&(pl.crossVectors(pr,fr),t=[pl.x,pl.y,pl.z],Uu(t,wa,Aa,Ra,dl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ci).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new w,new w,new w,new w,new w,new w,new w,new w],ci=new w,hl=new bt,wa=new w,Aa=new w,Ra=new w,pr=new w,fr=new w,kr=new w,ks=new w,dl=new w,pl=new w,zr=new w;function Uu(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){zr.fromArray(i,a);let l=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),o=e.dot(zr),c=t.dot(zr),u=n.dot(zr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var ew=wb();function wb(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[256|o]=32768,r[o]=24,r[256|o]=24):c<-14?(n[o]=1024>>-c-14,n[256|o]=1024>>-c-14|32768,r[o]=-c-1,r[256|o]=-c-1):c<=15?(n[o]=c+15<<10,n[256|o]=c+15<<10|32768,r[o]=13,r[256|o]=13):c<128?(n[o]=31744,n[256|o]=64512,r[o]=24,r[256|o]=24):(n[o]=31744,n[256|o]=64512,r[o]=13,r[256|o]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[o]=c|u}for(let o=1024;o<2048;++o)a[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var Gt=new w,fl=new ae,Ab=0,Ft=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ab++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}};var io=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ro=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rb=new bt,zs=new w,Bu=new w,sn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rb.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(zs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Bu)),this.expandByPoint(zs.copy(e.center).sub(Bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cb=0,Kn=new Ue,ku=new Lt,Ca=new w,zn=new bt,Gs=new bt,tn=new w,pt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cb++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q_(e)?ro:io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new je().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return ku.lookAt(e),ku.updateMatrix(),this.applyMatrix4(ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];Gs.setFromBufferAttribute(l),this.morphTargetsRelative?(tn.addVectors(zn.min,Gs.min),zn.expandByPoint(tn),tn.addVectors(zn.max,Gs.max),zn.expandByPoint(tn)):(zn.expandByPoint(Gs.min),zn.expandByPoint(Gs.max))}zn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)tn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)tn.fromBufferAttribute(l,c),o&&(Ca.fromBufferAttribute(e,c),tn.add(Ca)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let l=[],o=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)l[N]=new w,o[N]=new w;let u=new w,h=new w,f=new w,p=new ae,d=new ae,_=new ae,g=new w,m=new w;function b(N,A,z){c[N]=c[A]=c[z]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,z),p.fromBufferAttribute(a,N),d.fromBufferAttribute(a,A),_.fromBufferAttribute(a,z),h.sub(u),f.sub(u),d.sub(p),_.sub(p);let D=1/(d.x*_.y-_.x*d.y);isFinite(D)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(D),l[N].add(g),l[A].add(g),l[z].add(g),o[N].add(m),o[A].add(m),o[z].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,A=v.length;N<A;++N){let z=v[N],D=z.start;for(let O=D,G=D+z.count;O<G;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new w,M=new w,y=new w,S=new w;function C(N){y.fromBufferAttribute(r,N),S.copy(y);let A=l[N];x.copy(A),x.sub(y.multiplyScalar(y.dot(A))).normalize(),M.crossVectors(S,A);let z=M.dot(o[N])<0?-1:1;s.setXYZW(N,x.x,x.y,x.z,z)}for(let N=0,A=n.count;N<A;++N)c[N]&&C(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new w,a=new w,s=new w,l=new w,o=new w,c=new w,u=new w,h=new w;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),l.fromBufferAttribute(n,d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(u),o.add(u),c.add(u),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,f=new c.constructor(o.length*u),p=0,d=0;for(let _=0,g=o.length;_<g;_++){p=l.isInterleavedBufferAttribute?o[_]*l.data.stride+l.offset:o[_]*u;for(let m=0;m<u;m++)f[d++]=c[p++]}return new Ft(f,u,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let o=e(r[l],n);t.setAttribute(l,o)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let u=0,h=c.length;u<h;u++){let f=e(c[u],n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let c=s[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let r={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[o]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Of(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Of(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Of(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var xn=new w,_r=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.data.array)}},zu=new w,Pb=new w,Lb=new je,an=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zu.subVectors(n,t).cross(Pb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(zu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lb.getNormalMatrix(e),r=this.coplanarPoint(zu).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pa,Ib=0,yn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Fe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let o=a[l];delete o.metadata,s.push(o)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new an().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qr=class extends yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hs=new w,La=new w,Ia=new w,Da=new ae,Vs=new ae,cg=new Ue,ml=new w,js=new w,gl=new w,Ff=new ae,Gu=new ae,Uf=new ae,Va=class extends Lt{constructor(e=new qr){if(super(),this.isSprite=!0,this.type="Sprite",Pa===void 0){Pa=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wr(t,5);Pa.setIndex([0,1,2,0,2,3]),Pa.setAttribute("position",new _r(n,3,0,!1)),Pa.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=Pa,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),La.setFromMatrixScale(this.matrixWorld),cg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&La.multiplyScalar(-Ia.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;_l(ml.set(-.5,-.5,0),Ia,s,La,r,a),_l(js.set(.5,-.5,0),Ia,s,La,r,a),_l(gl.set(.5,.5,0),Ia,s,La,r,a),Ff.set(0,0),Gu.set(1,0),Uf.set(1,1);let l=e.ray.intersectTriangle(ml,js,gl,!1,Hs);if(l===null&&(_l(js.set(-.5,.5,0),Ia,s,La,r,a),Gu.set(0,1),l=e.ray.intersectTriangle(ml,gl,js,!1,Hs),l===null))return;let o=e.ray.origin.distanceTo(Hs);o<e.near||o>e.far||t.push({distance:o,point:Hs.clone(),uv:vi.getInterpolation(Hs,ml,js,gl,Ff,Gu,Uf,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function _l(i,e,t,n,r,a){Da.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Vs.x=a*Da.x-r*Da.y,Vs.y=r*Da.x+a*Da.y):Vs.copy(Da),i.copy(e),i.x+=Vs.x,i.y+=Vs.y,i.applyMatrix4(cg)}var tw=new w,nw=new w;var Wi=new w,Hu=new w,bl=new w,vl=new w,Mi=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hu.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(Hu);let a=.5*e.distanceTo(t),s=-this.direction.dot(bl),l=vl.dot(this.direction),o=-vl.dot(bl),c=vl.lengthSq(),u=Math.abs(1-s*s),h,f,p,d;if(u>0)if(h=s*o-l,f=s*l-o,d=a*u,h>=0)if(f>=-d)if(f<=d){let _=1/u;h*=_,f*=_,p=h*(h+s*f+2*l)+f*(s*h+f+2*o)+c}else f=a,h=Math.max(0,-(s*f+l)),p=-h*h+f*(f+2*o)+c;else f=-a,h=Math.max(0,-(s*f+l)),p=-h*h+f*(f+2*o)+c;else f<=-d?(h=Math.max(0,-(-s*a+l)),f=h>0?-a:Math.min(Math.max(-a,-o),a),p=-h*h+f*(f+2*o)+c):f<=d?(h=0,f=Math.min(Math.max(-a,-o),a),p=f*(f+2*o)+c):(h=Math.max(0,-(s*a+l)),f=h>0?a:Math.min(Math.max(-a,-o),a),p=-h*h+f*(f+2*o)+c);else f=s>0?-a:a,h=Math.max(0,-(s*f+l)),p=-h*h+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Hu).addScaledVector(bl,f),p}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),r=Wi.dot(Wi)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=n-s,o=n+s;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(l=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),n>o||l>r?null:((l>n||n!=n)&&(n=l),(o<r||r!=r)&&(r=o),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-s.x,f=e.y-s.y,p=e.z-s.z,d=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=n.x-s.x,b=n.y-s.y,v=n.z-s.z,x=Math.abs(o),M=Math.abs(c),y=Math.abs(u),S,C,N,A,z,D,O,G,K,q,U,j;if(x>=M&&x>=y?(N=o,D=h,K=d,j=m,o>=0?(S=c,C=u,A=f,z=p,O=_,G=g,q=b,U=v):(S=u,C=c,A=p,z=f,O=g,G=_,q=v,U=b)):M>=y?(N=c,D=f,K=_,j=b,c>=0?(S=u,C=o,A=p,z=h,O=g,G=d,q=v,U=m):(S=o,C=u,A=h,z=p,O=d,G=g,q=m,U=v)):(N=u,D=p,K=g,j=v,u>=0?(S=o,C=c,A=h,z=f,O=d,G=_,q=m,U=b):(S=c,C=o,A=f,z=h,O=_,G=d,q=b,U=m)),N===0)return null;let ue=S/N,de=C/N,be=A-ue*D,$=z-de*D,le=O-ue*K,oe=G-de*K,pe=q-ue*j,xe=U-de*j,fe=pe*oe-xe*le,Te=be*xe-$*pe,Le=le*$-oe*be;if(r){if(fe<0||Te<0||Le<0)return null}else if((fe<0||Te<0||Le<0)&&(fe>0||Te>0||Le>0))return null;let Q=fe+Te+Le;if(Q===0)return null;let H=1/N*(fe*D+Te*K+Le*j);return(Q>0?H<0:H>0)?null:this.at(H/Q,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bf=new Ue,Gr=new Mi,xl=new sn,kf=new w,yl=new w,Ml=new w,Sl=new w,Vu=new w,El=new w,zf=new w,Tl=new w,ft=class extends Lt{constructor(e=new pt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){El.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let u=l[o],h=a[o];u!==0&&(Vu.fromBufferAttribute(h,e),s?El.addScaledVector(Vu,u):El.addScaledVector(Vu.sub(t),u))}t.add(El)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(a),Gr.copy(e.ray).recast(e.near),xl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(xl,kf)===null||Gr.origin.distanceToSquared(kf)>(e.far-e.near)**2))return;Bf.copy(a).invert(),Gr.copy(e.ray).applyMatrix4(Bf),n.boundingBox!==null&&Gr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Gr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,f=a.groups,p=a.drawRange;if(l!==null)if(Array.isArray(s))for(let d=0,_=f.length;d<_;d++){let g=f[d],m=s[g.materialIndex];for(let b=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));b<v;b+=3)r=wl(this,m,e,n,c,u,h,l.getX(b),l.getX(b+1),l.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);d<_;d+=3)r=wl(this,s,e,n,c,u,h,l.getX(d),l.getX(d+1),l.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(o!==void 0)if(Array.isArray(s))for(let d=0,_=f.length;d<_;d++){let g=f[d],m=s[g.materialIndex];for(let b=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));b<v;b+=3)r=wl(this,m,e,n,c,u,h,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);d<_;d+=3)r=wl(this,s,e,n,c,u,h,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function Db(i,e,t,n,r,a,s,l){let o;if(o=e.side===1?n.intersectTriangle(s,a,r,!0,l):n.intersectTriangle(r,a,s,e.side===0,l),o===null)return null;Tl.copy(l),Tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tl);return c<t.near||c>t.far?null:{distance:c,point:Tl.clone(),object:i}}function wl(i,e,t,n,r,a,s,l,o,c){i.getVertexPosition(l,yl),i.getVertexPosition(o,Ml),i.getVertexPosition(c,Sl);let u=Db(i,e,t,n,yl,Ml,Sl,zf);if(u){let h=new w;vi.getBarycoord(zf,yl,Ml,Sl,h),r&&(u.uv=vi.getInterpolatedAttribute(r,l,o,c,h,new ae)),a&&(u.uv1=vi.getInterpolatedAttribute(a,l,o,c,h,new ae)),s&&(u.normal=vi.getInterpolatedAttribute(s,l,o,c,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new w,materialIndex:0};vi.getNormal(yl,Ml,Sl,f.normal),u.face=f,u.barycoord=h}return u}var Ws=new xt,Gf=new xt,Hf=new xt,Nb=new xt,Vf=new Ue,Al=new w,ju=new sn,jf=new Ue,Wu=new Mi,ao=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Al),this.boundingBox.expandByPoint(Al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Al),this.boundingSphere.expandByPoint(Al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ju.copy(this.boundingSphere),ju.applyMatrix4(r),e.ray.intersectsSphere(ju)!==!1&&(jf.copy(r).invert(),Wu.copy(e.ray).applyMatrix4(jf),this.boundingBox!==null&&Wu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Gf.fromBufferAttribute(r.attributes.skinIndex,e),Hf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ws.copy(t),t.set(0,0,0,0)):(Ws.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ws.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Hf.getComponent(a);if(s!==0){let l=Gf.getComponent(a);Vf.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Nb.copy(Ws).applyMatrix4(Vf),s)}}return t.isVector4&&(t.w=Ws.w),t.applyMatrix4(this.bindMatrixInverse)}},ja=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wa=class extends Wt{constructor(e=null,t=1,n=1,r,a,s,l,o,c=1003,u=1003,h,f){super(null,s,l,o,c,u,r,a,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wf=new Ue,Ob=new Ue,so=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let l=e[a]?e[a].matrixWorld:Ob;Wf.multiplyMatrices(l,t[a]),Wf.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wa(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Fe("Skeleton: No bone found with UUID:",a),s=new ja),this.bones.push(s),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},Ji=class extends Ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Na=new Ue,qf=new Ue,Rl=[],Xf=new bt,Fb=new Ue,qs=new ft,Xs=new sn,oo=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Na),Xf.copy(e.boundingBox).applyMatrix4(Na),this.boundingBox.union(Xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Na),Xs.copy(e.boundingSphere).applyMatrix4(Na),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Na),qf.multiplyMatrices(n,Na),qs.matrixWorld=qf,qs.raycast(e,Rl);for(let s=0,l=Rl.length;s<l;s++){let o=Rl[s];o.instanceId=a,o.object=this,t.push(o)}Rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let l=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hr=new sn,Ub=new ae(.5,.5),Cl=new w,$i=class{constructor(e=new an,t=new an,n=new an,r=new an,a=new an,s=new an){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],l=a[1],o=a[2],c=a[3],u=a[4],h=a[5],f=a[6],p=a[7],d=a[8],_=a[9],g=a[10],m=a[11],b=a[12],v=a[13],x=a[14],M=a[15];if(r[0].setComponents(c-s,p-u,m-d,M-b).normalize(),r[1].setComponents(c+s,p+u,m+d,M+b).normalize(),r[2].setComponents(c+l,p+h,m+_,M+v).normalize(),r[3].setComponents(c-l,p-h,m-_,M-v).normalize(),n)r[4].setComponents(o,f,g,x).normalize(),r[5].setComponents(c-o,p-f,m-g,M-x).normalize();else if(r[4].setComponents(c-o,p-f,m-g,M-x).normalize(),t===2e3)r[5].setComponents(c+o,p+f,m+g,M+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(o,f,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);let t=Ub.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cl.x=r.normal.x>0?e.max.x:e.min.x,Cl.y=r.normal.y>0?e.max.y:e.min.y,Cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yf=new Ue,lo=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Yf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new $i),n[r].setFromProjectionMatrix(Yf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $i),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let l=a[this.index];s.push(l),this.index++,l.start=e,l.count=t,l.z=n,l.index=r}reset(){this.list.length=0,this.index=0}},iw=new Ue,rw=new Ne(1,1,1),aw=new $i,sw=new lo,ow=new bt,lw=new sn,cw=new w,uw=new w,hw=new w,dw=new w,pw=new Qu,fw=new ft;var br=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jl=new w,Wl=new w,Kf=new Ue,Ys=new Mi,Pl=new sn,qu=new w,Jf=new w,Xr=class extends Lt{constructor(e=new pt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)jl.fromBufferAttribute(t,r-1),Wl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=jl.distanceTo(Wl);e.setAttribute("lineDistance",new ke(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(r),Pl.radius+=a,e.ray.intersectsSphere(Pl)===!1)return;Kf.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Kf);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let d=f,_=p-1;d<_;d+=c){let g=u.getX(d),m=u.getX(d+1),b=Ll(this,e,Ys,o,g,m,d);b&&t.push(b)}if(this.isLineLoop){let d=u.getX(p-1),_=u.getX(f),g=Ll(this,e,Ys,o,d,_,p-1);g&&t.push(g)}}else{let f=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let d=f,_=p-1;d<_;d+=c){let g=Ll(this,e,Ys,o,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=Ll(this,e,Ys,o,p-1,f,p-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Ll(i,e,t,n,r,a,s){let l=i.geometry.attributes.position;if(jl.fromBufferAttribute(l,r),Wl.fromBufferAttribute(l,a),t.distanceSqToSegment(jl,Wl,qu,Jf)>n)return;qu.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(qu);return o<e.near||o>e.far?void 0:{distance:o,point:Jf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var $f=new w,Zf=new w,Yr=class extends Xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)$f.fromBufferAttribute(t,r),Zf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+$f.distanceTo(Zf);e.setAttribute("lineDistance",new ke(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends Xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Si=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qf=new Ue,eh=new Mi,Il=new sn,Dl=new w,Zi=class extends Lt{constructor(e=new pt,t=new Si){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),Il.radius+=a,e.ray.intersectsSphere(Il)===!1)return;Qf.copy(r).invert(),eh.copy(e.ray).applyMatrix4(Qf);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);h<f;h++){let p=c.getX(h);Dl.fromBufferAttribute(u,p),em(Dl,p,o,r,e,t,this)}else for(let h=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);h<f;h++)Dl.fromBufferAttribute(u,h),em(Dl,h,o,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function em(i,e,t,n,r,a,s){let l=eh.distanceSqToPoint(i);if(l<t){let o=new w;eh.closestPointToPoint(i,o),o.applyMatrix4(n);let c=r.ray.origin.distanceTo(o);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var uo=class extends Wt{constructor(e=[],t=301,n,r,a,s,l,o,c,u){super(e,t,n,r,a,s,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends Wt{constructor(e,t,n,r,a,s,l,o,c){super(e,t,n,r,a,s,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Wt{constructor(e,t,n=1014,r,a,s,l=1003,o=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ho=class extends Qi{constructor(e,t=1014,n=301,r,a,s=1003,l=1003,o,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class i extends pt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let o=[],c=[],u=[],h=[],f=0,p=0;function d(_,g,m,b,v,x,M,y,S,C,N){let A=x/S,z=M/C,D=x/2,O=M/2,G=y/2,K=S+1,q=C+1,U=0,j=0,ue=new w;for(let de=0;de<q;de++){let be=de*z-O;for(let $=0;$<K;$++){let le=$*A-D;ue[_]=le*b,ue[g]=be*v,ue[m]=G,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[g]=0,ue[m]=y>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push($/S),h.push(1-de/C),U+=1}}for(let de=0;de<C;de++)for(let be=0;be<S;be++){let $=f+be+K*de,le=f+be+K*(de+1),oe=f+(be+1)+K*(de+1),pe=f+(be+1)+K*de;o.push($,le,pe),o.push(le,oe,pe),j+=6}l.addGroup(p,j,N),p+=j,f+=U}d("z","y","x",-1,-1,n,t,e,s,a,0),d("z","y","x",1,-1,n,t,-e,s,a,1),d("x","z","y",1,1,e,n,t,r,s,2),d("x","z","y",1,-1,e,n,-t,r,s,3),d("x","y","z",1,-1,e,t,n,r,a,4),d("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(o),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ql=class i extends pt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],l=[],o=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,d=2*n+a,_=r+1,g=new w,m=new w;for(let b=0;b<=d;b++){let v=0,x=0,M=0,y=0;if(b<=n){let N=b/n,A=N*Math.PI/2;x=-u-e*Math.cos(A),M=e*Math.sin(A),y=-e*Math.cos(A),v=N*h}else if(b<=n+a){let N=(b-n)/a;x=N*t-u,M=e,y=0,v=h+N*f}else{let N=(b-n-a)/n,A=N*Math.PI/2;x=u+e*Math.sin(A),M=e*Math.cos(A),y=e*Math.sin(A),v=h+f+N*h}let S=Math.max(0,Math.min(1,v/p)),C=0;b===0?C=.5/r:b===d&&(C=-.5/r);for(let N=0;N<=r;N++){let A=N/r,z=A*Math.PI*2,D=Math.sin(z),O=Math.cos(z);m.x=-M*O,m.y=x,m.z=M*D,l.push(m.x,m.y,m.z),g.set(-M*O,y,M*D),g.normalize(),o.push(g.x,g.y,g.z),c.push(A+C,S)}if(b>0){let N=(b-1)*_;for(let A=0;A<r;A++){let z=N+A,D=N+A+1,O=b*_+A,G=b*_+A+1;s.push(z,D,O),s.push(D,G,O)}}}this.setIndex(s),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Xl=class i extends pt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],o=[],c=new w,u=new ae;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,o.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$n=class i extends pt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,l=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:o};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],f=[],p=[],d=0,_=[],g=n/2,m=0;function b(v){let x=d,M=new ae,y=new w,S=0,C=v===!0?e:t,N=v===!0?1:-1;for(let z=1;z<=r;z++)h.push(0,g*N,0),f.push(0,N,0),p.push(.5,.5),d++;let A=d;for(let z=0;z<=r;z++){let D=z/r*o+l,O=Math.cos(D),G=Math.sin(D);y.x=C*G,y.y=g*N,y.z=C*O,h.push(y.x,y.y,y.z),f.push(0,N,0),M.x=.5*O+.5,M.y=.5*G*N+.5,p.push(M.x,M.y),d++}for(let z=0;z<r;z++){let D=x+z,O=A+z;v===!0?u.push(O,O+1,D):u.push(O+1,O,D),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}(function(){let v=new w,x=new w,M=0,y=(t-e)/n;for(let S=0;S<=a;S++){let C=[],N=S/a,A=N*(t-e)+e;for(let z=0;z<=r;z++){let D=z/r,O=D*o+l,G=Math.sin(O),K=Math.cos(O);x.x=A*G,x.y=-N*n+g,x.z=A*K,h.push(x.x,x.y,x.z),v.set(G,y,K).normalize(),f.push(v.x,v.y,v.z),p.push(D,1-N),C.push(d++)}_.push(C)}for(let S=0;S<r;S++)for(let C=0;C<a;C++){let N=_[C][S],A=_[C+1][S],z=_[C+1][S+1],D=_[C][S+1];(e>0||C!==0)&&(u.push(N,A,D),M+=3),(t>0||C!==a-1)&&(u.push(A,z,D),M+=3)}c.addGroup(m,M,0),m+=M})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yl=class i extends $n{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,n,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vr=class i extends pt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function l(p,d,_,g){let m=g+1,b=[];for(let v=0;v<=m;v++){b[v]=[];let x=p.clone().lerp(_,v/m),M=d.clone().lerp(_,v/m),y=m-v;for(let S=0;S<=y;S++)b[v][S]=S===0&&v===m?x:x.clone().lerp(M,S/y)}for(let v=0;v<m;v++)for(let x=0;x<2*(m-v)-1;x++){let M=Math.floor(x/2);x%2==0?(o(b[v][M+1]),o(b[v+1][M]),o(b[v][M])):(o(b[v][M+1]),o(b[v+1][M+1]),o(b[v+1][M]))}}function o(p){a.push(p.x,p.y,p.z)}function c(p,d){let _=3*p;d.x=e[_+0],d.y=e[_+1],d.z=e[_+2]}function u(p,d,_,g){g<0&&p.x===1&&(s[d]=p.x-1),_.x===0&&_.z===0&&(s[d]=g/2/Math.PI+.5)}function h(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new w,_=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],_),c(t[m+2],g),l(d,_,g,p)})(r),(function(p){let d=new w;for(let _=0;_<a.length;_+=3)d.x=a[_+0],d.y=a[_+1],d.z=a[_+2],d.normalize().multiplyScalar(p),a[_+0]=d.x,a[_+1]=d.y,a[_+2]=d.z})(n),(function(){let p=new w;for(let d=0;d<a.length;d+=3){p.x=a[d+0],p.y=a[d+1],p.z=a[d+2];let _=h(p)/2/Math.PI+.5,g=f(p)/Math.PI+.5;s.push(_,1-g)}(function(){let d=new w,_=new w,g=new w,m=new w,b=new ae,v=new ae,x=new ae;for(let M=0,y=0;M<a.length;M+=9,y+=6){d.set(a[M+0],a[M+1],a[M+2]),_.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),b.set(s[y+0],s[y+1]),v.set(s[y+2],s[y+3]),x.set(s[y+4],s[y+5]),m.copy(d).add(_).add(g).divideScalar(3);let S=h(m);u(b,y+0,d,S),u(v,y+2,_,S),u(x,y+4,g,S)}})(),(function(){for(let d=0;d<s.length;d+=6){let _=s[d+0],g=s[d+2],m=s[d+4],b=Math.max(_,g,m),v=Math.min(_,g,m);b>.9&&v<.1&&(_<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),m<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(a.slice(),3)),this.setAttribute("uv",new ke(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Kl=class i extends vr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Nl=new w,Ol=new w,Xu=new w,Fl=new vi,Xa=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Fa*t),s=e.getIndex(),l=e.getAttribute("position"),o=s?s.count:l.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,p=[];for(let d=0;d<o;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:_,b:g,c:m}=Fl;if(_.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),m.fromBufferAttribute(l,c[2]),Fl.getNormal(Xu),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let b=0;b<3;b++){let v=(b+1)%3,x=h[b],M=h[v],y=Fl[u[b]],S=Fl[u[v]],C=`${x}_${M}`,N=`${M}_${x}`,A=f.get(N);A?(Xu.dot(A.normal)<=a&&(p.push(y.x,y.y,y.z),p.push(S.x,S.y,S.z)),f.set(N,null)):f.has(C)||f.set(C,{index0:c[b],index1:c[v],normal:Xu.clone()})}}for(let d of f.values())if(d){let{index0:_,index1:g}=d;Nl.fromBufferAttribute(l,_),Ol.fromBufferAttribute(l,g),p.push(Nl.x,Nl.y,Nl.z),p.push(Ol.x,Ol.y,Ol.z)}this.setAttribute("position",new ke(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let l,o=0,c=a-1;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-s,l<0)o=r+1;else{if(!(l>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),o=t||(s.isVector2?new ae:new w);return o.copy(l).sub(s).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],l=new w,o=new Ue;for(let p=0;p<=e;p++){let d=p/e;r[p]=this.getTangentAt(d,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),l.crossVectors(r[p-1],r[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(Je(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(o.makeRotationAxis(l,d))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(Je(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(p=-p);for(let d=1;d<=e;d++)a[d].applyMatrix4(o.makeRotationAxis(r[d],p*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends Hn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new ae){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=o-this.aX,p=c-this.aY;o=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends Ya{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Sd(){let i=0,e=0,t=0,n=0;function r(a,s,l,o){i=a,e=l,t=-3*a+3*s-2*l-o,n=2*a-2*s+l+o}return{initCatmullRom:function(a,s,l,o,c){r(s,l,c*(l-a),c*(o-s))},initNonuniformCatmullRom:function(a,s,l,o,c,u,h){let f=(s-a)/c-(l-a)/(c+u)+(l-s)/u,p=(l-s)/u-(o-s)/(u+h)+(o-l)/h;f*=u,p*=u,r(s,l,f,p)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var tm=new w,nm=new w,Yu=new Sd,Ku=new Sd,Ju=new Sd,$l=class extends Hn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,o,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?l=r[(c-1)%a]:(nm.subVectors(r[0],r[1]).add(r[0]),l=nm);let h=r[c%a],f=r[(c+1)%a];if(this.closed||c+2<a?o=r[(c+2)%a]:(tm.subVectors(r[a-1],r[a-2]).add(r[a-1]),o=tm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(o),p);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),Yu.initNonuniformCatmullRom(l.x,h.x,f.x,o.x,d,_,g),Ku.initNonuniformCatmullRom(l.y,h.y,f.y,o.y,d,_,g),Ju.initNonuniformCatmullRom(l.z,h.z,f.z,o.z,d,_,g)}else this.curveType==="catmullrom"&&(Yu.initCatmullRom(l.x,h.x,f.x,o.x,this.tension),Ku.initCatmullRom(l.y,h.y,f.y,o.y,this.tension),Ju.initCatmullRom(l.z,h.z,f.z,o.z,this.tension));return n.set(Yu.calc(u),Ku.calc(u),Ju.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function im(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),l=i*i;return(2*t-2*n+a+s)*(i*l)+(-3*t+3*n-2*a-s)*l+a*i+t}function Bb(i,e){let t=1-i;return t*t*e}function kb(i,e){return 2*(1-i)*i*e}function zb(i,e){return i*i*e}function Zs(i,e,t,n){return Bb(i,e)+kb(i,t)+zb(i,n)}function Gb(i,e){let t=1-i;return t*t*t*e}function Hb(i,e){let t=1-i;return 3*t*t*i*e}function Vb(i,e){return 3*(1-i)*i*i*e}function jb(i,e){return i*i*i*e}function Qs(i,e,t,n,r){return Gb(i,e)+Hb(i,t)+Vb(i,n)+jb(i,r)}var fo=class extends Hn{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(Qs(e,r.x,a.x,s.x,l.x),Qs(e,r.y,a.y,s.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends Hn{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(Qs(e,r.x,a.x,s.x,l.x),Qs(e,r.y,a.y,s.y,l.y),Qs(e,r.z,a.z,s.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mo=class extends Hn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends Hn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Hn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Zs(e,r.x,a.x,s.x),Zs(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Hn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Zs(e,r.x,a.x,s.x),Zs(e,r.y,a.y,s.y),Zs(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,o=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(im(l,o.x,c.x,u.x,h.x),im(l,o.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:$l,CubicBezierCurve:fo,CubicBezierCurve3:Zl,EllipseCurve:Ya,LineCurve:mo,LineCurve3:Ql,QuadraticBezierCurve:go,QuadraticBezierCurve3:_o,SplineCurve:bo}),tc=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,l=this.curves[a],o=l.getLength(),c=o===0?0:1-s/o;return l.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ec[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},vo=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new go(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let l=new fo(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,l,o),this}absellipse(e,t,n,r,a,s,l,o){let c=new Ya(e,t,n,r,a,s,l,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xo=class extends vo{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new vo().fromJSON(r))}return this}};function Wb(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=ug(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,o,c;if(n&&(a=Jb(i,e,a,t)),i.length>80*t){l=i[0],o=i[1];let u=l,h=o;for(let f=t;f<r;f+=t){let p=i[f],d=i[f+1];p<l&&(l=p),d<o&&(o=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-l,h-o),c=c!==0?32767/c:0}return yo(a,s,t,l,o,c,0),s}function ug(i,e,t,n,r){let a;if(r===ov(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=rm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=rm(s/n|0,i[s],i[s+1],a);return a&&Ka(a,a.next)&&(So(a),a=a.next),a}function Kr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ka(n,n.next)&&Ot(n.prev,n,n.next)!==0)n=n.next;else{if(So(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function yo(i,e,t,n,r,a,s){if(!i)return;!s&&a&&tv(i,n,r,a);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(a?Xb(i,n,r,a):qb(i))e.push(o.i,i.i,c.i),So(i),i=c.next,l=c.next;else if((i=c)===l){s?s===1?yo(i=Yb(Kr(i),e),e,t,n,r,a,2):s===2&&Kb(i,e,t,n,r,a):yo(Kr(i),e,t,n,r,a,1);break}}}function qb(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(l,o,c),f=Math.max(r,a,s),p=Math.max(l,o,c),d=n.next;for(;d!==e;){if(d.x>=u&&d.x<=f&&d.y>=h&&d.y<=p&&Ks(r,l,a,o,s,c,d.x,d.y)&&Ot(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Xb(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Ot(r,a,s)>=0)return!1;let l=r.x,o=a.x,c=s.x,u=r.y,h=a.y,f=s.y,p=Math.min(l,o,c),d=Math.min(u,h,f),_=Math.max(l,o,c),g=Math.max(u,h,f),m=th(p,d,e,t,n),b=th(_,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=b;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&Ks(l,u,o,h,c,f,v.x,v.y)&&Ot(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Ks(l,u,o,h,c,f,x.x,x.y)&&Ot(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&Ks(l,u,o,h,c,f,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=_&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Ks(l,u,o,h,c,f,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Yb(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ka(n,r)&&dg(n,t,t.next,r)&&Mo(n,r)&&Mo(r,n)&&(e.push(n.i,t.i,r.i),So(t),So(t.next),t=i=r),t=t.next}while(t!==i);return Kr(t)}function Kb(i,e,t,n,r,a){let s=i;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&rv(s,l)){let o=pg(s,l);return s=Kr(s,s.next),o=Kr(o,o.next),yo(s,e,t,n,r,a,0),void yo(o,e,t,n,r,a,0)}l=l.next}s=s.next}while(s!==i)}function Jb(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let l=ug(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);l===l.next&&(l.steiner=!0),r.push(iv(l))}r.sort($b);for(let a=0;a<r.length;a++)t=Zb(r[a],t);return t}function $b(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Zb(i,e){let t=Qb(i,e);if(!t)return e;let n=pg(t,i);return Kr(n,n.next),Kr(t,t.next)}function Qb(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(Ka(i,t))return t;do{if(Ka(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&hg(r<c?n:s,r,o,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Mo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&ev(a,t)))&&(a=t,u=h)}t=t.next}while(t!==l);return a}function ev(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function tv(i,e,t,n){let r=i;do r.z===0&&(r.z=th(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,nv(r)}function nv(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,l=0;for(let c=0;c<t&&(l++,s=s.nextZ,s);c++);let o=t;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,l--):(n=s,s=s.nextZ,o--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function th(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function iv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hg(i,e,t,n,r,a,s,l){return(r-s)*(e-l)>=(i-s)*(a-l)&&(i-s)*(n-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(n-l)}function Ks(i,e,t,n,r,a,s,l){return!(i===s&&e===l)&&hg(i,e,t,n,r,a,s,l)}function rv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!av(i,e)&&(Mo(i,e)&&Mo(e,i)&&sv(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Ka(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ka(i,e){return i.x===e.x&&i.y===e.y}function dg(i,e,t,n){let r=Bl(Ot(i,e,t)),a=Bl(Ot(i,e,n)),s=Bl(Ot(t,n,i)),l=Bl(Ot(t,n,e));return r!==a&&s!==l||!(r!==0||!Ul(i,t,e))||!(a!==0||!Ul(i,n,e))||!(s!==0||!Ul(t,i,n))||!(l!==0||!Ul(t,e,n))}function Ul(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bl(i){return i>0?1:i<0?-1:0}function av(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Mo(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function sv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pg(i,e){let t=nh(i.i,i.x,i.y),n=nh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function rm(i,e,t,n){let r=nh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function So(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ov(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var ih=class{static triangulate(e,t,n=2){return Wb(e,t,n)}},xi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];am(e),sm(n,e);let s=e.length;t.forEach(am);for(let o=0;o<t.length;o++)r.push(s),s+=t[o].length,sm(n,t[o]);let l=ih.triangulate(n,r);for(let o=0;o<l.length;o+=3)a.push(l.slice(o,o+3));return a}};function am(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var nc=class i extends pt{constructor(e=new xo([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let l=0,o=e.length;l<o;l++)s(e[l]);function s(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:lv,v,x,M,y,S,C=!1;if(m){v=m.getSpacedPoints(u),C=!0,f=!1;let H=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(u,H),M=new w,y=new w,S=new w}f||(g=0,p=0,d=0,_=0);let N=l.extractPoints(c),A=N.shape,z=N.holes;if(!xi.isClockWise(A)){A=A.reverse();for(let H=0,Z=z.length;H<Z;H++){let L=z[H];xi.isClockWise(L)&&(z[H]=L.reverse())}}function D(H){let Z=10000000000000001e-36,L=H[0];for(let X=1;X<=H.length;X++){let T=X%H.length,E=H[T],P=E.x-L.x,B=E.y-L.y,F=P*P+B*B,W=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(L.x),Math.abs(L.y));F<=Z*W*W?(H.splice(T,1),X--):L=E}}D(A),z.forEach(D);let O=z.length,G=A;for(let H=0;H<O;H++){let Z=z[H];A=A.concat(Z)}function K(H,Z,L){return Z||Ge("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(Z,L)}let q=A.length;function U(H,Z,L){let X,T,E,P=H.x-Z.x,B=H.y-Z.y,F=L.x-H.x,W=L.y-H.y,ee=P*P+B*B,I=P*W-B*F;if(Math.abs(I)>Number.EPSILON){let ne=Math.sqrt(ee),J=Math.sqrt(F*F+W*W),he=Z.x-B/ne,Y=Z.y+P/ne,ye=((L.x-W/J-he)*W-(L.y+F/J-Y)*F)/(P*W-B*F);X=he+P*ye-H.x,T=Y+B*ye-H.y;let _e=X*X+T*T;if(_e<=2)return new ae(X,T);E=Math.sqrt(_e/2)}else{let ne=!1;P>Number.EPSILON?F>Number.EPSILON&&(ne=!0):P<-Number.EPSILON?F<-Number.EPSILON&&(ne=!0):Math.sign(B)===Math.sign(W)&&(ne=!0),ne?(X=-B,T=P,E=Math.sqrt(ee)):(X=P,T=B,E=Math.sqrt(ee/2))}return new ae(X/E,T/E)}let j=[];for(let H=0,Z=G.length,L=Z-1,X=H+1;H<Z;H++,L++,X++)L===Z&&(L=0),X===Z&&(X=0),j[H]=U(G[H],G[L],G[X]);let ue=[],de,be,$=j.concat();for(let H=0,Z=O;H<Z;H++){let L=z[H];de=[];for(let X=0,T=L.length,E=T-1,P=X+1;X<T;X++,E++,P++)E===T&&(E=0),P===T&&(P=0),de[X]=U(L[X],L[E],L[P]);ue.push(de),$=$.concat(de)}if(g===0)be=xi.triangulateShape(G,z);else{let H=[],Z=[];for(let L=0;L<g;L++){let X=L/g,T=p*Math.cos(X*Math.PI/2),E=d*Math.sin(X*Math.PI/2)+_;for(let P=0,B=G.length;P<B;P++){let F=K(G[P],j[P],E);xe(F.x,F.y,-T),X===0&&H.push(F)}for(let P=0,B=O;P<B;P++){let F=z[P];de=ue[P];let W=[];for(let ee=0,I=F.length;ee<I;ee++){let ne=K(F[ee],de[ee],E);xe(ne.x,ne.y,-T),X===0&&W.push(ne)}X===0&&Z.push(W)}}be=xi.triangulateShape(H,Z)}let le=be.length,oe=d+_;for(let H=0;H<q;H++){let Z=f?K(A[H],$[H],oe):A[H];C?(y.copy(x.normals[0]).multiplyScalar(Z.x),M.copy(x.binormals[0]).multiplyScalar(Z.y),S.copy(v[0]).add(y).add(M),xe(S.x,S.y,S.z)):xe(Z.x,Z.y,0)}for(let H=1;H<=u;H++)for(let Z=0;Z<q;Z++){let L=f?K(A[Z],$[Z],oe):A[Z];C?(y.copy(x.normals[H]).multiplyScalar(L.x),M.copy(x.binormals[H]).multiplyScalar(L.y),S.copy(v[H]).add(y).add(M),xe(S.x,S.y,S.z)):xe(L.x,L.y,h/u*H)}for(let H=g-1;H>=0;H--){let Z=H/g,L=p*Math.cos(Z*Math.PI/2),X=d*Math.sin(Z*Math.PI/2)+_;for(let T=0,E=G.length;T<E;T++){let P=K(G[T],j[T],X);xe(P.x,P.y,h+L)}for(let T=0,E=z.length;T<E;T++){let P=z[T];de=ue[T];for(let B=0,F=P.length;B<F;B++){let W=K(P[B],de[B],X);C?xe(W.x,W.y+v[u-1].y,v[u-1].x+L):xe(W.x,W.y,h+L)}}}function pe(H,Z){let L=H.length;for(;--L>=0;){let X=L,T=L-1;T<0&&(T=H.length-1);for(let E=0,P=u+2*g;E<P;E++){let B=q*E,F=q*(E+1);Te(Z+X+B,Z+T+B,Z+T+F,Z+X+F)}}}function xe(H,Z,L){o.push(H),o.push(Z),o.push(L)}function fe(H,Z,L){Le(H),Le(Z),Le(L);let X=r.length/3,T=b.generateTopUV(n,r,X-3,X-2,X-1);Q(T[0]),Q(T[1]),Q(T[2])}function Te(H,Z,L,X){Le(H),Le(Z),Le(X),Le(Z),Le(L),Le(X);let T=r.length/3,E=b.generateSideWallUV(n,r,T-6,T-3,T-2,T-1);Q(E[0]),Q(E[1]),Q(E[3]),Q(E[1]),Q(E[2]),Q(E[3])}function Le(H){r.push(o[3*H+0]),r.push(o[3*H+1]),r.push(o[3*H+2])}function Q(H){a.push(H.x),a.push(H.y)}(function(){let H=r.length/3;if(f){let Z=0,L=q*Z;for(let X=0;X<le;X++){let T=be[X];fe(T[2]+L,T[1]+L,T[0]+L)}Z=u+2*g,L=q*Z;for(let X=0;X<le;X++){let T=be[X];fe(T[0]+L,T[1]+L,T[2]+L)}}else{for(let Z=0;Z<le;Z++){let L=be[Z];fe(L[2],L[1],L[0])}for(let Z=0;Z<le;Z++){let L=be[Z];fe(L[0]+q*u,L[1]+q*u,L[2]+q*u)}}n.addGroup(H,r.length/3-H,0)})(),(function(){let H=r.length/3,Z=0;pe(G,Z),Z+=G.length;for(let L=0,X=z.length;L<X;L++){let T=z[L];pe(T,Z),Z+=T.length}n.addGroup(H,r.length/3-H,1)})()}this.setAttribute("position",new ke(r,3)),this.setAttribute("uv",new ke(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return cv(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];n.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ec[r.type]().fromJSON(r)),new i(n,e.options)}},lv={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],l=e[3*n],o=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new ae(a,s),new ae(l,o),new ae(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],l=e[3*t+1],o=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],f=e[3*r],p=e[3*r+1],d=e[3*r+2],_=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(l-u)<Math.abs(s-c)?[new ae(s,1-o),new ae(c,1-h),new ae(f,1-d),new ae(_,1-m)]:[new ae(l,1-o),new ae(u,1-h),new ae(p,1-d),new ae(g,1-m)]}};function cv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ic=class i extends vr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rc=class i extends pt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Je(r,0,2*Math.PI);let a=[],s=[],l=[],o=[],c=[],u=1/t,h=new w,f=new ae,p=new w,d=new w,_=new w,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=1*m,p.y=-g,p.z=0*m,_.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=1*m,p.y=-g,p.z=0*m,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),o.push(p.x,p.y,p.z),_.copy(d)}for(let b=0;b<=t;b++){let v=n+b*u*r,x=Math.sin(v),M=Math.cos(v);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*x,h.y=e[y].y,h.z=e[y].x*M,s.push(h.x,h.y,h.z),f.x=b/t,f.y=y/(e.length-1),l.push(f.x,f.y);let S=o[3*y+0]*x,C=o[3*y+1],N=o[3*y+0]*M;c.push(S,C,N)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let x=v+b*e.length,M=x,y=x+e.length,S=x+e.length+1,C=x+1;a.push(M,y,C),a.push(S,C,y)}this.setIndex(a),this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(l,2)),this.setAttribute("normal",new ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ac=class i extends vr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ja=class i extends pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(n),o=Math.floor(r),c=l+1,u=o+1,h=e/l,f=t/o,p=[],d=[],_=[],g=[];for(let m=0;m<u;m++){let b=m*f-s;for(let v=0;v<c;v++){let x=v*h-a;d.push(x,-b,0),_.push(0,0,1),g.push(v/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let b=0;b<l;b++){let v=b+c*m,x=b+c*(m+1),M=b+1+c*(m+1),y=b+1+c*m;p.push(v,x,y),p.push(x,M,y)}this.setIndex(p),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sc=class i extends pt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let l=[],o=[],c=[],u=[],h=e,f=(t-e)/(r=Math.max(1,r)),p=new w,d=new ae;for(let _=0;_<=r;_++){for(let g=0;g<=n;g++){let m=a+g/n*s;p.x=h*Math.cos(m),p.y=h*Math.sin(m),o.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,u.push(d.x,d.y)}h+=f}for(let _=0;_<r;_++){let g=_*(n+1);for(let m=0;m<n;m++){let b=m+g,v=b,x=b+n+1,M=b+n+2,y=b+1;l.push(v,x,y),l.push(x,M,y)}}this.setIndex(l),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oc=class i extends pt{constructor(e=new xo([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(l,o,u),l+=o,o=0;function c(u){let h=r.length/3,f=u.extractPoints(t),p=f.shape,d=f.holes;xi.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=d.length;g<m;g++){let b=d[g];xi.isClockWise(b)===!0&&(d[g]=b.reverse())}let _=xi.triangulateShape(p,d);for(let g=0,m=d.length;g<m;g++){let b=d[g];p=p.concat(b)}for(let g=0,m=p.length;g<m;g++){let b=p[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,m=_.length;g<m;g++){let b=_[g],v=b[0]+h,x=b[1]+h,M=b[2]+h;n.push(v,x,M),o+=3}}this.setIndex(n),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return uv(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function uv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var $a=class i extends pt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(s+l,Math.PI),c=0,u=[],h=new w,f=new w,p=[],d=[],_=[],g=[];for(let m=0;m<=n;m++){let b=[],v=m/n,x=s+v*l,M=e*Math.cos(x),y=Math.sqrt(e*e-M*M),S=0;m===0&&s===0?S=.5/t:m===n&&o===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){let N=C/t,A=r+N*a;h.x=-y*Math.cos(A),h.y=M,h.z=y*Math.sin(A),d.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(N+S,1-v),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let v=u[m][b+1],x=u[m][b],M=u[m+1][b],y=u[m+1][b+1];(m!==0||s>0)&&p.push(v,x,y),(m!==n-1||o<Math.PI)&&p.push(x,M,y)}this.setIndex(p),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},lc=class i extends vr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cc=class i extends pt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,l=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],u=[],h=[],f=new w,p=new w,d=new w;for(let _=0;_<=n;_++){let g=s+_/n*l;for(let m=0;m<=r;m++){let b=m/r*a;p.x=(e+t*Math.cos(g))*Math.cos(b),p.y=(e+t*Math.cos(g))*Math.sin(b),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),d.subVectors(p,f).normalize(),u.push(d.x,d.y,d.z),h.push(m/r),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,b=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,x=(r+1)*_+g;o.push(m,b,x),o.push(b,v,x)}this.setIndex(o),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},uc=class i extends pt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let l=[],o=[],c=[],u=[],h=new w,f=new w,p=new w,d=new w,_=new w,g=new w,m=new w;for(let v=0;v<=n;++v){let x=v/n*a*Math.PI*2;b(x,a,s,e,p),b(x+.01,a,s,e,d),g.subVectors(d,p),m.addVectors(d,p),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let M=0;M<=r;++M){let y=M/r*Math.PI*2,S=-t*Math.cos(y),C=t*Math.sin(y);h.x=p.x+(S*m.x+C*_.x),h.y=p.y+(S*m.y+C*_.y),h.z=p.z+(S*m.z+C*_.z),o.push(h.x,h.y,h.z),f.subVectors(h,p).normalize(),c.push(f.x,f.y,f.z),u.push(v/n),u.push(M/r)}}for(let v=1;v<=n;v++)for(let x=1;x<=r;x++){let M=(r+1)*(v-1)+(x-1),y=(r+1)*v+(x-1),S=(r+1)*v+x,C=(r+1)*(v-1)+x;l.push(M,y,C),l.push(y,S,C)}function b(v,x,M,y,S){let C=Math.cos(v),N=Math.sin(v),A=M/x*v,z=Math.cos(A);S.x=y*(2+z)*.5*C,S.y=y*(2+z)*N*.5,S.z=y*Math.sin(A)*.5}this.setIndex(l),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hc=class i extends pt{constructor(e=new _o(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new w,o=new w,c=new ae,u=new w,h=[],f=[],p=[],d=[];function _(g){u=e.getPointAt(g/t,u);let m=s.normals[g],b=s.binormals[g];for(let v=0;v<=r;v++){let x=v/r*Math.PI*2,M=Math.sin(x),y=-Math.cos(x);o.x=y*m.x+M*b.x,o.y=y*m.y+M*b.y,o.z=y*m.z+M*b.z,o.normalize(),f.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,h.push(l.x,l.y,l.z)}}(function(){for(let g=0;g<t;g++)_(g);_(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let b=(r+1)*(g-1)+(m-1),v=(r+1)*g+(m-1),x=(r+1)*g+m,M=(r+1)*(g-1)+m;d.push(b,v,M),d.push(v,x,M)}})()})(),this.setIndex(d),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ec[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},dc=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,l=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:l.count,materialIndex:0}]);for(let c=0,u=o.length;c<u;++c){let h=o[c],f=h.start;for(let p=f,d=f+h.count;p<d;p+=3)for(let _=0;_<3;_++){let g=l.getX(p+_),m=l.getX(p+(_+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),om(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,o=s.count/3;l<o;l++)for(let c=0;c<3;c++){let u=3*l+c,h=3*l+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),om(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new ke(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function om(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var mw=Object.freeze({__proto__:null,BoxGeometry:Pn,CapsuleGeometry:ql,CircleGeometry:Xl,ConeGeometry:Yl,CylinderGeometry:$n,DodecahedronGeometry:Kl,EdgesGeometry:Xa,ExtrudeGeometry:nc,IcosahedronGeometry:ic,LatheGeometry:rc,OctahedronGeometry:ac,PlaneGeometry:Ja,PolyhedronGeometry:vr,RingGeometry:sc,ShapeGeometry:oc,SphereGeometry:$a,TetrahedronGeometry:lc,TorusGeometry:cc,TorusKnotGeometry:uc,TubeGeometry:hc,WireframeGeometry:dc});function ra(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(lm(r))r.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(lm(r[0])){let a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=ra(i[t]);for(let r in n)e[r]=n[r]}return e}function lm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var fg={clone:ra,merge:gn},dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=hv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(r.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new je().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pc=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jr=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends Jr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fc=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Js(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function fv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function cm(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let l=t[a]*e;for(let o=0;o!==e;++o)r[s++]=i[l+o]}return r}function mv(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Ei=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let o=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let l=n+s>>>1;e<t[l]?s=l:n=l+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends Ei{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],o=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,l=2*t-n;break;case 2402:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*n-t;break;case 2402:s=1,o=n+r[1]-r[0];break;default:s=e-1,o=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(r-t),_=d*d,g=_*d,m=-f*g+2*f*_-f*d,b=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*d+1,v=(-1-p)*g+(1.5+p)*_+.5*d,x=p*g-p*_;for(let M=0;M!==l;++M)a[M]=m*s[u+M]+b*s[c+M]+v*s[o+M]+x*s[h+M];return a}},_c=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==l;++f)a[f]=s[c+f]*h+s[o+f]*u;return a}},bc=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vc=class extends Ei{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-t)/(r-t),_=1-d;for(let g=0;g!==l;++g)a[g]=s[c+g]*_+s[o+g]*d;return a}let f=2*l,p=e-1;for(let d=0;d!==l;++d){let _=s[c+d],g=s[o+d],m=p*f+2*d,b=h[m],v=h[m+1],x=e*f+2*d,M=u[x],y=u[x+1],S=_v(n,t,b,M,r);a[d]=mg(S,_,v,y,g)}return a}};function mg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function gv(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function _v(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let l=mg(a,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;let o=gv(a,e,t,n,r);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var Cn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Js(e.settings)&&(n.settings={inTangents:gr(e.settings.inTangents,Array),outTangents:gr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Js(this.settings)&&(um(this.settings.inTangents,e),um(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Js(this.settings)&&(hm(this.settings.inTangents,e),hm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ge("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(s!==null&&s>o){Ge("KeyframeTrack: Out of order keys.",this,l,o,s),e=!1;break}s=o}if(r!==void 0&&eb(r))for(let l=0,o=r.length;l!==o;++l){let c=r[l];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let l=1;l<a;++l){let o=!1,c=e[l];if(c!==e[l+1]&&(l!==1||c!==e[0]))if(r)o=!0;else{let u=l*n,h=u-n,f=u+n;for(let p=0;p!==n;++p){let d=t[u+p];if(d!==t[h+p]||d!==t[f+p]){o=!0;break}}}if(o){if(l!==s){e[s]=e[l];let u=l*n,h=s*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++s}}if(a>0){e[s]=e[a];for(let l=a*n,o=s*n,c=0;c!==n;++c)t[o+c]=t[l+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Js(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function um(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="",Cn.prototype.TimeBufferType=Float32Array,Cn.prototype.ValueBufferType=Float32Array,Cn.prototype.DefaultInterpolation=2301;var Xi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool",Xi.prototype.ValueBufferType=Array,Xi.prototype.DefaultInterpolation=2300,Xi.prototype.InterpolantFactoryMethodLinear=void 0,Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};Eo.prototype.ValueTypeName="color";var er=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};er.prototype.ValueTypeName="number";var xc=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=(n-t)/(r-t),c=e*l;for(let u=c+l;c!==u;c+=4)_t.slerpFlat(a,0,s,c-l,s,c,o);return a}},Ti=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion",Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string",Yi.prototype.ValueBufferType=Array,Yi.prototype.DefaultInterpolation=2300,Yi.prototype.InterpolantFactoryMethodLinear=void 0,Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};tr.prototype.ValueTypeName="vector";var Za=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,l=n.length;s!==l;++s)t.push(vv(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(Cn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let l=0;l<a;l++){let o=[],c=[];o.push((l+a-1)%a,l,(l+1)%a),c.push(0,1,0);let u=fv(o);o=cm(o,1,u),c=cm(c,1,u),r||o[0]!==0||(o.push(a),c.push(c[0])),s.push(new er(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c.name.match(a);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let s=[];for(let l in r)s.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function bv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return er;case"vector":case"vector2":case"vector3":case"vector4":return tr;case"color":return Eo;case"quaternion":return Ti;case"bool":case"boolean":return Xi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=bv(i.type);if(i.times===void 0){let n=[],r=[];mv(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),Js(i.settings)&&(t.settings={inTangents:gr(i.settings.inTangents,Float32Array),outTangents:gr(i.settings.outTangents,Float32Array)}),t}var yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yc=class{constructor(e,t,n){let r=this,a,s=!1,l=0,o=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,l,o),s=!0},this.itemEnd=function(u){l++,r.onProgress!==void 0&&r.onProgress(u,l,o),l===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gg=new yc,wi=class{constructor(e){this.manager=e!==void 0?e:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},rh=class extends Error{constructor(e,t){super(e),this.response=t}},Qa=class extends wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=yi.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(qi[e]!==void 0)return void qi[e].push({onLoad:t,onProgress:n,onError:r});qi[e]=[],qi[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=qi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,_=0,g=new ReadableStream({start(m){(function b(){h.read().then(({done:v,value:x})=>{if(v)m.close();else{_+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:_,total:p});for(let y=0,S=u.length;y<S;y++){let C=u[y];C.onProgress&&C.onProgress(M)}m.enqueue(x),b()}},v=>{m.error(v)})})()}});return new Response(g)}throw new rh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{yi.add(`file:${e}`,c);let u=qi[e];delete qi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=qi[e];if(u===void 0)throw this.manager.itemError(e),c;delete qi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Oa=new WeakMap,Mc=class extends wi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=yi.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=Oa.get(s);h===void 0&&(h=[],Oa.set(s,h)),h.push({onLoad:t,onError:r})}return s}let l=Ba("img");function o(){u(),t&&t(this);let h=Oa.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Oa.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),yi.remove(`image:${e}`);let f=Oa.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(h)}Oa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,l),a.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var To=class extends wi{constructor(e){super(e)}load(e,t,n,r){let a=new Wt,s=new Mc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(l){a.image=l,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},es=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var $u=new Ue,pm=new w,fm=new w,ts=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pm.setFromMatrixPosition(e.matrixWorld),t.position.copy(pm),fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){$u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($u,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,o=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply($u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kl=new w,zl=new _t,bi=new w,ns=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,zl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,zl,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(kl,zl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,zl,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mr=new w,mm=new ae,gm=new ae,Bt=class extends ns{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*jr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Fa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*jr*Math.atan(Math.tan(.5*Fa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,t){return this.getViewBounds(e,mm,gm),t.subVectors(gm,mm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Fa*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*n/c,r*=s.width/o,n*=s.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ah=class extends ts{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*jr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wo=class extends es{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sh=class extends ts{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},Ao=class extends es{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new sh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends ns{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,l=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends ts{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var nr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zu=new WeakMap,Co=class extends wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=yi.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{Zu.has(s)===!0?(r&&r(Zu.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Zu.set(o,c),yi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gw=new Ue,_w=new Ue,bw=new Ue;var is=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Bt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Bt(-90,1,e,t);s.layers=this.layers,this.add(s);let l=new Bt(-90,1,e,t);l.layers=this.layers,this.add(l);let o=new Bt(-90,1,e,t);o.layers=this.layers,this.add(o);let c=new Bt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,l,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,o,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Sc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vw=new w,xw=new _t,yw=new w,Mw=new w,Sw=new w;var Ew=new w,Tw=new _t,ww=new w,Aw=new w;var xv=new RegExp("[\\[\\]\\.:\\/]","g"),Td="[^\\[\\]\\.:\\/]",yv="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",Td),Sv=/(WCOD+)?/.source.replace("WCOD",yv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Td),Tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Td),wv=new RegExp("^"+Mv+Sv+Ev+Tv+"$"),Av=["material","materials","bones","map"],lh=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(e){let t=wv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Av.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Fe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void Ge("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=lh,yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray],yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rw=new Float32Array(1);var _m=new Ue,Zn=class{constructor(e,t,n=0,r=1/0){this.ray=new Mi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _m.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_m),this}intersectObject(e,t=!0,n=[]){return ch(e,this,n,t),n.sort(bm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)ch(e[r],this,n,t);return n.sort(bm),n}};function bm(i,e){return i.distance-e.distance}function ch(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,l=a.length;s<l;s++)ch(a[s],e,t,!0)}}var rs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ld=class Ld{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Ld.prototype.isMatrix2=!0;var uh=Ld,Cw=new ae;var Pw=new w,Lw=new w,Iw=new w,Dw=new w,Nw=new w,Ow=new w,Fw=new w;var Uw=new w;var Bw=new w,kw=new Ue,zw=new Ue;var Gw=new w,Hw=new Ne,Vw=new Ne;var jw=new w,Ww=new w,qw=new w;var Xw=new w,Yw=new ns;var Kw=new bt;var Jw=new w;var Po=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wd(i,e,t,n){let r=Rv(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rv(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ug(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Iv(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let l=a.array,o=a.usage,c=l.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,l,o),a.onUploadCallback(),l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,l){let o=s.array,c=s.updateRanges;if(i.bindBuffer(l,a),c.length===0)i.bufferSubData(l,0,o);else{c.sort((h,f)=>h.start-f.start);let u=0;for(let h=1;h<c.length;h++){let f=c[u],p=c[h];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++u,c[u]=p)}c.length=u+1;for(let h=0,f=c.length;h<f;h++){let p=c[h];i.bufferSubData(l,p.start*o.BYTES_PER_ELEMENT,o,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Dv=`#ifdef USE_ALPHAHASH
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
#endif`,kv=`#ifdef USE_AOMAP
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
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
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
}`,ux=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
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
#include <lightprobes_pars_fragment>`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`ToonMaterial material;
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
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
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
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
gl_Position = projectionMatrix * mvPosition;`,uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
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
#endif`,_y=`float getShadowMask() {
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
}`,by=`#ifdef USE_SKINNING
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
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ty=`#ifndef saturate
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
}`,ky=`#if DEPTH_PACKING == 3200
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
}`,zy=`#define DISTANCE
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
}`,Yy=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,u1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Dv,alphahash_pars_fragment:Nv,alphamap_fragment:Ov,alphamap_pars_fragment:Fv,alphatest_fragment:Uv,alphatest_pars_fragment:Bv,aomap_fragment:kv,aomap_pars_fragment:zv,batching_pars_vertex:Gv,batching_vertex:Hv,begin_vertex:Vv,beginnormal_vertex:jv,bsdfs:Wv,iridescence_fragment:qv,bumpmap_pars_fragment:Xv,clipping_planes_fragment:Yv,clipping_planes_pars_fragment:Kv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:$v,color_fragment:Zv,color_pars_fragment:Qv,color_pars_vertex:ex,color_vertex:tx,common:nx,defaultnormal_vertex:ix,displacementmap_pars_vertex:rx,displacementmap_vertex:ax,emissivemap_fragment:sx,emissivemap_pars_fragment:ox,colorspace_fragment:lx,colorspace_pars_fragment:cx,envmap_fragment:ux,envmap_common_pars_fragment:hx,envmap_pars_fragment:dx,envmap_pars_vertex:px,envmap_physical_pars_fragment:Ex,envmap_vertex:fx,fog_vertex:mx,fog_pars_vertex:gx,fog_fragment:_x,fog_pars_fragment:bx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:xx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:Mx,lights_pars_begin:Sx,lights_toon_fragment:Tx,lights_toon_pars_fragment:wx,lights_phong_fragment:Ax,lights_phong_pars_fragment:Rx,lights_physical_fragment:Cx,lights_physical_pars_fragment:Px,lights_fragment_begin:Lx,lights_fragment_maps:Ix,lights_fragment_end:Dx,lightprobes_pars_fragment:Nx,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:Fx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Bx,map_fragment:kx,map_pars_fragment:zx,map_particle_fragment:Gx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:jx,morphinstance_vertex:Wx,morphcolor_vertex:qx,morphnormal_vertex:Xx,morphtarget_pars_vertex:Yx,morphtarget_vertex:Kx,normal_fragment_begin:Jx,normal_fragment_maps:$x,normal_pars_fragment:Zx,normal_pars_vertex:Qx,normal_vertex:ey,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ny,clearcoat_normal_fragment_maps:iy,clearcoat_pars_fragment:ry,iridescence_pars_fragment:ay,opaque_fragment:sy,packing:oy,premultiplied_alpha_fragment:ly,project_vertex:cy,dithering_fragment:uy,dithering_pars_fragment:hy,roughnessmap_fragment:dy,roughnessmap_pars_fragment:py,shadowmap_pars_fragment:fy,shadowmap_pars_vertex:my,shadowmap_vertex:gy,shadowmask_pars_fragment:_y,skinbase_vertex:by,skinning_pars_vertex:vy,skinning_vertex:xy,skinnormal_vertex:yy,specularmap_fragment:My,specularmap_pars_fragment:Sy,tonemapping_fragment:Ey,tonemapping_pars_fragment:Ty,transmission_fragment:wy,transmission_pars_fragment:Ay,uv_pars_fragment:Ry,uv_pars_vertex:Cy,uv_vertex:Py,worldpos_vertex:Ly,background_vert:Iy,background_frag:Dy,backgroundCube_vert:Ny,backgroundCube_frag:Oy,cube_vert:Fy,cube_frag:Uy,depth_vert:By,depth_frag:ky,distance_vert:zy,distance_frag:Gy,equirect_vert:Hy,equirect_frag:Vy,linedashed_vert:jy,linedashed_frag:Wy,meshbasic_vert:qy,meshbasic_frag:Xy,meshlambert_vert:Yy,meshlambert_frag:Ky,meshmatcap_vert:Jy,meshmatcap_frag:$y,meshnormal_vert:Zy,meshnormal_frag:Qy,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:r1,meshtoon_frag:a1,points_vert:s1,points_frag:o1,shadow_vert:l1,shadow_frag:c1,sprite_vert:u1,sprite_frag:h1},Ae={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Li={basic:{uniforms:gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:gn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:gn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:gn([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:gn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:gn([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:gn([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:gn([Ae.common,Ae.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:gn([Ae.lights,Ae.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Li.physical={uniforms:gn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Bc={r:0,b:0,g:0},d1=new Ue,Bg=new je;function p1(i,e,t,n,r,a){let s=new Ne(0),l,o,c=r===!0?0:1,u=null,h=0,f=null;function p(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let m=_.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(_,g){_.getRGB(Bc,Ed(i)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(_,g=1){s.set(_),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(s,c)},render:function(_){let g=!1,m=p(_);m===null?d(s,c):m&&m.isColor&&(d(m,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(_,g){let m=p(g);m&&m.isCubeTexture?(o===void 0&&(o=new ft(new Pn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ra(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(b,v,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=m,o.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Bg),o.material.toneMapped=it.getTransfer(m.colorSpace)!==Mt,u===m&&h===m.version&&f===i.toneMapping||(o.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ft(new Ja(2,2),new on({name:"BackgroundMaterial",uniforms:ra(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=it.getTransfer(m.colorSpace)!==Mt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),u===m&&h===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function f1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function l(m){return i.bindVertexArray(m)}function o(m){return i.deleteVertexArray(m)}function c(m){let b=[],v=[],x=[];for(let M=0;M<t;M++)b[M]=0,v[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:v,attributeDivisors:x,object:m,attributes:{},index:null}}function u(){let m=a.newAttributes;for(let b=0,v=m.length;b<v;b++)m[b]=0}function h(m){f(m,0)}function f(m,b){let v=a.newAttributes,x=a.enabledAttributes,M=a.attributeDivisors;v[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),M[m]!==b&&(i.vertexAttribDivisor(m,b),M[m]=b)}function p(){let m=a.newAttributes,b=a.enabledAttributes;for(let v=0,x=b.length;v<x;v++)b[v]!==m[v]&&(i.disableVertexAttribArray(v),b[v]=0)}function d(m,b,v,x,M,y,S){S===!0?i.vertexAttribIPointer(m,b,v,M,y):i.vertexAttribPointer(m,b,v,x,M,y)}function _(){g(),s=!0,a!==r&&(a=r,l(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,b,v,x,M){let y=!1,S=(function(C,N,A,z){let D=z.wireframe===!0,O=n[N.id];O===void 0&&(O={},n[N.id]=O);let G=C.isInstancedMesh===!0?C.id:0,K=O[G];K===void 0&&(K={},O[G]=K);let q=K[A.id];q===void 0&&(q={},K[A.id]=q);let U=q[D];return U===void 0&&(U=c(i.createVertexArray()),q[D]=U),U})(m,x,v,b);a!==S&&(a=S,l(a.object)),y=(function(C,N,A,z){let D=a.attributes,O=N.attributes,G=0,K=A.getAttributes();for(let q in K)if(K[q].location>=0){let U=D[q],j=O[q];if(j===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),U===void 0||U.attribute!==j||j&&U.data!==j.data)return!0;G++}return a.attributesNum!==G||a.index!==z})(m,x,v,M),y&&(function(C,N,A,z){let D={},O=N.attributes,G=0,K=A.getAttributes();for(let q in K)if(K[q].location>=0){let U=O[q];U===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(U=C.instanceColor));let j={};j.attribute=U,U&&U.data&&(j.data=U.data),D[q]=j,G++}a.attributes=D,a.attributesNum=G,a.index=z})(m,x,v,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(y||s)&&(s=!1,(function(C,N,A,z){u();let D=z.attributes,O=A.getAttributes(),G=N.defaultAttributeValues;for(let K in O){let q=O[K];if(q.location>=0){let U=D[K];if(U===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(U=C.instanceColor)),U!==void 0){let j=U.normalized,ue=U.itemSize,de=e.get(U);if(de===void 0)continue;let be=de.buffer,$=de.type,le=de.bytesPerElement,oe=$===i.INT||$===i.UNSIGNED_INT||U.gpuType===Rh;if(U.isInterleavedBufferAttribute){let pe=U.data,xe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,fe=U.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Te=0;Te<q.locationSize;Te++)f(q.location+Te,pe.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Te=0;Te<q.locationSize;Te++)h(q.location+Te);i.bindBuffer(i.ARRAY_BUFFER,be);for(let Te=0;Te<q.locationSize;Te++)d(q.location+Te,ue/q.locationSize,$,j,xe*le,(fe+ue/q.locationSize*Te)*le,oe)}else{if(U.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)f(q.location+pe,U.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let pe=0;pe<q.locationSize;pe++)h(q.location+pe);i.bindBuffer(i.ARRAY_BUFFER,be);for(let pe=0;pe<q.locationSize;pe++)d(q.location+pe,ue/q.locationSize,$,j,ue*le,ue/q.locationSize*pe*le,oe)}}else if(G!==void 0){let j=G[K];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(q.location,j);break;case 3:i.vertexAttrib3fv(q.location,j);break;case 4:i.vertexAttrib4fv(q.location,j);break;default:i.vertexAttrib1fv(q.location,j)}}}}p()})(m,b,v,x),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let m in n){let b=n[m];for(let v in b){let x=b[v];for(let M in x){let y=x[M];for(let S in y)o(y[S].object),delete y[S];delete x[M]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let b=n[m.id];for(let v in b){let x=b[v];for(let M in x){let y=x[M];for(let S in y)o(y[S].object),delete y[S];delete x[M]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let b in n){let v=n[b],x=m.isInstancedMesh===!0?m.id:0,M=v[x];if(M!==void 0){for(let y in M){let S=M[y];for(let C in S)o(S[C].object),delete S[C];delete M[y]}delete v[x],Object.keys(v).length===0&&delete n[b]}}},releaseStatesOfProgram:function(m){for(let b in n){let v=n[b];for(let x in v){let M=v[x];if(M[m.id]===void 0)continue;let y=M[m.id];for(let S in y)o(y[S].object),delete y[S];delete M[m.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:p}}function m1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let l=0;for(let o=0;o<s;o++)l+=a[o];t.update(l,n,1)}}function g1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",l=a(s);l!==s&&(Fe("WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let o=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&o===!1;return t.reversedDepthBuffer===!0&&o===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&o===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===rr||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==pi&&u!==ir&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function _1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new an,l=new je,o={value:null,needsUpdate:!1};function c(u,h,f,p){let d=u!==null?u.length:0,_=null;if(d!==0){if(_=o.value,p!==!0||_===null){let g=f+4*d,m=h.matrixWorldInverse;l.getNormalMatrix(m),(_===null||_.length<g)&&(_=new Float32Array(g));for(let b=0,v=f;b!==d;++b,v+=4)s.copy(u[b]).applyMatrix4(m,l),s.normal.toArray(_,v),_[v+3]=s.constant}o.value=_,o.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,_}this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||r;return r=h,n=u.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let p=u.clippingPlanes,d=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!r||p===null||p.length===0||a&&!_)a?c(null):(function(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,b=4*m,v=g.clippingState||null;o.value=v,v=c(p,h,b,f);for(let x=0;x!==b;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}Bg.set(-1,0,0,0,1,0,0,0,1);var Uo=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),a=new on({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Zr});a.uniforms.tEquirect.value=t;let s=new ft(r,a),l=t.minFilter;return t.minFilter===di&&(t.minFilter=fn),new is(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var b1=new w,v1=new Ne,zc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new is(1,10,null),this._boxMesh=new ft(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:l=b1}=a,o=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,f=o.autoClearColor,p=o.autoClearDepth,d=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(v1));let g=new is(n,r,u);return g.position.copy(l),g.update(o,e),o.autoClear=h,o.autoClearColor=f,o.autoClearDepth=p,o.autoClearStencil=d,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,xd(e))}_fromTexture(e,t){e.mapping===Io||e.mapping===os?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_g(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_g(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Io||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=y1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let l=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=o,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function _g(i,e,t){return new Uo(i,{minFilter:di,generateMipmaps:e,type:Ci,colorSpace:In,depthBuffer:t})}function Bo(i,e,t){return new on({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:ln,blending:Zr,depthTest:!1,depthWrite:!1})}function x1(){return Bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function y1(){return Bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function M1(){return Bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function bg(){return Bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vg(){return Bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(l,o){return o===wc?l.mapping=Io:o===Ac&&(l.mapping=os),l}function a(l){let o=l.target;o.removeEventListener("dispose",a);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(l){let o=l.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}return{get:function(l,o=!1){return l==null?null:o?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===wc||u===Ac,f=u===Io||u===os;if(h||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new zc(i)),p=h?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let _=c.image;return h&&_&&_.height>0||f&&_&&(function(g){let m=0,b=6;for(let v=0;v<b;v++)g[v]!==void 0&&m++;return m===b})(_)?(n===null&&(n=new zc(i)),p=h?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",s),p.texture):null}}}return c})(l):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===wc||u===Ac){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let f=new Uo(h.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",a),r(f.texture,c.mapping)}return null}}}return c})(l)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function E1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Vr("WebGLRenderer: "+n+" extension not supported."),r}}}function T1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function l(u){o(u.target)}function o(u){u.index!==null&&e.remove(u.index);for(let f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",l),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,f=u.attributes.position,p=0;if(f===void 0)return;let d=h!==null?h.array.length:f.array.length/3-1,_=new(f.count>=65535?ro:io)(6*Math.ceil(d/3),1),g=_.array;if(h!==null){let b=h.array;p=h.version;for(let v=0,x=0;v<d;v+=3){let M=b[v+0],y=b[v+1],S=b[v+2];g[x++]=M,g[x++]=y,g[x++]=y,g[x++]=S,g[x++]=S,g[x++]=M}}else{p=f.version;for(let b=0,v=0;b<d;b+=3){let x=b+0,M=b+1,y=b+2;g[v++]=x,g[v++]=M,g[v++]=M,g[v++]=y,g[v++]=y,g[v++]=x}}_.version=p;let m=a.get(u);m&&e.remove(m),a.set(u,_)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",l),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&o(h)}}}}function w1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,l){i.drawElements(n,l,r,s*a),t.update(l,n,1)},this.renderInstances=function(s,l,o){o!==0&&(i.drawElementsInstanced(n,l,r,s*a,o),t.update(l,n,o))},this.renderMultiDraw=function(s,l,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,s,0,o);let c=0;for(let u=0;u<o;u++)c+=l[u];t.update(c,n,1)}}function A1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:Ge("WebGLInfo: Unknown draw mode:",n)}}}}function R1(i,e,t){let n=new WeakMap,r=new xt;return{update:function(a,s,l){let o=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let f=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),d===!0&&(b=3);let v=s.attributes.position.count*b,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*x*4*u),y=new to(M,v,x,u);y.type=ir,y.needsUpdate=!0;let S=4*b;for(let C=0;C<u;C++){let N=_[C],A=g[C],z=m[C],D=v*x*4*C;for(let O=0;O<N.count;O++){let G=O*S;f===!0&&(r.fromBufferAttribute(N,O),M[D+G+0]=r.x,M[D+G+1]=r.y,M[D+G+2]=r.z,M[D+G+3]=0),p===!0&&(r.fromBufferAttribute(A,O),M[D+G+4]=r.x,M[D+G+5]=r.y,M[D+G+6]=r.z,M[D+G+7]=0),d===!0&&(r.fromBufferAttribute(z,O),M[D+G+8]=r.x,M[D+G+9]=r.y,M[D+G+10]=r.z,M[D+G+11]=z.itemSize===4?r.w:1)}}h={count:u,texture:y,size:new ae(v,x)},n.set(s,h),s.addEventListener("dispose",function C(){y.dispose(),n.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let d=0;d<o.length;d++)f+=o[d];let p=s.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function C1(i,e,t,n,r){let a=new WeakMap;function s(l){let o=l.target;o.removeEventListener("dispose",s),n.releaseStatesOfObject(o),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(l){let o=r.render.frame,c=l.geometry,u=e.get(l,c);if(a.get(u)!==o&&(e.update(u),a.set(u,o)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==o&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,o))),l.isSkinnedMesh){let h=l.skeleton;a.get(h)!==o&&(h.update(),a.set(h,o))}return u},dispose:function(){a=new WeakMap}}}var P1={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function L1(i,e,t,n,r,a){let s=new Gn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new pt;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));let h=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ft(u,h),p=new $r(-1,1,1,-1,0,1),d,_=null,g=null,m=!1,b=null,v=[],x=!1;this.setSize=function(M,y){s.setSize(M,y),l!==null&&l.setSize(M,y),o!==null&&o.setSize(M,y);for(let S=0;S<v.length;S++){let C=v[S];C.setSize&&C.setSize(M,y)}},this.setEffects=function(M){v=M,x=v.length>0&&v[0].isRenderPass===!0;let y=s.width,S=s.height;v.length>0&&l===null&&(l=new Gn(y,S,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),o=new Gn(y,S,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&v.some(N=>N.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new Qi(y,S),a===!0&&(c.format=Sr,c.type=ta)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let N=0;N<v.length;N++){let A=v[N];A.setSize&&A.setSize(y,S),C&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===Ri&&v.length===0)return!1;if(b=y,y!==null){let S=y.width,C=y.height;s.width===S&&s.height===C||this.setSize(S,C)}return x===!1&&M.setRenderTarget(s),d=M.toneMapping,M.toneMapping=Ri,!0},this.hasRenderPass=function(){return x},this.end=function(M,y){M.toneMapping=d,m=!0;let S=s,C=l;for(let N=0;N<v.length;N++){let A=v[N];A.enabled!==!1&&(A.render(M,C,S,y),A.needsSwap!==!1&&(S=C,C=C===l?o:l))}if(_!==M.outputColorSpace||g!==M.toneMapping){_=M.outputColorSpace,g=M.toneMapping,h.defines={},it.getTransfer(_)===Mt&&(h.defines.SRGB_TRANSFER="");let N=P1[g];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(b),M.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),u.dispose(),h.dispose()}}var kg=new Wt,zg=new Qi(1,1),Gg=new ho(1),Hg=new to,Vg=new Vl,jg=new uo,xg=[],yg=[],Mg=new Float32Array(16),Sg=new Float32Array(9),Eg=new Float32Array(4);function fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=xg[r];if(a===void 0&&(a=new Float32Array(r),xg[r]=a),e!==0){n.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,i[s].toArray(a,l)}return a}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hc(i,e){let t=yg[e];t===void 0&&(t=new Int32Array(e),yg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Eg.set(n),i.uniformMatrix2fv(this.addr,!1,Eg),Yt(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Sg.set(n),i.uniformMatrix3fv(this.addr,!1,Sg),Yt(t,n)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Mg.set(n),i.uniformMatrix4fv(this.addr,!1,Mg),Yt(t,n)}}function k1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Vc(i){return i.version===0&&(i.compareFunction=gd,i.needsUpdate=!0),i}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?Vc(zg):kg,t.setTexture2D(e||a,r)}function Y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Vg,r)}function K1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?Vc(Gg):jg,t.setTextureCube(e||a,r)}function J1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Hg,r)}function $1(i){switch(i){case 5126:return I1;case 35664:return D1;case 35665:return N1;case 35666:return O1;case 35674:return F1;case 35675:return U1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return z1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return j1;case 36295:return W1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}function Z1(i,e){i.uniform1fv(this.addr,e)}function Q1(i,e){let t=fs(e,this.size,2);i.uniform2fv(this.addr,t)}function eM(i,e){let t=fs(e,this.size,3);i.uniform3fv(this.addr,t)}function tM(i,e){let t=fs(e,this.size,4);i.uniform4fv(this.addr,t)}function nM(i,e){let t=fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iM(i,e){let t=fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rM(i,e){let t=fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function aM(i,e){i.uniform1iv(this.addr,e)}function sM(i,e){i.uniform2iv(this.addr,e)}function oM(i,e){i.uniform3iv(this.addr,e)}function lM(i,e){i.uniform4iv(this.addr,e)}function cM(i,e){i.uniform1uiv(this.addr,e)}function uM(i,e){i.uniform2uiv(this.addr,e)}function hM(i,e){i.uniform3uiv(this.addr,e)}function dM(i,e){i.uniform4uiv(this.addr,e)}function pM(i,e,t){let n=this.cache,r=e.length,a=Hc(t,r),s;Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?Vc(zg):kg;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||s,a[l])}function fM(i,e,t){let n=this.cache,r=e.length,a=Hc(t,r);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Vg,a[s])}function mM(i,e,t){let n=this.cache,r=e.length,a=Hc(t,r),s;Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?Vc(Gg):jg;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||s,a[l])}function gM(i,e,t){let n=this.cache,r=e.length,a=Hc(t,r);Xt(n,a)||(i.uniform1iv(this.addr,a),Yt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Hg,a[s])}function _M(i){switch(i){case 5126:return Z1;case 35664:return Q1;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return rM;case 5124:case 35670:return aM;case 35667:case 35671:return sM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return uM;case 36295:return hM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}var Nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}},Od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_M(t.type)}},Fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],n)}}},Id=/(\w+)(\])?(\[|\.)?/g;function Tg(i,e){i.seq.push(e),i.map[e.id]=e}function bM(i,e,t){let n=i.name,r=n.length;for(Id.lastIndex=0;;){let a=Id.exec(n),s=Id.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l|=0),c===void 0||c==="["&&s+2===r){Tg(t,c===void 0?new Nd(l,i,e):new Od(l,i,e));break}{let u=t.map[l];u===void 0&&(u=new Fd(l),Tg(t,u)),t=u}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let l=e.getActiveUniform(t,s);bM(l,e.getUniformLocation(t,l.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function wg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vM=0;function xM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let l=s+1;n.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return n.join(`
`)}var Ag=new je;function yM(i){it._getMatrix(Ag,it.workingColorSpace,i);let e=`mat3( ${Ag.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case pd:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xM(i.getShaderSource(e),s)}return r}function MM(i,e){let t=yM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SM={[yh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[Eh]:"ACESFilmic",[wh]:"AgX",[Ah]:"Neutral",[Th]:"Custom"};function EM(i,e){let t=SM[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new w;function TM(){return it.getLuminanceCoefficients(kc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${kc.x.toFixed(4)}, ${kc.y.toFixed(4)}, ${kc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function AM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:l}}return t}function Fo(i){return i!==""}function Cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(i){return i.replace(CM,PM)}function PM(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ud(t)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lg(i){return i.replace(LM,IM)}function IM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ig(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var DM={[Lo]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};function NM(i){return DM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var OM={[os]:"ENVMAP_MODE_REFRACTION"};function FM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":OM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UM={[Hm]:"ENVMAP_BLENDING_MULTIPLY",[Vm]:"ENVMAP_BLENDING_MIX",[jm]:"ENVMAP_BLENDING_ADD"};function BM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":UM[i.combine]||"ENVMAP_BLENDING_NONE"}function kM(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,o=NM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=FM(t),h=BM(t),f=wM(t),p=AM(a),d=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Fo).join(`
`),g.length>0&&(g+=`
`)):(_=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),g=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ri?EM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,MM("linearToOutputTexel",t.outputColorSpace),TM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),s=Ud(s),s=Cg(s,t),s=Pg(s,t),l=Ud(l),l=Cg(l,t),l=Pg(l,t),s=Lg(s),l=Lg(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+_+s,v=m+g+l,x=wg(r,r.VERTEX_SHADER,b),M=wg(r,r.FRAGMENT_SHADER,v);function y(A){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(d)||"",D=r.getShaderInfoLog(x)||"",O=r.getShaderInfoLog(M)||"",G=z.trim(),K=D.trim(),q=O.trim(),U=!0,j=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,M);else{let ue=Rg(r,x,"vertex"),de=Rg(r,M,"fragment");Ge("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+ue+`
`+de)}else G!==""?Fe("WebGLProgram: Program Info Log:",G):K!==""&&q!==""||(j=!1);j&&(A.diagnostics={runnable:U,programLog:G,vertexShader:{log:K,prefix:_},fragmentShader:{log:q,prefix:g}})}r.deleteShader(x),r.deleteShader(M),S=new ps(r,d),C=RM(r,d)}let S,C;r.attachShader(d,x),r.attachShader(d,M),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return S===void 0&&y(this),S},this.getAttributes=function(){return C===void 0&&y(this),C};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(d,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=M,this}var zM=0,Bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kd(e),t.set(e,n)),n}},kd=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function GM(i){return i===na||i===Nc||i===Oc}function HM(i,e,t,n,r,a){let s=new Ga,l=new Bd,o=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return o.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,_,g,m,b,v){let x=m.fog,M=b.geometry,y=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,C=e.get(d.envMap||y,S),N=f[d.type],A=n.precision;d.precision!==null&&(A=n.getMaxPrecision(d.precision),A!==d.precision&&Fe("WebGLProgram.getParameters:",d.precision,"not supported, using",A,"instead."));let z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,D=z!==void 0?z.length:0,O,G,K,q,U=0;if(M.morphAttributes.position!==void 0&&(U=1),M.morphAttributes.normal!==void 0&&(U=2),M.morphAttributes.color!==void 0&&(U=3),N){let re=Li[N];O=re.vertexShader,G=re.fragmentShader}else{O=d.vertexShader,G=d.fragmentShader;let re=l.getVertexShaderStage(d),Se=l.getFragmentShaderStage(d);l.update(d,re,Se),K=re.id,q=Se.id}let j=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),de=b.isInstancedMesh===!0,be=b.isBatchedMesh===!0,$=!!d.map,le=!!d.matcap,oe=!!C,pe=oe&&C.isPMREMTexture===!0,xe=!!d.aoMap,fe=!!d.lightMap,Te=!!d.bumpMap&&d.wireframe===!1,Le=!!d.normalMap,Q=!!d.displacementMap,H=!!d.emissiveMap,Z=!!d.metalnessMap,L=!!d.roughnessMap,X=d.anisotropy>0,T=d.clearcoat>0,E=d.diffuseRoughness>0,P=d.dispersion>0,B=d.retroreflectivity>0,F=d.iridescence>0,W=d.sheen>0,ee=d.transmission>0,I=X&&!!d.anisotropyMap,ne=T&&!!d.clearcoatMap,J=T&&!!d.clearcoatNormalMap,he=T&&!!d.clearcoatRoughnessMap,Y=E&&!!d.diffuseRoughnessMap,ye=F&&!!d.iridescenceMap,_e=F&&!!d.iridescenceThicknessMap,ve=W&&!!d.sheenColorMap,We=W&&!!d.sheenRoughnessMap,ze=!!d.specularMap,Me=!!d.specularColorMap,we=!!d.specularIntensityMap,qe=ee&&!!d.transmissionMap,Et=ee&&!!d.thicknessMap,vt=!!d.gradientMap,At=!!d.alphaMap,Rt=d.alphaTest>0,Ie=!!d.alphaHash,nt=!!d.extensions,et=Ri;d.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(et=i.toneMapping));let Qt=pe?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,zt={shaderID:N,shaderType:d.type,shaderName:d.name,vertexShader:O,fragmentShader:G,defines:d.defines,customVertexShaderID:K,customFragmentShaderID:q,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:A,batching:be,batchingColor:be&&b._colorsTexture!==null,instancing:de,instancingColor:de&&b.instanceColor!==null,instancingMorph:de&&b.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:$,matcap:le,envMap:oe,envMapMode:oe&&C.mapping,envMapPMREM:pe,envMapMaxLod:pe?Qt.length-1:null,envMapSize:pe?Qt[0].width:null,aoMap:xe,lightMap:fe,bumpMap:Te,normalMap:Le,displacementMap:Q,emissiveMap:H,normalMapObjectSpace:Le&&d.normalMapType===Zm,normalMapTangentSpace:Le&&d.normalMapType===dd,packedNormalMap:Le&&d.normalMapType===dd&&GM(d.normalMap.format),metalnessMap:Z,roughnessMap:L,anisotropy:X,anisotropyMap:I,clearcoat:T,clearcoatMap:ne,clearcoatNormalMap:J,clearcoatRoughnessMap:he,diffuseRoughness:E,diffuseRoughnessMap:Y,dispersion:P,retroreflection:B,iridescence:F,iridescenceMap:ye,iridescenceThicknessMap:_e,sheen:W,sheenColorMap:ve,sheenRoughnessMap:We,specularMap:ze,specularColorMap:Me,specularIntensityMap:we,transmission:ee,transmissionMap:qe,thicknessMap:Et,gradientMap:vt,opaque:d.transparent===!1&&d.blending===Qr&&d.alphaToCoverage===!1,alphaMap:At,alphaTest:Rt,alphaHash:Ie,combine:d.combine,mapUv:$&&p(d.map.channel),aoMapUv:xe&&p(d.aoMap.channel),lightMapUv:fe&&p(d.lightMap.channel),bumpMapUv:Te&&p(d.bumpMap.channel),normalMapUv:Le&&p(d.normalMap.channel),displacementMapUv:Q&&p(d.displacementMap.channel),emissiveMapUv:H&&p(d.emissiveMap.channel),metalnessMapUv:Z&&p(d.metalnessMap.channel),roughnessMapUv:L&&p(d.roughnessMap.channel),anisotropyMapUv:I&&p(d.anisotropyMap.channel),clearcoatMapUv:ne&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:J&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:We&&p(d.sheenRoughnessMap.channel),specularMapUv:ze&&p(d.specularMap.channel),specularColorMapUv:Me&&p(d.specularColorMap.channel),specularIntensityMapUv:we&&p(d.specularIntensityMap.channel),transmissionMapUv:qe&&p(d.transmissionMap.channel),thicknessMapUv:Et&&p(d.thicknessMap.channel),alphaMapUv:At&&p(d.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Le||X),vertexNormals:!!M.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!M.attributes.uv&&($||At),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||M.attributes.normal===void 0&&Le===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:U,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:v.filter(re=>re.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:$&&d.map.isVideoTexture===!0&&it.getTransfer(d.map.colorSpace)===Mt,decodeVideoTextureEmissive:H&&d.emissiveMap.isVideoTexture===!0&&it.getTransfer(d.emissiveMap.colorSpace)===Mt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Sn,flipSided:d.side===ln,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:nt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&d.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return zt.vertexUv1s=o.has(1),zt.vertexUv2s=o.has(2),zt.vertexUv3s=o.has(3),o.clear(),zt},getProgramCacheKey:function(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)_.push(g),_.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(_,d),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(_,d),_.push(i.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()},getUniforms:function(d){let _=f[d.type],g;if(_){let m=Li[_];g=fg.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,_){let g=u.get(_);return g!==void 0?++g.usedTimes:(g=new kM(i,_,d,r),c.push(g),u.set(_,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){l.remove(d)},programs:c,dispose:function(){l.dispose()}}}function VM(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function jM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ng(){let i=[],e=0,t=[],n=[],r=[];function a(l){let o=0;return l.isInstancedMesh&&(o+=2),l.isSkinnedMesh&&(o+=1),o}function s(l,o,c,u,h,f){let p=i[e];return p===void 0?(p={id:l.id,object:l,geometry:o,material:c,materialVariant:a(l),groupOrder:u,renderOrder:l.renderOrder,z:h,group:f},i[e]=p):(p.id=l.id,p.object=l,p.geometry=o,p.material=c,p.materialVariant=a(l),p.groupOrder=u,p.renderOrder=l.renderOrder,p.z=h,p.group=f),e++,p}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(l,o,c,u,h,f,p){p.reversedDepth===!0&&(h=-h);let d=s(l,o,c,u,h,f);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(l,o,c,u,h,f){let p=s(l,o,c,u,h,f);c.transmission>0?n.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let l=e,o=i.length;l<o;l++){let c=i[l];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(l,o){t.length>1&&t.sort(l||jM),n.length>1&&n.sort(o||Dg),r.length>1&&r.sort(o||Dg)}}}function WM(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Ng,i.set(e,[r])):t>=n.length?(r=new Ng,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function qM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Ne};break;case"SpotLight":t={position:new w,direction:new w,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function XM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var YM=0;function KM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function JM(i){let e=new qM,t=XM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let r=new w,a=new Ue,s=new Ue;return{setup:function(l){let o=0,c=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let h=0,f=0,p=0,d=0,_=0,g=0,m=0,b=0,v=0,x=0,M=0,y=0,S=0,C=0;l.sort(KM);for(let A=0,z=l.length;A<z;A++){let D=l[A],O=D.color,G=D.intensity,K=D.distance,q=null;if(D.shadow&&D.shadow.map&&(q=D.shadow.map.texture.format===na?D.shadow.map.texture:D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)o+=O.r*G,c+=O.g*G,u+=O.b*G;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],G);C++}else if(D.isSunLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ue=t.get(D);ue.shadowIntensity=j.intensity,ue.shadowBias=j.bias,ue.shadowNormalBias=j.normalBias,ue.shadowRadius=j.radius,ue.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[f]=ue,n.sunShadowMap[f]=q;let de=j.getViewportCount();for(let be=0;be<de;be++)n.sunShadowMatrix[p+be]=j.getMatrix(be),n.sunShadowCascade[p+be]=j._cascadeData[be];p+=de,f++}n.sun[h]=U,h++}else if(D.isDirectionalLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ue=t.get(D);ue.shadowIntensity=j.intensity,ue.shadowBias=j.bias,ue.shadowNormalBias=j.normalBias,ue.shadowRadius=j.radius,ue.shadowMapSize=j.mapSize,n.directionalShadow[d]=ue,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=U,d++}else if(D.isSpotLight){let U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(O).multiplyScalar(G),U.distance=K,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[g]=U;let j=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,j.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[g]=j.matrix,D.castShadow){let ue=t.get(D);ue.shadowIntensity=j.intensity,ue.shadowBias=j.bias,ue.shadowNormalBias=j.normalBias,ue.shadowRadius=j.radius,ue.shadowMapSize=j.mapSize,n.spotShadow[g]=ue,n.spotShadowMap[g]=q,M++}g++}else if(D.isRectAreaLight){let U=e.get(D);U.color.copy(O).multiplyScalar(G),U.halfWidth.set(.5*D.width,0,0),U.halfHeight.set(0,.5*D.height,0),n.rectArea[m]=U,m++}else if(D.isPointLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let j=D.shadow,ue=t.get(D);ue.shadowIntensity=j.intensity,ue.shadowBias=j.bias,ue.shadowNormalBias=j.normalBias,ue.shadowRadius=j.radius,ue.shadowMapSize=j.mapSize,ue.shadowCameraNear=j.camera.near,ue.shadowCameraFar=j.camera.far,n.pointShadow[_]=ue,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=D.shadow.matrix,x++}n.point[_]=U,_++}else if(D.isHemisphereLight){let U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(G),U.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[b]=U,b++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=c,n.ambient[2]=u;let N=n.hash;N.sunLength===h&&N.directionalLength===d&&N.pointLength===_&&N.spotLength===g&&N.rectAreaLength===m&&N.hemiLength===b&&N.numSunShadows===f&&N.numDirectionalShadows===v&&N.numPointShadows===x&&N.numSpotShadows===M&&N.numSpotMaps===y&&N.numLightProbes===C||(n.sun.length=h,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=b,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,N.sunLength=h,N.directionalLength=d,N.pointLength=_,N.spotLength=g,N.rectAreaLength=m,N.hemiLength=b,N.numSunShadows=f,N.numDirectionalShadows=v,N.numPointShadows=x,N.numSpotShadows=M,N.numSpotMaps=y,N.numLightProbes=C,n.version=YM++)},setupView:function(l,o){let c=0,u=0,h=0,f=0,p=0,d=0,_=o.matrixWorldInverse;for(let g=0,m=l.length;g<m;g++){let b=l[g];if(b.isSunLight){let v=n.sun[c];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),c++}else if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),f++}else if(b.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),s.identity(),a.copy(b.matrixWorld),a.premultiply(_),s.extractRotation(a),v.halfWidth.set(.5*b.width,0,0),v.halfHeight.set(0,.5*b.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),p++}else if(b.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),h++}else if(b.isHemisphereLight){let v=n.hemi[d];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),d++}}},state:n}}function Og(i){let e=new JM(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,l)=>s.priority-l.priority||s.id-l.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function $M(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Og(i),e.set(t,[a])):n>=r.length?(a=new Og(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var ZM=`void main() {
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
}`,eS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],tS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Fg=new Ue,Oo=new w,Dd=new w;function nS(i,e,t){let n=new $i,r=new ae,a=new ae,s=new xt,l=new fc,o=new mc,c={},u=t.maxTextureSize,h={[Ai]:ln,[ln]:Ai,[Sn]:Sn},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:ZM,fragmentShader:QM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new pt;d.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ft(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let m=this.type;function b(y,S){let C=e.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Gn(r.x,r.y,{format:na,type:Ci}):y.mapPass.width===y.map.width&&y.mapPass.height===y.map.height||y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(S,null,C,f,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(S,null,C,p,_,null)}function v(y,S,C,N){let A=null,z=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(z!==void 0)A=z;else if(A=C.isPointLight===!0?o:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=A.uuid,O=S.uuid,G=c[D];G===void 0&&(G={},c[D]=G);let K=G[O];K===void 0&&(K=A.clone(),G[O]=K,S.addEventListener("dispose",M)),A=K}return A.visible=S.visible,A.wireframe=S.wireframe,A.side=N===as?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,C.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(i.properties.get(A).light=C),A}function x(y,S,C,N,A,z){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&z===as)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);let O=e.update(y),G=y.material;if(Array.isArray(G)){let K=O.groups;for(let q=0,U=K.length;q<U;q++){let j=K[q],ue=G[j.materialIndex];if(ue&&ue.visible){let de=v(y,ue,N,z);y.onBeforeShadow(i,y,S,C,O,de,j),i.renderBufferDirect(C,null,O,de,y,j),y.onAfterShadow(i,y,S,C,O,de,j)}}}else if(G.visible){let K=v(y,G,N,z);y.onBeforeShadow(i,y,S,C,O,K,null),i.renderBufferDirect(C,null,O,K,y,null),y.onAfterShadow(i,y,S,C,O,K,null)}}let D=y.children;for(let O=0,G=D.length;O<G;O++)x(D[O],S,C,N,A,z)}function M(y){y.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],N=y.target.uuid;N in C&&(C[N].dispose(),delete C[N])}}this.render=function(y,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===ym&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);let N=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Zr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=m!==this.type;O&&S.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(K=>K.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,K=y.length;G<K;G++){let q=y[G],U=q.shadow;if(U===void 0){Fe("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let j=U.getFrameExtents();r.multiply(j),a.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/j.x),r.x=a.x*j.x,U.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/j.y),r.y=a.y*j.y,U.mapSize.y=a.y));let ue=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=ue,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===as){if(q.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Gn(r.x,r.y,{format:na,type:Ci,minFilter:fn,magFilter:fn,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new Qi(r.x,r.y,ir),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=hs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=hi,U.map.depthTexture.magFilter=hi}else q.isPointLight?(U.map=new Uo(r.x),U.map.depthTexture=new ho(r.x,Mr)):(U.map=new Gn(r.x,r.y),U.map.depthTexture=new Qi(r.x,r.y,Mr)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=hs,this.type===Lo?(U.map.depthTexture.compareFunction=ue?md:fd,U.map.depthTexture.minFilter=fn,U.map.depthTexture.magFilter=fn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=hi,U.map.depthTexture.magFilter=hi);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let de=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,C);let be=4294967294&U.camera.layers.mask?U.camera.layers:C.layers;for(let $=0;$<de;$++){let le=U.getCamera($);if(q.isPointLight){let oe=U.camera,pe=U.matrix,xe=q.distance||oe.far;xe!==oe.far&&(oe.far=xe,oe.updateProjectionMatrix()),Oo.setFromMatrixPosition(q.matrixWorld),oe.position.copy(Oo),Dd.copy(oe.position),Dd.add(eS[$]),oe.up.copy(tS[$]),oe.lookAt(Dd),oe.updateMatrixWorld(),pe.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Fg.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Fg,oe.coordinateSystem,oe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,$),i.clear();else{$===0&&(i.setRenderTarget(U.map),i.clear());let oe=U.getViewport($);s.set(a.x*oe.x,a.y*oe.y,a.x*oe.z,a.y*oe.w),D.viewport(s)}n=U.getFrustum($),x(S,C,le,q,be,this.type)}U.isPointLightShadow!==!0&&this.type===as&&b(U,C),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,A,z)}}function iS(i,e){let t=new function(){let L=!1,X=new xt,T=null,E=new xt(0,0,0,0);return{setMask:function(P){T===P||L||(i.colorMask(P,P,P,P),T=P)},setLocked:function(P){L=P},setClear:function(P,B,F,W,ee){ee===!0&&(P*=W,B*=W,F*=W),X.set(P,B,F,W),E.equals(X)===!1&&(i.clearColor(P,B,F,W),E.copy(X))},reset:function(){L=!1,T=null,E.set(-1,0,0,0)}}},n=new function(){let L=!1,X=!1,T=null,E=null,P=null;return{setReversed:function(B){if(X!==B){let F=e.get("EXT_clip_control");B?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),X=B;let W=P;P=null,this.setClear(W)}},getReversed:function(){return X},setTest:function(B){B?pe(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(B){T===B||L||(i.depthMask(B),T=B)},setFunc:function(B){if(X&&(B=og[B]),E!==B){switch(B){case fh:i.depthFunc(i.NEVER);break;case mh:i.depthFunc(i.ALWAYS);break;case gh:i.depthFunc(i.LESS);break;case Tc:i.depthFunc(i.LEQUAL);break;case _h:i.depthFunc(i.EQUAL);break;case bh:i.depthFunc(i.GEQUAL);break;case vh:i.depthFunc(i.GREATER);break;case xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=B}},setLocked:function(B){L=B},setClear:function(B){P!==B&&(P=B,X&&(B=1-B),i.clearDepth(B))},reset:function(){L=!1,T=null,E=null,P=null,X=!1}}},r=new function(){let L=!1,X=null,T=null,E=null,P=null,B=null,F=null,W=null,ee=null;return{setTest:function(I){L||(I?pe(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(I){X===I||L||(i.stencilMask(I),X=I)},setFunc:function(I,ne,J){T===I&&E===ne&&P===J||(i.stencilFunc(I,ne,J),T=I,E=ne,P=J)},setOp:function(I,ne,J){B===I&&F===ne&&W===J||(i.stencilOp(I,ne,J),B=I,F=ne,W=J)},setLocked:function(I){L=I},setClear:function(I){ee!==I&&(i.clearStencil(I),ee=I)},reset:function(){L=!1,X=null,T=null,E=null,P=null,B=null,F=null,W=null,ee=null}}},a={},s=new WeakMap,l={},o={},c={},u=new WeakMap,h=[],f=null,p=!1,d=null,_=null,g=null,m=null,b=null,v=null,x=null,M=new Ne(0,0,0),y=0,S=!1,C=null,N=null,A=null,z=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=K>=2);let U=null,j={},ue=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),be=new xt().fromArray(ue),$=new xt().fromArray(de);function le(L,X,T,E){let P=new Uint8Array(4),B=i.createTexture();i.bindTexture(L,B),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let F=0;F<T;F++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,P):i.texImage2D(X+F,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,P);return B}let oe={};function pe(L){l[L]!==!0&&(i.enable(L),l[L]=!0)}function xe(L){l[L]!==!1&&(i.disable(L),l[L]=!1)}oe[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),pe(i.DEPTH_TEST),n.setFunc(Tc),Q(!1),H(hh),pe(i.CULL_FACE),Le(Zr);let fe={[ss]:i.FUNC_ADD,[Sm]:i.FUNC_SUBTRACT,[Em]:i.FUNC_REVERSE_SUBTRACT};fe[Tm]=i.MIN,fe[wm]=i.MAX;let Te={[Am]:i.ZERO,[Rm]:i.ONE,[Cm]:i.SRC_COLOR,[Lm]:i.SRC_ALPHA,[Um]:i.SRC_ALPHA_SATURATE,[Om]:i.DST_COLOR,[Dm]:i.DST_ALPHA,[Pm]:i.ONE_MINUS_SRC_COLOR,[Im]:i.ONE_MINUS_SRC_ALPHA,[Fm]:i.ONE_MINUS_DST_COLOR,[Nm]:i.ONE_MINUS_DST_ALPHA,[Bm]:i.CONSTANT_COLOR,[km]:i.ONE_MINUS_CONSTANT_COLOR,[zm]:i.CONSTANT_ALPHA,[Gm]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(L,X,T,E,P,B,F,W,ee,I){if(L!==Zr){if(p===!1&&(pe(i.BLEND),p=!0),L===Mm)P=P||X,B=B||T,F=F||E,X===_&&P===b||(i.blendEquationSeparate(fe[X],fe[P]),_=X,b=P),T===g&&E===m&&B===v&&F===x||(i.blendFuncSeparate(Te[T],Te[E],Te[B],Te[F]),g=T,m=E,v=B,x=F),W.equals(M)!==!1&&ee===y||(i.blendColor(W.r,W.g,W.b,ee),M.copy(W),y=ee),d=L,S=!1;else if(L!==d||I!==S){if(_===ss&&b===ss||(i.blendEquation(i.FUNC_ADD),_=ss,b=ss),I)switch(L){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",L)}else switch(L){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",L)}g=null,m=null,v=null,x=null,M.set(0,0,0),y=0,d=L,S=I}}else p===!0&&(xe(i.BLEND),p=!1)}function Q(L){C!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),C=L)}function H(L){L!==vm?(pe(i.CULL_FACE),L!==N&&(L===hh?i.cullFace(i.BACK):L===xm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),N=L}function Z(L,X,T){L?(pe(i.POLYGON_OFFSET_FILL),z===X&&D===T||(z=X,D=T,n.getReversed()&&(X=-X,T=-T),i.polygonOffset(X,T))):xe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:pe,disable:xe,bindFramebuffer:function(L,X){return c[L]!==X&&(i.bindFramebuffer(L,X),c[L]=X,L===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=X),L===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=X),!0)},drawBuffers:function(L,X){let T=h,E=!1;if(L){T=u.get(X),T===void 0&&(T=[],u.set(X,T));let P=L.textures;if(T.length!==P.length||T[0]!==i.COLOR_ATTACHMENT0){for(let B=0,F=P.length;B<F;B++)T[B]=i.COLOR_ATTACHMENT0+B;T.length=P.length,E=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,E=!0);E&&i.drawBuffers(T)},useProgram:function(L){return f!==L&&(i.useProgram(L),f=L,!0)},setBlending:Le,setMaterial:function(L,X){L.side===Sn?xe(i.CULL_FACE):pe(i.CULL_FACE);let T=L.side===ln;X&&(T=!T),Q(T),L.blending===Qr&&L.transparent===!1?Le(Zr):Le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),n.setFunc(L.depthFunc),n.setTest(L.depthTest),n.setMask(L.depthWrite),t.setMask(L.colorWrite);let E=L.stencilWrite;r.setTest(E),E&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Z(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Q,setCullFace:H,setLineWidth:function(L){L!==A&&(G&&i.lineWidth(L),A=L)},setPolygonOffset:Z,setScissorTest:function(L){L?pe(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)},activeTexture:function(L){L===void 0&&(L=i.TEXTURE0+O-1),U!==L&&(i.activeTexture(L),U=L)},bindTexture:function(L,X,T){T===void 0&&(T=U===null?i.TEXTURE0+O-1:U);let E=j[T];E===void 0&&(E={type:void 0,texture:void 0},j[T]=E),E.type===L&&E.texture===X||(U!==T&&(i.activeTexture(T),U=T),i.bindTexture(L,X||oe[L]),E.type=L,E.texture=X)},unbindTexture:function(){let L=j[U];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},pixelStorei:function(L,X){o[L]!==X&&(i.pixelStorei(L,X),o[L]=X)},getParameter:function(L){return o[L]!==void 0?o[L]:i.getParameter(L)},updateUBOMapping:function(L,X){let T=s.get(X);T===void 0&&(T=new WeakMap,s.set(X,T));let E=T.get(L);E===void 0&&(E=i.getUniformBlockIndex(X,L.name),i.uniformBlockBinding(X,E,E),T.set(L,E))},uniformBlockBinding:function(L,X,T){let E=s.get(X).get(L);a[E]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ge("WebGLState:",L)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ge("WebGLState:",L)}},scissor:function(L){be.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),be.copy(L))},viewport:function(L){$.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),$.copy(L))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},o={},U=null,j={},c={},a={},u=new WeakMap,h=[],f=null,p=!1,d=null,_=null,g=null,m=null,b=null,v=null,x=null,M=new Ne(0,0,0),y=0,S=!1,C=null,N=null,A=null,z=null,D=null,be.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function rS(i,e,t,n,r,a,s){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):Ba("canvas")}function b(T,E,P){let B=1,F=X(T);if((F.width>P||F.height>P)&&(B=P/Math.max(F.width,F.height)),B<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let W=Math.floor(B*F.width),ee=Math.floor(B*F.height);f===void 0&&(f=m(W,ee));let I=E?m(W,ee):f;return I.width=W,I.height=ee,I.getContext("2d").drawImage(T,0,0,W,ee),Fe("WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+W+"x"+ee+")."),I}return"data"in T&&Fe("WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),T}return T}function v(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,E,P,B,F,W=!1){if(T!==null){if(i[T]!==void 0)return i[T];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee;B&&(ee=e.get("EXT_texture_norm16"),ee||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=E;if(E===i.RED&&(P===i.FLOAT&&(I=i.R32F),P===i.HALF_FLOAT&&(I=i.R16F),P===i.UNSIGNED_BYTE&&(I=i.R8),P===i.UNSIGNED_SHORT&&ee&&(I=ee.R16_EXT),P===i.SHORT&&ee&&(I=ee.R16_SNORM_EXT)),E===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(I=i.R8UI),P===i.UNSIGNED_SHORT&&(I=i.R16UI),P===i.UNSIGNED_INT&&(I=i.R32UI),P===i.BYTE&&(I=i.R8I),P===i.SHORT&&(I=i.R16I),P===i.INT&&(I=i.R32I)),E===i.RG&&(P===i.FLOAT&&(I=i.RG32F),P===i.HALF_FLOAT&&(I=i.RG16F),P===i.UNSIGNED_BYTE&&(I=i.RG8),P===i.UNSIGNED_SHORT&&ee&&(I=ee.RG16_EXT),P===i.SHORT&&ee&&(I=ee.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(I=i.RG8UI),P===i.UNSIGNED_SHORT&&(I=i.RG16UI),P===i.UNSIGNED_INT&&(I=i.RG32UI),P===i.BYTE&&(I=i.RG8I),P===i.SHORT&&(I=i.RG16I),P===i.INT&&(I=i.RG32I)),E===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(I=i.RGB8UI),P===i.UNSIGNED_SHORT&&(I=i.RGB16UI),P===i.UNSIGNED_INT&&(I=i.RGB32UI),P===i.BYTE&&(I=i.RGB8I),P===i.SHORT&&(I=i.RGB16I),P===i.INT&&(I=i.RGB32I)),E===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),P===i.UNSIGNED_INT&&(I=i.RGBA32UI),P===i.BYTE&&(I=i.RGBA8I),P===i.SHORT&&(I=i.RGBA16I),P===i.INT&&(I=i.RGBA32I)),E===i.RGB&&(P===i.UNSIGNED_SHORT&&ee&&(I=ee.RGB16_EXT),P===i.SHORT&&ee&&(I=ee.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),E===i.RGBA){let ne=W?pd:it.getTransfer(F);P===i.FLOAT&&(I=i.RGBA32F),P===i.HALF_FLOAT&&(I=i.RGBA16F),P===i.UNSIGNED_BYTE&&(I=ne===Mt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&ee&&(I=ee.RGBA16_EXT),P===i.SHORT&&ee&&(I=ee.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return I!==i.R16F&&I!==i.R32F&&I!==i.RG16F&&I!==i.RG32F&&I!==i.RGBA16F&&I!==i.RGBA32F||e.get("EXT_color_buffer_float"),I}function S(T,E){let P;return T?E===null||E===Mr||E===ta?P=i.DEPTH24_STENCIL8:E===ir?P=i.DEPTH32F_STENCIL8:E===Do&&(P=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Mr||E===ta?P=i.DEPTH_COMPONENT24:E===ir?P=i.DEPTH_COMPONENT32F:E===Do&&(P=i.DEPTH_COMPONENT16),P}function C(T,E){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==hi&&T.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function N(T){let E=new WeakRef(T);n.get(T).__ref=E,d.add(E),_.register(T,E,E)}function A(T){let E=n.get(T).__ref;E!==void 0&&(d.delete(E),_.unregister(E))}function z(T){O(T.target)}function D(T){G(T.target)}function O(T){T.removeEventListener("dispose",z),A(T),(function(E){let P=n.get(E);if(P.__webglInit===void 0)return;let B=E.source,F=p.get(B);if(F){let W=F[P.__cacheKey];W.usedTimes--,W.usedTimes===0&&K(E),Object.keys(F).length===0&&p.delete(B)}n.remove(E)})(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function G(T){T.removeEventListener("dispose",D),A(T),(function(E){let P=n.get(E);P.__depthDisposeCallback&&P.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&O(B),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(P.__webglFramebuffer[W]))for(let ee=0;ee<P.__webglFramebuffer[W].length;ee++)i.deleteFramebuffer(P.__webglFramebuffer[W][ee]);else i.deleteFramebuffer(P.__webglFramebuffer[W]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[W])}else{if(Array.isArray(P.__webglFramebuffer))for(let W=0;W<P.__webglFramebuffer.length;W++)i.deleteFramebuffer(P.__webglFramebuffer[W]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let W=0;W<P.__webglColorRenderbuffer.length;W++)P.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[W]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let F=E.textures;for(let W=0,ee=F.length;W<ee;W++){let I=n.get(F[W]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),s.memory.textures--),n.remove(F[W])}n.remove(E)})(T)}function K(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let P=T.source;delete p.get(P)[E.__cacheKey],s.memory.textures--}let q=0;function U(T,E){let P=n.get(T);if(T.isVideoTexture&&(function(B){let F=s.render.frame;u.get(B)!==F&&(u.set(B,F),B.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&P.__version!==T.version){let B=T.image;if(B===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void pe(P,T,E);Fe("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(P.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+E)}function j(T,E){let P=n.get(T);T.version>0&&P.__version!==T.version?(function(B,F,W){if(F.image.length!==6)return;let ee=le(B,F),I=F.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+W);let ne=n.get(I);if(I.version!==ne.__version||ee===!0){t.activeTexture(i.TEXTURE0+W);let J=it.getPrimaries(it.workingColorSpace),he=F.colorSpace===ia?null:it.getPrimaries(F.colorSpace),Y=F.colorSpace===ia||J===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ye=F.isCompressedTexture||F.image[0].isCompressedTexture,_e=F.image[0]&&F.image[0].isDataTexture,ve=[];for(let Ie=0;Ie<6;Ie++)ve[Ie]=ye||_e?_e?F.image[Ie].image:F.image[Ie]:b(F.image[Ie],!0,r.maxCubemapSize),ve[Ie]=L(F,ve[Ie]);let We=ve[0],ze=a.convert(F.format,F.colorSpace),Me=a.convert(F.type),we=y(F.internalFormat,ze,Me,F.normalized,F.colorSpace),qe=F.isVideoTexture!==!0,Et=ne.__version===void 0||ee===!0,vt=I.dataReady,At,Rt=C(F,We);if($(i.TEXTURE_CUBE_MAP,F),F.isDepthTexture){if(we=S(F.format===Sr,F.type),Et)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,We.width,We.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,We.width,We.height,0,ze,Me,null)}else if(ye){qe&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,we,We.width,We.height);for(let Ie=0;Ie<6;Ie++){At=ve[Ie].mipmaps;for(let nt=0;nt<At.length;nt++){let et=At[nt];F.format!==rr?ze!==null?qe?vt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,nt,0,0,et.width,et.height,ze,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,nt,we,et.width,et.height,0,et.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?vt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,nt,0,0,et.width,et.height,ze,Me,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,nt,we,et.width,et.height,0,ze,Me,et.data)}}}else{if(At=F.mipmaps,qe&&Et){At.length>0&&Rt++;let Ie=X(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,we,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(_e){qe?vt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ve[Ie].width,ve[Ie].height,ze,Me,ve[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,ve[Ie].width,ve[Ie].height,0,ze,Me,ve[Ie].data);for(let nt=0;nt<At.length;nt++){let et=At[nt].image[Ie].image;qe?vt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,nt+1,0,0,et.width,et.height,ze,Me,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,nt+1,we,et.width,et.height,0,ze,Me,et.data)}}else{qe?vt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ze,Me,ve[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,we,ze,Me,ve[Ie]);for(let nt=0;nt<At.length;nt++){let et=At[nt];qe?vt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,nt+1,0,0,ze,Me,et.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,nt+1,we,ze,Me,et.image[Ie])}}}v(F)&&F.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ne.__version=I.version,F.onUpdate&&F.onUpdate(F)}B.__version=F.version})(P,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+E)}let ue={[ls]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[Rc]:i.MIRRORED_REPEAT},de={[hi]:i.NEAREST,[Cc]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[us]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},be={[Qm]:i.NEVER,[gd]:i.ALWAYS,[eg]:i.LESS,[fd]:i.LEQUAL,[tg]:i.EQUAL,[md]:i.GEQUAL,[ng]:i.GREATER,[ig]:i.NOTEQUAL};function $(T,E){if(E.type!==ir||e.has("OES_texture_float_linear")!==!1||E.magFilter!==fn&&E.magFilter!==us&&E.magFilter!==ea&&E.magFilter!==di&&E.minFilter!==fn&&E.minFilter!==us&&E.minFilter!==ea&&E.minFilter!==di||Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ue[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ue[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,ue[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hi||E.minFilter!==ea&&E.minFilter!==di||E.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function le(T,E){let P=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",z),N(E));let B=E.source,F=p.get(B);F===void 0&&(F={},p.set(B,F));let W=(function(ee){let I=[];return I.push(ee.wrapS),I.push(ee.wrapT),I.push(ee.wrapR||0),I.push(ee.magFilter),I.push(ee.minFilter),I.push(ee.anisotropy),I.push(ee.internalFormat),I.push(ee.format),I.push(ee.type),I.push(ee.generateMipmaps),I.push(ee.mipmapsAutoUpdate),I.push(ee.premultiplyAlpha),I.push(ee.flipY),I.push(ee.unpackAlignment),I.push(ee.colorSpace),I.join()})(E);if(W!==T.__cacheKey){F[W]===void 0&&(F[W]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,P=!0),F[W].usedTimes++;let ee=F[T.__cacheKey];ee!==void 0&&(F[T.__cacheKey].usedTimes--,ee.usedTimes===0&&K(E)),T.__cacheKey=W,T.__webglTexture=F[W].texture}return P}function oe(T,E,P){return Math.floor(Math.floor(T/P)/E)}function pe(T,E,P){let B=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(B=i.TEXTURE_3D);let F=le(T,E),W=E.source;t.bindTexture(B,T.__webglTexture,i.TEXTURE0+P);let ee=n.get(W);if(W.version!==ee.__version||F===!0){if(t.activeTexture(i.TEXTURE0+P),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let Me=it.getPrimaries(it.workingColorSpace),we=E.colorSpace===ia?null:it.getPrimaries(E.colorSpace),qe=E.colorSpace===ia||Me===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let I=b(E.image,!1,r.maxTextureSize);I=L(E,I);let ne=a.convert(E.format,E.colorSpace),J=a.convert(E.type),he,Y=y(E.internalFormat,ne,J,E.normalized,E.colorSpace,E.isVideoTexture);$(B,E);let ye=E.mipmaps,_e=E.isVideoTexture!==!0,ve=ee.__version===void 0||F===!0,We=W.dataReady,ze=C(E,I);if(E.isDepthTexture)Y=S(E.format===Sr,E.type),ve&&(_e?t.texStorage2D(i.TEXTURE_2D,1,Y,I.width,I.height):t.texImage2D(i.TEXTURE_2D,0,Y,I.width,I.height,0,ne,J,null));else if(E.isDataTexture)if(ye.length>0){_e&&ve&&t.texStorage2D(i.TEXTURE_2D,ze,Y,ye[0].width,ye[0].height);for(let Me=0,we=ye.length;Me<we;Me++)he=ye[Me],_e?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,he.width,he.height,ne,J,he.data):t.texImage2D(i.TEXTURE_2D,Me,Y,he.width,he.height,0,ne,J,he.data);E.generateMipmaps=!1}else _e?(ve&&t.texStorage2D(i.TEXTURE_2D,ze,Y,I.width,I.height),We&&(function(Me,we,qe,Et){let vt=Me.updateRanges;if(vt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,we.width,we.height,qe,Et,we.data);else{vt.sort((et,Qt)=>et.start-Qt.start);let At=0;for(let et=1;et<vt.length;et++){let Qt=vt[At],zt=vt[et],re=Qt.start+Qt.count,Se=oe(zt.start,we.width,4),ut=oe(Qt.start,we.width,4);zt.start<=re+1&&Se===ut&&oe(zt.start+zt.count-1,we.width,4)===Se?Qt.count=Math.max(Qt.count,zt.start+zt.count-Qt.start):(++At,vt[At]=zt)}vt.length=At+1;let Rt=t.getParameter(i.UNPACK_ROW_LENGTH),Ie=t.getParameter(i.UNPACK_SKIP_PIXELS),nt=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,we.width);for(let et=0,Qt=vt.length;et<Qt;et++){let zt=vt[et],re=Math.floor(zt.start/4),Se=Math.ceil(zt.count/4),ut=re%we.width,k=Math.floor(re/we.width),Bi=Se;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,ut,k,Bi,1,qe,Et,we.data)}Me.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Rt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}})(E,I,ne,J)):t.texImage2D(i.TEXTURE_2D,0,Y,I.width,I.height,0,ne,J,I.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){_e&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Y,ye[0].width,ye[0].height,I.depth);for(let Me=0,we=ye.length;Me<we;Me++)if(he=ye[Me],E.format!==rr)if(ne!==null)if(_e){if(We)if(E.layerUpdates.size>0){let qe=wd(he.width,he.height,E.format,E.type);for(let Et of E.layerUpdates){let vt=he.data.subarray(Et*qe/he.data.BYTES_PER_ELEMENT,(Et+1)*qe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Et,he.width,he.height,1,ne,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,he.width,he.height,I.depth,ne,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Y,he.width,he.height,I.depth,0,he.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,he.width,he.height,I.depth,ne,J,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Y,he.width,he.height,I.depth,0,ne,J,he.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{_e&&ve&&t.texStorage2D(i.TEXTURE_2D,ze,Y,ye[0].width,ye[0].height);for(let Me=0,we=ye.length;Me<we;Me++)he=ye[Me],E.format!==rr?ne!==null?_e?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,he.width,he.height,ne,he.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Y,he.width,he.height,0,he.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,he.width,he.height,ne,J,he.data):t.texImage2D(i.TEXTURE_2D,Me,Y,he.width,he.height,0,ne,J,he.data)}else if(E.isDataArrayTexture)if(_e){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Y,I.width,I.height,I.depth),We)if(E.layerUpdates.size>0){let Me=wd(I.width,I.height,E.format,E.type);for(let we of E.layerUpdates){let qe=I.data.subarray(we*Me/I.data.BYTES_PER_ELEMENT,(we+1)*Me/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,I.width,I.height,1,ne,J,qe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,ne,J,I.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,I.width,I.height,I.depth,0,ne,J,I.data);else if(E.isData3DTexture)_e?(ve&&t.texStorage3D(i.TEXTURE_3D,ze,Y,I.width,I.height,I.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,ne,J,I.data)):t.texImage3D(i.TEXTURE_3D,0,Y,I.width,I.height,I.depth,0,ne,J,I.data);else if(E.isFramebufferTexture){if(ve)if(_e)t.texStorage2D(i.TEXTURE_2D,ze,Y,I.width,I.height);else{let Me=I.width,we=I.height;for(let qe=0;qe<ze;qe++)t.texImage2D(i.TEXTURE_2D,qe,Y,Me,we,0,ne,J,null),Me>>=1,we>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),I.parentNode!==Me)return Me.appendChild(I),h.add(E),Me.onpaint=we=>{let qe=we.changedElements;for(let Et of h)qe.includes(Et.image)&&(Et.needsUpdate=!0)},void Me.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,I);else{let qe=i.RGBA,Et=i.RGBA,vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,Et,vt,I)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(_e&&ve){let Me=X(ye[0]);t.texStorage2D(i.TEXTURE_2D,ze,Y,Me.width,Me.height)}for(let Me=0,we=ye.length;Me<we;Me++)he=ye[Me],_e?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ne,J,he):t.texImage2D(i.TEXTURE_2D,Me,Y,ne,J,he);E.generateMipmaps=!1}else if(_e){if(ve){let Me=X(I);t.texStorage2D(i.TEXTURE_2D,ze,Y,Me.width,Me.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne,J,I)}else t.texImage2D(i.TEXTURE_2D,0,Y,ne,J,I);v(E)&&E.mipmapsAutoUpdate===!0&&x(B),ee.__version=W.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function xe(T,E,P,B,F,W){let ee=a.convert(P.format,P.colorSpace),I=a.convert(P.type),ne=y(P.internalFormat,ee,I,P.normalized,P.colorSpace),J=n.get(E),he=n.get(P);if(he.__renderTarget=E,!J.__hasExternalTextures){let Y=Math.max(1,E.width>>W),ye=Math.max(1,E.height>>W);F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?t.texImage3D(F,W,ne,Y,ye,E.depth,0,ee,I,null):t.texImage2D(F,W,ne,Y,ye,0,ee,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Z(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,F,he.__webglTexture,0,H(E)):(F===i.TEXTURE_2D||F>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,F,he.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(T,E,P){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer){let B=E.depthTexture,F=B&&B.isDepthTexture?B.type:null,W=S(E.stencilBuffer,F),ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H(E),W,E.width,E.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,H(E),W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,T)}else{let B=E.textures;for(let F=0;F<B.length;F++){let W=B[F],ee=a.convert(W.format,W.colorSpace),I=a.convert(W.type),ne=y(W.internalFormat,ee,I,W.normalized,W.colorSpace);Z(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H(E),ne,E.width,E.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,H(E),ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ne,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(T,E,P){let B=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let F=n.get(E.depthTexture);F.__renderTarget=E;let W=B?E.depthTexture.image[0]:E.depthTexture.image;F.__webglTexture&&W.width===E.width&&W.height===E.height||(W.width=E.width,W.height=E.height,E.depthTexture.needsUpdate=!0),B?j(E.depthTexture,0):U(E.depthTexture,0);let ee=F.__webglTexture,I=H(E),ne=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,J=E.depthTexture.format===Sr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===hs)Z(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ne,ee,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,J,ne,ee,0);else{if(E.depthTexture.format!==Sr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");Z(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ne,ee,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,J,ne,ee,0)}}function Le(T){let E=n.get(T),P=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let B=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),B){let F=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,B.removeEventListener("dispose",F)};B.addEventListener("dispose",F),E.__depthDisposeCallback=F}E.__boundDepthTexture=B}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(P)for(let B=0;B<6;B++)Te(E.__webglFramebuffer[B],T,B);else T.texture.mipmaps.length>0?Te(E.__webglFramebuffer[0],T,0):Te(E.__webglFramebuffer,T,0);else if(P){E.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[B]),E.__webglDepthbuffer[B]===void 0)E.__webglDepthbuffer[B]=i.createRenderbuffer(),fe(E.__webglDepthbuffer[B],T,!1);else{let F=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=E.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,W)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),fe(E.__webglDepthbuffer,T,!1);else{let B=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,F)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Q=[];function H(T){return Math.min(r.maxSamples,T.samples)}function Z(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function L(T,E){let P=T.colorSpace,B=T.format,F=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||P!==In&&P!==ia&&(it.getTransfer(P)===Mt?B===rr&&F===pi||Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",P)),E}function X(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=q;return T>=r.maxTextures&&Fe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,T},this.resetTextureUnits=function(){q=0},this.getTextureUnits=function(){return q},this.setTextureUnits=function(T){q=T},this.setTexture2D=U,this.setTexture2DArray=function(T,E){let P=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version?pe(P,T,E):(T.isExternalTexture&&(P.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(T,E){let P=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&P.__version!==T.version?pe(P,T,E):t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=j,this.rebindTextures=function(T,E,P){let B=n.get(T);E!==void 0&&xe(B.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&Le(T)},this.setupRenderTarget=function(T){let E=T.texture,P=n.get(T),B=n.get(E);T.addEventListener("dispose",D),N(T);let F=T.textures,W=T.isWebGLCubeRenderTarget===!0,ee=F.length>1;if(ee||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=E.version,s.memory.textures++),W){P.__webglFramebuffer=[];for(let I=0;I<6;I++)if(E.mipmaps.length>0){P.__webglFramebuffer[I]=[];for(let ne=0;ne<E.mipmaps.length;ne++)P.__webglFramebuffer[I][ne]=i.createFramebuffer()}else P.__webglFramebuffer[I]=i.createFramebuffer()}else{if(E.mipmaps.length>0){P.__webglFramebuffer=[];for(let I=0;I<E.mipmaps.length;I++)P.__webglFramebuffer[I]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(ee)for(let I=0,ne=F.length;I<ne;I++){let J=n.get(F[I]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&Z(T)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let I=0;I<F.length;I++){let ne=F[I];P.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[I]);let J=a.convert(ne.format,ne.colorSpace),he=a.convert(ne.type),Y=y(ne.internalFormat,J,he,ne.normalized,ne.colorSpace,T.isXRRenderTarget===!0),ye=H(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,Y,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,P.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(P.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),$(i.TEXTURE_CUBE_MAP,E);for(let I=0;I<6;I++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)xe(P.__webglFramebuffer[I][ne],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,ne);else xe(P.__webglFramebuffer[I],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);v(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ee){for(let I=0,ne=F.length;I<ne;I++){let J=F[I],he=n.get(J),Y=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,he.__webglTexture),$(Y,J),xe(P.__webglFramebuffer,T,J,i.COLOR_ATTACHMENT0+I,Y,0),v(J)&&x(Y)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,B.__webglTexture),$(I,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)xe(P.__webglFramebuffer[ne],T,E,i.COLOR_ATTACHMENT0,I,ne);else xe(P.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,I,0);v(E)?x(I):E.mipmaps.length>0&&i.texParameteri(I,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Le(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let P=0,B=E.length;P<B;P++){let F=E[P];if(v(F)&&F.mipmapsAutoUpdate===!0){let W=M(T),ee=n.get(F).__webglTexture;t.bindTexture(W,ee),x(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(Z(T)===!1){let E=T.textures,P=T.width,B=T.height,F=i.COLOR_BUFFER_BIT,W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(T),I=E.length>1;if(I)for(let ne=0;ne<E.length;ne++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let ne=0;ne<E.length;ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(F|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(F|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ne]);let J=n.get(E[ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,P,B,0,0,P,B,F,i.NEAREST),o===!0&&(Q.length=0,Q.push(i.COLOR_ATTACHMENT0+ne),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Q.push(W),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let ne=0;ne<E.length;ne++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ne]);let J=n.get(E[ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,J,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Z,this.dispose=function(){for(let T of d){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):O(E))}d.clear(),h.clear()}}function aS(i,e){return{convert:function(t,n=ia){let r,a=it.getTransfer(n);if(t===pi)return i.UNSIGNED_BYTE;if(t===Ch)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Ph)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Xm)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Ym)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Wm)return i.BYTE;if(t===qm)return i.SHORT;if(t===Do)return i.UNSIGNED_SHORT;if(t===Rh)return i.INT;if(t===Mr)return i.UNSIGNED_INT;if(t===ir)return i.FLOAT;if(t===Ci)return i.HALF_FLOAT;if(t===Km)return i.ALPHA;if(t===Jm)return i.RGB;if(t===rr)return i.RGBA;if(t===hs)return i.DEPTH_COMPONENT;if(t===Sr)return i.DEPTH_STENCIL;if(t===$m)return i.RED;if(t===Lh)return i.RED_INTEGER;if(t===na)return i.RG;if(t===Ih)return i.RG_INTEGER;if(t===Dh)return i.RGBA_INTEGER;if(t===Pc||t===Lc||t===Ic||t===Dc)if(a===Mt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Nh||t===Oh||t===Fh||t===Uh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Bh||t===kh||t===zh||t===Gh||t===Hh||t===Nc||t===Vh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Bh||t===kh)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===zh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===Gh)return r.COMPRESSED_R11_EAC;if(t===Hh)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Nc)return r.COMPRESSED_RG11_EAC;if(t===Vh)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===jh||t===Wh||t===qh||t===Xh||t===Yh||t===Kh||t===Jh||t===$h||t===Zh||t===Qh||t===ed||t===td||t===nd||t===id){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===jh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Wh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===qh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Xh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Yh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Kh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Jh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$h)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Zh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Qh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ed)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===td)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===nd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===id)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===rd||t===ad||t===sd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===rd)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ad)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===sd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===od||t===ld||t===Oc||t===cd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===od)return r.COMPRESSED_RED_RGTC1_EXT;if(t===ld)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===cd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ta?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var sS=`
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

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new po(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:sS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Ja(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends ui{constructor(e,t){super();let n=this,r=null,a=1,s=null,l="local-floor",o=1,c=null,u=null,h=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",g=new zd,m={},b=t.getContextAttributes(),v=null,x=null,M=[],y=[],S=new ae,C=null,N=null,A=new Bt;A.viewport=new xt;let z=new Bt;z.viewport=new xt;let D=[A,z],O=new Sc,G=null,K=null;function q($){let le=y.indexOf($.inputSource);if(le===-1)return;let oe=M[le];oe!==void 0&&(oe.update($.inputSource,$.frame,c||s),oe.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",j);for(let $=0;$<M.length;$++){let le=y[$];le!==null&&(y[$]=null,M[$].disconnect(le))}G=null,K=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(v),p=null,f=null,h=null,r=null,x=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}function j($){for(let le=0;le<$.removed.length;le++){let oe=$.removed[le],pe=y.indexOf(oe);pe>=0&&(y[pe]=null,M[pe].disconnect(oe))}for(let le=0;le<$.added.length;le++){let oe=$.added[le],pe=y.indexOf(oe);if(pe===-1){for(let fe=0;fe<M.length;fe++){if(fe>=y.length){y.push(oe),pe=fe;break}if(y[fe]===null){y[fe]=oe,pe=fe;break}}if(pe===-1)break}let xe=M[pe];xe&&xe.connect(oe)}}function ue($,le){le===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(le.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let le=M[$];return le===void 0&&(le=new Ha,M[$]=le),le.getTargetRaySpace()},this.getControllerGrip=function($){let le=M[$];return le===void 0&&(le=new Ha,M[$]=le),le.getGripSpace()},this.getHand=function($){let le=M[$];return le===void 0&&(le=new Ha,M[$]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",U),r.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,oe=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=b.stencil?Sr:hs,oe=b.stencil?ta:Mr);let xe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};h=this.getBinding(),f=h.createProjectionLayer(xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Gn(f.textureWidth,f.textureHeight,{format:rr,type:pi,depthTexture:new Qi(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Gn(p.framebufferWidth,p.framebufferHeight,{format:rr,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,s=await r.requestReferenceSpace(l),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function($){if(r===null)return;let le=$.near,oe=$.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),O.near=z.near=A.near=le,O.far=z.far=A.far=oe,G===O.near&&K===O.far||(r.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,K=O.far),O.layers.mask=6|$.layers.mask,A.layers.mask=-5&O.layers.mask,z.layers.mask=-3&O.layers.mask;let pe=$.parent,xe=O.cameras;ue(O,pe);for(let fe=0;fe<xe.length;fe++)ue(xe[fe],pe);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),(function(fe,Te,Le){Le===null?fe.matrix.copy(Te.matrixWorld):(fe.matrix.copy(Le.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Te.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Te.projectionMatrix),fe.projectionMatrixInverse.copy(Te.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=2*jr*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)})($,O,pe)},this.getCamera=function(){return O},this.getFoveation=function(){if(f!==null||p!==null)return o},this.setFoveation=function($){o=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function($){return m[$]};let de=null,be=new Ug;be.setAnimationLoop(function($,le){if(u=le.getViewerPose(c||s),d=le,u!==null){let oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let pe=!1;oe.length!==O.cameras.length&&(O.cameras.length=0,pe=!0);for(let fe=0;fe<oe.length;fe++){let Te=oe[fe],Le=null;if(p!==null)Le=p.getViewport(Te);else{let H=h.getViewSubImage(f,Te);Le=H.viewport,fe===0&&(e.setRenderTargetTextures(x,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(x))}let Q=D[fe];Q===void 0&&(Q=new Bt,Q.layers.enable(fe),Q.viewport=new xt,D[fe]=Q),Q.matrix.fromArray(Te.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Te.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Le.x,Le.y,Le.width,Le.height),fe===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),pe===!0&&O.cameras.push(Q)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let fe=h.getDepthInformation(oe[0]);fe&&fe.isValid&&fe.texture&&g.init(fe,r.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let fe=0;fe<oe.length;fe++){let Te=oe[fe].camera;if(Te){let Le=m[Te];Le||(Le=new po,m[Te]=Le);let Q=h.getCameraImage(Te);Le.sourceTexture=Q}}}}for(let oe=0;oe<M.length;oe++){let pe=y[oe],xe=M[oe];pe!==null&&xe!==void 0&&xe.update(pe,le,c||s)}de&&de($,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),d=null}),this.setAnimationLoop=function($){de=$},this.dispose=function(){}}},lS=new Ue,Wg=new je;function cS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===ln&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===ln&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),l=s.envMap,o=s.envMapRotation;l&&(r.envMap.value=l,r.envMapRotation.value.setFromMatrix4(lS.makeRotationFromEuler(o)).transpose(),l.isCubeTexture&&l.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Wg),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Ed(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,o){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ln&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,o)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,f){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*f,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function uS(i,e,t,n){let r={},a={};function s(h,f,p,d){if((function(_,g,m,b){let v=_.value,x=g+"_"+m;if(Array.isArray(v)){b[x]===void 0&&(b[x]=[]);let M=b[x],y=!1;for(let S=0;S<v.length;S++)o(v[S],M,S)===!0&&(y=!0);return y}return o(v,b,x)})(h,f,p,d)===!0){let _=h.__offset,g=h.value;if(Array.isArray(g)){let m=0;for(let b=0;b<g.length;b++){let v=g[b],x=c(v,!0);l(v,h.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else l(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,h.__data)}}function l(h,f,p){typeof h=="number"||typeof h=="boolean"?f[p]=h:h.isMatrix3?(f[p]=h.elements[0],f[p+1]=h.elements[1],f[p+2]=h.elements[2],f[p+3]=0,f[p+4]=h.elements[3],f[p+5]=h.elements[4],f[p+6]=h.elements[5],f[p+7]=0,f[p+8]=h.elements[6],f[p+9]=h.elements[7],f[p+10]=h.elements[8],f[p+11]=0):ArrayBuffer.isView(h)?f.set(h.subarray(0,f.length-p),p):h.toArray(f,p)}function o(h,f,p){if(f[p]===void 0)return typeof h=="number"||typeof h=="boolean"?f[p]=h:ArrayBuffer.isView(h)?f[p]=h.slice():f[p]=h.clone(),!0;{let d=f[p];if(typeof h=="number"||typeof h=="boolean"){if(d!==h)return f[p]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(d.equals(h)===!1)return d.copy(h),!0}}return!1}function c(h,f){let p={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(p.boundary=4,p.storage=4):h.isVector2?(p.boundary=8,p.storage=8):h.isVector3||h.isColor?(p.boundary=16,p.storage=12):h.isVector4?(p.boundary=16,p.storage=16):h.isMatrix3?(p.boundary=16,p.storage=48):h.isMatrix4?(p.boundary=16,p.storage=64):h.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(p.boundary=16,p.storage=h.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",h),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function u(h){let f=h.target;f.removeEventListener("dispose",u),i.deleteBuffer(r[f.id]),delete r[f.id],delete a[f.id]}return{bind:function(h,f){let p=f.program;n.uniformBlockBinding(h,p,r[h.id])},update:function(h,f){let p=r[h.id];p===void 0&&((function(g){let m=g.uniforms,b=0,v=16;for(let M=0,y=m.length;M<y;M++){let S=Array.isArray(m[M])?m[M]:[m[M]];for(let C=0,N=S.length;C<N;C++){let A=S[C],z=Array.isArray(A.value)?A.value:[A.value],D=Array.isArray(m[M])||Array.isArray(A.value),O=b;for(let K=0,q=z.length;K<q;K++){let U=c(z[K],D),j=b%v,ue=j%U.boundary,de=j+ue;b+=ue,de!==0&&v-de<U.storage&&(b+=v-de),K===0&&(O=b),b+=U.storage}let G=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new G((b-O)/Float32Array.BYTES_PER_ELEMENT),A.__offset=O}}let x=b%v;x>0&&(b+=v-x),g.__size=b,g.__cache={}})(h),p=(function(g){let m=i.createBuffer(),b=g.__size,v=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,b,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(h),r[h.id]=p,h.addEventListener("dispose",u));let d=f.program;n.updateUBOMapping(h,d);let _=e.render.frame;a[h.id]!==_&&((function(g){let m=r[g.id],b=g.uniforms,v=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,M=b.length;x<M;x++){let y=b[x];if(Array.isArray(y))for(let S=0,C=y.length;S<C;S++)s(y[S],x,S,v);else s(y,x,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=_)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}Wg.set(-1,0,0,0,1,0,0,0,1);var hS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function dS(){return Pi===null&&(Pi=new Wa(hS,16,16,na,Ci),Pi.name="DFG_LUT",Pi.minFilter=fn,Pi.magFilter=fn,Pi.wrapS=cs,Pi.wrapT=cs,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Gc=class{constructor(e={}){let{canvas:t=rg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=pi}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=s;let _=p,g=new Set([Dh,Ih,Lh]),m=new Set([pi,Mr,Do,ta,Ch,Ph]),b=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,y=null,S=[],C=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,z=!1,D=null,O=null,G=null,K=null;this._outputColorSpace=Ln;let q=0,U=0,j=null,ue=-1,de=null,be=new xt,$=new xt,le=null,oe=new Ne(0),pe=0,xe=t.width,fe=t.height,Te=1,Le=null,Q=null,H=new xt(0,0,xe,fe),Z=new xt(0,0,xe,fe),L=!1,X=new $i,T=new lo,E=!1,P=!1,B=new Ue,F=new w,W=new xt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function ne(){return j===null?Te:1}let J,he,Y,ye,_e,ve,We,ze,Me,we,qe,Et,vt,At,Rt,Ie,nt,et,Qt,zt,re,Se,ut,k=n;function Bi(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ii,!1),t.addEventListener("webglcontextrestored",ma,!1),t.addEventListener("webglcontextcreationerror",ga,!1),k===null){let V="webgl2";if(k=Bi(V,R),k===null)throw Bi(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vn()}catch(R){throw t.removeEventListener("webglcontextlost",ii,!1),t.removeEventListener("webglcontextrestored",ma,!1),t.removeEventListener("webglcontextcreationerror",ga,!1),Ge("WebGLRenderer: "+R.message),R}function vn(){J=new E1(k),J.init(),re=new aS(k,J),he=new g1(k,J,e,re),Y=new iS(k,J),he.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),O=k.createFramebuffer(),G=k.createFramebuffer(),K=k.createFramebuffer(),ye=new A1(k),_e=new VM,ve=new rS(k,J,Y,_e,he,re,ye),We=new S1(A),ze=new Iv(k),Se=new f1(k,ze),Me=new T1(k,ze,ye,Se),we=new C1(k,Me,ze,Se,ye),et=new R1(k,he,ve),Rt=new _1(_e),qe=new HM(A,We,J,he,Se,Rt),Et=new cS(A,_e),vt=new WM,At=new $M(J),nt=new p1(A,We,Y,we,d,o),Ie=new nS(A,we,he),ut=new uS(k,ye,he,Y),Qt=new m1(k,J,ye),zt=new w1(k,J,ye),ye.programs=qe.programs,A.capabilities=he,A.extensions=J,A.properties=_e,A.renderLists=vt,A.shadowMap=Ie,A.state=Y,A.info=ye}_!==pi&&(N=new L1(_,t.width,t.height,l,r,a));let ht=new Gd(A,k);function ii(R){R.preventDefault(),eo("WebGLRenderer: Context Lost."),z=!0}function ma(){eo("WebGLRenderer: Context Restored."),z=!1;let R=ye.autoReset,V=Ie.enabled,te=Ie.autoUpdate,ce=Ie.needsUpdate,ie=Ie.type;vn(),ye.autoReset=R,Ie.enabled=V,Ie.autoUpdate=te,Ie.needsUpdate=ce,Ie.type=ie}function ga(R){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function _a(R){let V=R.target;V.removeEventListener("dispose",_a),(function(te){(function(ce){let ie=_e.get(ce).programs;ie!==void 0&&(ie.forEach(function(Ee){qe.releaseProgram(Ee)}),ce.isShaderMaterial&&qe.releaseShaderCache(ce))})(te),_e.remove(te)})(V)}function Ur(R,V,te,ce){D!==null&&R.isNodeMaterial&&D.setObject(ce,R),E===!0&&Rt.setState(R,te,!1),R.transparent===!0&&R.side===Sn&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,Is(R,V,ce),R.side=Ai,R.needsUpdate=!0,Is(R,V,ce),R.side=Sn):Is(R,V,ce)}this.xr=ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=J.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=J.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(R){R!==void 0&&(Te=R,this.setSize(xe,fe,!1))},this.getSize=function(R){return R.set(xe,fe)},this.setSize=function(R,V,te=!0){ht.isPresenting?Fe("WebGLRenderer: Can't change size while VR device is presenting."):(xe=R,fe=V,t.width=Math.floor(R*Te),t.height=Math.floor(V*Te),te===!0&&(t.style.width=R+"px",t.style.height=V+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,R,V))},this.getDrawingBufferSize=function(R){return R.set(xe*Te,fe*Te).floor()},this.setDrawingBufferSize=function(R,V,te){xe=R,fe=V,Te=te,t.width=Math.floor(R*te),t.height=Math.floor(V*te),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(_!==pi){if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(R||[])}else Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(R){return R.copy(be)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,V,te,ce){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,V,te,ce),Y.viewport(be.copy(H).multiplyScalar(ne()).round())},this.getScissor=function(R){return R.copy(Z)},this.setScissor=function(R,V,te,ce){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,V,te,ce),Y.scissor($.copy(Z).multiplyScalar(ne()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(R){Y.setScissorTest(L=R)},this.setOpaqueSort=function(R){Le=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,te=!0){let ce=0;if(R){let ie=!1;if(j!==null){let Ee=j.texture.format;ie=g.has(Ee)}if(ie){let Ee=j.texture.type,Re=m.has(Ee),Ce=nt.getClearColor(),De=nt.getClearAlpha(),Be=Ce.r,dt=Ce.g,mt=Ce.b;Re?(b[0]=Be,b[1]=dt,b[2]=mt,b[3]=De,k.clearBufferuiv(k.COLOR,0,b)):(v[0]=Be,v[1]=dt,v[2]=mt,v[3]=De,k.clearBufferiv(k.COLOR,0,v))}else ce|=k.COLOR_BUFFER_BIT}V&&(ce|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(ce|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&k.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ii,!1),t.removeEventListener("webglcontextrestored",ma,!1),t.removeEventListener("webglcontextcreationerror",ga,!1),nt.dispose(),vt.dispose(),At.dispose(),ve.dispose(),_e.dispose(),We.dispose(),we.dispose(),Me.dispose(),Se.dispose(),ut.dispose(),qe.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Rn),ht.removeEventListener("sessionend",gi),Un.stop()},this.renderBufferDirect=function(R,V,te,ce,ie,Ee){V===null&&(V=ee);let Re=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ce=(function(lt,Ct,rn,Ve,Xe){Ct.isScene!==!0&&(Ct=ee),ve.resetTextureUnits();let ri=Ct.fog,bu=Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial||Ve.isMeshPhongMaterial?Ct.environment:null,Ds=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:it.workingColorSpace,Ns=Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial&&!Ve.envMap||Ve.isMeshPhongMaterial&&!Ve.envMap,_i=We.get(Ve.envMap||bu,Ns),ba=Ve.vertexColors===!0&&!!rn.attributes.color&&rn.attributes.color.itemSize===4,ki=!!rn.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),vu=!!rn.morphAttributes.position,va=!!rn.morphAttributes.normal,$_=!!rn.morphAttributes.color,xu=Ri;Ve.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(xu=A.toneMapping));let bf=rn.morphAttributes.position||rn.morphAttributes.normal||rn.morphAttributes.color,Z_=bf!==void 0?bf.length:0,$e=_e.get(Ve),zi=y.state.lights;if(E===!0&&(P===!0||lt!==de)){let Tt=lt===de&&Ve.id===ue;Rt.setState(Ve,lt,Tt)}let ai=!1,yu=!1;Ve.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==zi.state.version||Xe.isBatchedMesh&&$e.batching===!1?ai=!0:Xe.isBatchedMesh||$e.batching!==!0?Xe.isBatchedMesh&&$e.batchingColor===!0&&Xe._colorsTexture===null||Xe.isBatchedMesh&&$e.batchingColor===!1&&Xe._colorsTexture!==null||Xe.isInstancedMesh&&$e.instancing===!1?ai=!0:Xe.isInstancedMesh||$e.instancing!==!0?Xe.isSkinnedMesh&&$e.skinning===!1?ai=!0:Xe.isSkinnedMesh||$e.skinning!==!0?Xe.isInstancedMesh&&$e.instancingColor===!0&&Xe.instanceColor===null||Xe.isInstancedMesh&&$e.instancingColor===!1&&Xe.instanceColor!==null||Xe.isInstancedMesh&&$e.instancingMorph===!0&&Xe.morphTexture===null||Xe.isInstancedMesh&&$e.instancingMorph===!1&&Xe.morphTexture!==null||$e.envMap!==_i||Ve.fog===!0&&$e.fog!==ri?ai=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Rt.numPlanes&&$e.numIntersection===Rt.numIntersection?$e.vertexAlphas!==ba||$e.vertexTangents!==ki||$e.morphTargets!==vu||$e.morphNormals!==va||$e.morphColors!==$_||$e.morphTargetsCount!==Z_||$e.numLightProbeGrids!==ff(y.state.lightProbeGridArray)?ai=!0:$e.outputColorSpace===Ds&&$e.toneMapping===xu||(yu=!0):ai=!0:ai=!0:ai=!0:ai=!0:(ai=!0,$e.__version=Ve.version);let ur=$e.currentProgram;ai!==!0&&yu!==!0||(ur=yu===!0?(function(Tt,Yn,si,Fs,xf){let Br=_e.get(Tt),yf=Br.currentProgram.id+","+Fs+","+xf,Us=Br.programVariants.get(yf);return Us===void 0?(Us=Is(Tt,Yn,si),Br.programVariants.set(yf,Us)):(Br.currentProgram=Us,Br.uniformsList=null,Br.outputColorSpace=Fs,Br.toneMapping=xf),Us})(Ve,Ct,Xe,Ds,xu):Is(Ve,Ct,Xe),D&&Ve.isNodeMaterial&&D.onUpdateProgram(Ve,ur,$e));let vf=!1,Os=!1,Mu=!1,Pt=ur.getUniforms(),qn=$e.uniforms;if(Y.useProgram(ur.program)&&(vf=!0,Os=!0,Mu=!0),Ve.id!==ue&&(ue=Ve.id,Os=!0),vf||de!==lt){Y.buffers.depth.getReversed()&&lt.reversedDepth!==!0&&(lt._reversedDepth=!0,lt.updateProjectionMatrix()),Pt.setValue(k,"projectionMatrix",lt.projectionMatrix),Pt.setValue(k,"viewMatrix",lt.matrixWorldInverse);let Tt=Pt.map.cameraPosition;Tt!==void 0&&Tt.setValue(k,F.setFromMatrixPosition(lt.matrixWorld)),he.logarithmicDepthBuffer&&Pt.setValue(k,"logDepthBufFC",2/(Math.log(lt.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&Pt.setValue(k,"isOrthographic",lt.isOrthographicCamera===!0),de!==lt&&(de=lt,Os=!0,Mu=!0)}if($e.needsLights&&(zi.state.sunShadowMap.length>0&&Pt.setValue(k,"sunShadowMap",zi.state.sunShadowMap,ve),zi.state.directionalShadowMap.length>0&&Pt.setValue(k,"directionalShadowMap",zi.state.directionalShadowMap,ve),zi.state.spotShadowMap.length>0&&Pt.setValue(k,"spotShadowMap",zi.state.spotShadowMap,ve),zi.state.pointShadowMap.length>0&&Pt.setValue(k,"pointShadowMap",zi.state.pointShadowMap,ve)),Xe.isSkinnedMesh){Pt.setOptional(k,Xe,"bindMatrix"),Pt.setOptional(k,Xe,"bindMatrixInverse");let Tt=Xe.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),Pt.setValue(k,"boneTexture",Tt.boneTexture,ve))}Xe.isBatchedMesh&&(Pt.setOptional(k,Xe,"batchingTexture"),Pt.setValue(k,"batchingTexture",Xe._matricesTexture,ve),Pt.setOptional(k,Xe,"batchingIdTexture"),Pt.setValue(k,"batchingIdTexture",Xe._indirectTexture,ve),Pt.setOptional(k,Xe,"batchingColorTexture"),Xe._colorsTexture!==null&&Pt.setValue(k,"batchingColorTexture",Xe._colorsTexture,ve));let Su=rn.morphAttributes;if(Su.position===void 0&&Su.normal===void 0&&Su.color===void 0||et.update(Xe,rn,ur),(Os||$e.receiveShadow!==Xe.receiveShadow)&&($e.receiveShadow=Xe.receiveShadow,Pt.setValue(k,"receiveShadow",Xe.receiveShadow)),(Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial||Ve.isMeshPhongMaterial)&&Ve.envMap===null&&Ct.environment!==null&&(qn.envMapIntensity.value=Ct.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=dS()),Os){if(Pt.setValue(k,"toneMappingExposure",A.toneMappingExposure),$e.needsLights&&(Bn=Mu,(Xn=qn).ambientLightColor.needsUpdate=Bn,Xn.lightProbe.needsUpdate=Bn,Xn.sunLights.needsUpdate=Bn,Xn.sunLightShadows.needsUpdate=Bn,Xn.directionalLights.needsUpdate=Bn,Xn.directionalLightShadows.needsUpdate=Bn,Xn.pointLights.needsUpdate=Bn,Xn.pointLightShadows.needsUpdate=Bn,Xn.spotLights.needsUpdate=Bn,Xn.spotLightShadows.needsUpdate=Bn,Xn.rectAreaLights.needsUpdate=Bn,Xn.hemisphereLights.needsUpdate=Bn),ri&&Ve.fog===!0&&Et.refreshFogUniforms(qn,ri),Et.refreshMaterialUniforms(qn,Ve,Te,fe,y.state.transmissionRenderTarget[lt.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Tt=x,Yn=0;for(let si of y.state.lightProbeGridArray)si.texture!==null&&(Tt.textures[Yn]=si.texture,Tt.min[Yn]=si.boundingBox.min,Tt.max[Yn]=si.boundingBox.max,Tt.resolution[Yn]=si.resolution,Yn++);for(let si in Tt)Tt[si].length=Yn;qn.probesSH.value=Tt.textures,qn.probesMin.value=Tt.min,qn.probesMax.value=Tt.max,qn.probesResolution.value=Tt.resolution}ps.upload(k,mf($e),qn,ve)}var Xn,Bn;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(ps.upload(k,mf($e),qn,ve),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&Pt.setValue(k,"center",Xe.center),Pt.setValue(k,"modelViewMatrix",Xe.modelViewMatrix),Pt.setValue(k,"normalMatrix",Xe.normalMatrix),Pt.setValue(k,"modelMatrix",Xe.matrixWorld),Ve.uniformsGroups!==void 0){let Tt=Ve.uniformsGroups;for(let Yn=0,si=Tt.length;Yn<si;Yn++){let Fs=Tt[Yn];ut.update(Fs,ur),ut.bind(Fs,ur)}}return ur})(R,V,te,ce,ie);Y.setMaterial(ce,Re);let De=te.index,Be=1;if(ce.wireframe===!0){if(De=Me.getWireframeAttribute(te),De===void 0)return;Be=2}let dt=te.drawRange,mt=te.attributes.position,Oe=dt.start*Be,ot=(dt.start+dt.count)*Be;Ee!==null&&(Oe=Math.max(Oe,Ee.start*Be),ot=Math.min(ot,(Ee.start+Ee.count)*Be)),De!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,De.count)):mt!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,mt.count));let en=ot-Oe;if(en<0||en===1/0)return;let Dt;Se.setup(ie,ce,Ce,te,De);let Nt=Qt;if(De!==null&&(Dt=ze.get(De),Nt=zt,Nt.setIndex(Dt)),ie.isMesh)ce.wireframe===!0?(Y.setLineWidth(ce.wireframeLinewidth*ne()),Nt.setMode(k.LINES)):Nt.setMode(k.TRIANGLES);else if(ie.isLine){let lt=ce.linewidth;lt===void 0&&(lt=1),Y.setLineWidth(lt*ne()),ie.isLineSegments?Nt.setMode(k.LINES):ie.isLineLoop?Nt.setMode(k.LINE_LOOP):Nt.setMode(k.LINE_STRIP)}else ie.isPoints?Nt.setMode(k.POINTS):ie.isSprite&&Nt.setMode(k.TRIANGLES);if(ie.isBatchedMesh)if(J.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let lt=ie._multiDrawStarts,Ct=ie._multiDrawCounts,rn=ie._multiDrawCount,Ve=De?ze.get(De).bytesPerElement:1,Xe=_e.get(ce).currentProgram.getUniforms();for(let ri=0;ri<rn;ri++)Xe.setValue(k,"_gl_DrawID",ri),Nt.render(lt[ri]/Ve,Ct[ri])}else if(ie.isInstancedMesh)Nt.renderInstances(Oe,en,ie.count);else if(te.isInstancedBufferGeometry){let lt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ct=Math.min(te.instanceCount,lt);Nt.renderInstances(Oe,en,Ct)}else Nt.render(Oe,en)},this.compile=function(R,V,te=null){te===null&&(te=R),D!==null&&D.renderStart(R,V,te),y=At.get(te),y.init(V),C.push(y),te.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(y.pushLight(ie),ie.castShadow&&y.pushShadow(ie))}),R!==te&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(y.pushLight(ie),ie.castShadow&&y.pushShadow(ie))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),P=this.localClippingEnabled,E=Rt.init(this.clippingPlanes,P),E===!0&&Rt.setGlobalState(this.clippingPlanes,V),D!==null&&Ie.render(y.state.shadowsArray,te,V);let ce=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ee=ie.material;if(Ee)if(Array.isArray(Ee))for(let Re=0;Re<Ee.length;Re++){let Ce=Ee[Re];Ur(Ce,te,V,ie),ce.add(Ce)}else Ur(Ee,te,V,ie),ce.add(Ee)}),y=C.pop(),D!==null&&D.renderEnd(),ce},this.compileAsync=function(R,V,te=null){let ce=this.compile(R,V,te);return new Promise(ie=>{function Ee(){ce.forEach(function(Re){let Ce=_e.get(Re).currentProgram;(Ce===void 0||Ce.isReady())&&ce.delete(Re)}),ce.size!==0?setTimeout(Ee,10):ie(R)}J.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let at=null;function Rn(){Un.stop()}function gi(){Un.start()}let Un=new Ug;function Ls(R,V,te,ce){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Ee=V.isArrayCamera?T:X;if(!R.frustumCulled||R.intersectsFrustum(Ee)){ce&&W.setFromMatrixPosition(R.matrixWorld).applyMatrix4(B);let Re=we.update(R),Ce=R.material;Ce.visible&&M.push(R,Re,Ce,te,W.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Ee=V.isArrayCamera?T:X;if(!R.frustumCulled||R.intersectsFrustum(Ee)){let Re=we.update(R),Ce=R.material;if(ce&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),W.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),W.copy(Re.boundingSphere.center)),W.applyMatrix4(R.matrixWorld).applyMatrix4(B)),Array.isArray(Ce)){let De=Re.groups;for(let Be=0,dt=De.length;Be<dt;Be++){let mt=De[Be],Oe=Ce[mt.materialIndex];Oe&&Oe.visible&&M.push(R,Re,Oe,te,W.z,mt,V)}}else Ce.visible&&M.push(R,Re,Ce,te,W.z,null,V)}}}let ie=R.children;for(let Ee=0,Re=ie.length;Ee<Re;Ee++)Ls(ie[Ee],V,te,ce)}function hf(R,V,te,ce){let{opaque:ie,transmissive:Ee,transparent:Re}=R;y.setupLightsView(te),E===!0&&Rt.setGlobalState(A.clippingPlanes,te),ce&&Y.viewport(be.copy(ce)),ie.length>0&&ol(ie,V,te),Ee.length>0&&ol(Ee,V,te),Re.length>0&&ol(Re,V,te),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function df(R,V,te,ce){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ce.id]===void 0){let mt=J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ce.id]=new Gn(1,1,{generateMipmaps:!0,type:mt?Ci:pi,minFilter:di,samples:Math.max(4,he.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let ie=y.state.transmissionRenderTarget[ce.id],Ee=ce.viewport||be;ie.setSize(Ee.z*A.transmissionResolutionScale,Ee.w*A.transmissionResolutionScale);let Re=A.getRenderTarget(),Ce=A.getActiveCubeFace(),De=A.getActiveMipmapLevel();A.setRenderTarget(ie),A.getClearColor(oe),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),I&&nt.render(te);let Be=A.toneMapping;A.toneMapping=Ri;let dt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),y.setupLightsView(ce),E===!0&&Rt.setGlobalState(A.clippingPlanes,ce),ol(R,te,ce),ve.updateMultisampleRenderTarget(ie),ve.updateRenderTargetMipmap(ie),J.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Oe=0,ot=V.length;Oe<ot;Oe++){let en=V[Oe],{object:Dt,geometry:Nt,material:lt,group:Ct}=en;if(lt.side===Sn&&Dt.layers.test(ce.layers)){let rn=lt.side;lt.side=ln,lt.needsUpdate=!0,pf(Dt,te,ce,Nt,lt,Ct),lt.side=rn,lt.needsUpdate=!0,mt=!0}}mt===!0&&(ve.updateMultisampleRenderTarget(ie),ve.updateRenderTargetMipmap(ie))}A.setRenderTarget(Re,Ce,De),A.setClearColor(oe,pe),dt!==void 0&&(ce.viewport=dt),A.toneMapping=Be}function ol(R,V,te){let ce=V.isScene===!0?V.overrideMaterial:null;for(let ie=0,Ee=R.length;ie<Ee;ie++){let Re=R[ie],{object:Ce,geometry:De,group:Be}=Re,dt=Re.material;dt.allowOverride===!0&&ce!==null&&(dt=ce),Ce.layers.test(te.layers)&&pf(Ce,V,te,De,dt,Be)}}function pf(R,V,te,ce,ie,Ee){D!==null&&ie.isNodeMaterial&&D.setObject(R,ie),R.onBeforeRender(A,V,te,ce,ie,Ee),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(A,V,te,ce,R,Ee),ie.transparent===!0&&ie.side===Sn&&ie.forceSinglePass===!1?(ie.side=ln,ie.needsUpdate=!0,A.renderBufferDirect(te,V,ce,ie,R,Ee),ie.side=Ai,ie.needsUpdate=!0,A.renderBufferDirect(te,V,ce,ie,R,Ee),ie.side=Sn):A.renderBufferDirect(te,V,ce,ie,R,Ee),R.onAfterRender(A,V,te,ce,ie,Ee)}function ff(R){let V=0;for(let te of R)te.texture!==null&&V++;return V}function Is(R,V,te){V.isScene!==!0&&(V=ee);let ce=_e.get(R),ie=y.state.lights,Ee=y.state.shadowsArray,Re=ie.state.version,Ce=qe.getParameters(R,ie.state,Ee,V,te,y.state.lightProbeGridArray),De=qe.getProgramCacheKey(Ce),Be=ce.programs;ce.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,ce.fog=V.fog;let dt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ce.envMap=We.get(R.envMap||ce.environment,dt),ce.envMapRotation=ce.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",_a),Be=new Map,ce.programs=Be,ce.programVariants=new Map);let mt=Be.get(De);if(mt!==void 0){if(ce.currentProgram===mt&&ce.lightsStateVersion===Re)return gf(R,Ce),mt}else Ce.uniforms=qe.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,te,Ce),R.onBeforeCompile(Ce,A),mt=qe.acquireProgram(Ce,De),Be.set(De,mt),ce.uniforms=Ce.uniforms;let Oe=ce.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Oe.clippingPlanes=Rt.uniform),gf(R,Ce),ce.needsLights=(function(ot){return ot.isMeshLambertMaterial||ot.isMeshToonMaterial||ot.isMeshPhongMaterial||ot.isMeshStandardMaterial||ot.isShadowMaterial||ot.isShaderMaterial&&ot.lights===!0})(R),ce.lightsStateVersion=Re,ce.needsLights&&(Oe.ambientLightColor.value=ie.state.ambient,Oe.lightProbe.value=ie.state.probe,Oe.sunLights.value=ie.state.sun,Oe.sunLightShadows.value=ie.state.sunShadow,Oe.directionalLights.value=ie.state.directional,Oe.directionalLightShadows.value=ie.state.directionalShadow,Oe.spotLights.value=ie.state.spot,Oe.spotLightShadows.value=ie.state.spotShadow,Oe.rectAreaLights.value=ie.state.rectArea,Oe.ltc_1.value=ie.state.rectAreaLTC1,Oe.ltc_2.value=ie.state.rectAreaLTC2,Oe.pointLights.value=ie.state.point,Oe.pointLightShadows.value=ie.state.pointShadow,Oe.hemisphereLights.value=ie.state.hemi,Oe.sunShadowMatrix.value=ie.state.sunShadowMatrix,Oe.sunShadowCascade.value=ie.state.sunShadowCascade,Oe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Oe.spotLightMatrix.value=ie.state.spotLightMatrix,Oe.spotLightMap.value=ie.state.spotLightMap,Oe.pointShadowMatrix.value=ie.state.pointShadowMatrix),ce.numLightProbeGrids=ff(y.state.lightProbeGridArray),ce.currentProgram=mt,ce.uniformsList=null,mt}function mf(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=ps.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function gf(R,V){let te=_e.get(R);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function _f(R){let V=_e.get(R);return V.__readFormat===R.format&&V.__readType===R.type||(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=he.textureFormatReadable(R.format),V.__typeReadable=he.textureTypeReadable(R.type)),V}Un.setAnimationLoop(function(R){at&&at(R)}),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(R){at=R,ht.setAnimationLoop(R),R===null?Un.stop():Un.start()},ht.addEventListener("sessionstart",Rn),ht.addEventListener("sessionend",gi),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0)return void Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(z===!0)return;D!==null&&D.renderStart(R,V);let te=ht.enabled===!0&&ht.isPresenting===!0,ce=N!==null&&(j===null||te)&&N.begin(A,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ht.enabled!==!0||ht.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(ht.cameraAutoUpdate===!0&&ht.updateCamera(V),V=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,V,j),y=At.get(R,C.length),y.init(V),y.state.textureUnits=ve.getTextureUnits(),C.push(y),B.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?T.setFromArrayCamera(V):X.setFromProjectionMatrix(B,bd,V.reversedDepth),P=this.localClippingEnabled,E=Rt.init(this.clippingPlanes,P),M=vt.get(R,S.length),M.init(),S.push(M),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ee=A.xr.getDepthSensingMesh();Ee!==null&&Ls(Ee,V,-1/0,A.sortObjects)}Ls(R,V,0,A.sortObjects),M.finish(),D!==null&&D.updateLights(y.state.lightsArray),A.sortObjects===!0&&M.sort(Le,Q),I=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,I&&nt.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),E===!0&&Rt.beginShadows();let ie=y.state.shadowsArray;if(Ie.render(ie,R,V),E===!0&&Rt.endShadows(),(ce&&N.hasRenderPass())===!1){let Ee=M.opaque,Re=M.transmissive;if(y.setupLights(),V.isArrayCamera){let Ce=V.cameras;if(Re.length>0)for(let De=0,Be=Ce.length;De<Be;De++)df(Ee,Re,R,Ce[De]);I&&nt.render(R);for(let De=0,Be=Ce.length;De<Be;De++){let dt=Ce[De];hf(M,R,dt,dt.viewport)}}else Re.length>0&&df(Ee,Re,R,V),I&&nt.render(R),hf(M,R,V)}j!==null&&U===0&&(ve.updateMultisampleRenderTarget(j),ve.updateRenderTargetMipmap(j)),ce&&N.end(A),R.isScene===!0&&R.onAfterRender(A,R,V),Se.resetDefaultState(),ue=-1,de=null,C.pop(),C.length>0?(y=C[C.length-1],ve.setTextureUnits(y.state.textureUnits),E===!0&&Rt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,S.pop(),M=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,V,te){let ce=_e.get(R);ce.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),_e.get(R.texture).__webglTexture=V,_e.get(R.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:te,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let te=_e.get(R);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,te=0){j=R,q=V,U=te;let ce=null,ie=!1,Ee=!1;if(R){let Re=_e.get(R);if(Re.__useDefaultFramebuffer!==void 0)return Y.bindFramebuffer(k.FRAMEBUFFER,Re.__webglFramebuffer),be.copy(R.viewport),$.copy(R.scissor),le=R.scissorTest,Y.viewport(be),Y.scissor($),Y.setScissorTest(le),void(ue=-1);if(Re.__webglFramebuffer===void 0)ve.setupRenderTarget(R);else if(Re.__hasExternalTextures)ve.rebindTextures(R,_e.get(R.texture).__webglTexture,_e.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Be=R.depthTexture;if(Re.__boundDepthTexture!==Be){if(Be!==null&&_e.has(Be)&&(R.width!==Be.image.width||R.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(R)}}let Ce=R.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ee=!0);let De=_e.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(ce=Array.isArray(De[V])?De[V][te]:De[V],ie=!0):ce=R.samples>0&&ve.useMultisampledRTT(R)===!1?_e.get(R).__webglMultisampledFramebuffer:Array.isArray(De)?De[te]:De,be.copy(R.viewport),$.copy(R.scissor),le=R.scissorTest}else be.copy(H).multiplyScalar(Te).floor(),$.copy(Z).multiplyScalar(Te).floor(),le=L;if(te!==0&&(ce=O),Y.bindFramebuffer(k.FRAMEBUFFER,ce)&&Y.drawBuffers(R,ce),Y.viewport(be),Y.scissor($),Y.setScissorTest(le),ie){let Re=_e.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,Re.__webglTexture,te)}else if(Ee){let Re=V;for(let Ce=0;Ce<R.textures.length;Ce++){let De=_e.get(R.textures[Ce]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ce,De.__webglTexture,te,Re)}}else if(R!==null&&te!==0){let Re=_e.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Re.__webglTexture,te)}ue=-1},this.readRenderTargetPixels=function(R,V,te,ce,ie,Ee,Re,Ce=0){if(!R||!R.isWebGLRenderTarget)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=_e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re],Array.isArray(De)&&(De=De[0])),De){Y.bindFramebuffer(k.FRAMEBUFFER,De);try{let Be=R.textures[Ce],dt=Be.format,mt=Be.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce);let Oe=_f(Be);if(Oe.__formatReadable===!1)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)return void Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=R.width-ce&&te>=0&&te<=R.height-ie&&k.readPixels(V,te,ce,ie,re.convert(dt),re.convert(mt),Ee)}finally{let Be=j!==null?_e.get(j).__webglFramebuffer:null;Y.bindFramebuffer(k.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,V,te,ce,ie,Ee,Re,Ce=0){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=_e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re],Array.isArray(De)&&(De=De[0])),De){if(V>=0&&V<=R.width-ce&&te>=0&&te<=R.height-ie){Y.bindFramebuffer(k.FRAMEBUFFER,De);let Be=R.textures[Ce],dt=Be.format,mt=Be.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce);let Oe=_f(Be);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(V,te,ce,ie,re.convert(dt),re.convert(mt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let en=j!==null?_e.get(j).__webglFramebuffer:null;Y.bindFramebuffer(k.FRAMEBUFFER,en);let Dt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await sg(k,Dt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ot),k.deleteSync(Dt),Ee}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,te=0){let ce=Math.pow(2,-te),ie=Math.floor(R.image.width*ce),Ee=Math.floor(R.image.height*ce),Re=V!==null?V.x:0,Ce=V!==null?V.y:0;ve.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,Re,Ce,ie,Ee),Y.unbindTexture()},this.copyTextureToTexture=function(R,V,te=null,ce=null,ie=0,Ee=0){let Re,Ce,De,Be,dt,mt,Oe,ot,en,Dt=R.isCompressedTexture?R.mipmaps[Ee]:R.image;if(te!==null)Re=te.max.x-te.min.x,Ce=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,Be=te.min.x,dt=te.min.y,mt=te.isBox3?te.min.z:0;else{let _i=Math.pow(2,-ie);Re=Math.floor(Dt.width*_i),Ce=Math.floor(Dt.height*_i),De=R.isDataArrayTexture?Dt.depth:R.isData3DTexture?Math.floor(Dt.depth*_i):1,Be=0,dt=0,mt=0}ce!==null?(Oe=ce.x,ot=ce.y,en=ce.z):(Oe=0,ot=0,en=0);let Nt=re.convert(V.format),lt=re.convert(V.type),Ct;V.isData3DTexture?(ve.setTexture3D(V,0),Ct=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ve.setTexture2DArray(V,0),Ct=k.TEXTURE_2D_ARRAY):(ve.setTexture2D(V,0),Ct=k.TEXTURE_2D),Y.activeTexture(k.TEXTURE0),Y.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),Y.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Y.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let rn=Y.getParameter(k.UNPACK_ROW_LENGTH),Ve=Y.getParameter(k.UNPACK_IMAGE_HEIGHT),Xe=Y.getParameter(k.UNPACK_SKIP_PIXELS),ri=Y.getParameter(k.UNPACK_SKIP_ROWS),bu=Y.getParameter(k.UNPACK_SKIP_IMAGES);Y.pixelStorei(k.UNPACK_ROW_LENGTH,Dt.width),Y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Dt.height),Y.pixelStorei(k.UNPACK_SKIP_PIXELS,Be),Y.pixelStorei(k.UNPACK_SKIP_ROWS,dt),Y.pixelStorei(k.UNPACK_SKIP_IMAGES,mt);let Ds=R.isDataArrayTexture||R.isData3DTexture,Ns=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let _i=_e.get(R),ba=_e.get(V),ki=_e.get(_i.__renderTarget),vu=_e.get(ba.__renderTarget);Y.bindFramebuffer(k.READ_FRAMEBUFFER,ki.__webglFramebuffer),Y.bindFramebuffer(k.DRAW_FRAMEBUFFER,vu.__webglFramebuffer);for(let va=0;va<De;va++)Ds&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.get(R).__webglTexture,ie,mt+va),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.get(V).__webglTexture,Ee,en+va)),k.blitFramebuffer(Be,dt,Be+Re,dt+Ce,Oe,ot,Oe+Re,ot+Ce,k.DEPTH_BUFFER_BIT,k.NEAREST);Y.bindFramebuffer(k.READ_FRAMEBUFFER,null),Y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ie!==0||R.isRenderTargetTexture||_e.has(R)){let _i=_e.get(R),ba=_e.get(V);Y.bindFramebuffer(k.READ_FRAMEBUFFER,G),Y.bindFramebuffer(k.DRAW_FRAMEBUFFER,K);for(let ki=0;ki<De;ki++)Ds?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_i.__webglTexture,ie,mt+ki):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_i.__webglTexture,ie),Ns?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ba.__webglTexture,Ee,en+ki):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ba.__webglTexture,Ee),ie!==0?k.blitFramebuffer(Be,dt,Be+Re,dt+Ce,Oe,ot,Oe+Re,ot+Ce,k.COLOR_BUFFER_BIT,k.NEAREST):Ns?k.copyTexSubImage3D(Ct,Ee,Oe,ot,en+ki,Be,dt,Re,Ce):k.copyTexSubImage2D(Ct,Ee,Oe,ot,Be,dt,Re,Ce);Y.bindFramebuffer(k.READ_FRAMEBUFFER,null),Y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ns?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Ct,Ee,Oe,ot,en,Re,Ce,De,Nt,lt,Dt.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Ct,Ee,Oe,ot,en,Re,Ce,De,Nt,Dt.data):k.texSubImage3D(Ct,Ee,Oe,ot,en,Re,Ce,De,Nt,lt,Dt):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,Oe,ot,Re,Ce,Nt,lt,Dt.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,Oe,ot,Dt.width,Dt.height,Nt,Dt.data):k.texSubImage2D(k.TEXTURE_2D,Ee,Oe,ot,Re,Ce,Nt,lt,Dt);Y.pixelStorei(k.UNPACK_ROW_LENGTH,rn),Y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ve),Y.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),Y.pixelStorei(k.UNPACK_SKIP_ROWS,ri),Y.pixelStorei(k.UNPACK_SKIP_IMAGES,bu),Ee===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&k.generateMipmap(Ct),Y.unbindTexture()},this.initRenderTarget=function(R){_e.get(R).__webglFramebuffer===void 0&&ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ve.setTextureCube(R,0):R.isData3DTexture?ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ve.setTexture2DArray(R,0):ve.setTexture2D(R,0),Y.unbindTexture()},this.resetState=function(){q=0,U=0,j=null,Y.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function Hd(i,e){if(e===hd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ds||e===No){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ds)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function qg(i){let e=new Map,t=new Map,n=i.clone();return Xg(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),l=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=l.map(function(o){return t.get(o)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Xg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Xg(i.children[n],e.children[n],t)}var gs=class extends wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new jc(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new jc(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cp(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=nr.extractUrlBase(e);s=nr.resolveURL(c,this.path)}else s=nr.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},o=new Qa(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},l={},o=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Zg){try{s[rt.KHR_BINARY_GLTF]=new up(e)}catch(h){r&&r(h);return}a=JSON.parse(s[rt.KHR_BINARY_GLTF].content)}else a=JSON.parse(o.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _p(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],f=a.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:s[h]=new Xd;break;case rt.KHR_DRACO_MESH_COMPRESSION:s[h]=new hp(a,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:s[h]=new dp;break;case rt.KHR_MESH_QUANTIZATION:s[h]=new pp;break;default:f.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(l),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function pS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ut(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qd=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],In);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Ro(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ao(u),c.distance=h;break;case"spot":c=new wo(u),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Ii(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],l=(a.extensions&&a.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},Xd=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,n){let r=[];e.color=new Ne(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],In),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,Ln))}return Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Kd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ln)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],In),Promise.all(r)}},np=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ip=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],In),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ln)),Promise.all(r)}},rp=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},ap=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},sp=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},op=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},lp=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},jc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(l){let o=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(l,o,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(p),u,h,f,r.mode,r.filter),p})})}else return null}},cp=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,l=[],o={};for(let c in s)l.push(this.parser.getDependency("accessor",s[c]).then(u=>(o[c]=u,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let d of h){let _=new Ue,g=new w,m=new _t,b=new w(1,1,1),v=new oo(d.geometry,d.material,f);for(let M=0;M<f;M++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,M),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,M),o.SCALE&&b.fromBufferAttribute(o.SCALE,M),v.setMatrixAt(M,_.compose(g,m,b));let x=null;for(let M in o)if(M==="_COLOR_0"){let y=o[M];v.instanceColor=new Ji(y.array,y.itemSize,y.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let S=v.geometry;x=new pt,x.name=S.name;for(let C in S.attributes)x.setAttribute(C,S.attributes[C]);for(let C in S.morphAttributes)x.morphAttributes[C]=S.morphAttributes[C];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let C of S.groups)x.addGroup(C.start,C.count,C.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),v.geometry=x}let y=o[M];x.setAttribute(M,new Ji(y.array,y.itemSize,y.normalized))}Lt.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Zg="glTF",ko=12,Yg={JSON:1313821514,BIN:5130562},up=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ko,a=new DataView(e,ko),s=0;for(;s<r;){let l=a.getUint32(s,!0);s+=4;let o=a.getUint32(s,!0);if(s+=4,o===Yg.JSON){let c=new Uint8Array(e,ko+s,l);this.content=n.decode(c)}else if(o===Yg.BIN){let c=ko+s;this.body=e.slice(c,c+l)}s+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,l={},o={},c={};for(let u in s){let h=mp[u]||u.toLowerCase();l[h]=s[u]}for(let u in e.attributes){let h=mp[u]||u.toLowerCase();if(s[u]!==void 0){let f=n.accessors[e.attributes[u]],p=ms[f.componentType];c[h]=p.name,o[h]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(p){for(let d in p.attributes){let _=p.attributes[d],g=o[d];g!==void 0&&(_.normalized=g)}h(p)},l,c,In,f)})})}},dp=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pp=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Wc=class extends Ei{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,u=r-t,h=(n-t)/u,f=h*h,p=f*h,d=e*c,_=d-c,g=-2*p+3*f,m=p-f,b=1-g,v=m-f+h;for(let x=0;x!==l;x++){let M=s[_+x+l],y=s[_+x+o]*u,S=s[d+x+l],C=s[d+x]*u;a[x]=b*M+v*y+g*S+m*C}return a}},fS=new _t,fp=class extends Wc{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return fS.fromArray(a).normalize().toArray(a),a}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kg={9728:hi,9729:fn,9984:Cc,9985:us,9986:ea,9987:di},Jg={33071:cs,33648:Rc,10497:ls},Vd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mS={CUBICSPLINE:void 0,LINEAR:Fc,STEP:ud},jd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ai})),i.DefaultMaterial}function aa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _S(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],l=[],o=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(f)}if(a){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;o.push(f)}}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function bS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vS(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wd(t.attributes):e=i.indices+":"+Wd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Wd(i.targets[n]);return e}function Wd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yS=new Ue,_p=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);r=n&&o?parseInt(o[1],10):-1,a=l.indexOf("Firefox")>-1,s=a?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new To(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Co(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let l={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return aa(a,l,r),Ii(l,r),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let l=0,o=s.length;l<o;l++)e[s[l]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,l)=>{let o=this.associations.get(s);o!=null&&this.associations.set(l,o);for(let[c,u]of s.children.entries())a(u,l.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(nr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=Vd[r.type],l=ms[r.componentType],o=r.normalized===!0,c=new l(r.count*s);return Promise.resolve(new Ft(c,s,o))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let l=s[0],o=Vd[r.type],c=ms[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*o,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,_,g;if(p&&p!==h){let m=Math.floor(f/p),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(b);v||(_=new c(l,m*p,r.count*p/u),v=new Wr(_,p/u),t.cache.add(b,v)),g=new _r(v,o,f%p/u,d)}else l===null?_=new c(r.count*o):_=new c(l,f,r.count*o),g=new Ft(_,o,d);if(r.sparse!==void 0){let m=Vd.SCALAR,b=ms[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new b(s[1],v,r.sparse.count*m),y=new c(s[2],x,r.sparse.count*o);l!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,C=M.length;S<C;S++){let N=M[S];if(g.setX(N,y[S*o]),o>=2&&g.setY(N,y[S*o+1]),o>=3&&g.setZ(N,y[S*o+2]),o>=4&&g.setW(N,y[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],l=this.textureLoader;if(s.uri){let o=n.manager.getHandler(s.uri);o!==null&&(l=o)}return this.loadTextureImage(e,a,l)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],l=a.images[t],o=(l.uri||l.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let f=(a.samplers||{})[s.sampler]||{};return u.magFilter=Kg[f.magFilter]||fn,u.minFilter=Kg[f.minFilter]||di,u.wrapS=Jg[f.wrapS]||ls,u.wrapT=Jg[f.wrapT]||ls,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hi&&u.minFilter!==fn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let s=r.images[e],l=self.URL||self.webkitURL,o=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=n.getDependency("bufferView",s.bufferView).then(function(f){return new Promise(function(p,d){t.parse(f,p,d)})});else{if(s.bufferView!==void 0)o=n.getDependency("bufferView",s.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:s.mimeType});return o=l.createObjectURL(p),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(f){return new Promise(function(p,d){let _=p;t.isImageBitmapLoader===!0&&(_=function(g){let m=new Wt(g);m.needsUpdate=!0,p(m)}),t.load(nr.resolveURL(f,a.path),_,void 0,d)})})}let h=u.then(function(f){return c===!0&&l.revokeObjectURL(o),Ii(f,s),f.userData.mimeType=s.mimeType||xS(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[rt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=a.associations.get(s);s=a.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(s,l),a.associations.set(s,o)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Si,yn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new br,yn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(r||a||s){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),a&&(l+="vertex-colors:"),s&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),a&&(o.vertexColors=!0),s&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Jr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,l={},o=a.extensions||{},c=[];if(o[rt.KHR_MATERIALS_UNLIT]){let h=r[rt.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(l,a,t))}else{let h=a.pbrMetallicRoughness||{};if(l.color=new Ne(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],In),l.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Ln)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}a.doubleSided===!0&&(l.side=Sn);let u=a.alphaMode||jd.OPAQUE;if(u===jd.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===jd.MASK&&(l.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==qt&&(c.push(t.assignTexture(l,"normalMap",a.normalTexture)),l.normalScale=new ae(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;l.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==qt&&(c.push(t.assignTexture(l,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==qt){let h=a.emissiveFactor;l.emissive=new Ne().setRGB(h[0],h[1],h[2],In)}return a.emissiveTexture!==void 0&&s!==qt&&c.push(t.assignTexture(l,"emissiveMap",a.emissiveTexture,Ln)),Promise.all(c).then(function(){let h=new s(l);return a.name&&(h.name=a.name),Ii(h,a),t.associations.set(h,{materials:e}),a.extensions&&aa(r,h,a),h})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(l){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return $g(o,l,t)})}let s=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],u=vS(c),h=r[u];if(h)s.push(h.promise);else{let f;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=$g(new pt,c,t),c.mode===Qn.TRIANGLE_STRIP?f=f.then(p=>Hd(p,No)):c.mode===Qn.TRIANGLE_FAN&&(f=f.then(p=>Hd(p,ds))),r[u]={primitive:c,promise:f},s.push(f)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,l=[];for(let o=0,c=s.length;o<c;o++){let u=s[o].material===void 0?gS(this.cache):this.getDependency("material",s[o].material);l.push(u)}return l.push(t.loadGeometries(s)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let p=0,d=u.length;p<d;p++){let _=u[p],g=s[p],m,b=c[p];if(g.mode===Qn.TRIANGLES||g.mode===Qn.TRIANGLE_STRIP||g.mode===Qn.TRIANGLE_FAN||g.mode===void 0){let v=a.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&x?new ao(_,b):new ft(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Qn.LINES)m=new Yr(_,b);else if(g.mode===Qn.LINE_STRIP)m=new Xr(_,b);else if(g.mode===Qn.LINE_LOOP)m=new co(_,b);else if(g.mode===Qn.POINTS)m=new Zi(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&bS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Ii(m,a),g.extensions&&aa(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let p=0,d=h.length;p<d;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return a.extensions&&aa(r,h[0],a),h[0];let f=new pn;a.extensions&&aa(r,f,a),t.associations.set(f,{meshes:e});for(let p=0,d=h.length;p<d;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(mn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new $r(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,l=[],o=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){l.push(h);let f=new Ue;a!==null&&f.fromArray(a.array,c*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new so(l,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],l=[],o=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let p=r.channels[h],d=r.samplers[p.sampler],_=p.target,g=_.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,b=r.parameters!==void 0?r.parameters[d.output]:d.output;_.node!==void 0&&(s.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",b)),c.push(d),u.push(_))}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],d=h[2],_=h[3],g=h[4],m=[];for(let v=0,x=f.length;v<x;v++){let M=f[v],y=p[v],S=d[v],C=_[v],N=g[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let A=n._createAnimationTracks(M,y,S,C,N);if(A)for(let z=0;z<A.length;z++)m.push(A[z])}let b=new Za(a,void 0,m);return Ii(b,r),b})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(l){if(l.isMesh)for(let o=0,c=r.weights.length;o<c;o++)l.morphTargetInfluences[o]=r.weights[o]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],l=r.children||[];for(let c=0,u=l.length;c<u;c++)s.push(n.getDependency("node",l[c]));let o=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),o]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,yS)});for(let p=0,d=h.length;p<d;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,d=h[0];u.pivot=new w().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",l=[],o=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),a.camera!==void 0&&l.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(a.isBone===!0?u=new ja:c.length>1?u=new pn:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),Ii(u,a),a.extensions&&aa(n,u,a),a.matrix!==void 0){let h=new Ue;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new pn;n.name&&(a.name=r.createUniqueName(n.name)),Ii(a,n),n.extensions&&aa(t,a,n);let s=n.nodes||[],l=[];for(let o=0,c=s.length;o<c;o++)l.push(r.getDependency("node",s[o]));return Promise.all(l).then(function(o){for(let u=0,h=o.length;u<h;u++){let f=o[u];f.parent!==null?a.add(qg(f)):a.add(f)}let c=u=>{let h=new Map;for(let[f,p]of r.associations)(f instanceof yn||f instanceof Wt)&&h.set(f,p);return u.traverse(f=>{let p=r.associations.get(f);p!=null&&h.set(f,p)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],l=e.name?e.name:e.uuid,o=[];function c(p){p.morphTargetInfluences&&o.push(p.name?p.name:p.uuid)}Tr[a.path]===Tr.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let u;switch(Tr[a.path]){case Tr.weights:u=er;break;case Tr.rotation:u=Ti;break;case Tr.translation:case Tr.scale:u=tr;break;default:n.itemSize===1?u=er:u=tr;break}let h=r.interpolation!==void 0?mS[r.interpolation]:Fc,f=this._getArrayFromAccessor(n);for(let p=0,d=o.length;p<d;p++){let _=new u(o[p]+"."+Tr[a.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),s.push(_)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ti?fp:Wc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MS(i,e,t){let n=e.attributes,r=new bt;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(r.set(new w(o[0],o[1],o[2]),new w(c[0],c[1],c[2])),l.normalized){let u=gp(ms[l.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let l=new w,o=new w;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,d=f.max;if(p!==void 0&&d!==void 0){if(o.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),o.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),o.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),f.normalized){let _=gp(ms[f.componentType]);o.multiplyScalar(_)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let s=new sn;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function $g(i,e,t){let n=e.attributes,r=[];function a(s,l){return t.getDependency("accessor",s).then(function(o){i.setAttribute(l,o)})}for(let s in n){let l=mp[s]||s.toLowerCase();l in i.attributes||r.push(a(n[s],l))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(s)}return it.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Ii(i,e),MS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?_S(i,e.targets,t):i})}var Qg={type:"change"},vp={type:"start"},t0={type:"end"},qc=new Mi,e0=new an,SS=Math.cos(70*mn.DEG2RAD),Kt=new w,Dn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bp=1e-6,Xc=class extends Po{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xr.ROTATE,MIDDLE:xr.DOLLY,RIGHT:xr.PAN},this.touches={ONE:yr.ROTATE,TWO:yr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new _t,this._lastTargetPosition=new w,this._quat=new _t().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rs,this._sphericalDelta=new rs,this._scale=1,this._panOffset=new w,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new w,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=TS.bind(this),this._onPointerDown=ES.bind(this),this._onPointerUp=wS.bind(this),this._onContextMenu=DS.bind(this),this._onMouseWheel=CS.bind(this),this._onKeyDown=PS.bind(this),this._onTouchStart=LS.bind(this),this._onTouchMove=IS.bind(this),this._onMouseDown=AS.bind(this),this._onMouseMove=RS.bind(this),this._interceptControlDown=NS.bind(this),this._interceptControlUp=OS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qg),this.update(),this.state=gt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Kt.copy(t).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),r<-Math.PI?r+=Dn:r>Math.PI&&(r-=Dn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let l=Kt.length();s=this._clampDistance(l*this._scale);let o=l-s;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),s=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(qc.origin.copy(this.object.position),qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qc.direction))<SS?this.object.lookAt(this.target):(e0.setFromNormalAndCoplanarPoint(this.object.up,this.target),qc.intersectPlane(e0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>bp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bp||this._lastTargetPosition.distanceToSquared(this.target)>bp?(this.dispatchEvent(Qg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dn/60*this.autoRotateSpeed*e:Dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Kt.setFromMatrixColumn(t,0),Kt.multiplyScalar(-e),this._panOffset.add(Kt)}_panUp(e,t){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(t,1):(Kt.setFromMatrixColumn(t,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(e),this._panOffset.add(Kt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Kt.copy(r).sub(this.target);let a=Kt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,l=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(s,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ES(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function TS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(t0),this.state=gt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function AS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case xr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case xr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(vp)}function RS(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function CS(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(vp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(t0))}function PS(i){this.enabled!==!1&&this._handleKeyDown(i)}function LS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case yr.ROTATE:if(this.enableRotate===!1){this.state=gt.NONE;break}this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case yr.PAN:if(this.enablePan===!1){this.state=gt.NONE;break}this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case yr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case yr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(vp)}function IS(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function DS(i){this.enabled!==!1&&i.preventDefault()}function NS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function OS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?l(e):l(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function l(m){for(var b=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);b[v]=x>96?x-97:x>64?x-39:x+4}for(var M=0,v=0;v<m.length;++v)b[M++]=b[v]<60?n[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,M)}function o(m,b,v,x,M,y,S){var C=m.exports.sbrk,N=x+3&-4,A=C(N*M),z=C(y.length),D=new Uint8Array(m.exports.memory.buffer);D.set(y,z);var O=b(A,x,M,z,y.length);if(O==0&&S&&S(A,N,M),v.set(D.subarray(A,A+x*M)),C(A-C(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function p(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(v){var x=v.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function d(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),v=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(v),M=h.length;M<m;++M)h[M]=p(x);for(var M=m;M<h.length;++M)h[M].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function _(m,b,v,x,M){for(var y=h[0],S=1;S<h.length;++S)h[S].pending<y.pending&&(y=h[S]);return new Promise(function(C,N){var A=new Uint8Array(v),z=++f;y.pending+=m,y.requests[z]={resolve:C,reject:N},y.object.postMessage({id:z,count:m,size:b,source:A,mode:x,filter:M},[A.buffer])})}function g(m){var b=m.data;self.ready.then(function(v){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);o(v,v.exports[b.mode],x,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:b.id,count:b.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,b,v,x,M){o(a,a.exports.meshopt_decodeVertexBuffer,m,b,v,x,a.exports[c[M]])},decodeIndexBuffer:function(m,b,v,x){o(a,a.exports.meshopt_decodeIndexBuffer,m,b,v,x)},decodeIndexSequence:function(m,b,v,x){o(a,a.exports.meshopt_decodeIndexSequence,m,b,v,x)},decodeGltfBuffer:function(m,b,v,x,M,y){o(a,a.exports[u[M]],m,b,v,x,a.exports[c[y]])},decodeGltfBufferAsync:function(m,b,v,x,M){return h.length>0?_(m,b,v,u[x],c[M]):s.then(function(){var y=new Uint8Array(m*b);return o(a,a.exports[u[x]],y,m,b,v,a.exports[c[M]]),y})}}})();var FS=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],US=["#vistas",".barra","#pasos","#b-sonido"],BS=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],n0=["#pasos"];function i0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:l=()=>!0,margen:o=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{}}){let f={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function p(){let Q=t.getBoundingClientRect();if(!Q.width||!Q.height)return null;let H=E=>{let P=document.querySelector(E);if(!P||P.hidden||P.closest("[hidden]"))return null;let B=P.getBoundingClientRect(),F=Q.left+Q.width*.3,W=Q.right-Q.width*.3;return B.width&&B.height&&B.right>F&&B.left<W&&B.bottom>Q.top&&B.top<Q.bottom?B:null},Z=Q.top+Q.height*.5,L=E=>(E.top+E.bottom)/2,X=E=>{let P=0,B=Q.height;for(let F of US){let W=n0.includes(F);if(W&&!E)continue;let ee=H(F);ee&&(W?L(ee)<Z:ee.top-Q.top<Q.height*.5)&&(P=Math.max(P,ee.bottom-Q.top+6))}for(let F of BS){let W=n0.includes(F);if(W&&!E)continue;let ee=H(F);ee&&(W?L(ee)>=Z:ee.bottom-Q.top>Q.height*.5)&&(B=Math.min(B,ee.top-Q.top-6))}return{a:P,b:B}},T=X(!0);return T.b-T.a<Q.height*.3&&(T=X(!1)),T.b-T.a<Q.height*.3?{a:0,b:Q.height}:T}function d(){let Q=t.clientWidth,H=t.clientHeight;if(!(!Q||!H)){if(f.a<=.5&&Math.abs(f.b-H)<=.5)i.clearViewOffset(),i.aspect=Q/H,f.puesto=!1;else{let Z=Math.max(1,f.b-f.a);i.aspect=Q/Z,i.setViewOffset(Q,Z,0,-f.a,Q,H),f.puesto=!0}f.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function _(Q){if(Q-f.t>160){f.t=Q;let X=p();X&&(f.b||(f.a=X.a,f.b=X.b),f.ta=X.a,f.tb=X.b)}let H=(X,T)=>Math.abs(X-T)<.5,Z=H(f.a,f.ta)?f.ta:f.a+(f.ta-f.a)*.22,L=H(f.b,f.tb)?f.tb:f.b+(f.tb-f.b)*.22;(Z!==f.a||L!==f.b||Math.abs(i.aspect-f.aspecto)>1e-6)&&(f.a=Z,f.b=L,d())}function g(){f.a=0,f.b=0,f.t=-1e9,f.puesto&&(i.clearViewOffset(),f.puesto=!1)}let m=new Zn,b=new w,v=new w,x=new bt,M={rescates:0,dobles:0},y=!1,S=0,C=0,N=-1e9,A=new w(1e9,0,0);function z(){e.maxDistance=Math.max(e.minDistance*2,r()*o)}function D(Q,H,Z){v.subVectors(H,Q);let L=v.length();return m.set(Q,v.divideScalar(L)),m.near=0,m.far=L,m.intersectObjects(Z,!1).length}function O(Q=n(),H=i.position){if(!Q.length)return!1;for(let Z of FS)if(b.copy(H).addScaledVector(Z,4),D(b,H,Q)<=D(H,b,Q))return!1;return!0}function G(Q=n()){return Q.length?(i.getWorldDirection(v),m.set(i.position,v),m.near=0,m.far=c,m.intersectObjects(Q,!1).length>0):!1}function K(){let Q=n(),H=new bt,Z=new w,L=new Zn,X={dentro:null,pegada:null};for(let T of Q){if(H.setFromObject(T),H.isEmpty())continue;let E=H.max.x-H.min.x>.03&&H.max.z-H.min.z>.03;H.getCenter(Z),L.set(Z.clone().setY(H.max.y+.05),new w(0,-1,0));let P=L.intersectObject(T,!1)[0];L.set(Z.clone().setY(H.min.y-.05),new w(0,1,0));let B=L.intersectObject(T,!1)[0];if(P){if(!X.pegada&&E&&(X.pegada={p:[P.point.x+5e-4,P.point.y+.012,P.point.z],t:[P.point.x,P.point.y-.2,P.point.z]}),!X.dentro&&B&&P.point.y-B.point.y>.004){let F=P.point.clone().lerp(B.point,.5);O(Q,F)&&(X.dentro={p:F.toArray(),t:[F.x+.1,F.y-.08,F.z+.08]})}if(X.dentro&&X.pegada)break}}return X}let q=(Q,H)=>!!l({clientX:Q,clientY:H}),U=()=>i.position.distanceTo(e.target);function j(Q){if(u&&_(Q),e.enablePan&&Q-N>2e3){N=Q,x.makeEmpty();for(let Z of n())x.expandByObject(Z)}if(e.enablePan&&!x.isEmpty()&&e.target.clamp(x.min,x.max),y||!s()||Q-S<220||(S=Q,A.distanceToSquared(i.position)<1e-10&&!C))return;A.copy(i.position);let H=n();O(H)||G(H)?++C>=2&&(C=0,M.rescates++,a()):C=0}e.addEventListener("start",()=>{y=!0}),e.addEventListener("end",()=>{y=!1,A.set(1e9,0,0)});let ue=new Set,de=null,be=null;t.addEventListener("pointerdown",Q=>{ue.add(Q.pointerId),de=ue.size===1?{x:Q.clientX,y:Q.clientY,t:performance.now(),id:Q.pointerId}:null,ue.size>1&&(be=null)});let $=Q=>{ue.delete(Q.pointerId),de?.id===Q.pointerId&&(de=null)};t.addEventListener("pointercancel",$),t.addEventListener("pointerup",Q=>{let H=de;$(Q);let Z=performance.now();if(!H||H.id!==Q.pointerId||Z-H.t>300||Math.hypot(Q.clientX-H.x,Q.clientY-H.y)>10){be=null;return}if(be&&Z-be.t<380&&Math.hypot(Q.clientX-be.x,Q.clientY-be.y)<36){be=null,l(Q)&&setTimeout(()=>{s()!==!1&&(M.dobles++,a())},0);return}be=l(Q)?{x:Q.clientX,y:Q.clientY,t:Z}:null});let le=new Bt,oe=new w,pe=new bt;function xe(Q=[]){let H=t.getBoundingClientRect(),Z=p()||{a:0,b:H.height};for(let L of Q)for(let X of document.querySelectorAll(L)){if(X.hidden||X.closest("[hidden]"))continue;let T=X.getBoundingClientRect();!T.width||!T.height||T.bottom<=H.top||T.top>=H.bottom||((T.top+T.bottom)/2<H.top+H.height/2?Z.a=Math.max(Z.a,T.bottom-H.top+6):Z.b=Math.min(Z.b,T.top-H.top-6))}return Z.b-Z.a<H.height*.3?{a:0,b:H.height}:Z}let fe=Q=>{let H=[];for(let Z of Q)if(Z&&(pe.setFromObject(Z),!pe.isEmpty()))for(let L=0;L<8;L++)H.push(new w(L&1?pe.max.x:pe.min.x,L&2?pe.max.y:pe.min.y,L&4?pe.max.z:pe.min.z));return H};function Te({objetos:Q=n(),dir:H=null,margen:Z=.92,evitar:L=[]}={}){let X=fe(Q);if(!X.length)return null;let T=new bt().setFromPoints(X),E=T.getCenter(new w),P=H?new w(...H).normalize():i.position.clone().sub(e.target).normalize(),B=t.clientWidth,F=t.clientHeight,W=xe(L),ee=Math.max(1,W.b-W.a);le.fov=i.fov,le.aspect=B/ee,le.near=.005,le.far=50,le.updateProjectionMatrix();let I=he=>{let Y=ve=>(le.position.copy(he).addScaledVector(P,ve),le.lookAt(he),le.updateMatrixWorld(),X.every(We=>(oe.copy(We).project(le),oe.z<1&&Math.abs(oe.x)<=Z&&Math.abs(oe.y)<=Z))),ye=.02,_e=20;for(let ve=0;ve<36;ve++){let We=(ye+_e)/2;Y(We)?_e=We:ye=We}return Y(_e),_e},ne=E.clone(),J=I(ne);for(let he=0;he<4;he++){let Y=1/0,ye=-1/0,_e=1/0,ve=-1/0;for(let Et of X)oe.copy(Et).project(le),Y=Math.min(Y,oe.x),ye=Math.max(ye,oe.x),_e=Math.min(_e,oe.y),ve=Math.max(ve,oe.y);let We=(Y+ye)/2,ze=(_e+ve)/2;if(Math.abs(We)<.01&&Math.abs(ze)<.01)break;let Me=2*Math.tan(mn.degToRad(le.fov)/2)*J,we=new w().setFromMatrixColumn(le.matrixWorld,0),qe=new w().setFromMatrixColumn(le.matrixWorld,1);ne.addScaledVector(we,We*Me*le.aspect/2).addScaledVector(qe,ze*Me/2),J=I(ne)}if(!u&&(W.a>.5||W.b<F-.5)){let he=ee/F;J=J/he;let Y=new w().setFromMatrixColumn(le.matrixWorld,1),ye=2*Math.tan(mn.degToRad(i.fov)/2)*J;ne.addScaledVector(Y,((W.a+W.b)/2-F/2)/F*ye)}return J*1.02>e.maxDistance&&(e.maxDistance=J*1.05),{p:ne.clone().addScaledVector(P,J),t:ne,d:J}}function Le({objetos:Q=n(),evitar:H=[],holgura:Z=2}={}){let L=t.getBoundingClientRect(),X=xe(H),T=[];i.updateMatrixWorld();for(let E of Q)if(E)for(let P of fe([E])){oe.copy(P).project(i);let B=(oe.x+1)/2*L.width,F=(1-oe.y)/2*L.height;if(oe.z>1||B<-Z||B>L.width+Z||F<X.a-Z||F>X.b+Z){T.push(E.name||"(sin nombre)");break}}return T}return z(),Object.assign(M,{limites:z,revisar:j,sinMarco:g,dentro:O,pegada:G,posesDePrueba:K,libreEn:q,distancia:U,marco:()=>({a:f.a,b:f.b}),medirMarco:p,verTodo:Te,cortadas:Le})}function r0(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var GC=new Bt;function a0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],l=null,o=null,c=0;function u(_){o=null,cancelAnimationFrame(c),delete n.dataset.viaja,l=_&&_.length?_:null,l||(n.hidden=!0)}function h(_){let g=typeof _=="function"?_():_;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function f(_,{hacia:g=null,ciclo:m=1700}={}){if(l=null,cancelAnimationFrame(c),o=_?{que:_,hacia:g,ciclo:m,t0:performance.now()}:null,!o){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let b=()=>{o&&(p(),c=requestAnimationFrame(b))};b()}function p(_=performance.now()){let g=h(o.que),m=o.hacia?h(o.hacia):null;if(!g){n.hidden=!0;return}let b=g.x,v=g.y-6;if(m){let y=(_-o.t0)%o.ciclo/o.ciclo,S=Math.min(1,Math.max(0,(y-.15)/.6)),C=S*S*(3-2*S);b=g.x+(m.x-g.x)*C,v=g.y-6+(m.y-g.y)*C}let x=(n.parentElement||i).getBoundingClientRect(),M=22;b=Math.min(x.right-M,Math.max(x.left+M,b)),v=Math.min(x.bottom-4,Math.max(x.top+50,v)),n.hidden=!1,n.style.left=`${b-x.left}px`,n.style.top=`${v-x.top}px`,n.style.setProperty("--giro","0deg")}function d(){if(o){p();return}if(!l||!e||!t){n.hidden=!0;return}a.length=0;for(let A of l)A.traverse(z=>{var G;let D=z.geometry;if(!D?.attributes?.position)return;D.boundingBox||D.computeBoundingBox();let O=D.boundingBox;if(!O.isEmpty()){z.updateWorldMatrix(!0,!1);for(let K=0;K<8;K++){let q=s[G=a.length]||(s[G]=new w);a.push(q.set(K&1?O.max.x:O.min.x,K&2?O.max.y:O.min.y,K&4?O.max.z:O.min.z).applyMatrix4(z.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let _=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!_.width||!_.height){n.hidden=!0;return}let m=1/0,b=-1/0,v=1/0,x=-1/0,M=0;for(let A of a){if(r.copy(A).project(e),r.z>1){M++;continue}let z=(r.x+1)/2*_.width,D=(1-r.y)/2*_.height;m=Math.min(m,z),b=Math.max(b,z),v=Math.min(v,D),x=Math.max(x,D)}if(M===a.length){n.hidden=!0;return}let y=(m+b)/2,S=Math.max(v-10,(v+x)/2-24),C=0,N=30;if(y<N||y>_.width-N||S<N+26||S>_.height-N){let A=_.width/2,z=_.height/2,D=Math.min(_.width-N,Math.max(N,y)),O=Math.min(_.height-N,Math.max(N+26,S));(D!==y||O!==S+0)&&(C=Math.atan2(S-z,y-A)*180/Math.PI-90),y=D,S=O}n.hidden=!1,n.style.left=`${_.left-g.left+y}px`,n.style.top=`${_.top-g.top+S}px`,n.style.setProperty("--giro",`${C}deg`)}return{apuntar:u,apuntar2D:f,colocar:d,el:n,en2D:()=>!!o}}var kS={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function s0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],l=document.createElement("section");l.className="kit-bienvenida",l.id="bienvenida",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","bienvenida-titulo"),l.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(l);let o=f=>l.querySelector("#"+f),c=0,u=()=>{let f=s[c];o("bienvenida-dibujo").innerHTML=kS[f.dibujo]||"",o("bienvenida-num").textContent=`${c+1} de ${s.length}`,o("bienvenida-titulo").textContent=f.titulo,o("bienvenida-texto").textContent=f.texto,o("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",o("bienvenida-saltar").hidden=c===s.length-1},h=f=>{l.remove();try{localStorage.setItem(i,"1")}catch{}n?.(f)};return o("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?h(!0):(c++,u())}),o("bienvenida-saltar").addEventListener("click",()=>h(!1)),l.addEventListener("keydown",f=>{f.key==="Escape"&&h(!1)}),u(),o("bienvenida-sig").focus(),{cerrar:h,el:l}}var zS=`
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
}`,GS=`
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
}`,l0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,c0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var HS=`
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
}`,VS=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,jS={value:0},zo={value:new w},yp={value:0},xp=new Map,WC=new Ne("#fff3c4"),WS=new Ne("#c9c2ae"),qS={led:null};function XS(i){let e=new Ne("#"+i),t={};return e.getHSL(t,Ln),new Ne().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,Ln)}var o0=!1;var YS={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function wr(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(xp.has(i.name))return xp.get(i.name);let r;if(t==="flama"||t==="luz")r=new on({vertexShader:HS,fragmentShader:VS,transparent:!0,depthWrite:!1,blending:En,side:Sn,uniforms:{uColor:{value:new Ne("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:jS,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new qt({color:"#"+n}),t==="led"&&(qS.led=r,r.color.copy(WS));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new on({vertexShader:zS,fragmentShader:GS,uniforms:{uColor:{value:new Ne("#"+n)},uSol:zo,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:yp,...o0?{uPapel:{value:t==="toon"?YS[n]??.2:0}}:{}},...o0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:Sn})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,xp.set(i.name,r),r}function Go(i,e,t=null){let n=new ft(i.geometry,t||new on({vertexShader:l0,fragmentShader:c0,side:ln,uniforms:{uGrosor:{value:e},uColor:{value:XS(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function Kc(i="#a8323e"){return new on({vertexShader:l0,fragmentShader:c0,side:ln,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Ne(i)}}})}var Pe=null,ei=null,jo=null,Rp=null,Ho=null,wn=!1,KS=!1,f0="codice-volumen",la=(()=>{try{let i=parseFloat(localStorage.getItem(f0));return i>=0&&i<=1?i:.6}catch{return .6}})();var m0=i=>i*i*1.1;function JS(i){la=Math.min(1,Math.max(0,i));try{localStorage.setItem(f0,String(la))}catch{}jo&&jo.gain.setTargetAtTime(m0(la),Pe.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(la*100)&&(e.value=Math.round(la*100))}var g0=()=>wn;function _0(){if(!Pe){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Pe=new i,ei=Pe.createGain(),ei.gain.value=0;let e=Pe.createBiquadFilter(),t=Pe.createBiquadFilter(),n=Pe.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,jo=Pe.createGain(),jo.gain.value=m0(la),ei.connect(e).connect(t).connect(n).connect(jo).connect(Pe.destination);let r=Pe.sampleRate,a=Pe.createBuffer(1,r,r),s=a.getChannelData(0);for(let l=0;l<r;l++)s[l]=Math.random()*2-1;Rp=a}wn=!wn,wn&&(Pe.resume?.(),sE()),ei.gain.setTargetAtTime(wn?1:0,Pe.currentTime,.015),uE();for(let i of Object.keys(Cp))M0(i);return wn}var b0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),$S=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],bs={},Cp={},qo={},ZS=.2;function QS(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,ZS/n):1}var v0={},Vo={};function eE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let f=0;f<r;f++){let p=0;for(let d=f*n;d<(f+1)*n;d++)p+=e[d]*e[d];a[f]=Math.sqrt(p/n),s=Math.max(s,a[f])}let l=s*.02,o=18,c=[],u=-1,h=0;for(let f=0;f<=r;f++)if(f<r&&a[f]>l)u<0&&(u=f),h=0;else if(u>=0&&(++h>=o||f===r)){let d=f-h+1;(d-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(d-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function tE(i){let e=v0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(Vo[i]??-1)&&Vo[i]!==void 0&&t++,Vo[i]=t%e.length,e[Vo[i]]}var nE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),iE="codice-sonidos-elegidos",x0={},rE=i=>i.includes("/")?new URL(i+".mp3",nE):new URL(i+".mp3",b0),$c=i=>x0[i]||Xo[i]?.archivo;function aE(){let i={};try{i=JSON.parse(localStorage.getItem(iE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",b0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{x0={...e.elecciones||{},...i}})}var Ep=!1,y0=null;function Tp(i){return!i||bs[i]||Mp[i]?Mp[i]:Mp[i]=fetch(rE(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Pe.decodeAudioData(e,t,n))).then(e=>{bs[i]=e,qo[i]=QS(e);let t=eE(e);t&&(v0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(Cp))M0(n)}).catch(()=>{})}var Mp={};function sE(){if(!(Ep||!Pe)){Ep=!0;for(let i of $S)Tp(i);(y0=aE()).then(()=>{for(let i of Object.keys(Xo))Tp($c(i))})}}var Xo={};function Zc(i,e){for(let[t,n]of Object.entries(e))Xo[`${i}/${t}`]={gan:.7,cada:70,varia:.06,...n},Ep&&Pe&&(y0||Promise.resolve()).then(()=>Tp($c(`${i}/${t}`)))}var u0=1;function Nn(i,e=1){let t=Xo[i];if(!t)return;if(t.continuo){Yo(i,e);return}if(!Tn(i,t.cada))return;cn(i);let n=Math.min(1,Math.max(0,e)),r=1-t.varia/2+Math.random()*t.varia;t.varia&&Math.abs(r-u0)<t.varia*.15&&(r+=(r<1?1:-1)*t.varia*.3),u0=r,!Di($c(i),{gan:t.gan*(.45+.55*n)*(t.varia?.88+Math.random()*.24:1),tono:r,toma:!0})&&t.respaldo&&ca[t.respaldo]&&(wp[t.respaldo]=-1e9,ca[t.respaldo](n))}var Wo={},Sp={},Jc=0;function oE(i){if(Sp[i])return Sp[i];let e=bs[i];if(!e||e.duration<.6)return null;let t=e.sampleRate,n=e.getChannelData(0),r=Math.round(t*.06),a=n.length-2*r,s=Math.min(Math.round(t*.25),a>>2),l=a-s,o=Pe.createBuffer(1,l,t),c=o.getChannelData(0);for(let u=0;u<l;u++)c[u]=n[r+u];for(let u=0;u<s;u++){let h=u/s;c[u]=n[r+u]*Math.sin(h*Math.PI/2)+n[r+l+u]*Math.cos(h*Math.PI/2)}return Sp[i]=o}function Yo(i,e=.5){let t=Xo[i];if(!t||!wn||!Pe||Pe.state==="closed")return;let n=Math.min(1,Math.max(0,e)),r=Pe.currentTime,a=Wo[i];if(!a){let s=$c(i),l=oE(s),o=Pe.createBufferSource(),c=Pe.createGain();if(o.loop=!0,l)o.buffer=l,o.connect(c),a={f:o,g:c,real:!0,k:qo[s]||1};else{let u=Pe.createBiquadFilter();o.buffer=Rp,u.type="bandpass",u.frequency.value=t.tono||900,u.Q.value=1.1,o.connect(u).connect(c),a={f:o,g:c,real:!1,k:.35}}c.gain.setValueAtTime(1e-4,r),c.connect(ei),o.start(r,Math.random()*(a.real?o.buffer.duration*.9:.5)),Wo[i]=a,cn("roce:"+i)}a.t=performance.now(),a.v=n,a.g.gain.setTargetAtTime(t.gan*a.k*(.12+.88*Math.pow(n,.7)),r,.04),a.f.playbackRate.setTargetAtTime(.78+.5*n,r,.06),Jc||(Jc=setInterval(lE,50))}function lE(){let i=performance.now();for(let[e,t]of Object.entries(Wo)){let n=i-t.t;if(n>110&&!t.baja?(t.baja=!0,t.g.gain.setTargetAtTime(1e-4,Pe.currentTime,.05)):n<=110&&(t.baja=!1),n>600||!wn){try{t.f.stop()}catch{}t.g.disconnect(),delete Wo[e]}}Object.keys(Wo).length||(clearInterval(Jc),Jc=0)}var h0={};function Ko(i,e,t){let n=performance.now(),r=Math.min(.12,Math.max(.008,(n-(h0[i]??n-16))/1e3));h0[i]=n,e&&Yo(i,Math.abs(e)/r/t)}function Di(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let l=bs[i];if(!l)return!1;if(Ar>=S0)return!0;e*=qo[i]||1;let o=Pe.currentTime+a,c=Pe.createBufferSource(),u=Pe.createGain();c.buffer=l,c.playbackRate.value=t,Ar++,c.onended=()=>{Ar--};let h=s?tE(i):null;if(h){let f=h[1]/t;return u.gain.setValueAtTime(e,o),u.gain.setValueAtTime(e,o+Math.max(0,f-.012)),u.gain.linearRampToValueAtTime(1e-4,o+f),c.connect(u).connect(ei),c.start(o,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${Vo[i]}`),!0}return r?(u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(e,o+.04),u.gain.setValueAtTime(e,o+r-.08),u.gain.linearRampToValueAtTime(1e-4,o+r)):u.gain.value=e,c.connect(u).connect(ei),r?c.start(o,n,r+.02):c.start(o,n),!0}function M0(i){let e=Cp[i];if(!e||!Pe)return;let t=wn&&e.on&&bs[i];if(t&&!e.nodo){let n=Pe.createBufferSource(),r=Pe.createGain(),a=bs[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Pe.currentTime),r.gain.setTargetAtTime(e.vol*.6*(qo[i]||1),Pe.currentTime,.12),n.connect(r).connect(ei),n.start(0,.15),e.nodo={f:n,g:r},cn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(qo[i]||1),Pe.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Pe.currentTime,.08),n.stop(Pe.currentTime+.5)}}function cn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var S0=8,wp={},Ar=0;function cE(i,e){let t=performance.now();return t-(wp[i]??-1e9)<e?!1:(wp[i]=t,!0)}function _n(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Pe.createBufferSource(),l=Pe.createBiquadFilter(),o=Pe.createGain();s.buffer=Rp,l.type=a,l.frequency.value=e,l.Q.value=t,o.gain.setValueAtTime(r,i),o.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(l).connect(o).connect(ei),Ar++,s.onended=()=>{Ar--},s.start(i,Math.random()*.5,n+.02)}function sa(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Pe.createOscillator(),s=Pe.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(ei),Ar++,a.onended=()=>{Ar--},a.start(i),a.stop(i+t+.02)}var Tn=(i,e=90)=>wn&&Pe&&Pe.state!=="closed"&&Ar<S0&&cE(i,e),ca={revolver(){if(!Tn("revolver",150)||(cn("revolver"),Di("clic",{gan:.8,tono:.8})))return;let i=Pe.currentTime;_n(i,{f:2600,q:5,dur:.025,gan:.55}),sa(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),_n(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!Tn("trinquete",45)||(cn("trinquete"),Di("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Pe.currentTime;_n(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!Tn("interruptor",90)||(cn("interruptor"),Di("interruptor",{gan:.8})))return;let i=Pe.currentTime;_n(i,{f:1800,q:2,dur:.02,gan:.5}),sa(i,{f:180,dur:.05,gan:.25}),_n(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!Tn("pinza",120)||(cn("pinza"),Di("clic",{gan:.6,tono:1.15})))return;let i=Pe.currentTime;_n(i,{f:3e3,q:4,dur:.02,gan:.5}),sa(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),_n(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!Tn("vidrio",200)||(cn("vidrio"),Di("vidrio",{gan:.6})))return;let i=Pe.currentTime;_n(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])sa(i+.003,{f:e,dur:n,gan:t});_n(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!Tn("crujido",500))return;cn("crujido");let i=Pe.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;_n(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}sa(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!Tn("pesa",90)||(cn("pesa"),Di("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Pe.currentTime;_n(i,{f:1500,q:4,dur:.018,gan:.45}),sa(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!Tn("tope",120))return;cn("tope");let e=Pe.currentTime;_n(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),sa(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!Tn("gota",70))return;cn("gota");let e=Pe.currentTime,t=Pe.createOscillator(),n=Pe.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(ei),t.start(e),t.stop(e+.09)},verter(i=.5){if(!Tn("verter",100)||(cn("verter"),Di("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Pe.currentTime,t=Math.min(1,i);_n(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!Tn("hervor",250))return;cn("hervor");let i=Pe.currentTime;for(let e=0;e<3;e++)_n(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(Tn("servir",1200)&&(cn("servir"),!Di("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)_n(Pe.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!Tn("vertido",400))return;cn("vertido");let i=Pe.currentTime;_n(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function uE(){if(!Pe)return;let i=wn&&KS;if(i&&!Ho){let e=Pe.createOscillator(),t=Pe.createOscillator(),n=Pe.createBiquadFilter(),r=Pe.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Pe.currentTime),r.gain.linearRampToValueAtTime(.012,Pe.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(ei),e.start(),t.start(),Ho={o:e,o2:t,g:r},cn("zumbido")}else if(!i&&Ho){let e=Ho,t=Pe.currentTime;Ho=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function It(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var _s=!1,d0=0;function oa(i){_s=i,clearTimeout(d0),i&&(d0=setTimeout(()=>oa(!1),6e3)),Ap()}function Ap(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=wn&&_s&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function p0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(la*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{JS(+n.value/100),oa(!0)}),n.addEventListener("change",()=>{Tn("prueba-volumen",250)&&Di("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(wn&&!_s){a.stopImmediatePropagation(),a.preventDefault(),oa(!0);return}if(wn&&_s){oa(!1);return}setTimeout(()=>oa(wn),0)},!0),addEventListener("pointerdown",a=>{_s&&!e.contains(a.target)&&!i.contains(a.target)&&oa(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&_s&&oa(!1)}),new MutationObserver(Ap).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Ap)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",p0):p0());var E0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},hE=new Set(["y","o","no"]),T0="A-Za-z_áéíóúñÁÉÍÓÚÑ",Pp=`\\w${T0.slice(7)}`,dE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Pp}])|(?![${Pp}.]))|([${T0}\\d][${Pp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function pE(i){let e=[],t=dE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(hE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Lp(i){if(typeof i!="string")return null;let e=pE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=l();for(;a("p","o");){t++;let m=l(),b=g;g=v=>b(v)||m(v)}return g}function l(){let g=o();for(;a("p","y");){t++;let m=o(),b=g;g=v=>b(v)&&m(v)}return g}function o(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],b=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(b)m={n:+b[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let v=null;return x=>{let M=x.__t??globalThis.performance.now();return g(x)?(v??(v=M),M-v>=m.n*1e3):(v=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return u()}function u(){let g=f(),m=r();if(a("id","entre")){t++;let b=f();if(!a("p","y"))throw 0;t++;let v=f();return x=>{let M=g(x);return M>=b(x)-1e-9&&M<=v(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let b=f(),v=m.op,x=h();if(x&&(v==="=="||v==="!="))return v==="=="?y=>Math.abs(g(y)-b(y))<=x(y)+1e-9:y=>Math.abs(g(y)-b(y))>x(y)+1e-9;if(x)throw 0;let M=(y,S)=>typeof y=="number"&&typeof S=="number"?Math.abs(y-S)<1e-9:y===S;return{"==":y=>M(g(y),b(y)),"!=":y=>!M(g(y),b(y)),"<":y=>g(y)<b(y)-1e-9,">":y=>g(y)>b(y)+1e-9,"<=":y=>g(y)<=b(y)+1e-9,">=":y=>g(y)>=b(y)-1e-9}[v]}return g}function h(){if(a("op","±"))return t++,f();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=f();if(!a("op",")"))throw 0;return t++,g}return null}function f(){let g=p();for(;a("op","+")||a("op","-");){let m=e[t++].op,b=p(),v=g;g=m==="+"?x=>v(x)+b(x):x=>v(x)-b(x)}return g}function p(){let g=d();for(;a("op","*")||a("op","/");){let m=e[t++].op,b=d(),v=g;g=m==="*"?x=>v(x)*b(x):x=>v(x)/b(x)}return g}function d(){if(a("op","-")){t++;let g=d();return m=>-g(m)}return _()}function _(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&E0[g.id]){let b=E0[g.id];t++;let v=[];if(!a("op",")"))for(v.push(s());a("op",",");)t++,v.push(s());if(!a("op",")"))throw 0;return t++,x=>b(...v.map(M=>M(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:b=>m in b?b[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var Ip=["secundaria","prepa","examen"],fE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function A0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return _E(await t.json(),e)}function w0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var mE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function gE(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return Ip.includes(i)?i:"secundaria"}function _E(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=gE()}={}){let a=fE.filter(S=>!(S in i)),s=[],l=Ip.indexOf(r),o=S=>Ip.indexOf(S.nivel||"secundaria")<=l,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),u=(i.derivadas||[]).map(S=>{let C=t[S.id]||Lp(S.formula);return!C&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,C]});function h(S){let C={...S};for(let[N,A]of u)A&&(C[N]=A(C));return C}let f=(S,C,N,A)=>{if(N)return N;let z=Lp(C);if(!z)return s.push(`${A} ${S}: ${C}`),null;let D=O=>!!z(h(O));return D.durante=z.durante,D},p=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),d=(S,C,N)=>{let A=S.id||`${N}${C+1}`,z=f(A,S.se_cumple,e[A],"paso"),D=(S.textos||[]).map((q,U)=>({f:f(`${A}.textos${U+1}`,q.si,null,"texto"),texto:q.texto})).filter(q=>q.f),O=S.pide_respuesta,G=typeof O=="object"&&O?O:{},K=O?{variable:G.variable||"respuesta",unidad:G.unidad??mE(S.se_cumple),etiqueta:G.etiqueta||S.titulo||w0(S.texto),opciones:G.opciones||S.opciones||null,boton:G.boton||null}:null;return{id:A,titulo:S.titulo||w0(S.texto),corto:S.corto,apunta:S.apunta||null,texto:D.length?q=>D.find(U=>U.f(q))?.texto??S.texto:S.texto,control:S.control||(S.apunta?p[S.apunta]||S.apunta:null),hecho:z||(()=>!1),manual:!z,cadaCuadro:!!z?.durante,pide:K}},_=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:f(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(o).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((C,N)=>{let A=typeof C=="string",z=A?C:C.texto,D=!A&&C.se_cumple?f(`${S.id}.${N+1}`,C.se_cumple,null,"reto"):null;return{...A?{}:C,texto:z,f:D,manual:!D}})})),m=(i.guia||[]).map((S,C)=>d(S,C,"paso")),b={antes:(i.cuidado?.antes||[]).map((S,C)=>d(S,C,"antes")),despues:(i.cuidado?.despues||[]).map((S,C)=>d(S,C,"despues")),seguridad:i.cuidado?.seguridad||[]},v=Object.fromEntries([...b.antes,...m,...b.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])v[S]||a.push(`orden_guiame: ${S}`);let{nota:M,...y}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(C=>[C,S.nodo]))),controles:i.controles||[],controlDe:p,pasos:m,cuidado:b,guiame:x?x.filter(S=>v[S]).map(S=>v[S]):m,arranqueGuia:y,errores:_,resumenErrores:_.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(o).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var ti=i=>document.getElementById(i),Np=()=>innerWidth<600,Rr=i=>!!i&&!i.hidden&&i.getClientRects().length>0,Jo={guia:0,conocer:0,avisos:0},Qc=()=>{let i=ti("pasos");return Rr(i)&&!i.classList.contains("minimizada")},eu=()=>Rr(ti("conocer-banda"))||ti("b-conocer")?.getAttribute("aria-pressed")==="true";function R0(){let i=ti("pasos");!Np()||!Qc()||!ti("pasos-pastilla")||(i.classList.add("minimizada"),Jo.guia++)}function bE(){if(!Np()||!eu())return;let i=ti("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),Jo.conocer++):Rr(ti("ficha"))&&(ti("ficha").hidden=!0,Jo.conocer++)}var vE="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function Dp(i){if(!Np()||!Rr(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(vE)].filter(l=>!i.contains(l)&&!l.closest(".aviso")&&Rr(l)&&!l.closest("[hidden]")).map(l=>l.getBoundingClientRect()).filter(l=>l.width>0&&l.height>0&&l.right>n.left&&l.left<n.right),a=l=>r.some(o=>o.bottom>l-4&&o.top<l+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let l=8;l<=t.height;l+=8)for(let o of[n.top+l,n.top-l])if(!(o<t.top+4||o>s||a(o))){i.style.top=`${Math.round(o-t.top)}px`,Jo.avisos++;return}}var C0=!1;function xE(){if(C0||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;C0=!0,window.__paneles=Jo,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=ti("pasos"),t=ti("conocer-banda"),n=ti("ficha"),r={guia:Qc(),conocer:eu(),ficha:Rr(n)},a=()=>{let o={guia:Qc(),conocer:eu(),ficha:Rr(n)};o.guia&&!r.guia?bE():(o.conocer&&!r.conocer||o.ficha&&!r.ficha||o.guia&&(o.conocer||o.ficha))&&R0(),r={guia:Qc(),conocer:eu(),ficha:Rr(n)}},s=new MutationObserver(a);for(let o of[e,t,n,ti("b-conocer")])o&&s.observe(o,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let l=o=>{o.__paneles||(o.__paneles=!0,new MutationObserver(()=>Dp(o)).observe(o,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),Dp(o))};document.querySelectorAll(".aviso").forEach(l),new MutationObserver(o=>{for(let c of o)for(let u of c.addedNodes)u.nodeType===1&&(u.matches?.(".aviso")&&l(u),u.querySelectorAll?.(".aviso").forEach(l))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(Dp)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}xE();var yE=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function P0(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},l=d=>t.includes(d.id),o=[...i].sort((d,_)=>l(_)-l(d)||d.x-_.x||d.y-_.y),c=d=>[d.y+n,d.y-n-d.h,d.y+n+d.h+2,d.y-n-2*d.h-2].map(_=>({x:d.x-d.w/2,y:_})),u=d=>(a||c)(d).map((_,g)=>{let m=Math.min(Math.max(_.x,s.x0),Math.max(s.x0,s.x1-d.w));return{x:m,y:_.y,lugar:g,x0:m,y0:_.y,x1:m+d.w,y1:_.y+d.h}}),h=[],f={},p=!1;for(let d of o){let _=u(d),g=_.filter(b=>b.y0>=s.y0&&b.y1<=s.y1),m=(g.length?g:_).find(b=>h.every(v=>!yE(b,v,r)));if(m)h.push(m),f[d.id]={x:m.x,y:m.y,lugar:m.lugar};else if(l(d)){let b=g[0]||_[0];h.push(b),f[d.id]={x:b.x,y:b.y,lugar:b.lugar},p=!0}else f[d.id]=null,p=!0}if(p)for(let d of i)l(d)||(f[d.id]=null);return f}var L0=!1;function ME({cada:i=120}={}){if(L0||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;L0=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let l=document.getElementById("rotulos");if(!l||l.hidden||!l.getClientRects().length)return;let o=l.getBoundingClientRect(),c=[],u=new Map,h=0;for(let d of l.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let _=d.getBoundingClientRect();if(!_.width||!_.height)continue;let g=d.__kx||0,m=d.__ky||0,b="r"+h++;c.push({id:b,x:_.left-g+_.width/2,y:_.top-m,w:_.width,h:_.height}),u.set(b,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let f=[];for(let d of c)u.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&f.push(d.id);if(t&&s-t.t<4e3){let d=null,_=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<_&&(_=m,d=g.id)}d&&!f.includes(d)&&f.push(d)}let p=P0(c,{zona:{x0:o.left+2,y0:o.top,x1:o.right-2,y1:o.bottom},primero:f,margen:2,lugares:d=>[0,1,2,3].map(_=>({x:d.x-d.w/2,y:d.y+_*(d.h+3)}))});for(let d of c){let _=u.get(d.id),g=p[d.id];if(_.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(d.x-d.w/2)),b=Math.round(g.y-d.y);(m||b)&&r.corridos++,(m!==(_.__kx||0)||b!==(_.__ky||0))&&(_.__kx=m,_.__ky=b,_.style.translate=m||b?`${m}px ${b}px`:"")}}requestAnimationFrame(a)}ME();var Ni=i=>document.getElementById(i),I0=(i,e,t)=>Math.min(t,Math.max(e,i));function D0(i){Ni("ficha-titulo").textContent=i[0],Ni("ficha-sirve").textContent=i[1],Ni("ficha-uso").textContent=i[2],Ni("ficha-error").textContent=i[3],Ni("ficha").hidden=!1}function N0({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:l,activo:o=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=Kc(),f=new br({color:h.uniforms.uColor.value}),p=null,d={nombre:null,t:0,i:0,f:.4};function _(x){if(p?.nombre===x)return;g();let M=i[x];if(!M)return;let y=[];M.traverse(A=>{A.isMesh&&A.material.userData?.tipo&&e(A)===x&&y.push(A)});let S=[],C=new Map;for(let A of y){if(A.material.userData.tipo==="vidrio"){let z=new Yr(new Xa(A.geometry,30),f);z.renderOrder=3,A.add(z),S.push(z)}else{let z=Go(A,u,h);z.renderOrder=3,S.push(z)}if(A.material.isShaderMaterial){if(!C.has(A.material)){let z=A.material.clone();z.uniforms.uSol=zo,z.uniforms.uAtenuar={value:0},C.set(A.material,z)}A.userData.materialOriginal=A.material,A.material=C.get(A.material)}}let N=[];M.traverse(A=>{A.userData?.cvJunta&&A.material.uniforms?.uElegida&&e(A)===x&&(A.material.uniforms.uElegida.value=1,N.push(A))}),p={nombre:x,base:y,extras:S,juntas:N},Ni("etiqueta").textContent=l(x),c()}function g(){if(p){for(let x of p.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of p.juntas)x.material.uniforms.uElegida.value=0;for(let x of p.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);p=null,Ni("etiqueta").hidden=!0,Ni("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,M){let y=1/0,S=1/0,C=-1/0,N=-1/0;for(let A=0;A<8;A++){let z=new w(A&1?x.max.x:x.min.x,A&2?x.max.y:x.min.y,A&4?x.max.z:x.min.z).project(n),D=(z.x+1)/2*M.width,O=(1-z.y)/2*M.height;y=Math.min(y,D),C=Math.max(C,D),S=Math.min(S,O),N=Math.max(N,O)}return{x0:y,y0:S,x1:C,y1:N}}function b(){let x=new bt;for(let M of p.base)x.expandByObject(M);return x}function v(){let x=Ni("etiqueta"),M=Ni("etiqueta-linea");if(!p||!o()){x.hidden=!0,M.toggleAttribute("hidden",!0);return}let y=b(),S=y.getCenter(new w).project(n),{r:C,arriba:N,abajo:A}=s(),z=a.getBoundingClientRect(),D=(S.x+1)/2*C.width,O=(1-S.y)/2*C.height;if(S.z>1||D<0||D>C.width||O<0||O>C.height){x.hidden=!0,M.toggleAttribute("hidden",!0);return}x.hidden=!1,M.toggleAttribute("hidden",!1);let G=x.offsetWidth,K=x.offsetHeight,q=8,U=26,j=m(y,C),ue=(Q,H)=>Q+d.f*(H-Q),de=[{lx:j.x1+U+G/2,ly:O,aire:C.width-q-(j.x1+U+G),dx:ue(D,j.x1),dy:O},{lx:j.x0-U-G/2,ly:O,aire:j.x0-U-G-q,dx:ue(D,j.x0),dy:O},{lx:D,ly:j.y0-U-K/2,aire:j.y0-U-K-N,dx:D,dy:ue(O,j.y0)},{lx:D,ly:j.y1+U+K/2,aire:A-(j.y1+U+K),dx:D,dy:ue(O,j.y1)}],be=Q=>[I0(Q.lx,G/2+q,C.width-G/2-q),I0(Q.ly,N+K/2,Math.max(N+K/2,A-K/2))],$=performance.now();if(d.nombre!==p.nombre||$-d.t>250){let Q=F=>{let[W,ee]=be(F);return[-.4,0,.4].every(I=>!t({clientX:C.left+W+I*G,clientY:C.top+ee}))},H=(F,W)=>W.aire>F.aire?W:F,Z=de.map((F,W)=>({q:F,i:W})).filter(F=>F.q.aire>=0),L=Z.filter(F=>Q(F.q)),X=F=>F.find(W=>W.i<2)||(F.length?F.reduce((W,ee)=>H(W.q,ee.q)===ee.q?ee:W):null),T=X(L)||X(Z);d.i=T?T.i:de.indexOf(H(H(de[0],de[1]),H(de[2],de[3])));let E=de[d.i],P=d.i===0?j.x1:d.i===1?j.x0:D,B=d.i<2?O:d.i===2?j.y0:j.y1;d.f=[.4,.6,.2,0,.8].find(F=>t({clientX:C.left+D+F*(P-D),clientY:C.top+O+F*(B-O)})===p.nombre)??.4,d.nombre=p.nombre,d.t=$,de[d.i]={...E,dx:D+d.f*(P-D),dy:O+d.f*(B-O)}}let le=de[d.i],[oe,pe]=be(le);x.dataset.lado=String(de.indexOf(le));let xe=C.left-z.left,fe=C.top-z.top;x.style.left=`${xe+oe}px`,x.style.top=`${fe+pe}px`;let Te=M.querySelector("line"),Le=M.querySelector("circle");Te.setAttribute("x1",oe),Te.setAttribute("y1",pe),Te.setAttribute("x2",le.dx),Te.setAttribute("y2",le.dy),Le.setAttribute("cx",le.dx),Le.setAttribute("cy",le.dy)}return{seleccionar:_,quitar:g,colocar:v,caja:b,rectPantalla:m,material:h,actual:()=>p}}function SE(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function tu(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let f=e(h);return typeof f=="string"?r(f):f!==!1&&(r(""),t.reset()),f};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let f of i.opciones){let p=document.createElement("button");p.type="button",p.className="boton",p.textContent=String(f),p.dataset.valor=String(f),p.addEventListener("click",()=>a(f)),h.append(p)}return t.append(h,n),t.addEventListener("submit",f=>f.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let l=document.createElement("span");l.className="kit-respuesta-etiqueta",l.textContent=i.etiqueta;let o=document.createElement("input");o.type="text",o.inputMode="decimal",o.autocomplete="off",o.placeholder="0.0",o.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),o.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(l,o,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(s,u,n),t.addEventListener("submit",h=>{h.preventDefault();let f=SE(o.value);if(!Number.isFinite(f)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),o.focus();return}a(f)}),t}var Cr=i=>document.getElementById(i),O0=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function F0({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:l}){let o={activa:!1,paso:0,marcados:0,usado:{}};function c(p){o.activa=p,o.paso=0,o.marcados=0,o.usado={};let d=Cr("paso-acciones");d&&(d.dataset.paso=""),p&&l&&l({...s||{}})}function u(p){if(!o.activa)return;for(;o.paso<i.length&&i[o.paso].hecho(p);)o.paso++;let d=Math.min(o.paso+1,i.length),_=o.paso>=i.length;Cr("paso-num").textContent=_?"¡Listo!":`Paso ${d} de ${i.length}`,_&&n?.(),Cr("paso-texto").textContent=_?t:O0(i[o.paso],p);let g=_?null:i[o.paso],m=g?.acciones,b=Cr("paso-acciones");if(b.dataset.paso!==String(_?-1:o.paso)){b.dataset.paso=String(_?-1:o.paso);let v=(m||[]).map(([x,M])=>{let y=document.createElement("button");return y.type="button",y.className="boton",y.textContent=x,y.addEventListener("click",M),y});g?.pide&&a&&v.push(tu(g.pide,x=>a(g.pide.variable,x,g))),b.replaceChildren(...v),b.hidden=!v.length}o.paso>o.marcados&&(e?.pasos(o.paso-o.marcados),o.marcados=o.paso),Cr("pasos-barra-txt").textContent=`${d}/${i.length}`,Cr("pasos-relleno").style.width=`${Math.min(o.paso,i.length)/i.length*100}%`,Cr("pasos-pastilla").textContent=_?"¡Listo!":`Paso ${d} · ${i[o.paso].titulo}`,r?.(o.paso),document.querySelectorAll("#pasos-lista li").forEach((v,x)=>{v.dataset.estado=x<o.paso?"hecho":x===o.paso?"actual":"",v.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<o.paso?" (hecho)":""}`)})}function h(p){let d=i[o.paso];return d?{paso:d,n:o.paso+1,de:i.length,texto:O0(d,p),control:typeof d.control=="function"?d.control(p):d.control,sentido:d.sentido?.(p)??0,cadaCuadro:!!d.cadaCuadro}:null}function f(p=Cr("pasos-lista")){p.replaceChildren(...i.map((d,_)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(_),g}))}return{G:o,reiniciar:c,evaluar:u,actual:h,llenarLista:f,pasos:i}}var nu=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function U0(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function B0(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(l=>l.ok),a=r.length?Math.min(...r.map(l=>l.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([l,o])=>[o,String(i.errores[l]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":nu(a)]]}function k0(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}function z0(i,{sesion:e,alEntrar:t,alSalir:n}={}){let r=i.filter(a=>a.f).map(a=>({e:a,activo:!1}));return{revisar(a){let s=[];for(let l of r){let o=!!l.e.f(a);o&&!l.activo?(l.e.cuenta&&e?.error(l.e.id),s.push(l.e),t?.(l.e,a)):!o&&l.activo&&n?.(l.e,a),l.activo=o}return s},reiniciar(){for(let a of r)a.activo=!1},activos:()=>r.filter(a=>a.activo).map(a=>a.e.id)}}var mi=i=>document.getElementById(i);function ni(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function G0({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:l=()=>{},aplicar:o,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},f={activo:!1,t0:0,reloj:0,i:0},p=t?.length?t:e?[e]:[],d=()=>p[f.i],_=new Proxy({},{get:(O,G)=>d()?.[G]});function g(O=!0,G="preguntas"){mi("prueba").hidden=!O,O&&(G==="preguntas"&&(h.i=0,h.aciertos=0,m()),mi("prueba-cerrar").focus())}function m(){let[O,G,K,q]=i[h.i],U=mi("prueba-cuerpo"),j=document.createElement("p");j.className="prueba-num",j.textContent=`Pregunta ${h.i+1} de ${i.length}`;let ue=document.createElement("p");ue.className="prueba-pregunta",ue.textContent=O,ue.id="prueba-q";let de=document.createElement("div");de.className="prueba-ops",de.setAttribute("role","group"),de.setAttribute("aria-labelledby","prueba-q");let be=document.createElement("p");be.className="prueba-explica",be.hidden=!0;let $=document.createElement("div");$.className="prueba-botones";let le=G.map((oe,pe)=>pe);if(c)for(let oe=le.length-1;oe>0;oe--){let pe=Math.floor(Math.random()*(oe+1));[le[oe],le[pe]]=[le[pe],le[oe]]}le.forEach(oe=>{let pe=G[oe],xe=document.createElement("button");xe.type="button",xe.className="prueba-op",xe.textContent=pe,xe.dataset.k=String(oe),xe.addEventListener("click",()=>{let fe=oe===K;fe&&h.aciertos++,n?.pregunta(fe),de.querySelectorAll("button").forEach(Le=>{Le.disabled=!0,+Le.dataset.k===K&&(Le.dataset.estado="bien")}),fe||(xe.dataset.estado="mal"),be.textContent=(fe?"¡Correcto! ":`No: es «${G[K]}». `)+q,be.hidden=!1;let Te=h.i===i.length-1;$.replaceChildren(ni(Te?"Ver resultado":"Siguiente",()=>{Te?b():(h.i++,m())},!0)),$.querySelector("button").focus()}),de.appendChild(xe)}),$.append(ni("Saltar al reto",v)),h.i===0&&r&&$.append(ni("Resumen de la sesión",()=>{g(!1),r(!0)})),U.replaceChildren(j,ue,de,be,$)}function b(){n?.examen(h.aciertos,i.length);let O=document.createElement("p");O.className="prueba-resultado",O.textContent=`${h.aciertos} de ${i.length} bien`;let G=document.createElement("p");G.className="prueba-explica",G.textContent=h.aciertos===i.length?a:s;let K=document.createElement("div");K.className="prueba-botones",K.append(ni("Reto práctico",v,!0),ni("Repetir preguntas",()=>g(!0))),mi("prueba-cuerpo").replaceChildren(O,G,K)}function v(){let O=document.createElement("p");O.className="prueba-pregunta",O.textContent=_.titulo;let G=document.createElement("p");G.className="prueba-explica",G.textContent=_.texto;let K=document.createElement("div");K.className="prueba-botones",K.append(ni(_.boton,A,!0));let q=[O,G,K];if(p.length>1){let U=document.createElement("p");U.className="prueba-num",U.textContent=`Reto ${f.i+1} de ${p.length}`,q.unshift(U),K.append(ni("Otro reto",()=>{N(f.i+1),v()}))}mi("prueba-cuerpo").replaceChildren(...q)}let x=null,M=null,y=document.documentElement;function S(){M?.disconnect(),M=null,x?.remove(),x=null,y.style.removeProperty("--reto-alto")}function C(){S();let O=d(),G=O?.pide;if(!u||!G)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let K=document.createElement("p");K.className="paso-texto",K.textContent=O.datos?.texto||O.texto;let q=document.createElement("div");q.className="kit-reto-respuesta",q.append(tu({etiqueta:G.etiqueta,unidad:G.unidad,opciones:G.opciones,boton:G.boton||"Listo"},j=>u.alResponder(G.variable,j,O))),x.append(K,q),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let U=()=>{x&&y.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};U(),typeof ResizeObserver=="function"&&(M=new ResizeObserver(U),M.observe(x))}function N(O){return!f.activo&&p.length&&(f.i=(O%p.length+p.length)%p.length),d()}function A(){g(!1),o&&d().arranque&&o({...d().arranque}),d().empezar?.(d()),Object.assign(f,{activo:!0,t0:performance.now()}),mi("reto-reloj").hidden=!1,clearInterval(f.reloj),f.reloj=setInterval(()=>{let O=_.limite-(performance.now()-f.t0);mi("reto-reloj").textContent=`Reto · ${nu(Math.max(0,O))}`,mi("reto-reloj").classList.toggle("poco",O<2e4),O<=0&&D(!1,_.fueraDeTiempo,"tiempo")},250),C(),d().alEmpezar?.(d())}function z(O,{final:G=!1}={}){if(!f.activo)return null;let K=(d().condiciones||[]).find(q=>q.f&&!q.f(O));return K?G?(D(!1,`Faltó: ${K.texto.charAt(0).toLowerCase()}${K.texto.slice(1)}.`,"condicion"),!1):null:(D(!0),!0)}function D(O,G="",K=O?"logrado":"tiempo"){if(!f.activo)return;let q=performance.now()-f.t0;f.activo=!1,clearInterval(f.reloj),mi("reto-reloj").hidden=!0,S();let U=d();n?.reto({ok:O,ms:Math.round(q),motivo:K,...U.id?{reto:U.id}:{}});let j=document.createElement("p");j.className="prueba-resultado",j.textContent=O?`¡Lo lograste en ${nu(q)}!`:"Esta vez no";let ue=document.createElement("p");ue.className="prueba-explica",ue.textContent=O?typeof U.bien=="function"?U.bien(q):U.bien:G;let de=document.createElement("div");de.className="prueba-botones",O&&p.length>1?de.append(ni("Siguiente reto",()=>{N(f.i+1),v()},!0),ni("Repetir reto",A)):de.append(ni("Repetir reto",A,!0)),de.append(ni("Cerrar",()=>g(!1))),n&&r&&de.append(ni("Resumen de la sesión",()=>{g(!1),r(!0)})),mi("prueba-cuerpo").replaceChildren(j,ue,de),mi("prueba").hidden=!1,de.querySelector("button").focus(),O&&l(30)}return{abrir:g,mostrarReto:v,empezarReto:A,terminarReto:D,revisar:z,irReto:N,actual:d,retos:p,reto:f,estado:h,campo:()=>x}}function H0(i,e={}){let t=(i.condiciones||[]).map(n=>n.texto.charAt(0).toLowerCase()+n.texto.slice(1)).join("; ");return{id:i.id,titulo:i.titulo||"Reto",texto:t?`${i.texto} Debes cumplir: ${t}.`:i.texto,boton:`Empezar reto (${i.tiempo_s} s)`,limite:i.tiempo_s*1e3,arranque:i.arranque||{},condiciones:i.condiciones||[],pide:i.pide||null,bien:"¡Reto logrado!",fueraDeTiempo:"Se acabó el tiempo.",datos:i,...e}}var V0=new Set,j0=window.__avisosError||(window.__avisosError=[]),Op="",ar=null,vs=null,EE=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,TE=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function Oi(i,e=""){let t=TE(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),V0.has(n)||(V0.add(n),console.error(`[${Op||"kit"}] ${e}`,i),EE.test(t))?!1:(j0.push(n),q0(),!0)}function W0(i=""){if(Op=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&Oi(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}Oi(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>Oi(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>Oi("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function q0(){if(!document.body){addEventListener("DOMContentLoaded",q0,{once:!0});return}if(!ar){document.getElementById("aviso-error")?.remove(),ar=document.createElement("div"),ar.id="aviso-error",ar.setAttribute("role","alert"),ar.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",vs=document.createElement("div"),vs.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{ar.hidden=!0}),ar.append(e,vs,t),document.body.append(ar)}vs.textContent="";for(let e of j0.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,vs.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${Op||"instrumento"} · ${wE()}`,vs.append(i),ar.hidden=!1}function wE(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var X0="codice-lienzo-seguro";var AE=()=>{try{return localStorage.getItem(X0)==="1"}catch{return!1}},Fp=new URLSearchParams(location.search).get("seguro");if(Fp==="0")try{localStorage.removeItem(X0)}catch{}var gP={activo:Fp==="1"||Fp!=="0"&&AE(),porVigia:!1};function Y0({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,l=!1,o={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),l||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return o;r=u;try{if(!t())return o;let f=e();if(!f||!f.width||f.getBoundingClientRect().width<2)return o;let p=f.getContext("webgl2")||f.getContext("webgl");if(!p||p.isContextLost())return o;let d=[255,255,255,255],_=[0,0,0,0],g=p.drawingBufferWidth,m=p.drawingBufferHeight,b=new Uint8Array(Math.max(g,m)*4),v=M=>{for(let y=0;y<M*4;y++){let S=y&3;b[y]<d[S]&&(d[S]=b[y]),b[y]>_[S]&&(_[S]=b[y])}};for(let M=0;M<12;M++)p.readPixels(0,Math.floor(m*(M+.5)/12),g,1,p.RGBA,p.UNSIGNED_BYTE,b),v(g),p.readPixels(Math.floor(g*(M+.5)/12),0,1,m,p.RGBA,p.UNSIGNED_BYTE,b),v(m);let x=_.every((M,y)=>M-d[y]<=4);if(a++,o.revisiones=a,o.ultima={plano:x,alfa:_[3]},!x)return s=0,o;if(o.planas++,++s>=2){l=!0;let M="";try{M=n?.()||""}catch{}Oi(`${i} quedó vacía${M?` (${M})`:""}`,"3D")}}catch{}return o};return c.estado=o,c}var RE=1.25,CE=160;function K0({holgura:i=1.25,cuadros:e=160}={}){RE=Math.max(1,i),CE=Math.max(8,e|0)}var iu=["ligera","media","alta"],ru={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},PE=1e3/24,LE=1e3/12,IE=45,DE=250,NE=3e3;function OE(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var FE=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,UE=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function BE(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function kE({gl:i,nav:e=globalThis.navigator||{}}={}){let t=OE(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",l="equipo con memoria y tarjeta suficientes";return FE.test(t)?(s="ligera",l=`dibujo por software (${t})`):n&&n<=2?(s="ligera",l=`memoria de ${n} GB`):UE.test(t)?(s="ligera",l=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",l=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:l,gpu:t,mem:n??null,nucleos:r}}function J0({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=iu.includes(n)?n:null,a=kE({gl:i?.getContext?.()||BE()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return ru[s.nivel]},dpr(d=globalThis.devicePixelRatio||1){return Math.min(d,ru[s.nivel].dpr)},dprCampo(d=globalThis.devicePixelRatio||1){return Math.min(d,ru[s.nivel].dprCampo)},poner:h,bajar:f,cuadro:p,cps:0},l=0,o=[],c=0;function u(d=!1){let _=ru[s.nivel];if(K0({holgura:_.holgura,cuadros:_.cuadros}),!d)try{e?.(_,s)}catch(g){console.warn("calidad:",g)}}function h(d,_=""){return!iu.includes(d)||d===s.nivel?!1:(s.nivel=d,s.historia.push({nivel:d,razon:_,t:Math.round(performance.now())}),u(),!0)}function f(d="cuadros lentos"){let _=iu.indexOf(s.nivel);return _>0?h(iu[_-1],d):!1}function p(d=performance.now()){let _=d-l;if(l=d,!(_>0)||_>DE||(o.push(_),o.length<IE))return;let g=[...o].sort((b,v)=>b-v),m=g[g.length>>1];s.cps=Math.round(1e3/m),o=[],!(s.forzada||d-c<NE)&&(m>LE&&s.nivel!=="ligera"?(c=d,h("ligera",`${s.cps} cuadros por segundo`)):m>PE&&(c=d,f(`${s.cps} cuadros por segundo`)))}return u(!0),globalThis.__calidad=s,s}function $0(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],l=s?.image,o=l?.width||0,c=l?.height||0;if(!o||Math.max(o,c)<=e||s.userData?.cvLimitada)continue;let u=e/Math.max(o,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(o*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(l,0,0,h.width,h.height),s.image=h,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Up(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),l=!(e>0&&s<e);n.visible!==l&&(n.visible=l),l||t++}),t}Zc("mechero",{cerillo:{archivo:"mechero/sonidos/cerillo",gan:.8},encendido:{archivo:"mechero/sonidos/encendido",gan:1.2,cada:400},collarin:{archivo:"mechero/sonidos/collarin",continuo:!0,gan:.45},"llave-gas":{continuo:!0,gan:.35,tono:700},gas:{archivo:"mechero/sonidos/gas",continuo:!0,gan:.6},flama:{archivo:"flama",continuo:!0,gan:1.44}});var Bp=18,zE=1.5,Z0=(i,e,t)=>Math.min(t,Math.max(e,i)),ua={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};function Q0(i="255,255,255"){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},.45)`),n.addColorStop(1,`rgba(${i},0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new qa(e);return r.colorSpace=Ln,r}function e_({partes:i,escena:e,camara:t,lienzo:n,contenedor:r,aviso:a=()=>{},cambio:s=()=>{},activo:l=()=>!0}){let o={...ua},c={},u=i,h=0,f=0,p=1e9,d=0,_=-1,g=null,m=null,b=null,v=null,x=!1,M=[u.mechero_flama_azul,u.mechero_flama_cono],y=u.mechero_flama_amarilla,S=u.mechero_flama_azul.position.y,C=u.mechero_flama_cono.position.y,N=y.position.y,A=u.mechero_cerillo,z=u.mechero_caja_cerillos,D=u.mechero_manguera_grieta||e.getObjectByName("mechero_manguera_grieta");D&&(D.visible=!1);let O={p:A.position.clone(),q:A.quaternion.clone(),padre:A.parent},G=y.clone(!0);G.visible=!1,G.position.set(0,0,0),G.scale.setScalar(.12),e.add(G);let K=u.mechero_flama_cono.clone(!0);K.visible=!1,K.scale.setScalar(.32),e.add(K);let q=new qt({color:"#ff4a1c",transparent:!0,opacity:0,blending:En,depthWrite:!1}),U=new ft(new $n(.0061,.0061,.05,20,1,!0),q);U.visible=!1,U.raycast=()=>{},e.add(U);let j=Q0("214,224,236"),ue=Q0("255,170,60"),de=[];for(let re=0;re<7;re++){let Se=new Va(new qr({map:j,transparent:!0,opacity:0,depthWrite:!1}));Se.userData.f=re/7,Se.visible=!1,e.add(Se),de.push(Se)}let be=new Va(new qr({map:ue,transparent:!0,opacity:0,depthWrite:!1,blending:En}));be.visible=!1,e.add(be);let $=-1,le=.05,oe=document.createElement("div");Object.assign(oe.style,{position:"absolute",inset:"0",pointerEvents:"none",background:"radial-gradient(circle at 50% 60%, rgba(255,190,90,.75), rgba(255,120,40,.25) 55%, rgba(255,120,40,0) 80%)",opacity:"0",transition:"opacity .5s ease-out",zIndex:"3"}),oe.className="destello-llamarada",r?.appendChild(oe);let pe=new w,xe=new w;function fe(){let re=u.mechero_flama_azul.parent;return re.updateMatrixWorld(!0),pe.set(0,S,0).applyMatrix4(re.matrixWorld)}let Te=()=>o.llave/90,Le=()=>o.collarin/90;function Q(){if(!o.encendido)return"apagada";let re=Le(),Se=Te();return re<.25?"luminosa":re<=.85?"azul":Se<.4?"calada":"sopla"}function H(re){o[re]=!0,c[re]=zE,s()}let Z=()=>.35+.65*Te(),L=new w;function X(){return z.updateMatrixWorld(!0),L.set(0,.06,0).applyMatrix4(z.matrixWorld)}let T=new _t().setFromEuler(new Jn(0,0,.55)),E=new _t().setFromEuler(new Jn(0,.4,.25)),P=new w(.0225,0,0);function B(re,Se){A.parent!==e&&e.attach(A),A.quaternion.copy(Se),A.updateMatrixWorld(!0);let ut=P.clone().applyQuaternion(Se);A.position.copy(re).sub(ut)}function F(re=new w){return A.updateMatrixWorld(!0),re.copy(P).applyMatrix4(A.matrixWorld)}function W(){m=null,O.padre.attach(A),A.position.copy(O.p),A.quaternion.copy(O.q),o.cerillo="guardado",h=0,G.visible=!1}function ee({enMano:re=!1}={}){if(o.huele_a_gas)return a("Con olor a gas no se enciende nada: cierra la llave (palanca cruzada) y espera a que se ventile."),It(30),!1;if(o.cerillo!=="guardado")return!1;if(o.encendido)return a("El mechero ya está encendido."),!1;if(m&&W(),Nn("mechero/cerillo"),It(12),e.attach(A),re)return g=null,o.cerillo="encendido_lejos",h=Bp,s(),!0;z.updateMatrixWorld(!0),t.updateMatrixWorld();let Se=Math.sign(z.worldToLocal(t.position.clone()).z)||1;return g={t0:performance.now(),dur:650,de:F(),q0:A.quaternion.clone(),lija:z.localToWorld(new w(-.012,.0075,Se*.0195))},o.cerillo="encendido_lejos",h=Bp,s(),!0}function I(){return o.cerillo==="guardado"?!1:(g=null,B(fe().clone().add(xe.set(.007,.003,.002)),E),o.cerillo="encendido_en_la_boca",s(),!0)}function ne(re,Se=!0){let ut=o.llave;re=Z0(re,0,90),!(Math.abs(re-ut)<.001)&&(o.llave=re,Se&&Ko("mechero/llave-gas",re-ut,120),(re===0||re===90)&&ut!==re&&(ca.interruptor(),It(10)),s())}function J(re,Se=!0){let ut=o.collarin;re=Z0(re,0,90),!(Math.abs(re-ut)<.001)&&(o.collarin=re,Se&&Ko("mechero/collarin",re-ut,120),s())}function he(){o.quemadura||(H("quemadura"),It(40),a("¡Quema! El tubo del mechero sigue caliente. No lo toques hasta que se enfríe; el collarín sí se puede girar."),oe.style.transition="none",oe.style.opacity="0.35",requestAnimationFrame(()=>{oe.style.transition="opacity .5s ease-out",oe.style.opacity="0"}))}let Y=re=>{b={meta:re===void 0?o.llave>45?0:90:re},s()},ye=re=>{v={meta:re===void 0?o.collarin>30?0:60:re},s()},_e=new Zn,ve=new ae,We=new an,ze=new w;function Me(re){let Se=n.getBoundingClientRect();ve.set((re.clientX-Se.left)/Se.width*2-1,-((re.clientY-Se.top)/Se.height)*2+1),_e.setFromCamera(ve,t)}let we=null;function qe(re){let Se=u.mechero_llave_palanca.getWorldPosition(new w);return Me(re),We.set(new w(0,1,0),-Se.y),_e.ray.intersectPlane(We,ze)?mn.radToDeg(Math.atan2(ze.z-Se.z,ze.x-Se.x)):null}function Et(re,Se){return l()?re==="gas"?(we={control:re,a0:qe(Se),v0:o.llave,x0:Se.clientX},b=null,!0):re==="aire"?(we={control:re,x0:Se.clientX,v0:o.collarin},v=null,!0):re==="cerillo"&&o.cerillo!=="guardado"?(we={control:re,x0:Se.clientX,y0:Se.clientY,movio:!1},g=null,!0):!1:!1}function vt(re){if(we){if(we.control==="gas"){let Se=qe(re);if(Se===null||we.a0===null){ne(we.v0+(re.clientX-we.x0)*.7);return}let ut=Se-we.a0;ut=(ut+540)%360-180,ne(we.v0+ut)}else if(we.control==="aire")J(we.v0+(re.clientX-we.x0)*.6);else if(we.control==="cerillo"){let Se=fe().clone();Me(re),t.getWorldDirection(xe),We.setFromNormalAndCoplanarPoint(xe,Se),_e.ray.intersectPlane(We,ze)&&(B(ze,T),o.cerillo="encendido_lejos",we.movio=!0,s())}}}function At(){if(!we)return;let re=we;we=null,re.control==="cerillo"&&re.movio&&(F(xe).distanceTo(fe())<.03?I():Rt())}function Rt(){z.updateMatrixWorld(!0),m={t0:performance.now(),de:F().clone(),q0:A.quaternion.clone(),y:z.getWorldPosition(new w).y+.002},o.cerillo="guardado",h=0,G.visible=!1,It(15),a("Se te cayó el cerillo y se apagó. Raspa otro y llévalo sin soltarlo hasta la boca del tubo.",3500),s()}function Ie(re){return l()?re==="cerillo"?o.cerillo==="guardado"?ee():!1:re==="gas"?(Y(),!0):re==="aire"?(ye(),!0):re==="mechero"?o.cerillo==="encendido_lejos"?I():o.tubo_caliente?(he(),!0):!1:!1:!1}function nt(re){let Se=!1;for(let ht of Object.keys(c))c[ht]-=re,c[ht]<=0&&(delete c[ht],ht!=="huele_a_gas"&&(o[ht]=!1),Se=!0);if(b){let ht=b.meta-o.llave,ii=220*re;ne(Math.abs(ht)<=ii?b.meta:o.llave+Math.sign(ht)*ii),o.llave===b.meta&&(b=null),Se=!0}if(v){let ht=v.meta-o.collarin,ii=160*re;J(Math.abs(ht)<=ii?v.meta:o.collarin+Math.sign(ht)*ii),o.collarin===v.meta&&(v=null),Se=!0}let ut=Te();ut>0&&!o.encendido?o.gas_suelto_s+=re:o.llave===0?o.gas_suelto_s=Math.max(0,o.gas_suelto_s-re/2):o.gas_suelto_s=0,o.gas_suelto_s>10&&!o.huele_a_gas&&(o.huele_a_gas=!0,a("Huele a gas: la llave está abierta y no hay flama. Ciérrala (palanca cruzada) y espera a que se ventile."),It(30),Se=!0),o.huele_a_gas&&o.gas_suelto_s<4&&(o.huele_a_gas=!1,Se=!0),ut>0&&!o.encendido&&o.gas_suelto_s>2&&!x&&o.cerillo==="guardado"&&(x=!0,a("Se oye el gas salir y no hay flama: ciérralo. El cerillo encendido va primero, luego se abre el gas.")),ut===0&&(x=!1),ut>0&&!o.encendido&&o.cerillo==="encendido_en_la_boca"&&(o.encendido=!0,_=0,d=0,o.gas_suelto_s>3?($=0,le=.05+Math.min(.12,o.gas_suelto_s*.012),H("llamarada"),It(60),Nn("mechero/encendido",1),oe.style.transition="none",oe.style.opacity="1",requestAnimationFrame(()=>{oe.style.transition="opacity .6s ease-out",oe.style.opacity="0"}),a("¡Llamarada! Se juntó gas antes de acercar el cerillo. Primero el cerillo encendido en la boca y luego se abre el gas, despacio.")):Nn("mechero/encendido",.4),o.gas_suelto_s=0,Se=!0),o.encendido&&ut===0&&(o.encendido=!1,p=0,Se=!0),o.cerillo!=="guardado"&&(h-=re,o.encendido&&_>=0&&(_+=re)>1.2?(W(),_=-1,Se=!0):(h<=0&&(W(),H("cerillo_consumido"),It(30),a("¡Ay! El cerillo se consumió hasta los dedos. Enciéndelo solo cuando ya vayas a abrir el gas.")),Se=!0));let k=o.tipo_de_flama;o.tipo_de_flama=Q(),o.tipo_de_flama==="calada"&&k!=="calada"&&(H("flama_calada"),Nn("mechero/encendido",.5),a("La flama se metió al tubo (se «caló»): arde abajo, junto a la boquilla, y el tubo se pone al rojo. Cierra el gas y vuelve a encender con menos aire.")),o.tipo_de_flama==="sopla"?(d+=re,d>2.5&&(o.encendido=!1,o.tipo_de_flama="apagada",H("flama_sopla"),p=0,x=!0,a("Demasiado aire: la flama se despegó de la boca y se apagó, pero el gas sigue saliendo. Cierra la llave."))):d=0,k!==o.tipo_de_flama&&(Se=!0),o.encendido?(f+=re*(o.tipo_de_flama==="calada"?7:1),p=0):(p+=re,p>120&&(f=0));let Bi=o.encendido?f>=20:f>=20&&p<=120;Bi!==o.tubo_caliente&&(o.tubo_caliente=Bi,Se=!0),(o.encendido||o.gas_suelto_s>0||$>=0||g||m)&&(Se=!0),ut>0&&!o.encendido&&Yo("mechero/gas",.25+.6*ut);let vn=o.tipo_de_flama;return(vn==="azul"||vn==="luminosa"||vn==="sopla"||vn==="calada")&&Yo("mechero/flama",vn==="azul"?.45+.55*ut:vn==="calada"?.38:.46*(.4+.6*ut)),Se}function et(re){let Se=o.tipo_de_flama,ut=Te(),k=Le(),Bi=Z(),vn=at=>1+at*Math.sin(re/53)*Math.sin(re/31);u.mechero_llave_palanca.rotation.y=-mn.degToRad(o.llave),u.mechero_collarin.rotation.y=mn.degToRad(o.collarin);let ht=Se==="azul"||Se==="sopla",ii=Se==="luminosa",ma=Se==="sopla"?.012+.004*Math.sin(re/40):0;for(let at of M)at.visible=ht,at.scale.set(1+.03*Math.sin(re/70),Bi*vn(.04)*(at===u.mechero_flama_cono?1.15-.4*k:1),1+.03*Math.cos(re/61));u.mechero_flama_azul.position.y=S+ma,u.mechero_flama_cono.position.y=C+ma,y.visible=ii,y.position.y=N,y.scale.set(1+.05*Math.sin(re/47),(.45+.55*ut)*vn(.08),1+.05*Math.cos(re/59)),y.rotation.y=re/900,K.visible=Se==="calada",K.visible&&(u.mechero_esprea.getWorldPosition(K.position),K.position.y+=.004,K.scale.setScalar(.3*vn(.1)));let ga=o.tubo_caliente?Se==="calada"?.55:o.encendido?.12:.12*Math.max(0,1-p/120):0;if(U.visible=ga>.01,U.visible&&(u.mechero_canon.getWorldPosition(U.position),U.position.y+=.035,q.opacity=ga),g){let at=Math.min(1,(re-g.t0)/g.dur),Rn=at*at*(3-2*at),gi=X(),Un=at<.5?g.de.clone().lerp(g.lija,Math.min(1,at*2.2)):g.lija.clone().lerp(gi,(at-.5)*2);at>.5&&(Un.y+=Math.sin((at-.5)*2*Math.PI/2)*.02);let Ls=g.q0.clone().slerp(T,Rn);B(Un,Ls),at>=1&&(g=null)}else if(m){let at=Math.min(1,(re-m.t0)/350),Rn=m.de.clone();Rn.y+=(m.y-Rn.y)*at*at,B(Rn,m.q0.clone().slerp(E.clone().set(0,0,0,1),at)),re-m.t0>1400&&W()}else o.cerillo==="encendido_lejos"&&!we&&A.parent===e&&F(xe).distanceTo(X())>.2&&B(X(),T);if(G.visible=o.cerillo!=="guardado"&&(!g||re-g.t0>g.dur*.55),G.visible){F(G.position),G.position.y+=.001;let at=Math.max(.35,h/Bp);G.scale.set(.11,.12*at*vn(.12),.11)}let _a=Math.min(1,o.gas_suelto_s/10),Ur=fe();if(de.forEach((at,Rn)=>{if(at.visible=_a>.02,!at.visible)return;let gi=(at.userData.f+re/4200)%1;at.position.set(Ur.x+Math.sin(Rn*2.1+re/1800)*.012*gi,Ur.y+.004+.06*gi,Ur.z+Math.cos(Rn*1.7)*.01*gi);let Un=.02+.07*gi*(.5+_a);at.scale.set(Un,Un,1),at.material.opacity=.32*_a*Math.sin(gi*Math.PI)}),$>=0){$+=16;let at=$/700;if(be.visible=at<1,be.visible){be.position.copy(Ur).add(xe.set(0,.02+.03*at,0));let Rn=le*(.4+1.4*Math.sqrt(at));be.scale.set(Rn,Rn*1.2,1),be.material.opacity=.95*(1-at)}else $=-1}}function Qt(re={}){g=null,b=null,v=null,we=null,$=-1,be.visible=!1;for(let Se of Object.keys(c))delete c[Se];Object.assign(o,ua,Object.fromEntries(Object.entries(re).filter(([Se])=>Se in ua))),f=o.tubo_caliente?25:0,p=1e9,d=0,_=-1,x=!1,o.encendido&&o.llave===0&&(o.llave=90),W(),o.tipo_de_flama=Q(),s()}function zt(re=!o.encendido){if(!re){b=null,ne(0),o.encendido&&(o.encendido=!1,o.tipo_de_flama="apagada",p=0),s();return}if(!o.encendido){if(o.huele_a_gas){ee();return}o.gas_suelto_s=0,o.cerillo==="guardado"&&(ee(),g=null),I(),ne(90,!1),J(60,!1),o.encendido=!0,_=0,d=0,o.tipo_de_flama=Q(),Nn("mechero/encendido",.4),s()}}return{Q:o,paso:nt,dibujar:et,reiniciar:Qt,cayendo:()=>!!m,empezar:Et,mover:vt,soltar:At,arrastrando:()=>!!we,tocarPieza:Ie,encenderCerillo:ee,acercarCerillo:I,ponerCerillo:B,guardarCerillo:W,gas:Y,aire:ye,mechero:zt,puntoBoca:fe,cabezaMundo:F,ponerLlave:re=>{b=null,ne(re)},ponerAire:re=>{v=null,J(re)},calor:()=>o.tipo_de_flama==="azul"?1:o.tipo_de_flama==="luminosa"?.35:o.tipo_de_flama==="sopla"?.5:o.tipo_de_flama==="calada"?.1:0}}var t_=(i,e,t)=>Math.min(t,Math.max(e,i)),GE=()=>performance.now(),n_=i=>i?.timeStamp>0?i.timeStamp:GE(),HE=i=>{let e=i.getCoalescedEvents?.();return e&&e.length>1?e:[i]},kp=(i,...e)=>{try{return i?.(...e)}catch(t){console.warn("gestos:",t);return}};function zp({centro:i,angulo:e=null,min:t=0,max:n=90,ganancia:r=1,sentido:a=1,valor:s,poner:l,muesca:o=15,zonaMuerta:c=14,alTope:u}={}){let h={tope:null,girado:0,activo:!1,tomar:d,mover:_,soltar:g},f=null;function p(m){if(e)return e(m);let b=i(),v=m.clientX-b.x,x=m.clientY-b.y;return Math.hypot(v,x)<c?null:Math.atan2(x,v)*180/Math.PI}function d(m){h.activo=!0,h.girado=0,f=p(m);let b=s();h.tope=b<=t?"min":b>=n?"max":null}function _(m){if(!h.activo)return;let b=p(m);if(b===null){f=null;return}if(f===null){f=b;return}let v=(b-f+540)%360-180;if(f=b,!v||Math.abs(v)>90)return;v=t_(v,-30,30),h.girado+=Math.abs(v);let x=s(),M=t_(x+v*r*a,t,n),y=M<=t?"min":M>=n?"max":null;M!==x&&(l(M),!y&&o&&Math.floor(x/o)!==Math.floor(M/o)&&It(4)),y&&y!==h.tope&&(It(18),kp(u,y)),h.tope=y}function g(){h.activo=!1,f=null}return h}function i_({vMin:i=.55,largo:e=26,ventana:t=120,alRaspar:n,alFallar:r}={}){let a={hecho:!1,vMax:0,activo:!1,tomar:o,mover:c,soltar:h},s=[],l=0;function o(f){a.activo=!0,a.hecho=!1,a.vMax=0,l=0,s=[[n_(f),f.clientX,f.clientY]]}function c(f){for(let p of HE(f))u(p)}function u(f){if(!a.activo||a.hecho)return;let p=n_(f),d=s.at(-1);for(l+=Math.hypot(f.clientX-d[1],f.clientY-d[2]),s.push([p,f.clientX,f.clientY]);s.length>2&&p-s[0][0]>t;)s.shift();let _=s[0],g=Math.hypot(f.clientX-_[1],f.clientY-_[2]),m=Math.max(1,s.length>2?p-_[0]:Math.min(p-_[0],50)),b=g/m;g>=8&&(a.vMax=Math.max(a.vMax,b)),g>=e&&b>=i&&(a.hecho=!0,It(22),kp(n,b))}function h(){if(a.activo&&(a.activo=!1,!a.hecho)){let f=l>=e*.5?"lento":"corto";f==="lento"&&It([4,40,4]),kp(r,f,a.vMax)}}return a}var VE=40,au=new Zn,r_=new ae,Pr=new w,$o=new bt,xs=new sn,Gp=i=>{for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0},Hp=new w,a_=new w;function jE(i,e,t){if(i.updateMatrixWorld(),Pr.copy(t).applyMatrix4(i.matrixWorldInverse).z>=0)return 0;let n=e.getBoundingClientRect();return a_.setFromMatrixColumn(i.matrixWorld,0).normalize().multiplyScalar(.01),Pr.copy(t).project(i),Hp.copy(t).add(a_).project(i),Math.hypot((Hp.x-Pr.x)/2*n.width,(Hp.y-Pr.y)/2*n.height)/.01}function WE(i,e,t){let n=e.getBoundingClientRect();return Pr.copy(t).project(i),Pr.z>1?null:{x:n.left+(Pr.x+1)/2*n.width,y:n.top+(1-Pr.y)/2*n.height}}function qE(i,e=null){if(!i.length)return null;let t=n=>e!=null&&(Array.isArray(e)?e.includes(n.id):n.id===e)?0:1;return[...i].sort((n,r)=>{if(t(n)!==t(r))return t(n)-t(r);if(!!n.directo!=!!r.directo)return n.directo?-1:1;if(n.directo){let a=n.tamPx||0,s=r.tamPx||0;return Math.abs(a-s)>.15*Math.max(a,s)?a-s:(n.dist??0)-(r.dist??0)}return(n.distPx??0)-(r.distPx??0)})[0]}function XE({camara:i,lienzo:e,x:t,y:n,piezas:r,tapan:a=[],minPx:s=VE}){let l=e.getBoundingClientRect();r_.set((t-l.left)/l.width*2-1,-((n-l.top)/l.height)*2+1),i.updateMatrixWorld(),au.setFromCamera(r_,i);let o=a.length?au.intersectObjects(a,!1).find(u=>Gp(u.object))?.distance??1/0:1/0,c=[];for(let u of r){if(u.activa===!1)continue;let h=(u.nodos||[]).filter(Gp);if(!h.length&&!(u.zonas||[]).length)continue;$o.makeEmpty();for(let b of h)$o.expandByObject(b);for(let b of u.zonas||[])$o.expandByObject(b);if($o.isEmpty())continue;$o.getBoundingSphere(xs);let f=WE(i,e,xs.center);if(!f)continue;let p=xs.radius*jE(i,e,xs.center),d=Math.hypot(t-f.x,n-f.y),_=h.length?au.intersectObjects(h,!0).find(b=>Gp(b.object)):null,g=(u.zonas||[]).length?au.intersectObjects(u.zonas,!1)[0]:null,m=_&&a.includes(_.object);_?c.push({id:u.id,directo:m||_.distance<=o+1e-5,tamPx:p,dist:_.distance,distPx:d,punto:_.point}):g?c.push({id:u.id,directo:!1,tamPx:p,dist:g.distance,distPx:d,punto:g.point}):d<=Math.max(s/2,0)&&p<s/2&&c.push({id:u.id,directo:!1,tamPx:p,dist:xs.center.distanceTo(i.position),distPx:d,punto:xs.center.clone()})}return c}function s_(i){return qE(XE(i),i.paso??null)}var o_="cv-manos",l_="cv-manos-estilo",YE=()=>{try{let i=localStorage.getItem(l_);return ys[i]?i:"holograma"}catch{return"holograma"}},ys={suave:{azul:"#cfe4ff",claro:"#ffffff",fresP:.9,fres:.35,base:.13,esc:0,escV:0,resp:.35,gan:.9,aditiva:!0,dibuja:!1,desvanece:.6,chispas:0,chispasV:1,chispasVida:.9},cristal:{azul:"#dbe7ef",claro:"#ffffff",fresP:5,fres:.55,base:.2,esc:0,escV:0,resp:0,gan:.85,aditiva:!1,dibuja:!1,desvanece:.3,chispas:12,chispasV:.35,chispasVida:1.6},holograma:{azul:"#3fb6ff",claro:"#d6f3ff",fresP:2,fres:.9,base:.03,esc:1,escV:1.5,resp:0,gan:.5,aditiva:!0,dibuja:!0,desvanece:.25,chispas:1,chispasV:1,chispasVida:.9}},KE=()=>{try{return/[?&]manos=0\b/.test(location.search)?!1:localStorage.getItem(o_)!=="0"}catch{return!0}},JE=`
#include <common>
#include <morphtarget_pars_vertex>
varying vec3 vN; varying vec3 vPV; varying vec3 vLoc;
void main() {
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  vLoc = (uMano * vec4(transformed, 1.0)).xyz;
  vN = normalize(normalMatrix * objectNormal);
  vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
  vPV = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`.replace("#include <common>",`#include <common>
uniform mat4 uMano;`),$E=`
uniform float uT, uInt, uAparece, uDestello, uVida, uParpadeo, uHueco, uFresP, uFres, uBase, uEsc, uEscV, uResp, uGan;
uniform vec2 uDedo; uniform vec3 uAzul, uClaro;
varying vec3 vN; varying vec3 vPV; varying vec3 vLoc;
void main() {
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(-vPV))), uFresP);
  float esc = uEsc * smoothstep(0.9, 1.0, 0.5 + 0.5 * sin(vLoc.y * 260.0 + uT * uEscV));   // líneas de escáner que bajan
  float resp = 1.0 - uResp * (0.5 + 0.5 * sin(uT * 2.0944));                            // respira: un ciclo cada 3 s
  float frente = uAparece * 0.30 - 0.07;                                              // se dibuja de la muñeca a las puntas
  float dib = smoothstep(frente, frente - 0.015, vLoc.y);
  float borde = smoothstep(0.012, 0.0, abs(vLoc.y - frente)) * (1.0 - step(0.999, uAparece));
  float k = (0.45 + 0.55 * uInt + uDestello) * mix(1.0, 0.25 + 0.75 * step(0.5, fract(uT * 14.0)), uParpadeo);
  float a = (uBase + uFres * f + 0.22 * esc + borde) * k * dib * uVida * uGan * resp;
  a *= smoothstep(uHueco * 0.6, uHueco, distance(gl_FragCoord.xy, uDedo));         // nunca tapa el dedo
  vec3 c = mix(uAzul, uClaro, clamp(f * 0.6 + uDestello + borde, 0.0, 1.0)) * (0.7 + 0.8 * uInt);
  gl_FragColor = vec4(min(c, vec3(1.0)), clamp(a, 0.0, 1.0));                         // aditiva: el alfa también suma (lienzo transparente)
}`;function Vp({escena:i,renderer:e,cargador:t,url:n,particulas:r=120,escala:a=1,lado:s="der"}={}){let l={uT:{value:0},uInt:{value:.5},uAparece:{value:0},uDestello:{value:0},uVida:{value:1},uParpadeo:{value:0},uHueco:{value:0},uFresP:{value:2},uFres:{value:.9},uBase:{value:.03},uEsc:{value:1},uEscV:{value:1.5},uResp:{value:0},uGan:{value:1},uDedo:{value:new ae(-1e4,-1e4)},uMano:{value:new Ue},uAzul:{value:new Ne("#3fb6ff")},uClaro:{value:new Ne("#d6f3ff")}},o=new on({uniforms:l,vertexShader:JE,fragmentShader:$E,transparent:!0,depthWrite:!1,blending:En,side:Ai}),c=new pn;c.name="mano_holograma",c.visible=!1,c.scale.set(s==="izq"?-a:a,a,a);let u={lista:!1,visible:!1,encendida:KE(),poseActual:null,cargar:G,mostrar:q,pose:K,colocar:ue,intensidad:xe,destello:Te,parpadeo:Le,dedo:Q,soltar:F,demo:W,cortarDemo:ee,paso:ne,encender:I,agarre:j,orientar:pe,raiz:c,enDemo:()=>!!v,estilo:YE(),ponerEstilo:A,puntoAgarre:()=>u.lista?j().clone().multiply(c.scale).applyQuaternion(c.quaternion).add(c.position):null,estado:()=>({lista:u.lista,visible:u.visible,encendida:u.encendida,pose:u.poseActual,peso:+(O[u.poseActual]||0).toFixed(2),fase:_,demo:!!v,int:+l.uInt.value.toFixed(2),meta:m,destello:+l.uDestello.value.toFixed(2),destellos:fe,parpadeo:l.uParpadeo.value,chispas:E.visible,dedo:l.uDedo.value.toArray(),hueco:l.uHueco.value,pos:c.position.toArray(),estilo:u.estilo,lado:s,uVida:+l.uVida.value.toFixed(2),chispasN:y,largo:u.lista?+N().toFixed(3):0})},h=null,f=null,p=null,d=null,_="oculta",g=0,m=.5,b=0,v=null,x=-1,M=!0,y=0,S=new w,C=new _t,N=()=>{c.updateMatrixWorld(!0);let J=new Ue().copy(c.matrixWorld).invert().multiply(h.matrixWorld),he=h.geometry.attributes.position,Y=new w,ye=0;for(let _e=0;_e<he.count;_e++)ye=Math.max(ye,Y.fromBufferAttribute(he,_e).applyMatrix4(J).y);return ye*Math.abs(c.scale.y)};function A(J){let he=ys[J]||ys.holograma;u.estilo=ys[J]?J:"holograma";try{localStorage.setItem(l_,u.estilo)}catch{}l.uAzul.value.set(he.azul),l.uClaro.value.set(he.claro);for(let[Y,ye]of[["uFresP","fresP"],["uFres","fres"],["uBase","base"],["uEsc","esc"],["uEscV","escV"],["uResp","resp"],["uGan","gan"]])l[Y].value=he[ye];o.blending=he.aditiva?En:Qr,o.needsUpdate=!0,T.color.set(he.aditiva?"#7fd4ff":"#eef6ff")}let z={},D={},O={};function G(){return p||(p=new Promise(J=>t.load(n,he=>{if(he.scene.traverse(Y=>{Y.isMesh&&(h=Y),Y.name==="mano"&&(f=Y)}),!h){J(!1);return}for(let[Y,ye]of Object.entries(f?.userData||{}))Y.startsWith("cv_")&&(z[Y.slice(3)]=new w(...ye));h.material=o,h.frustumCulled=!1,h.renderOrder=20;for(let Y of Object.keys(h.morphTargetDictionary||{}))D[Y]=0,O[Y]=0;if(c.add(he.scene),i.add(c),i.add(E),u.lista=!0,d){let Y=d;d=null,q(Y.pose,Y.peso)}J(!0)},void 0,()=>J(!1))),p)}function K(J,he=1){u.poseActual=J;for(let Y of Object.keys(O))O[Y]=Y===J?he:0}function q(J,he=1){if(u.encendida){if(!u.lista){d={pose:J,peso:he},G();return}if(K(J,he),_==="oculta"||_==="deshace"){for(let Y of Object.keys(O))D[Y]=O[Y];_="aparece",g=0,l.uAparece.value=0,l.uVida.value=1,l.uDestello.value=0,x=-1,M=!0}c.visible=!0,u.visible=!0}}let U=new w;function j(J=u.poseActual){return z[J]||U.set(0,.1,-.05)}function ue(J,he){u.lista&&(he?C.copy(he):C.copy(c.quaternion),S.copy(J).sub(j().clone().multiply(c.scale).applyQuaternion(C)),(M||v)&&(c.quaternion.copy(C),c.position.copy(S),M=!1))}let de=new _t,be=new Ue,$=new w,le=new w,oe=new w;function pe(J,he=0){J.updateMatrixWorld(),be.extractRotation(J.matrixWorld),be.extractBasis($,le,oe);let Y=.6+he,ye=le.clone().multiplyScalar(Math.cos(Y)).addScaledVector($,-Math.sin(Y)),_e=ye.clone().cross(oe);return de.setFromRotationMatrix(be.makeBasis(_e,ye,oe))}function xe(J){m=Math.min(1,Math.max(0,J))}let fe=0;function Te(){x=0,fe++}function Le(J=450){b=J/1e3}function Q(J,he){if(J==null){l.uDedo.value.set(-1e4,-1e4);return}let Y=e.domElement.getBoundingClientRect(),ye=e.domElement.width/(Y.width||1);l.uDedo.value.set((J-Y.left)*ye,(Y.bottom-he)*ye),l.uHueco.value=36*ye}let H=r,Z=new Float32Array(H*3),L=new Float32Array(H*3),X=new pt;X.setAttribute("position",new Ft(Z,3));let T=new Si({color:"#7fd4ff",size:3,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:En}),E=new Zi(X,T);E.visible=!1,E.frustumCulled=!1,E.renderOrder=21;let P=0,B=.9;function F(){if(v&&(v=null),!u.visible||_==="deshace")return;_="deshace",g=0;let J=ys[u.estilo];if(y=J.chispas===1?H:Math.min(H,J.chispas),!y)return;h.updateMatrixWorld(!0);let he=h.geometry.attributes.position,Y=new w;for(let ye=0;ye<H;ye++){if(ye>=y){Z.set([0,-1e3,0],ye*3),L.set([0,0,0],ye*3);continue}h.getVertexPosition(Math.floor(Math.random()*he.count),Y).applyMatrix4(h.matrixWorld),Z.set([Y.x,Y.y,Y.z],ye*3);let _e=J.chispasV;L.set([(Math.random()-.5)*.03*_e,(.04+Math.random()*.06)*_e,(Math.random()-.5)*.03*_e],ye*3)}X.attributes.position.needsUpdate=!0,P=B=J.chispasVida,E.visible=!0,T.opacity=1}function W({pose:J,ms:he=1800,cuadro:Y}){u.encendida&&(v={t:0,ms:he,cuadro:Y},q(J))}function ee(){v&&(v=null,F())}function I(J){u.encendida=!!J;try{localStorage.setItem(o_,J?"1":"0")}catch{}J||(v=null,_="oculta",c.visible=!1,u.visible=!1,E.visible=!1,P=0)}function ne(J){let he=!1;if(P>0){P-=J;for(let ve=0;ve<H*3;ve+=3)Z[ve]+=L[ve]*J,Z[ve+1]+=L[ve+1]*J,Z[ve+2]+=L[ve+2]*J,L[ve+1]+=.02*J;X.attributes.position.needsUpdate=!0,T.opacity=Math.max(0,P/B),P<=0&&(E.visible=!1),he=!0}if(!u.visible)return he;if(g+=J,l.uT.value+=J,v){v.t+=J*1e3;let ve=Math.min(1,v.t/v.ms);try{v.cuadro(ve)}catch(We){console.warn("manos:",We)}ve>=1&&(v=null,F())}let Y=ys[u.estilo],ye=Y.desvanece;_==="aparece"&&(Y.dibuja?l.uAparece.value=Math.min(1,g/.25):(l.uAparece.value=1,l.uVida.value=Math.min(1,g/ye)),g>=(Y.dibuja?.25:ye)&&(_="activa",l.uVida.value=1)),_==="deshace"&&(l.uVida.value=Math.max(0,1-g/ye),g>=ye&&(_="oculta",c.visible=!1,u.visible=!1));let _e=1-Math.exp(-J*25);if(c.position.lerp(S,_e),c.quaternion.slerp(C,_e),l.uInt.value+=(m-l.uInt.value)*Math.min(1,J*8),x>=0&&(x+=J,l.uDestello.value=x<.9?.35*Math.sin(Math.PI*x/.9):0,x>=.9&&(x=-1)),b=Math.max(0,b-J),l.uParpadeo.value=b>0?1:0,h){let ve=h.morphTargetInfluences,We=h.morphTargetDictionary;for(let ze of Object.keys(O))D[ze]+=(O[ze]-D[ze])*Math.min(1,J*12),ve[We[ze]]=D[ze];c.updateMatrixWorld(!0),l.uMano.value.copy(c.matrixWorld).invert().multiply(h.matrixWorld)}return!0}return A(u.estilo),u}Zc("mechero",{sonda:{respaldo:"interruptor"},manguera:{respaldo:"vidrio"}});W0("mechero");var ge=i=>document.getElementById(i),Jp=(i,e,t)=>Math.min(t,Math.max(e,i)),or=i=>i*i*(3-2*i),Wp=new URLSearchParams(location.search).get("captura"),ZE=fetch("mechero.glb").then(i=>{if(!i.ok)throw new Error("modelo mechero");return i.arrayBuffer()}),QE=A0("mechero.json"),w_=5200,eT=1500,tT=60,nT=180,iT=12,rT=["listo_cabello","listo_bata","listo_lentes","listo_mesa"],c_=new bt,su=new w;function aT(i){for(let e=i;e;e=e.parent)if(e.name==="mechero_base")return .0011;return c_.setFromObject(i),c_.getSize(su),Math.max(su.x,su.y,su.z)<.02?6e-4:8e-4}var A_={listo_cabello:!1,listo_bata:!1,listo_lentes:!1,listo_mesa:!1,manguera_revisada:!1,manguera_agrietada:!1,sonda_mm:170,sonda_c:23,en_punto_caliente:!1,alambre_rojo:!1,en_el_cono:!1,hollin:!1,sin_proteccion:!1,solo:!1,toco_caliente:!1},se={...ua,...A_,conocer:!1},$p=()=>se.llave/90,sT=()=>se.collarin/90,Zp=()=>.35+.65*$p(),Qp=()=>27*Zp();function ef(){return{...se,gas:$p(),aire:sT(),altura_flama:Zp(),punta_del_cono:Qp(),persona_lista:se.listo_cabello&&se.listo_bata&&se.listo_lentes,mesa_lista:se.listo_mesa,cerillo_afuera:me.fase==="afuera"}}var u_={};function pu(i){se[i]=!0,clearTimeout(u_[i]),u_[i]=setTimeout(()=>{se[i]=!1,wt()},eT),wt()}var Dr=J0({alCambiar:(i,e)=>{St.setPixelRatio(e.dpr()),i.contornoMin>0&&An.children.length&&Up(An,i.contornoMin),uu(),wt()}}),St=new Gc({antialias:Dr.p.antialias,alpha:!0,preserveDrawingBuffer:Wp==="portada"});St.setPixelRatio(Dr.dpr());St.setClearColor(0,0);var An=new no,Qe=new Bt(30,1,.005,10),oT=new w(-.5,.78,.55).normalize(),kt,cr=null,Es=null,bn=null,Or="completa",pa=!1,On=!0,wt=()=>{On=!0};function R_(i){let e=mn.degToRad(Qe.fov),t=2*Math.atan(Math.tan(e/2)*Qe.aspect);return i/Math.sin(Math.min(e,t)/2)*(Qe.aspect<1?.72:1.04)}var lT=[.42,.42,1],qp=["#preparar > summary","#alternativos > summary"];function C_(){let i={dir:lT,evitar:qp,margen:.85},e=cr?.verTodo(i),t=cr?.marco?.();if(!e||!t||!(t.b>t.a))return e;let n=St.domElement.getBoundingClientRect(),r=t.a,a=t.b;for(let h of qp)for(let f of document.querySelectorAll(h)){if(f.closest("[hidden]"))continue;let p=f.getBoundingClientRect();!p.height||p.bottom<=n.top||p.top>=n.bottom||((p.top+p.bottom)/2<n.top+n.height/2?r=Math.max(r,p.bottom-n.top+6):a=Math.min(a,p.top-n.top-6))}let s=(t.a+t.b-r-a)/2;if(Math.abs(s)<1)return e;let l=Qe.clone();l.position.copy(e.p),l.lookAt(e.t),l.updateMatrixWorld();let o=new w().setFromMatrixColumn(l.matrixWorld,1),c=(e.t.clone().addScaledVector(o,.01).project(l).y-e.t.clone().project(l).y)/2*n.height/.01,u=c>0?-s/c:0;return{p:e.p.clone().addScaledVector(o,u),t:e.t.clone().addScaledVector(o,u),d:e.d}}var cT=i=>!!i&&(Math.abs(i.p.distanceTo(i.t)/Qe.position.distanceTo(kt.target)-1)>.04||i.t.distanceTo(kt.target)>.02),lu=0;function cu(i){if(i==="completa"){let t=C_();if(t)return t}let e=(t,n,r,a)=>{let s=new w(...t);return{p:s.clone().addScaledVector(new w(...n).normalize(),R_(Qe.aspect<1&&a||r)),t:s}};return i==="flama"?e([0,.165,0],[.5,.18,1],.075):i==="collarin"?e([0,.06,0],[.55,.3,1],.06):i==="llave"?e([.17,.03,-.19],[.3,.7,1],.08):i==="manguera"?e([.1,.03,-.11],[.2,1,.8],.15):i==="raspar"?e([.07,.085,.085],[.25,.35,1],.075,.08):i==="cerillo"?e([.03,.075,.05],[.3,.4,1],.1,.105):e([.035,.15,-.06],[.42,.42,1],.17,.165)}function P_(i){Qe.position.copy(i.p),kt&&(kt.target.copy(i.t),kt.update()),Qe.lookAt(i.t)}function rl(i,e){if(cr?.limites(),kt&&(kt.maxDistance=Math.max(kt.maxDistance,i.p.distanceTo(i.t)*1.05)),e&&kt&&Qe.position.distanceTo(i.p)<1e-4&&kt.target.distanceTo(i.t)<1e-4){bn=null;return}if(!e){P_(i),bn=null;return}bn={t0:performance.now(),dur:e,p0:Qe.position.clone(),p1:i.p,q0:kt.target.clone(),q1:i.t}}function Wn(i,e=!1){uu(),pa=!1,Or=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),rl(cu(i),e?0:850)}function uu(){let i=ge("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;St.setSize(e,t,!1),St.domElement.style.width=`${e}px`,St.domElement.style.height=`${t}px`,Qe.aspect=e/t,Qe.updateProjectionMatrix(),wt()}var Ze={},Ts=[],Nr={},h_=[-.065,.03],L_=.118,d_=.345,Qo=null,Ir=[],tf=null,Ke=null,sr=null,el=null,Lr=null,jt=null,Xp=null,p_=null;function uT(i){return i?i==="sonda"?"sonda":i.startsWith("mechero_caja_cerillos")||i.startsWith("mechero_cerillo")?"cerillo":i.startsWith("mechero_llave")?"gas":i.startsWith("mechero_collarin")?"aire":i.startsWith("mechero_manguera")||i.startsWith("mechero_entrada_gas")?"manguera":i.startsWith("mechero_flama")?null:i.startsWith("mechero")?"mechero":null:null}var f_={manguera:["mechero_manguera"],aire:["mechero_collarin"],cerillo:["mechero_caja_cerillos","mechero_cerillo"],gas:["mechero_llave_palanca"],sonda:["sonda"]};function I_(i){for(;i;){if(i.name&&(Ze[i.name]||i.name==="sonda"))return i.name;i=i.parent}return null}function D_(i){for(;i;){if(Ir.some(e=>e.nodo===i.name))return i.name;i=i.parent}return null}var hT=i=>i.material?.userData?.tipo;function dT(i){An.add(i),i.traverse(d=>{/^mechero/.test(d.name)&&(Ze[d.name]=d)});for(let d of["mechero_caja_cerillos","mechero_cerillo"])Ze[d].position.x+=h_[0],Ze[d].position.z+=h_[1];for(let d of Object.keys(f_))Nr[d]={material:Kc(),mallas:[]};sr=new pn,sr.name="sonda",Xp=wr({name:"nicromo",userData:{cv_tipo:"metal",cv_hex:"8E9196"}}),el=new ft(new $n(7e-4,7e-4,.07,8),Xp),el.rotation.z=Math.PI/2,el.position.x=.012;let e=wr({name:"pinza_madera",userData:{cv_tipo:"toon",cv_hex:"C89B62"}}),t=new ft(new Pn(.085,.006,.011),e);t.position.x=.088;let n=new ft(new $n(.0035,.0035,.012,10),wr({name:"resorte",userData:{cv_tipo:"metal",cv_hex:"B9BCC2"}}));n.position.x=.07,n.rotation.x=Math.PI/2,Lr=new ft(new $n(.0016,.0016,.03,8,1,!0),new qt({color:"#ff5a1f",transparent:!0,opacity:0,blending:En,depthWrite:!1})),Lr.rotation.z=Math.PI/2,Lr.raycast=()=>{};let r=new ft(new Pn(.15,.016,.022),new qt({visible:!1}));r.position.x=.05,r.userData.nombre="sonda";let a=wr({name:"soporte_alambre",userData:{cv_tipo:"toon",cv_hex:"8D949E"}}),s=new ft(new Pn(.013,.015,.022),a);s.position.set(L_,0,.006),sr.rotation.y=Math.PI,sr.add(el,t,n,Lr,r,s),An.add(sr),Qo=new pn,Qo.name="sonda_soporte";let l=new ft(new Pn(.075,.007,.055),a);l.position.set(0,.0035,.008);let o=new ft(new $n(.003,.003,d_,12),a);o.position.y=d_/2;for(let d of[l,o])d.userData.nombre="sonda";Qo.add(l,o),An.add(Qo);let c=new ft(new Pn(.62,.002,.6),wr({name:"mesa_m",userData:{cv_tipo:"toon",cv_hex:"C9CFD8"}}));c.position.set(.06,-.0011,-.06),An.add(c);let u=[];An.traverse(d=>{d.isMesh&&d!==c&&d.material.visible!==!1&&u.push(d)});for(let d of u){if(d===Lr)continue;let _=d.material,g=I_(d);_.isShaderMaterial||(d.material=wr(_));let m=hT(d);if(m==="flama"){d.raycast=()=>{};continue}Ts.push(d),g&&(m==="toon"||m==="metal"||m==="coral")&&Go(d,d.parent===sr?6e-4:aT(d));for(let[b,v]of Object.entries(f_)){if(!v.some(M=>{let y=d;for(;y;){if(y.name===M)return!0;y=y.parent}return!1}))continue;let x=Go(d,.0017,Nr[b].material);x.visible=!1,x.renderOrder=2,x.userData.nodo=v.find(M=>{let y=d;for(;y;){if(y.name===M)return!0;y=y.parent}return!1}),Nr[b].mallas.push(x)}}Ts.push(r);let h=new ft(new Pn(.085,.05,.075),new qt({visible:!1}));h.position.set(0,.02,0),h.userData.nombre="mechero_caja_cerillos";let f=new ft(new $a(.024,10,8),new qt({visible:!1}));f.userData.nombre="mechero_cerillo",Ze.mechero_caja_cerillos.add(h),Ze.mechero_cerillo.add(f),Ts.push(h,f);for(let d of["mechero_flama_azul","mechero_flama_cono","mechero_flama_amarilla"])Ze[d].visible=!1;jt=Ze.mechero_manguera_grieta,jt.visible=!1,jt.traverse(d=>{d.raycast=()=>{}}),Rs=Ze.mechero_manguera.position.clone(),Ke=e_({partes:Ze,escena:An,camara:Qe,lienzo:St.domElement,contenedor:ge("escena"),aviso:Vt,cambio:wt,activo:()=>!se.conocer&&!Zt.activo});let p=Ze.mechero_caja_cerillos;p.updateMatrixWorld(!0),me.casa=p.position.clone(),me.cab0=p.worldToLocal(Ke.cabezaMundo()),me.q0=p.getWorldQuaternion(new _t).invert().multiply(Ze.mechero_cerillo.getWorldQuaternion(new _t))}var ha=0,ou=0,Ss=0;function m_(i){let e=se.tipo_de_flama,t=Qp(),n=62*Zp(),r=23;if(i<0)return r;if(e==="azul"||e==="sopla"){let a=e==="sopla"?.55:1;return i<t-2?r+a*(300+60*(i/Math.max(1,t))-r):i<=t+10?r+a*(1300-r):i<=n+25?r+a*(1300-r)*(1-(i-t-10)/(n+25-t-10))**1.4:r}return e==="luminosa"&&i<150*(.45+.55*$p())?520:r}function pT(i){let e=m_(se.sonda_mm)*(se.hollin?.75:1),t=se.sonda_c;se.sonda_c+=(e-se.sonda_c)*(1-Math.exp(-i/(e>se.sonda_c?1.1:2.2)));let n=se.tipo_de_flama==="azul",r=Qp();se.en_punto_caliente=n&&se.sonda_mm>=r-2&&se.sonda_mm<=r+10;let a=se.sonda_c>900;return a!==se.alambre_rojo&&(se.alambre_rojo=a,wt()),ha=n&&se.sonda_mm<r-2?ha+i:0,ha>2&&(ha=-1e9,pu("en_el_cono")),(!n||se.sonda_mm>=r-2)&&(ha=Math.max(ha,0)),ou=se.tipo_de_flama==="luminosa"&&m_(se.sonda_mm)>100?ou+i:0,ou>2&&!se.hollin&&(se.hollin=!0,wt()),Math.abs(se.sonda_c-t)>.5}function fu(i,e=!1){let t=Jp(Math.round(i),0,nT);t!==se.sonda_mm&&(se.sonda_mm=t,e&&Nn("mechero/sonda"),Jt())}function fT(){let i=Ke.puntoBoca();sr.position.set(i.x,i.y+se.sonda_mm/1e3,i.z),Qo.position.set(i.x-L_,0,i.z-.0155);let e=Jp((se.sonda_c-450)/700,0,1);Lr.material.opacity=.9*e,Lr.material.color.set(se.sonda_c>1100?"#ffb347":"#ff4a1c"),Lr.scale.set(1,.6+.6*e,1),el.material=se.hollin?p_||(p_=wr({name:"hollin",userData:{cv_tipo:"toon",cv_hex:"2A2A2A"}})):Xp}function hu(i=!1){if(!se.manguera_revisada){se.manguera_revisada=!0,Fi?.anotar("manguera",{agrietada:se.manguera_agrietada}),i||(lu=performance.now()+1500,rl(cu("manguera"),700),setTimeout(()=>{Or==="completa"&&Wn("completa")},1700)),jt.visible=se.manguera_agrietada,Vt(se.manguera_agrietada?"¡Está agrietada! Por ahí se saldría el gas. Jálala para sacarla y mete una buena.":"Revisada de punta a punta: sin grietas, sin dobleces y bien metida en las dos puntas.",4500),Nn("mechero/manguera",.6),It(8),wt();return}if(se.manguera_agrietada){if(se.llave>0){Vt("Primero cierra la llave del gas: no se cambia una manguera con gas.");return}se.manguera_agrietada=!1,jt.visible=!1,ws=null,Ze.mechero_manguera.position.copy(Rs),Nn("mechero/manguera"),It(12),Vt("Manguera nueva, metida hasta el tope en las dos puntas.",3500),wt();return}Vt("La manguera está bien: sin grietas y bien metida.",2500)}function g_(){return rf().map(st)}var nf=(i,e)=>{let t=i.length-1,n=Math.min(t-1,Math.floor(e*t)),r=e*t-n;return i[n].clone().lerp(i[n+1],r)};function rf(){let i=Ze.mechero_manguera,e=new w,t=[];i.updateWorldMatrix(!0,!0),(function o(c){if(c===jt)return;let u=c.geometry?.attributes?.position;if(u)for(let h=0;h<u.count;h+=3)t.push(e.fromBufferAttribute(u,h).applyMatrix4(c.matrixWorld).clone());c.children.forEach(o)})(i);let n=new bt().setFromPoints(t),r=n.getSize(new w),a=r.x>=r.z?"x":"z",s=9,l=Array.from({length:s},()=>[new w,0]);for(let o of t){let c=l[Math.min(s-1,Math.floor((o[a]-n.min[a])/(r[a]||1)*s))];c[0].add(o),c[1]++}return l.filter(o=>o[1]).map(o=>o[0].divideScalar(o[1]))}var ct={mallas:null,punto:new w,fuerza:0,meta:0,k:.5};function mT(i){if(!ct.mallas){if(!ct.meta)return!1;ct.mallas=[];let u=new Set;(function h(f){if(f===jt)return;let p=f.geometry?.attributes?.position;if(f.isMesh&&p&&!u.has(f.geometry)){if(u.add(f.geometry),!(p.array instanceof Float32Array)||p.isInterleavedBufferAttribute){let _=new Float32Array(p.count*3);for(let g=0;g<p.count;g++)_.set([p.getX(g),p.getY(g),p.getZ(g)],g*3);f.geometry.setAttribute("position",p=new Ft(_,3))}let d=new Float32Array(p.count*3);for(let _=0;_<p.count;_++)d.set([p.getX(_),p.getY(_),p.getZ(_)],_*3);ct.mallas.push({m:f,a:p,orig:d})}f.children.forEach(h)})(Ze.mechero_manguera),ct.grieta0=jt.position.clone()}let e=ct.fuerza;if(ct.fuerza+=(ct.meta-ct.fuerza)*Math.min(1,i*(ct.meta?14:9)),!ct.meta&&ct.fuerza<.01&&(ct.fuerza=0),e===0&&ct.fuerza===0)return!1;let t=.0025*ct.fuerza*Math.min(1,ct.k/.15,(1-ct.k)/.15),n=.018*.018,r=new w,a=new w,s=(u,h,f,p,d,_,g)=>{let m=((h-d.x)**2+(f-d.y)**2+(p-d.z)**2)/(g*g),b=Math.exp(-m/n)*t;return[h+_.x*b,f+_.y*b,p+_.z*b]};for(let{m:u,a:h,orig:f}of ct.mallas){u.updateWorldMatrix(!0,!1);let p=u.worldToLocal(r.copy(ct.punto)),d=u.worldToLocal(a.set(ct.punto.x,ct.punto.y-1,ct.punto.z)).sub(p),_=d.length();for(let g=0;g<h.count;g++){let[m,b,v]=s(u,f[g*3],f[g*3+1],f[g*3+2],p,d,_);h.setXYZ(g,m,b,v)}h.needsUpdate=!0}let l=jt.parent;l.updateWorldMatrix(!0,!1);let o=l.worldToLocal(r.copy(ct.punto)),c=l.worldToLocal(a.set(ct.punto.x,ct.punto.y-1,ct.punto.z)).sub(o);return jt.position.fromArray(s(l,ct.grieta0.x,ct.grieta0.y,ct.grieta0.z,o,c,c.length())),!0}function du(i,e,t){let n={k:0,d:1/0},r=i.length-1;for(let a=0;a<r;a++){let s=i[a],l=i[a+1],o=l.x-s.x,c=l.y-s.y,u=Math.min(1,Math.max(0,((e-s.x)*o+(t-s.y)*c)/(o*o+c*c||1))),h=Math.hypot(s.x+o*u-e,s.y+c*u-t);h<n.d&&(n={k:(a+u)/r,d:h})}return n}var ws=null,Rs=null,N_=new w(0,0,.06);function gT(i,e){if(se.manguera_revisada&&se.manguera_agrietada)return se.llave>0?(Vt("Primero cierra la llave del gas: no se cambia una manguera con gas."),!1):(i.jala=!0,i.p0=Rs.clone().add(ws?N_:new w),!0);i.eje3=rf(),i.eje=i.eje3.map(st);let t=du(i.eje,e.clientX,e.clientY),n=st(jt.getWorldPosition(new w));return Object.assign(i,{k0:t.k,k1:t.k,kg:du(i.eje,n.x,n.y).k,lx:e.clientX,ly:e.clientY}),!0}function _T(i,e){if(i.jala){let n=Ze.mechero_manguera;if(sl(e),Fr.set(new w(0,1,0),-n.getWorldPosition(new w).y),!Ps.ray.intersectPlane(Fr,da))return;let r=n.parent.worldToLocal(da.clone());i.ancla?n.position.copy(i.p0).add(r.sub(i.ancla)):i.ancla=r;return}let t=du(i.eje,e.clientX,e.clientY);t.d>45||(i.k0=Math.min(i.k0,t.k),i.k1=Math.max(i.k1,t.k),i.kAhora=t.k,ct.punto.copy(nf(i.eje3,t.k)),ct.k=t.k,ct.meta=1,Ko("mechero/manguera",Math.hypot(e.clientX-i.lx,e.clientY-i.ly),300),i.lx=e.clientX,i.ly=e.clientY,se.manguera_agrietada&&!jt.visible&&i.kg>=i.k0-.06&&i.kg<=i.k1+.06&&(jt.visible=!0,i.encontro=!0,It(20),Ye.parpadeo(),Ye.destello(),Vt(se.llave>0?"¡Aquí está agrietada y sisea: se escapa el gas!":"¡Aquí está agrietada! Por ahí se saldría el gas.",3e3),se.llave>0&&Nn("mechero/gas",.6)))}function bT(i,e){if(!i.movio){Vt(i.jala?ws?"Arrastra la manguera nueva hasta las boquillas.":"Jala la manguera agrietada para sacarla de las boquillas.":"Recorre la manguera con el dedo, de la llave al mechero: así se buscan las grietas.",3200);return}if(i.jala){let t=Ze.mechero_manguera;if(!ws){if(Math.hypot(e.clientX-i.x0,e.clientY-i.y0)<50){t.position.copy(i.p0),Vt("Jálala más: tiene que salir de las dos boquillas.",2600);return}ws="fuera",jt.visible=!1,t.position.copy(i.p0).add(N_),Nn("mechero/manguera",.5),It(10),Vt("Afuera. Ahora mete la nueva: arrástrala hasta las boquillas, hasta el tope.",3500);return}let n=st(t.parent.localToWorld(Rs.clone())),r=st(t.parent.localToWorld(t.position.clone()));if(t.position.copy(i.p0),Math.hypot(r.x-n.x,r.y-n.y)>30){Vt("Llévala hasta las boquillas y métela hasta el tope.",2600);return}hu(!0);return}if(i.k1-i.k0>=.8){hu(!0),Ye.destello();return}i.encontro||Vt(i.k1-i.k0>.05?"Recórrela completa, de la llave hasta el mechero: una grieta puede estar en cualquier parte.":"Recorre la manguera con el dedo, de una punta a la otra.",3e3)}var Yp=0;function Vt(i,e=w_){ge("aviso-texto").textContent=i,ge("aviso").hidden=!1,clearTimeout(Yp),Yp=setTimeout(af,e),wt()}function af(){ge("aviso").hidden=!0,wt()}var vT={sin_proteccion:"¡Cuidado! Sin prepararte, un mechón suelto o un papel de la mesa se chamusca con la flama. El cerillo se apagó: completa «Prepárate» antes de encender.",solo:"Un mechero encendido nunca se deja solo: si no lo estás usando, apágalo (cierra la llave).",dentro_del_cono:"El alambre casi no se calienta: está dentro del cono azul, donde hay gas sin quemar. Súbelo justo arriba de la punta del cono.",calentar_con_amarilla:"Con la flama amarilla el alambre se tizna de hollín y calienta poco. Abre el collarín hasta la flama azul."},xT=new Set(["gas_antes","fuga","cerillo_consumido","calada","sopla","tocar_caliente"]);function yT(i){xT.has(i.id)||Vt(vT[i.id]||i.consecuencia,7e3),i.id==="sin_proteccion"&&(ge("escena").classList.add("chamusca"),setTimeout(()=>ge("escena").classList.remove("chamusca"),900)),i.id==="solo"&&(pa=!1,lu=performance.now()+6e3,rl({p:Qe.position.clone().multiplyScalar(1.5),t:kt.target.clone()},1200)),ca.tope(.35),It(25)}var un=null,$t=null,Vn=null,fa=null,Fi=null,sf=null,Ht=null,nl=0,O_=0,MT={manguera:"manguera",aire:"collarin",sacar:"raspar",cerillo:"raspar",boca:"completa",gas:"completa",azul:"completa",caliente:"flama",apagar:"completa",enfriar:"completa",cerrar:"collarin"},__="";function ST(){let i=Ht?String($t.G.paso):"";if(i===__)return;__=i;let e=Ht&&MT[Ht.id];e&&!Zt.activo&&(e!==Or||pa)&&Wn(e)}var ET=()=>!se.encendido&&se.cerillo!=="encendido_en_la_boca"?"cerillo":"gas";function F_(i){let e=Nr[i.control]?.mallas;if(!e||i.control!=="cerillo")return e||null;let t=i.id==="sacar"||i.id==="cerillo"||se.cerillo!=="guardado"?"mechero_cerillo":"mechero_caja_cerillos",n=e.filter(r=>r.userData.nodo===t);return n.length?n:e}function TT(){return{...ua,...A_,conocer:se.conocer}}function mu(i){let{nota:e,...t}=i||{};Object.assign(se,TT(),t),clearTimeout(Yp),ge("aviso").hidden=!0,ha=ou=Ss=0,jt&&(jt.visible=!1,ws=null,Ze.mechero_manguera.position.copy(Rs)),me.fase=null,me.s=0,me.k=0,me.puesto=!1,me.casa&&Ze.mechero_caja_cerillos.position.copy(me.casa),Ke?.reiniciar(se),U_(),sf?.reiniciar(),B_()}function U_(){if(Ke)for(let i of Object.keys(ua))se[i]=Ke.Q[i]}function wT(){let i=un.errores.filter(t=>t.f&&t.cuenta&&t.en_esta_pagina!==!1).map(t=>t.id);Fi=U0("mechero-sesion-v1",i),sf=z0(un.errores.filter(t=>t.en_esta_pagina!==!1),{sesion:Fi,alEntrar:yT}),$t=F0({pasos:un.guiame,sesion:Fi,arranque:un.arranqueGuia,aplicar:()=>{},listo:"Encendiste como en el laboratorio: preparado, manguera revisada, cerillo primero y luego el gas, flama azul, el punto más caliente, apagado con la llave y el tubo frío.",alListo:()=>{nl||(O_++,nl=setTimeout(()=>{nl=0,$t.G.paso>=un.guiame.length&&il(!1)},w_))}}),$t.llenarLista(),Vn=N0({partes:Ze,parteDe:D_,parteEn:lf,camara:Qe,lienzo:St.domElement,escena:ge("escena"),zonaLibre:AT,titulo:()=>tf?.f[0]||"",activo:()=>!0,cambio:wt,grosor:9e-4});let e=un.retos.map(t=>H0(t,{empezar:()=>{$t.G.activa&&il(!1)},alEmpezar:n=>{Vt(`¡Reto! ${n.datos.texto}`),Wn("completa"),wt()},bien:()=>"¡Logrado! Así se usa un mechero.",fueraDeTiempo:"Se acabó el tiempo. Recuerda: prepárate, revisa la manguera, cerillo primero y luego el gas; flama azul con el collarín."}));fa=G0({preguntas:un.preguntas,retos:e,sesion:Fi,abrirResumen:Cs,vibrar:It,barajar:!0,aplicar:t=>mu(t),perfecto:"¡Perfecto! Ahora demuéstralo con el mechero.",repaso:"Repasa con «Conocer las partes» o sigue con el reto."})}function il(i=!0){clearTimeout(nl),nl=0,af(),$t.reiniciar(i),ge("pasos").hidden=!i,ge("b-guia").setAttribute("aria-pressed",String(i)),i?(mu(un.arranqueGuia),ge("ficha").hidden=!0,ge("pista").hidden=!0,Vn.quitar(),se.conocer&&al(!1),Wn("completa")):ge("pista").hidden=!1,wt()}function Cs(i=!0){if(ge("resumen").hidden=!i,!i)return;let e=Fi.datos(),t=B0(e,un.resumenErrores.filter(([r])=>un.errores.some(a=>a.id===r&&a.f&&a.en_esta_pagina!==!1)),un.preguntas.length),n=e.encendidos||[];t.push(["Encendidos: cerillo primero / total",n.length?`${n.filter(r=>r.cerillo_primero).length} / ${n.length}`:"—"]),t.push(["Segundos de gas sin quemar (total)",n.length?`${Math.round(n.reduce((r,a)=>r+a.gas_s,0))} s`:"—"]),k0(ge("resumen-lista"),t),ge("resumen-ok").focus()}function B_(){let i=0;document.querySelectorAll("#preparar [data-listo]").forEach(e=>{let t=!!se[e.dataset.listo];e.setAttribute("aria-pressed",String(t)),i+=t}),ge("preparar-n").textContent=`${i} de 4`,ge("preparar").classList.toggle("completo",i===4)}function of(i,e=Ir.find(t=>t.nodo===i)){e&&(tf=e,D0(e.f),ge("pista").hidden=!0,Vn.seleccionar(e.nodo),ge("etiqueta").textContent=e.f[0])}function al(i=!se.conocer){se.conocer=i,ge("b-conocer").setAttribute("aria-pressed",String(i)),ge("conocer-banda").hidden=!i,ge("pista").hidden=i||$t?.G.activa,i||(z_(!1),ge("ficha").hidden=!0,Vn?.quitar(),tf=null),wt()}var Zt={activo:!1,i:0};function gu(i){Zt.i=Jp(i,0,Ir.length-1);let e=Ir[Zt.i];of(e.nodo,e),ge("rec-num").textContent=`${Zt.i+1} de ${Ir.length}`,ge("rec-ant").disabled=Zt.i===0,ge("rec-sig").disabled=Zt.i===Ir.length-1;let t=Vn.caja(),n=t.getCenter(new w),r=Math.min(.16,Math.max(.02,t.getSize(new w).length()));pa=!1,rl({p:n.clone().addScaledVector(new w(.45,.4,1.1).normalize(),Math.max(R_(r*.55)*1.35,.12)),t:n},900)}function k_(){se.conocer||al(!0),Zt.activo=!0,ge("conocer-banda").hidden=!0,ge("recorrido").hidden=!1,ge("escena").classList.add("enfoque"),gu(0)}function z_(i=!0){Zt.activo&&(Zt.activo=!1,ge("recorrido").hidden=!0,ge("escena").classList.remove("enfoque"),ge("conocer-banda").hidden=!se.conocer,ge("ficha").hidden=!0,Vn.quitar(),i&&Wn("completa"))}function AT(){let i=St.domElement.getBoundingClientRect(),e=0;for(let r of[ge("vistas"),document.querySelector(".barra"),ge("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);for(let r of[...document.querySelectorAll("#preparar > summary, #alternativos > summary")].map(a=>a.getBoundingClientRect()))r.height&&r.top>i.top+i.height*.5&&(n=Math.min(n,r.top-i.top-8));return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var Ps=new Zn,b_=new ae;function sl(i){let e=St.domElement.getBoundingClientRect();b_.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Ps.setFromCamera(b_,Qe)}function lf(i){sl(i);let e=Ps.intersectObjects(Ts,!1)[0];return e?D_(e.object):null}function RT(){let i={};for(let e of Ts){let t=uT(e.userData.nombre||I_(e));t&&(i[t]||(i[t]=[])).push(e)}return{piezas:Object.entries(i).map(([e,t])=>({id:e,nodos:t})),tapan:i.mechero||[]}}function As(i){let e=s_({camara:Qe,lienzo:St.domElement,x:i.clientX,y:i.clientY,paso:Ht?.control,...RT()})?.id;return e?{control:e}:null}function st(i){let e=St.domElement.getBoundingClientRect(),t=i.clone().project(Qe);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}function G_(){let i=Ke.puntoBoca(),e=st(i),t=st(i.clone().add(new w(0,.1,0)));return Math.max(.2,Math.hypot(t.x-e.x,t.y-e.y)/100)}function Jt(){Ss=0,wt()}function cf(i=!1){let e=ef();if(!(e.persona_lista&&e.mesa_lista))return pu("sin_proteccion"),!1;let t=Ke.encenderCerillo({enMano:i});return t&&!Zt.activo&&Wn("cerillo"),t}var He=null,lr=i_({vMin:v_,largo:26,alRaspar:()=>{if(me.sobre<12){Vt("Fuera de la lija no prende: pasa la cabeza del cerillo rápido sobre el costado oscuro de la caja.",3500),Jt();return}cf(!0)?(Ye.destello(),me.fase=null):(me.fase=null,me.s=0),Jt()},alFallar:(i,e)=>{if(!(se.cerillo!=="guardado"||se.encendido)){if(me.fase==="afuera"&&me.sobre>=12&&e>=v_*IT){BT(),Ye.demo(X_.cerillo()),Vt("¡Casi! Salió una chispa: hazlo un poco más rápido.",3200);return}Vt(i==="lento"?"Muy despacio: así no prende. Raspa el cerillo de un jalón rápido sobre la lija.":"Raspa el cerillo: desliza su cabeza rápido sobre la lija, el costado oscuro de la caja.",3200)}}}),me={fase:null,s:0,k:0,sobre:0,cab:null,lado:1,puesto:!1,casa:null,cab0:null,q0:null},uf=.035,CT=.05,PT=new w(.035,CT,.015),LT=20,v_=.45,IT=.6,nn={x:.026,y0:.001,y1:.014,z:.0185},x_=new _t;function _u(){let i=Ze.mechero_caja_cerillos;return i.updateMatrixWorld(!0),Math.sign(i.worldToLocal(Qe.position.clone()).z)||1}function DT(i){let e=Ze.mechero_caja_cerillos;e.updateMatrixWorld(!0);let t=new w(0,0,me.lado).transformDirection(e.matrixWorld),n=e.localToWorld(new w(0,.0075,me.lado*nn.z));return sl(i),Fr.setFromNormalAndCoplanarPoint(t,n),Ps.ray.intersectPlane(Fr,da)?e.worldToLocal(da.clone()):null}function NT(i,e){if(i.cer=!0,me.fase==="afuera"){H_(e);return}me.fase="sacando",me.s=0;let t=Ze.mechero_caja_cerillos,n=st(t.localToWorld(me.cab0.clone())),r=st(t.localToWorld(me.cab0.clone().add(new w(.04,0,0)))),a=Math.hypot(r.x-n.x,r.y-n.y)||1;i.dir={x:(r.x-n.x)/a,y:(r.y-n.y)/a,ppm:a/.04}}function H_(i){me.fase="afuera",me.lado=_u(),me.sobre=0,me.enAntes=!1,lr.tomar(i),V_(i,!0)}function OT(i,e){if(me.fase==="sacando"){me.s=Math.min(.04,Math.max(0,((e.clientX-i.x0)*i.dir.x+(e.clientY-i.y0)*i.dir.y)/i.dir.ppm)),me.s>=uf&&(It(10),Nn("mechero/cerillo",.25),H_(e)),Jt();return}me.fase==="afuera"&&(V_(e),lr.mover(e),Jt())}function FT(){let i=me.lado,e=i*(nn.z+.001),t=st(jn(nn.x,.0075,e)),n=st(jn(-nn.x,.0075,e)),r=st(jn(0,nn.y1,e)),a=st(jn(0,.0075,e));return{a:t,b:n,media:Math.max(LT,Math.hypot(r.x-a.x,r.y-a.y))}}function UT(i,e,t){let n=i.b.x-i.a.x,r=i.b.y-i.a.y,a=Math.hypot(n,r)||1,s=((e-i.a.x)*n+(t-i.a.y)*r)/a,l=Math.max(-10,Math.min(a+10,s))/a;return{t:Math.max(0,Math.min(1,l)),d:Math.hypot(e-i.a.x-n*l,t-i.a.y-r*l),dentro:s>=-10&&s<=a+10}}function V_(i,e=!1){let t=FT(),n=UT(t,i.clientX,i.clientY),r=n.dentro&&n.d<=t.media;if(!e&&(r||me.enAntes)&&(me.sobre+=Math.hypot(i.clientX-me.ux,i.clientY-me.uy)),me.enAntes=r,me.ux=i.clientX,me.uy=i.clientY,r)me.cab=new w(nn.x*(1-2*n.t),.0075,me.lado*(nn.z+.001));else{let a=DT(i);a&&(a.z=me.lado*(nn.z+.004),me.cab=a)}}var Ui=new Zi(new pt().setAttribute("position",new Ft(new Float32Array(30),3)),new Si({color:"#ffb347",size:4,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:En}));Ui.visible=!1;Ui.frustumCulled=!1;var tl=0,j_=0;function BT(){let i=Ke.cabezaMundo(),e=Ui.geometry.attributes.position;for(let t=0;t<10;t++)e.setXYZ(t,i.x+(Math.random()-.5)*.012,i.y+Math.random()*.01,i.z+(Math.random()-.5)*.012);e.needsUpdate=!0,Ui.parent||An.add(Ui),Ui.visible=!0,tl=.3,j_++,It(6),Nn("mechero/cerillo",.12)}var kT=/[?&]trazos=1\b/.test(location.search);function zT(i){if(!kT)return;let e=[];try{e=JSON.parse(localStorage.getItem("cv-trazos")||"[]")}catch{}e.unshift({v:+lr.vMax.toFixed(2),lija:Math.round(me.sobre),prendio:i}),e=e.slice(0,20);try{localStorage.setItem("cv-trazos",JSON.stringify(e))}catch{}let t=document.getElementById("trazos");t||(t=document.createElement("pre"),t.id="trazos",Object.assign(t.style,{position:"fixed",left:"8px",top:"8px",zIndex:50,margin:0,padding:"6px 8px",font:"11px/1.3 monospace",background:"rgba(255,255,255,.9)",borderRadius:"8px",pointerEvents:"none"}),document.body.appendChild(t)),t.textContent=`px/ms  lija  prendió
`+e.map(n=>`${n.v.toFixed(2).padStart(5)}  ${String(n.lija).padStart(4)}  ${n.prendio?"sí":"no"}`).join(`
`)}function GT(i){if(me.fase!=="afuera"||se.cerillo!=="guardado")return!1;let e=_u(),t=e*(nn.z+.001),n=st(jn(nn.x,.0075,t)),r=st(jn(-nn.x,.0075,t)),a=st(Ke.cabezaMundo()),s=r.x-n.x,l=r.y-n.y,o=Math.max(0,Math.min(1,((i.clientX-n.x)*s+(i.clientY-n.y)*l)/(s*s+l*l||1)));if(Math.hypot(i.clientX-n.x-s*o,i.clientY-n.y-l*o)<60||Math.hypot(i.clientX-a.x,i.clientY-a.y)<48)return!0;let c=As(i);return!c||c.control==="cerillo"||c.control==="mechero"}function HT(i,e){if(me.fase==="sacando")Math.hypot(e.clientX-i.x0,e.clientY-i.y0)<6&&Vt("Saca un cerillo: jálalo con el dedo hacia afuera de la caja.",3e3),me.fase=null,me.s=0;else if(me.fase==="afuera"){let t=se.cerillo!=="guardado";lr.soltar(e),zT(t),Or!=="raspar"&&!Zt.activo&&se.cerillo==="guardado"&&Wn("raspar")}}function VT(i){if(!me.casa)return!1;let e=Ze.mechero_caja_cerillos,t=se.cerillo==="guardado"&&!Ke.cayendo(),n=t&&!se.encendido&&(me.fase||(Ht?.id==="sacar"||Ht?.id==="cerillo")&&!Zt.activo)?1:0;document.body.classList.toggle("raspando",me.fase==="afuera");let r=me.k;if(me.k+=(n-me.k)*Math.min(1,i*7),Math.abs(me.k-n)<.004&&(me.k=n),me.k!==r&&e.position.copy(me.casa).addScaledVector(PT,or(me.k)),!t)return me.puesto=!1,me.k!==r;if(me.k>0||me.fase){e.updateMatrixWorld(!0);let a=e.getWorldQuaternion(new _t);if(me.fase==="afuera"){let l=me.cab||new w(nn.x*.7,.0075,me.lado*(nn.z+.001));x_.setFromUnitVectors(new w(1,0,0),new w(-.4,-.3,-me.lado).normalize()),Ke.ponerCerillo(e.localToWorld(l.clone()),a.multiply(x_))}else Ke.ponerCerillo(e.localToWorld(me.cab0.clone().add(W_.set(me.s,me.s*.25,0))),a.multiply(me.q0));let s=me.k!==r||!me.puesto||!!He?.cer;return me.puesto=!0,s}return me.puesto?(Ke.guardarCerillo(),me.puesto=!1,!0):me.k!==r}var Fr=new an,da=new w,jT=i=>{let e=Ze.mechero_llave_palanca.getWorldPosition(new w),t=st(e);return Math.hypot(i.clientX-t.x,i.clientY-t.y)<12?null:(sl(i),Fr.set(new w(0,1,0),-e.y),Ps.ray.intersectPlane(Fr,da)?Math.atan2(da.z-e.z,da.x-e.x)*180/Math.PI:null)},Zo={gas:zp({angulo:jT,min:0,max:90,valor:()=>Ke.Q.llave,poner:i=>Ke.ponerLlave(i<3?0:i>87?90:i),muesca:15}),aire:zp({centro:()=>st(Ze.mechero_collarin.getWorldPosition(new w)),min:0,max:90,ganancia:.5,sentido:-1,valor:()=>Ke.Q.collarin,poner:i=>Ke.ponerAire(i),muesca:15})},y_={gas:"Gira la palanca con el dedo, dando la vuelta alrededor de su eje.",aire:"Gira el collarín: da la vuelta con el dedo alrededor del tubo."};function WT(){let i=St.domElement;i.addEventListener("pointerdown",t=>{if(He)return;Jt(),Ye.cortarDemo(),Fn.cortarDemo(),Ye.dedo(t.clientX,t.clientY);let n=se.conocer?null:GT(t)?{control:"cerillo"}:As(t);if(!n){He={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}if(He={...n,x0:t.clientX,y0:t.clientY,ux:t.clientX,uy:t.clientY,id:t.pointerId,movio:!1,mm0:se.sonda_mm,ppm:n.control==="sonda"?G_():1},Zo[n.control]&&(He.giro=n.control,Zo[n.control].tomar(t)),n.control==="cerillo"&&se.cerillo!=="guardado"&&(He.mech=Ke.empezar(n.control,t)),n.control==="cerillo"&&se.cerillo==="guardado"&&!se.encendido&&!Ke.cayendo()&&NT(He,t),n.control==="manguera"&&!gT(He,t)){He=null;return}kt.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}wt()}),i.addEventListener("pointermove",t=>{if(!(!He||He.conocer||t.pointerId!==He.id)){if(Ye.dedo(t.clientX,t.clientY),He.ux=t.clientX,He.uy=t.clientY,He.cer){OT(He,t);return}if(!He.movio&&Math.hypot(t.clientX-He.x0,t.clientY-He.y0)>6&&(He.movio=!0),!!He.movio){if(He.giro){Zo[He.giro].mover(t),Jt();return}He.control==="sonda"&&fu(He.mm0-(t.clientY-He.y0)/He.ppm),He.control==="manguera"&&(_T(He,t),Jt()),He.mech&&(Ke.mover(t),Jt())}}});let e=t=>{if(!He||t.pointerId!==He.id)return;let n=He;if(He=null,kt.enabled=!0,wt(),Ye.dedo(null),n.mech&&Ke.soltar(),n.giro&&Zo[n.giro].soltar(),n.cer){HT(n,t),Jt();return}if(n.control==="manguera"){ct.meta=0,bT(n,t),Jt();return}if(!(n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)){if(n.conocer){let r=lf(t);r&&se.conocer&&of(r);return}y_[n.control]?Vt(y_[n.control],3200):n.control!=="sonda"&&Ke.tocarPieza(n.control),Jt()}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{ct.meta=0,Ye.dedo(null),He&&t.pointerId===He.id&&(He.jala&&Ze.mechero_manguera.position.copy(He.p0),He.mech&&Ke.soltar(),He.giro&&Zo[He.giro].soltar(),He.cer&&(lr.activo=!1,me.fase==="sacando"&&(me.fase=null,me.s=0)),He=null,kt.enabled=!0,wt())})}var Ye=Vp({escena:An,renderer:St,cargador:new gs().setMeshoptDecoder(Yc),url:"../manos/mano.glb",particulas:Dr.nivel==="ligera"?50:120}),Fn=Vp({escena:An,renderer:St,cargador:new gs().setMeshoptDecoder(Yc),url:"../manos/mano.glb",particulas:Dr.nivel==="ligera"?50:120,lado:"izq"}),W_=new w,q_=new w(0,.007,0);function qT(i,e,t){return sl({clientX:i,clientY:e}),Fr.setFromNormalAndCoplanarPoint(Qe.getWorldDirection(new w),t),Ps.ray.intersectPlane(Fr,new w)||t}var M_="",jp="apagada",Kp=i=>Ze[i].getWorldPosition(new w),jn=(i,e,t)=>Ze.mechero_caja_cerillos.localToWorld(new w(i,e,t)),X_={sacar:()=>({pose:"pellizcar",ms:1600,cuadro:i=>Ye.colocar(jn(me.cab0.x-.0325+.04*or(i),me.cab0.y+.01*or(i),me.cab0.z),Ye.orientar(Qe))}),cerillo:()=>{let i=_u();return{pose:"pellizcar",ms:1400,cuadro:e=>Ye.colocar(jn(.035-.04*or(Math.min(1,e*1.6)),.019,i*.057),Ye.orientar(Qe))}}},Y_={cerillo:()=>{let i=Ze.mechero_caja_cerillos.localToWorld(new w(0,.02,0)),e=Ke.puntoBoca().clone();return{pose:"pellizcar",ms:1800,cuadro:t=>Ye.colocar(i.clone().lerp(e,or(t)),Ye.orientar(Qe))}},manguera:()=>{let i=rf();return{pose:"recorrer",ms:2e3,cuadro:e=>Ye.colocar(nf(i,.15+.8*or(e)).add(q_),Ye.orientar(Qe))}},gas:()=>({pose:"girar",ms:1500,cuadro:i=>Ye.colocar(Kp("mechero_llave_palanca"),Ye.orientar(Qe,or(i)*Math.PI/2))}),aire:()=>({pose:"girar",ms:1500,cuadro:i=>Ye.colocar(Kp("mechero_collarin"),Ye.orientar(Qe,or(i)*Math.PI/2))})};function XT(){let i=Ht?Ht.id+":"+Ht.control:"";if(i===M_)return;M_=i;let e=X_[Ht?.id]||Y_[Ht?.control];e&&!He&&!Zt.activo&&Ye.demo(e())}function YT(){let i=se.tipo_de_flama;if(i!==jp&&(i==="azul"||jp==="apagada")&&Ye.destello(),jp=i,Ye.enDemo())return;let e=He,t=null,n=null,r=0,a=.5;if(Ke.cayendo()?t=null:e?.cer||me.fase||se.cerillo!=="guardado"?(t="pellizcar",n=Ze.mechero_cerillo.localToWorld(W_.set(-.01,0,0)),a=se.cerillo!=="guardado"?1-Math.min(1,Ke.cabezaMundo().distanceTo(Ke.puntoBoca())/.15):me.fase==="afuera"?Math.min(1,lr.vMax/.55)*(me.sobre>0?1:.5):.3+.7*me.s/uf):e?.control==="manguera"&&!e.jala&&e.kAhora!=null?(t="recorrer",n=nf(e.eje3,e.kAhora).add(q_),a=se.manguera_agrietada&&!jt.visible?1-Math.min(1,Math.abs(e.kAhora-e.kg)*4):.5):e?.giro&&(t="girar",n=qT(e.ux,e.uy,Kp(e.giro==="gas"?"mechero_llave_palanca":"mechero_collarin")),r=mn.degToRad(e.giro==="gas"?se.llave:se.collarin),a=se.encendido?Ke.calor():.3),!t){Ye.visible&&Ye.soltar();return}Ye.mostrar(t),Ye.intensidad(a),Ye.colocar(n,Ye.orientar(Qe,r))}function KT(){me.k>.05&&!Ye.enDemo()?(Fn.mostrar("apretar"),Fn.intensidad(.4),Fn.colocar(jn(-.021,.0075,0),Fn.orientar(Qe,-1.2))):Fn.visible&&me.k<=.05&&Fn.soltar()}var JT={apagada:"Apagado",luminosa:"Flama amarilla",azul:"Flama azul",calada:"¡Flama calada!",sopla:"Flama que sopla"};function $T(){let i=se.llave===0?"llave cerrada":se.llave>=85?"llave abierta":`llave ${Math.round(se.llave/.9)} %`;ge("estado").textContent=`${JT[se.tipo_de_flama]} · ${i} · aire ${Math.round(se.collarin/.9)} %${se.sonda_c>60?` · alambre ≈ ${Math.round(se.sonda_c/10)*10} °C`:""}`,ge("a-gas").textContent=se.llave>45?"Gas: cerrar":"Gas: abrir",ge("a-aire").textContent=se.collarin>30?"Aire: cerrar":"Aire: abrir",ge("a-acercar").disabled=se.cerillo!=="encendido_lejos",ge("a-cerillo").disabled=se.cerillo!=="guardado"||se.encendido,ge("a-manguera").textContent=se.manguera_revisada&&se.manguera_agrietada?"Cambiar la manguera":"Revisar la manguera",ge("a-altura-txt").textContent=`${se.sonda_mm} mm`}var S_=!1,Ms=0;function ZT(){Ms=Math.max(Ms,se.gas_suelto_s),se.encendido&&!S_&&(Fi.anotar("encendidos",{cerillo_primero:Ms<=3,gas_s:+Ms.toFixed(1)}),Ms=0),!se.encendido&&se.llave===0&&(Ms=0),S_=se.encendido}var K_=Y0({nombre:"la vista 3D del mechero",lienzo:()=>St.domElement,debeVerse:()=>ge("cargando").hidden}),E_=0;function QT(i){let e=Math.min(100,i-(E_||i))/1e3;if(E_=i,cr&&cr.revisar(i),Ke){let n=!se.encendido&&se.tubo_caliente&&($t?.G.activa&&un.guiame[$t.G.paso]?.id==="enfriar"||!1);Ke.paso(e*(n?iT:1))&&(On=!0),U_(),pT(e)&&(On=!0),se.encendido?(Ss+=e,Ss>tT&&(Ss=0,pu("solo"))):Ss=0,se.quemadura&&!se.toco_caliente&&(se.toco_caliente=!0),Fi&&ZT()}if(Ke&&VT(e)&&(On=!0),tl>0&&(tl-=e,Ui.material.opacity=Math.max(0,tl/.3),Ui.position.y+=e*.02,tl<=0&&(Ui.visible=!1,Ui.position.y=0),On=!0),Ke&&(YT(),KT()),Ye.paso(e)&&(On=!0),Fn.paso(e)&&(On=!0),jt&&mT(e)&&(On=!0),bn){let n=Math.min(1,(i-bn.t0)/bn.dur),r=or(n);Qe.position.lerpVectors(bn.p0,bn.p1,r);let a=new w().lerpVectors(bn.q0,bn.q1,r);kt.target.copy(a),Qe.lookAt(a),n>=1&&(bn=null,r0(kt)),On=!0}else kt?.update()&&(On=!0);if(!bn&&!He&&Or==="completa"&&!pa&&!Zt.activo&&i-lu>600){lu=i;let n=C_();cT(n)&&rl(n,380)}if(!On)return;On=!1;let t=ef();if($t){sf.revisar(t),$t.evaluar(t);let n=$t.G.activa?$t.actual(t):null;Ht=n?{control:n.paso.id==="gas"?ET():n.control,id:n.paso.id}:null,ST(),XT(),fa?.reto.activo&&fa.revisar(t)}$T(),Ke?.dibujar(i),sr&&fT(),Or==="cerillo"&&se.cerillo!=="encendido_lejos"&&!bn&&Wn("completa");for(let[n,r]of Object.entries(Nr)){let a=Ht?.control===n;for(let s of r.mallas)s.visible=a}Es?.apuntar(Ht&&Nr[Ht.control]&&!Zt.activo?F_(Ht):null),ge("preparar").classList.toggle("guiada",Ht?.control==="preparar"),Ht?.control==="preparar"&&!ge("preparar").open&&(ge("preparar").open=!0),Vn?.actual()&&(Vn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),yp.value=Vn?.actual()?1:0,Qe.updateMatrixWorld(),zo.value.copy(oT).transformDirection(Qe.matrixWorldInverse),St.render(An,Qe),Dr.cuadro(i),K_(i),Es?.colocar(),Vn?.colocar(),(Vn?.actual()||se.encendido||se.sonda_c>60)&&(On=!0)}var T_=!1;function J_(){T_||(T_=!0,ge("b-sonido").hidden=!1,ge("portada").hidden=!0,ge("escena").hidden=!1,ge("lienzo").appendChild(St.domElement),uu(),new ResizeObserver(()=>{uu(),cr?.limites(),!pa&&!bn&&P_(cu(Or))}).observe(ge("lienzo")),kt=new Xc(Qe,St.domElement),Object.assign(kt,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.52,rotateSpeed:.8}),kt.addEventListener("start",()=>{pa=!0,Jt()}),Es=a0({contenedor:ge("escena"),camara:Qe,lienzo:St.domElement}),cr=i0({camara:Qe,controles:kt,lienzo:St.domElement,mallas:()=>Ts,volver:()=>Wn("completa"),lejos:()=>{let i=cu("completa");return i.p.distanceTo(i.t)},marco:!0,cambio:wt,activo:()=>!bn&&!He,libre:i=>!As(i)&&!(se.conocer&&lf(i))}),Wn("completa",!0),WT(),Promise.all([ZE,QE]).then(([i,e])=>{un=e,window.__mechero.L=un,Ir=un.datos.partes.map(n=>({nodo:n.nodo,f:[n.nombre,n.para_que,n.como,n.error]}));let t=new gs().setMeshoptDecoder(Yc);return new Promise((n,r)=>t.parse(i,"",a=>n(a.scene),r)).then(n=>{dT(n),wT(),mu(null),ge("cargando").hidden=!0,Wn("completa",!0),wt(),$0(An,Dr.p.texturas),Dr.p.contornoMin>0&&Up(An,Dr.p.contornoMin),document.dispatchEvent(new Event("mechero-listo")),s0({clave:"mechero-bienvenida-v1",pieza:"el mechero"}),Ye.encendida&&setTimeout(()=>{Ye.cargar(),Fn.cargar()},800)})}).catch(i=>{ge("cargando").textContent="No se pudo cargar el mechero.",Oi(i,"mechero")}),St.setAnimationLoop(i=>{try{QT(i)}catch(e){Oi(e,"mechero"),On=!0}}))}document.addEventListener("visibilitychange",()=>{document.hidden&&se.encendido&&$t&&pu("solo")});ge("empezar").addEventListener("click",J_);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>Wn(i.dataset.vista)));document.querySelectorAll("#preparar [data-listo]").forEach(i=>i.addEventListener("click",()=>{let e=i.dataset.listo;se[e]=!se[e],ca.interruptor(),It(8),B_(),Jt(),rT.every(t=>se[t])&&setTimeout(()=>{ge("preparar").open=!1,wt()},600)}));ge("a-manos").checked=Ye.encendida;ge("a-manos").addEventListener("change",i=>{for(let e of[Ye,Fn])e.encender(i.target.checked),i.target.checked&&e.cargar();wt()});ge("a-manos-estilo").value=Ye.estilo;ge("a-manos-estilo").addEventListener("change",i=>{Ye.ponerEstilo(i.target.value),Fn.ponerEstilo(i.target.value),wt()});ge("a-manguera").addEventListener("click",()=>{hu(),Jt()});ge("a-cerillo").addEventListener("click",()=>{cf(),Jt()});ge("a-acercar").addEventListener("click",()=>{Ke?.acercarCerillo(),Jt()});ge("a-gas").addEventListener("click",()=>{Ke?.gas(),Jt()});ge("a-aire").addEventListener("click",()=>{Ke?.aire(),Jt()});ge("a-subir").addEventListener("click",()=>fu(se.sonda_mm+5,!0));ge("a-bajar").addEventListener("click",()=>fu(se.sonda_mm-5,!0));ge("b-guia").addEventListener("click",()=>il(!$t?.G.activa));ge("pasos-cerrar").addEventListener("click",()=>il(!1));ge("pasos-barra").addEventListener("click",()=>{let i=!ge("pasos").classList.contains("desplegada");ge("pasos").classList.toggle("desplegada",i),ge("pasos-barra").setAttribute("aria-expanded",String(i))});ge("pasos-min").addEventListener("click",()=>ge("pasos").classList.add("minimizada"));ge("pasos-pastilla").addEventListener("click",()=>ge("pasos").classList.remove("minimizada"));ge("b-conocer").addEventListener("click",()=>al());ge("b-usar").addEventListener("click",()=>al(!1));ge("b-recorrido").addEventListener("click",k_);ge("rec-ant").addEventListener("click",()=>gu(Zt.i-1));ge("rec-sig").addEventListener("click",()=>gu(Zt.i+1));ge("ficha-cerrar").addEventListener("click",()=>{Zt.activo?z_():(ge("ficha").hidden=!0,Vn.quitar())});ge("b-prueba").addEventListener("click",()=>fa?.abrir(!0));ge("prueba-cerrar").addEventListener("click",()=>fa?.abrir(!1));ge("b-resumen").addEventListener("click",()=>Cs(!0));ge("resumen-ok").addEventListener("click",()=>Cs(!1));ge("resumen-cerrar").addEventListener("click",()=>Cs(!1));ge("resumen-nueva").addEventListener("click",()=>{Fi.reiniciar(),Cs(!0)});ge("aviso-cerrar").addEventListener("click",af);ge("b-sonido").addEventListener("click",()=>{let i=_0();ge("b-sonido").dataset.activo=String(i),ge("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});window.__mechero={sonda3d:()=>(St.render(An,Qe),K_(performance.now(),!0).ultima),campoDebe:()=>!1,E:se,partes:Ze,estado:ef,empezarDe:mu,abrirGuia:il,abrirResumen:Cs,modoConocer:al,ficha:of,abrirRecorrido:k_,irA:Wn,irParte:gu,aviso:Vt,moverSonda:fu,tocarManguera:hu,rasparCerillo:cf,guia:()=>({activa:$t?.G.activa,paso:$t?.G.paso,de:un?.guiame.length,id:un?.guiame[$t?.G.paso]?.id||null,control:Ht?.control||null}),prueba:()=>fa,reto:()=>fa?.actual()?.id,sesion:()=>JSON.parse(JSON.stringify(Fi.datos())),guiasListas:()=>O_,fichas:()=>Ir.length,seleccion:()=>Vn?.actual()?.nombre||null,puntoQue(i,e){for(let t=0;t<=70;t+=4)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==St.domElement)continue;let s=As({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return i},aLaVista(){let i=Ht,e=i&&Nr[i.control]?F_(i):null;if(!e)return null;let t=i.control==="cerillo"?e[0]?.userData.nodo==="mechero_cerillo"?"cerillo":"caja":{gas:"palanca",aire:"collarin"}[i.control]||i.control,n=this.pantalla(t);if(!n)return null;let r=St.domElement.getBoundingClientRect(),a=As({clientX:n.x,clientY:n.y}),s=n.x>=r.left&&n.x<=r.right&&n.y>=r.top&&n.y<=r.bottom,l=a?.control===i.control,o=document.elementFromPoint(n.x,n.y)===St.domElement,c=1/0,u=-1/0,h=1/0,f=-1/0,p=new w;Qe.updateMatrixWorld();for(let m of e){let b=m.geometry;if(!b?.attributes?.position)continue;b.boundingBox||b.computeBoundingBox();let v=b.boundingBox;if(!v.isEmpty()){m.updateWorldMatrix(!0,!1);for(let x=0;x<8;x++){p.set(x&1?v.max.x:v.min.x,x&2?v.max.y:v.min.y,x&4?v.max.z:v.min.z).applyMatrix4(m.matrixWorld).project(Qe);let M=r.left+(p.x+1)/2*r.width,y=r.top+(1-p.y)/2*r.height;c=Math.min(c,M),u=Math.max(u,M),h=Math.min(h,y),f=Math.max(f,y)}}}let d=Es?.el&&!Es.el.hidden?Es.el.getBoundingClientRect():null,_=d&&{x:d.left+d.width/2,y:d.bottom},g=_?_.x>=c-12&&_.x<=u+12&&_.y>=h-40&&_.y<=f:null;return{id:i.id,c:i.control,dentro:s,tocable:l,libre:o,flecha:g,punta:_&&[Math.round(_.x),Math.round(_.y)],pieza:[c,h,u,f].map(Math.round),x:Math.round(n.x),y:Math.round(n.y)}},pantalla(i){Qe.updateMatrixWorld();let e=(t,n=[0,0,0])=>Ze[t].localToWorld(new w(...n));if(i==="sacar"){let t=Ze.mechero_caja_cerillos,n=st(t.localToWorld(me.cab0.clone())),r=st(t.localToWorld(me.cab0.clone().add(new w(uf+.004,0,0))));return{x:n.x,y:n.y,dx:r.x-n.x,dy:r.y-n.y}}if(i==="lija"){let t=_u(),n=t*(nn.z+.001);return{de:st(jn(nn.x*.85,.0075,n)),a:st(jn(-nn.x*.85,.0075,n)),fuera:st(jn(nn.x*.85,.035,n)),fueraA:st(jn(-nn.x*.85,.035,n))}}if(i==="caja")return this.puntoQue(st(e("mechero_caja_cerillos",[0,.008,0])),t=>t.control==="cerillo");if(i==="cerillo")return this.puntoQue(st(Ke.cabezaMundo()),t=>t.control==="cerillo");if(i==="palanca")return this.puntoQue(st(e("mechero_llave_palanca",[.02,.004,0])),t=>t.control==="gas");if(i==="collarin")return this.puntoQue(st(e("mechero_collarin",[0,.01,0])),t=>t.control==="aire");if(i==="manguera")return this.puntoQue(st(e("mechero_manguera",[.05,0,0])),t=>t.control==="manguera");if(i==="manguera_eje")return g_();if(i==="grieta"){let t=st(jt.getWorldPosition(new w));return{...t,k:du(g_(),t.x,t.y).k}}if(i==="manguera_casa"){let t=Ze.mechero_manguera;return st(e("mechero_manguera",[.05,0,0]).add(t.parent.localToWorld(Rs.clone()).sub(t.getWorldPosition(new w))))}if(i==="sonda")return this.puntoQue(st(sr.localToWorld(new w(.09,0,0))),t=>t.control==="sonda");if(i==="boca")return st(Ke.puntoBoca().clone());if(i==="canon")return this.puntoQue(st(Ke.puntoBoca().clone().add(new w(0,-.04,0))),t=>t.control==="mechero");if(i==="collarin_eje")return st(Ze.mechero_collarin.getWorldPosition(new w));if(i.startsWith("llave_punta")){let t=Ze.mechero_llave_palanca,n=t.getWorldPosition(new w),r=t.localToWorld(new w(1,0,0)).sub(n),a=i.includes(":")?+i.split(":")[1]*Math.PI/180:Math.atan2(r.z,r.x),s=st(n.clone().add(new w(Math.cos(a)*.038,.004,Math.sin(a)*.038)));return i.includes(":")?s:{grados:a*180/Math.PI,...s}}return null},contornoManguera(i=!1){let e=0,t=0,n=new w;for(let r of Nr.manguera.mallas){r.updateWorldMatrix(!0,!1);let a=r.geometry.attributes.position;for(let s=0;s<a.count;s++,t++){if(n.fromBufferAttribute(a,s).applyMatrix4(r.matrixWorld),i){(this._c||(this._c=[]))[t]=n.clone();continue}e=Math.max(e,n.distanceTo(this._c[t]))}}return i?t:e},pxPorMm:G_,bajo:(i,e)=>As({clientX:i,clientY:e}),vista:()=>Or,listo:()=>!!$t,cambio:wt,sonido:g0,mq:()=>Ke,cam:()=>Qe.position.toArray().map(i=>+i.toFixed(5)),viajando:()=>!!bn,camaraKit:()=>cr,gesto:()=>He&&{...He,mech:!!He.mech},mano:()=>Ye.estado(),manoIzq:()=>Fn.estado(),chispas:()=>j_,cerilloFuera:()=>+Ke.cabezaMundo().distanceTo(Ze.mechero_caja_cerillos.getWorldPosition(new w)).toFixed(4),cajaYBase:()=>{let i=new bt().setFromObject(Ze.mechero_caja_cerillos),e=new bt().setFromObject(Ze.mechero_base),t=i.getCenter(new w),n=e.getCenter(new w);return{sep:+(Math.hypot(t.x-n.x,t.z-n.z)-(e.max.x-e.min.x)/2-Math.hypot(i.max.x-i.min.x,i.max.z-i.min.z)/2).toFixed(4),y:+i.min.y.toFixed(4),toca:i.intersectsBox(e)}},cer:()=>({fase:me.fase,s:+me.s.toFixed(4),k:+me.k.toFixed(3),sobre:Math.round(me.sobre)}),agarrePantalla:i=>{let e=(i?Fn:Ye).puntoAgarre();return e&&st(e)},estiloManos:i=>(Ye.ponerEstilo(i),Fn.ponerEstilo(i),wt(),Ye.estilo),mechero:()=>({alto:Ke.puntoBoca().y-new bt().setFromObject(Ze.mechero_base).min.y}),demoMano:i=>Ye.demo(Y_[i]()),doblez:()=>({fuerza:ct.fuerza,grietaY:jt.getWorldPosition(new w).y}),raspa:()=>({hecho:lr.hecho,vMax:lr.vMax,activo:lr.activo}),cortadas:()=>cr.cortadas({evitar:qp})};Wp&&Wp!=="frio"&&J_();
