var Cr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nm=0,Ah=1,Om=2;var No=1,Fm=2,ls=3,Lr=0,tn=1,nn=2,ta=0,Oo=1,Di=2,Rh=3,Ch=4,Um=5;var cs=100,Bm=101,km=102,zm=103,Gm=104,Hm=200,Vm=201,jm=202,Wm=203,qm=204,Xm=205,Km=206,Ym=207,Jm=208,$m=209,Zm=210,Qm=211,eg=212,tg=213,ng=214,Ph=0,Lh=1,Ih=2,kc=3,Dh=4,Nh=5,Oh=6,Fh=7,ig=0,rg=1,ag=2,Ni=0,Uh=1,Bh=2,kh=3,zh=4,Gh=5,Hh=6,Vh=7;var Fo=301,us=302,zc=303,Gc=304,hs=1e3,ds=1001,Hc=1002,hi=1003,Vc=1004;var na=1005;var ln=1006,ps=1007;var di=1008;var pi=1009,sg=1010,og=1011,Uo=1012,jh=1013,Ir=1014,ur=1015,Oi=1016,Wh=1017,qh=1018,ia=1020,lg=35902,cg=35899,ug=1021,hg=1022,hr=1023,fs=1026,Dr=1027,dg=1028,Xh=1029,ra=1030,Kh=1031;var Yh=1033,jc=33776,Wc=33777,qc=33778,Xc=33779,Jh=35840,$h=35841,Zh=35842,Qh=35843,ed=36196,td=37492,nd=37496,id=37488,rd=37489,Kc=37490,ad=37491,sd=37808,od=37809,ld=37810,cd=37811,ud=37812,hd=37813,dd=37814,pd=37815,fd=37816,md=37817,gd=37818,_d=37819,bd=37820,vd=37821,xd=36492,yd=36494,Md=36495,Sd=36283,Ed=36284,Yc=36285,Td=36286;var wd=2300,Jc=2301;var Ad=0,Bo=1,ms=2;var Rd=0,pg=1,aa="",Pn="srgb",Ln="srgb-linear",Cd="linear",xt="srgb";var fg=512,mg=513,gg=514,Pd=515,_g=516,bg=517,Ld=518,Id=519;var Dd="300 es",Nd=2e3;function mb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vg(){let i=Ga("canvas");return i.style.display="block",i}var Uf={},Ha=null;function no(...i){let e="THREE."+i.shift();Ha?Ha("log",e,...i):console.log(e,...i)}function xg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){let e="THREE."+(i=xg(i)).shift();if(Ha)Ha("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){let e="THREE."+(i=xg(i)).shift();if(Ha)Ha("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xr(...i){let e=i.join(" ");e in Uf||(Uf[e]=!0,Be(...i))}function yg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var Mg={[Ph]:0,[Ih]:6,[Dh]:4,[kc]:5,[Lh]:1,[Oh]:2,[Fh]:7,[Nh]:3},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,ka=Math.PI/180,Kr=180/Math.PI;function fi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(sn[255&i]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[255&e]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[63&t|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[255&n]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Od(i,e){return(i%e+e)%e}function _b(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function bb(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function vb(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function xb(i,e=1){return e-Math.abs(Od(i,2*e)-e)}function yb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function Mb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function Sb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Eb(i,e){return i+Math.random()*(e-i)}function Tb(i){return i*(.5-Math.random())}function wb(i){i!==void 0&&(Bf=i);let e=Bf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Ab(i){return i*ka}function Rb(i){return i*Kr}function Cb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lb(i,e,t,n,r){let a=Math.cos,s=Math.sin,l=a(t/2),o=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),p=s((e-n)/2),f=a((n-e)/2),d=s((n-e)/2);switch(r){case"XYX":i.set(l*u,o*h,o*p,l*c);break;case"YZY":i.set(o*p,l*u,o*h,l*c);break;case"ZXZ":i.set(o*h,o*p,l*u,l*c);break;case"XZX":i.set(l*u,o*d,o*f,l*c);break;case"YXY":i.set(o*f,l*u,o*d,l*c);break;case"ZYZ":i.set(o*d,o*f,l*u,l*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(i,e){if(e.constructor===Float32Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bd(i,e){if(e.constructor===Float32Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var yn={DEG2RAD:ka,RAD2DEG:Kr,generateUUID:fi,clamp:Ze,euclideanModulo:Od,mapLinear:_b,inverseLerp:bb,lerp:Qs,damp:vb,pingpong:xb,smoothstep:yb,smootherstep:Mb,randInt:Sb,randFloat:Eb,randFloatSpread:Tb,seededRandom:wb,degToRad:Ab,radToDeg:Rb,isPowerOfTwo:Cb,ceilPowerOfTwo:Pb,floorPowerOfTwo:Fd,setQuaternionFromProperEuler:Lb,normalize:Bd,denormalize:Ud},Vd=class Vd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vd.prototype.isVector2=!0;var ae=Vd,Rt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,l){let o=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],p=a[s+0],f=a[s+1],d=a[s+2],_=a[s+3];if(h!==_||o!==p||c!==f||u!==d){let g=o*p+c*f+u*d+h*_;g<0&&(p=-p,f=-f,d=-d,_=-_,g=-g);let m=1-l;if(g<.9995){let b=Math.acos(g),v=Math.sin(b);m=Math.sin(m*b)/v,o=o*m+p*(l=Math.sin(l*b)/v),c=c*m+f*l,u=u*m+d*l,h=h*m+_*l}else{o=o*m+p*l,c=c*m+f*l,u=u*m+d*l,h=h*m+_*l;let b=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=b,c*=b,u*=b,h*=b}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let l=n[r],o=n[r+1],c=n[r+2],u=n[r+3],h=a[s],p=a[s+1],f=a[s+2],d=a[s+3];return e[t]=l*d+u*h+o*f-c*p,e[t+1]=o*d+u*p+c*h-l*f,e[t+2]=c*d+u*f+l*p-o*h,e[t+3]=u*d-l*h-o*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(r/2),h=l(a/2),p=o(n/2),f=o(r/2),d=o(a/2);switch(s){case"XYZ":this._x=p*u*h+c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h-p*f*d;break;case"YXZ":this._x=p*u*h+c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h+p*f*d;break;case"ZXY":this._x=p*u*h-c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h-p*f*d;break;case"ZYX":this._x=p*u*h-c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h+p*f*d;break;case"YZX":this._x=p*u*h+c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h-p*f*d;break;case"XZY":this._x=p*u*h-c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h+p*f*d;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],p=n+l+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-o)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-o)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+s*l+r*c-a*o,this._y=r*u+s*o+a*l-n*c,this._z=a*u+s*c+n*o-r*l,this._w=s*u-n*l-r*o-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,a=-a,s=-s,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jd=class jd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,l=e.z,o=e.w,c=2*(s*r-l*n),u=2*(l*t-a*r),h=2*(a*n-s*t);return this.x=t+o*c+s*h-l*u,this.y=n+o*u+l*c-a*h,this.z=r+o*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,l=t.y,o=t.z;return this.x=r*o-a*l,this.y=a*s-n*o,this.z=n*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jd.prototype.isVector3=!0;var w=jd,zu=new w,kf=new Rt,Wd=class Wd{constructor(e,t,n,r,a,s,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c)}set(e,t,n,r,a,s,l,o,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=a,u[5]=o,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],p=n[2],f=n[5],d=n[8],_=r[0],g=r[3],m=r[6],b=r[1],v=r[4],x=r[7],y=r[2],M=r[5],S=r[8];return a[0]=s*_+l*b+o*y,a[3]=s*g+l*v+o*M,a[6]=s*m+l*x+o*S,a[1]=c*_+u*b+h*y,a[4]=c*g+u*v+h*M,a[7]=c*m+u*x+h*S,a[2]=p*_+f*b+d*y,a[5]=p*g+f*v+d*M,a[8]=p*m+f*x+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*s*u-t*l*c-n*a*u+n*l*o+r*a*c-r*s*o}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*s-l*c,p=l*o-u*a,f=c*a-s*o,d=t*h+n*p+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(l*n-r*s)*_,e[3]=p*_,e[4]=(u*t-r*o)*_,e[5]=(r*a-l*t)*_,e[6]=f*_,e[7]=(n*o-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,l){let o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*s+c*l)+s+e,-r*c,r*o,-r*(-c*s+o*l)+l+t,0,0,1),this}scale(e,t){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wd.prototype.isMatrix3=!0;var Ye=Wd,Gu=new Ye,zf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ib(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=za(r.r),r.g=za(r.g),r.b=za(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ln]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:zf,fromXYZ:Gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Pn]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:zf,fromXYZ:Gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var nt=Ib();function tr(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function za(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Sa,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sa===void 0&&(Sa=Ga("canvas")),Sa.width=e.width,Sa.height=e.height;let r=Sa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Sa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*tr(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*tr(t[n]/255)):t[n]=tr(t[n]);return{data:t,width:e.width,height:e.height}}return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Db=0,Va=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(Hu(r[s].image)):a.push(Hu(r[s]))}else a=Hu(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Nb=0,Vu=new w,Ht=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,l=1023,o=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=fi(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Be(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=300,Ht.DEFAULT_ANISOTROPY=1;var qd=class qd{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,o=e.elements,c=o[0],u=o[4],h=o[8],p=o[1],f=o[5],d=o[9],_=o[2],g=o[6],m=o[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,y=(m+1)/2,M=(u+p)/4,S=(h+_)/4,P=(d+g)/4;return v>x&&v>y?v<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(v),r=M/n,a=S/n):x>y?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=M/r,a=P/r):y<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),n=S/a,r=P/a),this.set(n,r,a,t),this}let b=Math.sqrt((g-d)*(g-d)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(h-_)/b,this.z=(p-u)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qd.prototype.isVector4=!0;var gt=qd,ac=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Ht({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Va(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},io=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bc=class Bc{constructor(e,t,n,r,a,s,l,o,c,u,h,p,f,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c,u,h,p,f,d,_,g)}set(e,t,n,r,a,s,l,o,c,u,h,p,f,d,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=l,m[13]=o,m[2]=c,m[6]=u,m[10]=h,m[14]=p,m[3]=f,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ea.setFromMatrixColumn(e,0).length(),a=1/Ea.setFromMatrixColumn(e,1).length(),s=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),l=Math.sin(n),o=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let p=s*u,f=s*h,d=l*u,_=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=f+d*c,t[5]=p-_*c,t[9]=-l*o,t[2]=_-p*c,t[6]=d+f*c,t[10]=s*o}else if(e.order==="YXZ"){let p=o*u,f=o*h,d=c*u,_=c*h;t[0]=p+_*l,t[4]=d*l-f,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-l,t[2]=f*l-d,t[6]=_+p*l,t[10]=s*o}else if(e.order==="ZXY"){let p=o*u,f=o*h,d=c*u,_=c*h;t[0]=p-_*l,t[4]=-s*h,t[8]=d+f*l,t[1]=f+d*l,t[5]=s*u,t[9]=_-p*l,t[2]=-s*c,t[6]=l,t[10]=s*o}else if(e.order==="ZYX"){let p=s*u,f=s*h,d=l*u,_=l*h;t[0]=o*u,t[4]=d*c-f,t[8]=p*c+_,t[1]=o*h,t[5]=_*c+p,t[9]=f*c-d,t[2]=-c,t[6]=l*o,t[10]=s*o}else if(e.order==="YZX"){let p=s*o,f=s*c,d=l*o,_=l*c;t[0]=o*u,t[4]=_-p*h,t[8]=d*h+f,t[1]=h,t[5]=s*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*h+d,t[10]=p-_*h}else if(e.order==="XZY"){let p=s*o,f=s*c,d=l*o,_=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=p*h+_,t[5]=s*u,t[9]=f*h-d,t[2]=d*h-f,t[6]=l*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ob,e,Fb)}lookAt(e,t,n){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),br.crossVectors(n,Bn),br.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),br.crossVectors(n,Bn)),br.normalize(),Tl.crossVectors(Bn,br),r[0]=br.x,r[4]=Tl.x,r[8]=Bn.x,r[1]=br.y,r[5]=Tl.y,r[9]=Bn.y,r[2]=br.z,r[6]=Tl.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],p=n[9],f=n[13],d=n[2],_=n[6],g=n[10],m=n[14],b=n[3],v=n[7],x=n[11],y=n[15],M=r[0],S=r[4],P=r[8],D=r[12],R=r[1],G=r[5],N=r[9],L=r[13],H=r[2],q=r[6],K=r[10],U=r[14],X=r[3],le=r[7],de=r[11],Ee=r[15];return a[0]=s*M+l*R+o*H+c*X,a[4]=s*S+l*G+o*q+c*le,a[8]=s*P+l*N+o*K+c*de,a[12]=s*D+l*L+o*U+c*Ee,a[1]=u*M+h*R+p*H+f*X,a[5]=u*S+h*G+p*q+f*le,a[9]=u*P+h*N+p*K+f*de,a[13]=u*D+h*L+p*U+f*Ee,a[2]=d*M+_*R+g*H+m*X,a[6]=d*S+_*G+g*q+m*le,a[10]=d*P+_*N+g*K+m*de,a[14]=d*D+_*L+g*U+m*Ee,a[3]=b*M+v*R+x*H+y*X,a[7]=b*S+v*G+x*q+y*le,a[11]=b*P+v*N+x*K+y*de,a[15]=b*D+v*L+x*U+y*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],p=e[10],f=e[14],d=e[3],_=e[7],g=e[11],m=e[15],b=o*f-c*p,v=l*f-c*h,x=l*p-o*h,y=s*f-c*u,M=s*p-o*u,S=s*h-l*u;return t*(_*b-g*v+m*x)-n*(d*b-g*y+m*M)+r*(d*v-_*y+m*S)-a*(d*x-_*M+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(s*u-l*c)-n*(a*u-l*o)+r*(a*c-s*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],p=e[10],f=e[11],d=e[12],_=e[13],g=e[14],m=e[15],b=t*l-n*s,v=t*o-r*s,x=t*c-a*s,y=n*o-r*l,M=n*c-a*l,S=r*c-a*o,P=u*_-h*d,D=u*g-p*d,R=u*m-f*d,G=h*g-p*_,N=h*m-f*_,L=p*m-f*g,H=b*L-v*N+x*G+y*R-M*D+S*P;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return e[0]=(l*L-o*N+c*G)*q,e[1]=(r*N-n*L-a*G)*q,e[2]=(_*S-g*M+m*y)*q,e[3]=(p*M-h*S-f*y)*q,e[4]=(o*R-s*L-c*D)*q,e[5]=(t*L-r*R+a*D)*q,e[6]=(g*x-d*S-m*v)*q,e[7]=(u*S-p*x+f*v)*q,e[8]=(s*N-l*R+c*P)*q,e[9]=(n*R-t*N-a*P)*q,e[10]=(d*M-_*x+m*b)*q,e[11]=(h*x-u*M-f*b)*q,e[12]=(l*D-s*G-o*P)*q,e[13]=(t*G-n*D+r*P)*q,e[14]=(_*v-d*y-g*b)*q,e[15]=(u*y-h*v+p*b)*q,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,l=e.y,o=e.z,c=a*s,u=a*l;return this.set(c*s+n,c*l-r*o,c*o+r*l,0,c*l+r*o,u*l+n,u*o-r*s,0,c*o-r*l,u*o+r*s,a*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,l=t._z,o=t._w,c=a+a,u=s+s,h=l+l,p=a*c,f=a*u,d=a*h,_=s*u,g=s*h,m=l*h,b=o*c,v=o*u,x=o*h,y=n.x,M=n.y,S=n.z;return r[0]=(1-(_+m))*y,r[1]=(f+x)*y,r[2]=(d-v)*y,r[3]=0,r[4]=(f-x)*M,r[5]=(1-(p+m))*M,r[6]=(g+b)*M,r[7]=0,r[8]=(d+v)*S,r[9]=(g-b)*S,r[10]=(1-(p+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Ea.set(r[0],r[1],r[2]).length(),l=Ea.set(r[4],r[5],r[6]).length(),o=Ea.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ai.copy(this);let c=1/s,u=1/l,h=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,t.setFromRotationMatrix(ai),n.x=s,n.y=l,n.z=o,this}makePerspective(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),d,_;if(o)d=a/(s-a),_=s*a/(s-a);else if(l===2e3)d=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);d=-s/(s-a),_=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),d,_;if(o)d=1/(s-a),_=s/(s-a);else if(l===2e3)d=-2/(s-a),_=-(s+a)/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);d=-1/(s-a),_=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bc.prototype.isMatrix4=!0;var Ge=Bc,Ea=new w,ai=new Ge,Ob=new w(0,0,0),Fb=new w(1,1,1),br=new w,Tl=new w,Bn=new w,Hf=new Ge,Vf=new Rt,en=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],o=r[1],c=r[5],u=r[9],h=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ub=0,jf=new w,Ta=new Rt,Xi=new Ge,wl=new w,zs=new w,Bb=new w,kb=new Rt,Wf=new w(1,0,0),qf=new w(0,1,0),Xf=new w(0,0,1),Kf={type:"added"},zb={type:"removed"},wa={type:"childadded",child:null},ju={type:"childremoved",child:null},At=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new en,n=new Rt,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ye}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Xf,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wl.copy(e):wl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(zs,wl,this.up):Xi.lookAt(wl,zs,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),Ta.setFromRotationMatrix(Xi),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),wa.child=e,this.dispatchEvent(wa),wa.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zb),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,Bb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,kb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];a(e.shapes,h)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];r.animations.push(a(e.animations,o))}}if(t){let l=s(e.geometries),o=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),p=s(e.skeletons),f=s(e.animations),d=s(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=r,n;function s(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new w(0,1,0),At.DEFAULT_MATRIX_AUTO_UPDATE=!0,At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gb={type:"move"},Wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Gb)))}return l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Wu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=Od(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Wu(s,a,e+1/3),this.g=Wu(s,a,e),this.b=Wu(s,a,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Sg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return nt.workingToColorSpace(on.copy(this),e),65536*Math.round(Ze(255*on.r,0,255))+256*Math.round(Ze(255*on.g,0,255))+Math.round(Ze(255*on.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(on.copy(this),t);let n=on.r,r=on.g,a=on.b,s=Math.max(n,r,a),l=Math.min(n,r,a),o,c,u=(l+s)/2;if(l===s)o=0,c=0;else{let h=s-l;switch(c=u<=.5?h/(s+l):h/(2-s-l),s){case n:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-n)/h+2;break;case a:o=(n-r)/h+4}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e="srgb"){nt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Al);let n=Qs(vr.h,Al.h,t),r=Qs(vr.s,Al.s,t),a=Qs(vr.l,Al.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ue;Ue.NAMES=Sg;var ro=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new w,Ki=new w,qu=new w,Yi=new w,Aa=new w,Ra=new w,Yf=new w,Xu=new w,Ku=new w,Yu=new w,Ju=new gt,$u=new gt,Zu=new gt,Ei=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),si.subVectors(e,t),r.cross(si);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){si.subVectors(r,t),Ki.subVectors(n,t),qu.subVectors(e,t);let s=si.dot(si),l=si.dot(Ki),o=si.dot(qu),c=Ki.dot(Ki),u=Ki.dot(qu),h=s*c-l*l;if(h===0)return a.set(0,0,0),null;let p=1/h,f=(c*o-l*u)*p,d=(s*u-l*o)*p;return a.set(1-f-d,d,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yi)!==null&&Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,r,a,s,l,o){return this.getBarycoord(e,t,n,r,Yi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Yi.x),o.addScaledVector(s,Yi.y),o.addScaledVector(l,Yi.z),o)}static getInterpolatedAttribute(e,t,n,r,a,s){return Ju.setScalar(0),$u.setScalar(0),Zu.setScalar(0),Ju.fromBufferAttribute(e,t),$u.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ju,a.x),s.addScaledVector($u,a.y),s.addScaledVector(Zu,a.z),s}static isFrontFacing(e,t,n,r){return si.subVectors(n,t),Ki.subVectors(e,t),si.cross(Ki).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),.5*si.cross(Ki).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,l;Aa.subVectors(r,n),Ra.subVectors(a,n),Xu.subVectors(e,n);let o=Aa.dot(Xu),c=Ra.dot(Xu);if(o<=0&&c<=0)return t.copy(n);Ku.subVectors(e,r);let u=Aa.dot(Ku),h=Ra.dot(Ku);if(u>=0&&h<=u)return t.copy(r);let p=o*h-u*c;if(p<=0&&o>=0&&u<=0&&o-u>0)return s=o/(o-u),t.copy(n).addScaledVector(Aa,s);Yu.subVectors(e,a);let f=Aa.dot(Yu),d=Ra.dot(Yu);if(d>=0&&f<=d)return t.copy(a);let _=f*c-o*d;if(_<=0&&c>=0&&d<=0)return l=c/(c-d),t.copy(n).addScaledVector(Ra,l);let g=u*d-f*h;if(g<=0&&h-u>=0&&f-d>=0)return Yf.subVectors(a,r),l=(h-u)/(h-u+(f-d)),t.copy(r).addScaledVector(Yf,l);let m=1/(g+_+p);return s=_*m,l=p*m,t.copy(n).addScaledVector(Aa,s).addScaledVector(Ra,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_t=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,oi):oi.fromBufferAttribute(a,s),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Cl.subVectors(this.max,Gs),Ca.subVectors(e.a,Gs),Pa.subVectors(e.b,Gs),La.subVectors(e.c,Gs),xr.subVectors(Pa,Ca),yr.subVectors(La,Pa),Vr.subVectors(Ca,La);let t=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Vr.z,Vr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Vr.z,0,-Vr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Vr.y,Vr.x,0];return!!Qu(t,Ca,Pa,La,Cl)&&(t=[1,0,0,0,1,0,0,0,1],!!Qu(t,Ca,Pa,La,Cl)&&(Pl.crossVectors(xr,yr),t=[Pl.x,Pl.y,Pl.z],Qu(t,Ca,Pa,La,Cl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(oi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new w,new w,new w,new w,new w,new w,new w,new w],oi=new w,Rl=new _t,Ca=new w,Pa=new w,La=new w,xr=new w,yr=new w,Vr=new w,Gs=new w,Cl=new w,Pl=new w,jr=new w;function Qu(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){jr.fromArray(i,a);let l=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),o=e.dot(jr),c=t.dot(jr),u=n.dot(jr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var fw=Hb();function Hb(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[256|o]=32768,r[o]=24,r[256|o]=24):c<-14?(n[o]=1024>>-c-14,n[256|o]=1024>>-c-14|32768,r[o]=-c-1,r[256|o]=-c-1):c<=15?(n[o]=c+15<<10,n[256|o]=c+15<<10|32768,r[o]=13,r[256|o]=13):c<128?(n[o]=31744,n[256|o]=64512,r[o]=24,r[256|o]=24):(n[o]=31744,n[256|o]=64512,r[o]=13,r[256|o]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[o]=c|u}for(let o=1024;o<2048;++o)a[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var zt=new w,Ll=new ae,Vb=0,$t=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?$c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ll.fromBufferAttribute(this,t),Ll.applyMatrix3(e),this.setXY(t,Ll.x,Ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}};var ao=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var so=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},jb=new _t,Hs=new w,eh=new w,_n=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jb.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Hs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(eh)),this.expandByPoint(Hs.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wb=0,Yn=new Ge,th=new At,Ia=new w,kn=new _t,Vs=new _t,Jt=new w,pt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mb(e)?so:ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ye().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ia).negate(),this.translate(Ia.x,Ia.y,Ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];Vs.setFromBufferAttribute(l),this.morphTargetsRelative?(Jt.addVectors(kn.min,Vs.min),kn.expandByPoint(Jt),Jt.addVectors(kn.max,Vs.max),kn.expandByPoint(Jt)):(kn.expandByPoint(Vs.min),kn.expandByPoint(Vs.max))}kn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Jt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Jt));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Jt.fromBufferAttribute(l,c),o&&(Ia.fromBufferAttribute(e,c),Jt.add(Ia)),r=Math.max(r,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new w,o[D]=new w;let u=new w,h=new w,p=new w,f=new ae,d=new ae,_=new ae,g=new w,m=new w;function b(D,R,G){c[D]=c[R]=c[G]=1,u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,G),f.fromBufferAttribute(a,D),d.fromBufferAttribute(a,R),_.fromBufferAttribute(a,G),h.sub(u),p.sub(u),d.sub(f),_.sub(f);let N=1/(d.x*_.y-_.x*d.y);isFinite(N)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(p,-d.y).multiplyScalar(N),m.copy(p).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(N),l[D].add(g),l[R].add(g),l[G].add(g),o[D].add(m),o[R].add(m),o[G].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,R=v.length;D<R;++D){let G=v[D],N=G.start;for(let L=N,H=N+G.count;L<H;L+=3)b(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new w,y=new w,M=new w,S=new w;function P(D){M.fromBufferAttribute(r,D),S.copy(M);let R=l[D];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),y.crossVectors(S,R);let G=y.dot(o[D])<0?-1:1;s.setXYZW(D,x.x,x.y,x.z,G)}for(let D=0,R=n.count;D<R;++D)c[D]&&P(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new w,a=new w,s=new w,l=new w,o=new w,c=new w,u=new w,h=new w;if(e)for(let p=0,f=e.count;p<f;p+=3){let d=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),l.fromBufferAttribute(n,d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(u),o.add(u),c.add(u),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,p=new c.constructor(o.length*u),f=0,d=0;for(let _=0,g=o.length;_<g;_++){f=l.isInterleavedBufferAttribute?o[_]*l.data.stride+l.offset:o[_]*u;for(let m=0;m<u;m++)p[d++]=c[f++]}return new $t(p,u,h)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let o=e(r[l],n);t.setAttribute(l,o)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let u=0,h=c.length;u<h;u++){let p=e(c[u],n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let c=s[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let r={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,p=c.length;h<p;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[o]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new w,Er=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?$c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.data.array)}},nh=new w,qb=new w,Xb=new Ye,gn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nh.subVectors(n,t).cross(qb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(nh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xb.getNormalMatrix(e),r=this.coplanarPoint(nh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Da,Kb=0,bn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Be(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let o=a[l];delete o.metadata,s.push(o)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nr=class extends bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js=new w,Na=new w,Oa=new w,Fa=new ae,Ws=new ae,Eg=new Ge,Il=new w,qs=new w,Dl=new w,$f=new ae,ih=new ae,Zf=new ae,Tr=class extends At{constructor(e=new nr){if(super(),this.isSprite=!0,this.type="Sprite",Da===void 0){Da=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(t,5);Da.setIndex([0,1,2,0,2,3]),Da.setAttribute("position",new Er(n,3,0,!1)),Da.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=Da,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Na.setFromMatrixScale(this.matrixWorld),Eg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Oa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Na.multiplyScalar(-Oa.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;Nl(Il.set(-.5,-.5,0),Oa,s,Na,r,a),Nl(qs.set(.5,-.5,0),Oa,s,Na,r,a),Nl(Dl.set(.5,.5,0),Oa,s,Na,r,a),$f.set(0,0),ih.set(1,0),Zf.set(1,1);let l=e.ray.intersectTriangle(Il,qs,Dl,!1,js);if(l===null&&(Nl(qs.set(-.5,.5,0),Oa,s,Na,r,a),ih.set(0,1),l=e.ray.intersectTriangle(Il,Dl,qs,!1,js),l===null))return;let o=e.ray.origin.distanceTo(js);o<e.near||o>e.far||t.push({distance:o,point:js.clone(),uv:Ei.getInterpolation(js,Il,qs,Dl,$f,ih,Zf,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Nl(i,e,t,n,r,a){Fa.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ws.x=a*Fa.x-r*Fa.y,Ws.y=r*Fa.x+a*Fa.y):Ws.copy(Fa),i.copy(e),i.x+=Ws.x,i.y+=Ws.y,i.applyMatrix4(Eg)}var mw=new w,gw=new w;var $i=new w,rh=new w,Ol=new w,Fl=new w,Ai=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rh.copy(e).add(t).multiplyScalar(.5),Ol.copy(t).sub(e).normalize(),Fl.copy(this.origin).sub(rh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ol),l=Fl.dot(this.direction),o=-Fl.dot(Ol),c=Fl.lengthSq(),u=Math.abs(1-s*s),h,p,f,d;if(u>0)if(h=s*o-l,p=s*l-o,d=a*u,h>=0)if(p>=-d)if(p<=d){let _=1/u;h*=_,p*=_,f=h*(h+s*p+2*l)+p*(s*h+p+2*o)+c}else p=a,h=Math.max(0,-(s*p+l)),f=-h*h+p*(p+2*o)+c;else p=-a,h=Math.max(0,-(s*p+l)),f=-h*h+p*(p+2*o)+c;else p<=-d?(h=Math.max(0,-(-s*a+l)),p=h>0?-a:Math.min(Math.max(-a,-o),a),f=-h*h+p*(p+2*o)+c):p<=d?(h=0,p=Math.min(Math.max(-a,-o),a),f=p*(p+2*o)+c):(h=Math.max(0,-(s*a+l)),p=h>0?a:Math.min(Math.max(-a,-o),a),f=-h*h+p*(p+2*o)+c);else p=s>0?-a:a,h=Math.max(0,-(s*p+l)),f=-h*h+p*(p+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(rh).addScaledVector(Ol,p),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),r=$i.dot($i)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=n-s,o=n+s;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(a=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(a=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(l=(e.min.z-p.z)*h,o=(e.max.z-p.z)*h):(l=(e.max.z-p.z)*h,o=(e.min.z-p.z)*h),n>o||l>r?null:((l>n||n!=n)&&(n=l),(o<r||r!=r)&&(r=o),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-s.x,p=e.y-s.y,f=e.z-s.z,d=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=n.x-s.x,b=n.y-s.y,v=n.z-s.z,x=Math.abs(o),y=Math.abs(c),M=Math.abs(u),S,P,D,R,G,N,L,H,q,K,U,X;if(x>=y&&x>=M?(D=o,N=h,q=d,X=m,o>=0?(S=c,P=u,R=p,G=f,L=_,H=g,K=b,U=v):(S=u,P=c,R=f,G=p,L=g,H=_,K=v,U=b)):y>=M?(D=c,N=p,q=_,X=b,c>=0?(S=u,P=o,R=f,G=h,L=g,H=d,K=v,U=m):(S=o,P=u,R=h,G=f,L=d,H=g,K=m,U=v)):(D=u,N=f,q=g,X=v,u>=0?(S=o,P=c,R=h,G=p,L=d,H=_,K=m,U=b):(S=c,P=o,R=p,G=h,L=_,H=d,K=b,U=m)),D===0)return null;let le=S/D,de=P/D,Ee=R-le*N,J=G-de*N,he=L-le*q,pe=H-de*q,fe=K-le*X,Me=U-de*X,be=fe*pe-Me*he,Ce=Ee*Me-J*fe,De=he*J-pe*Ee;if(r){if(be<0||Ce<0||De<0)return null}else if((be<0||Ce<0||De<0)&&(be>0||Ce>0||De>0))return null;let ge=be+Ce+De;if(ge===0)return null;let ie=1/D*(be*N+Ce*q+De*X);return(ge>0?ie<0:ie>0)?null:this.at(ie/ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qf=new Ge,Wr=new Ai,Ul=new _n,em=new w,Bl=new w,kl=new w,zl=new w,ah=new w,Gl=new w,tm=new w,Hl=new w,lt=class extends At{constructor(e=new pt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Gl.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let u=l[o],h=a[o];u!==0&&(ah.fromBufferAttribute(h,e),s?Gl.addScaledVector(ah,u):Gl.addScaledVector(ah.sub(t),u))}t.add(Gl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(a),Wr.copy(e.ray).recast(e.near),Ul.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(Ul,em)===null||Wr.origin.distanceToSquared(em)>(e.far-e.near)**2))return;Qf.copy(a).invert(),Wr.copy(e.ray).applyMatrix4(Qf),n.boundingBox!==null&&Wr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Wr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,p=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(s))for(let d=0,_=p.length;d<_;d++){let g=p[d],m=s[g.materialIndex];for(let b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));b<v;b+=3)r=Vl(this,m,e,n,c,u,h,l.getX(b),l.getX(b+1),l.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);d<_;d+=3)r=Vl(this,s,e,n,c,u,h,l.getX(d),l.getX(d+1),l.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(o!==void 0)if(Array.isArray(s))for(let d=0,_=p.length;d<_;d++){let g=p[d],m=s[g.materialIndex];for(let b=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));b<v;b+=3)r=Vl(this,m,e,n,c,u,h,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);d<_;d+=3)r=Vl(this,s,e,n,c,u,h,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function Yb(i,e,t,n,r,a,s,l){let o;if(o=e.side===1?n.intersectTriangle(s,a,r,!0,l):n.intersectTriangle(r,a,s,e.side===0,l),o===null)return null;Hl.copy(l),Hl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hl);return c<t.near||c>t.far?null:{distance:c,point:Hl.clone(),object:i}}function Vl(i,e,t,n,r,a,s,l,o,c){i.getVertexPosition(l,Bl),i.getVertexPosition(o,kl),i.getVertexPosition(c,zl);let u=Yb(i,e,t,n,Bl,kl,zl,tm);if(u){let h=new w;Ei.getBarycoord(tm,Bl,kl,zl,h),r&&(u.uv=Ei.getInterpolatedAttribute(r,l,o,c,h,new ae)),a&&(u.uv1=Ei.getInterpolatedAttribute(a,l,o,c,h,new ae)),s&&(u.normal=Ei.getInterpolatedAttribute(s,l,o,c,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:l,b:o,c,normal:new w,materialIndex:0};Ei.getNormal(Bl,kl,zl,p.normal),u.face=p,u.barycoord=h}return u}var Xs=new gt,nm=new gt,im=new gt,Jb=new gt,rm=new Ge,jl=new w,sh=new _n,am=new Ge,oh=new Ai,oo=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _t),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingBox.expandByPoint(jl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingSphere.expandByPoint(jl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sh.copy(this.boundingSphere),sh.applyMatrix4(r),e.ray.intersectsSphere(sh)!==!1&&(am.copy(r).invert(),oh.copy(e.ray).applyMatrix4(am),this.boundingBox!==null&&oh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,oh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;nm.fromBufferAttribute(r.attributes.skinIndex,e),im.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Xs.copy(t),t.set(0,0,0,0)):(Xs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=im.getComponent(a);if(s!==0){let l=nm.getComponent(a);rm.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Jb.copy(Xs).applyMatrix4(rm),s)}}return t.isVector4&&(t.w=Xs.w),t.applyMatrix4(this.bindMatrixInverse)}},qa=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xa=class extends Ht{constructor(e=null,t=1,n=1,r,a,s,l,o,c=1003,u=1003,h,p){super(null,s,l,o,c,u,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sm=new Ge,$b=new Ge,lo=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let l=e[a]?e[a].matrixWorld:$b;sm.multiplyMatrices(l,t[a]),sm.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xa(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Be("Skeleton: No bone found with UUID:",a),s=new qa),this.bones.push(s),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},ir=class extends $t{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ua=new Ge,om=new Ge,Wl=[],lm=new _t,Zb=new Ge,Ks=new lt,Ys=new _n,co=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ua),lm.copy(e.boundingBox).applyMatrix4(Ua),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ua),Ys.copy(e.boundingSphere).applyMatrix4(Ua),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ua),om.multiplyMatrices(n,Ua),Ks.matrixWorld=om,Ks.raycast(e,Wl);for(let s=0,l=Wl.length;s<l;s++){let o=Wl[s];o.instanceId=a,o.object=this,t.push(o)}Wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let l=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qr=new _n,Qb=new ae(.5,.5),ql=new w,rr=class{constructor(e=new gn,t=new gn,n=new gn,r=new gn,a=new gn,s=new gn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],l=a[1],o=a[2],c=a[3],u=a[4],h=a[5],p=a[6],f=a[7],d=a[8],_=a[9],g=a[10],m=a[11],b=a[12],v=a[13],x=a[14],y=a[15];if(r[0].setComponents(c-s,f-u,m-d,y-b).normalize(),r[1].setComponents(c+s,f+u,m+d,y+b).normalize(),r[2].setComponents(c+l,f+h,m+_,y+v).normalize(),r[3].setComponents(c-l,f-h,m-_,y-v).normalize(),n)r[4].setComponents(o,p,g,x).normalize(),r[5].setComponents(c-o,f-p,m-g,y-x).normalize();else if(r[4].setComponents(c-o,f-p,m-g,y-x).normalize(),t===2e3)r[5].setComponents(c+o,f+p,m+g,y+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(o,p,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);let t=Qb.distanceTo(e.center);return qr.radius=.7071067811865476+t,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ql.x=r.normal.x>0?e.max.x:e.min.x,ql.y=r.normal.y>0?e.max.y:e.min.y,ql.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cm=new Ge,uo=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];cm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new rr),n[r].setFromProjectionMatrix(cm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var mh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let l=a[this.index];s.push(l),this.index++,l.start=e,l.count=t,l.z=n,l.index=r}reset(){this.list.length=0,this.index=0}},_w=new Ge,bw=new Ue(1,1,1),vw=new rr,xw=new uo,yw=new _t,Mw=new _n,Sw=new w,Ew=new w,Tw=new w,ww=new w,Aw=new mh,Rw=new lt;var Ri=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oc=new w,lc=new w,um=new Ge,Js=new Ai,Xl=new _n,lh=new w,hm=new w,Jr=class extends At{constructor(e=new pt,t=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)oc.fromBufferAttribute(t,r-1),lc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=oc.distanceTo(lc);e.setAttribute("lineDistance",new Ve(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(r),Xl.radius+=a,e.ray.intersectsSphere(Xl)===!1)return;um.copy(r).invert(),Js.copy(e.ray).applyMatrix4(um);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let d=p,_=f-1;d<_;d+=c){let g=u.getX(d),m=u.getX(d+1),b=Kl(this,e,Js,o,g,m,d);b&&t.push(b)}if(this.isLineLoop){let d=u.getX(f-1),_=u.getX(p),g=Kl(this,e,Js,o,d,_,f-1);g&&t.push(g)}}else{let p=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let d=p,_=f-1;d<_;d+=c){let g=Kl(this,e,Js,o,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=Kl(this,e,Js,o,f-1,p,f-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Kl(i,e,t,n,r,a,s){let l=i.geometry.attributes.position;if(oc.fromBufferAttribute(l,r),lc.fromBufferAttribute(l,a),t.distanceSqToSegment(oc,lc,lh,hm)>n)return;lh.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(lh);return o<e.near||o>e.far?void 0:{distance:o,point:hm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var dm=new w,pm=new w,ar=class extends Jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)dm.fromBufferAttribute(t,r),pm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+dm.distanceTo(pm);e.setAttribute("lineDistance",new Ve(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ho=class extends Jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ka=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fm=new Ge,gh=new Ai,Yl=new _n,Jl=new w,po=class extends At{constructor(e=new pt,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=a,e.ray.intersectsSphere(Yl)===!1)return;fm.copy(r).invert(),gh.copy(e.ray).applyMatrix4(fm);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);h<p;h++){let f=c.getX(h);Jl.fromBufferAttribute(u,f),mm(Jl,f,o,r,e,t,this)}else for(let h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);h<p;h++)Jl.fromBufferAttribute(u,h),mm(Jl,h,o,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function mm(i,e,t,n,r,a,s){let l=gh.distanceSqToPoint(i);if(l<t){let o=new w;gh.closestPointToPoint(i,o),o.applyMatrix4(n);let c=r.ray.origin.distanceTo(o);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var fo=class extends Ht{constructor(e=[],t=301,n,r,a,s,l,o,c,u){super(e,t,n,r,a,s,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ya=class extends Ht{constructor(e,t,n,r,a,s,l,o,c){super(e,t,n,r,a,s,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sr=class extends Ht{constructor(e,t,n=1014,r,a,s,l=1003,o=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends sr{constructor(e,t=1014,n=301,r,a,s=1003,l=1003,o,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},go=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ci=class i extends pt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let o=[],c=[],u=[],h=[],p=0,f=0;function d(_,g,m,b,v,x,y,M,S,P,D){let R=x/S,G=y/P,N=x/2,L=y/2,H=M/2,q=S+1,K=P+1,U=0,X=0,le=new w;for(let de=0;de<K;de++){let Ee=de*G-L;for(let J=0;J<q;J++){let he=J*R-N;le[_]=he*b,le[g]=Ee*v,le[m]=H,c.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[m]=M>0?1:-1,u.push(le.x,le.y,le.z),h.push(J/S),h.push(1-de/P),U+=1}}for(let de=0;de<P;de++)for(let Ee=0;Ee<S;Ee++){let J=p+Ee+q*de,he=p+Ee+q*(de+1),pe=p+(Ee+1)+q*(de+1),fe=p+(Ee+1)+q*de;o.push(J,he,fe),o.push(he,pe,fe),X+=6}l.addGroup(f,X,D),f+=X,p+=U}d("z","y","x",-1,-1,n,t,e,s,a,0),d("z","y","x",1,-1,n,t,-e,s,a,1),d("x","z","y",1,1,e,n,t,r,s,2),d("x","z","y",1,-1,e,n,-t,r,s,3),d("x","y","z",1,-1,e,t,n,r,a,4),d("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$r=class i extends pt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],l=[],o=[],c=[],u=t/2,h=Math.PI/2*e,p=t,f=2*h+p,d=2*n+a,_=r+1,g=new w,m=new w;for(let b=0;b<=d;b++){let v=0,x=0,y=0,M=0;if(b<=n){let D=b/n,R=D*Math.PI/2;x=-u-e*Math.cos(R),y=e*Math.sin(R),M=-e*Math.cos(R),v=D*h}else if(b<=n+a){let D=(b-n)/a;x=D*t-u,y=e,M=0,v=h+D*p}else{let D=(b-n-a)/n,R=D*Math.PI/2;x=u+e*Math.sin(R),y=e*Math.cos(R),M=e*Math.sin(R),v=h+p+D*h}let S=Math.max(0,Math.min(1,v/f)),P=0;b===0?P=.5/r:b===d&&(P=-.5/r);for(let D=0;D<=r;D++){let R=D/r,G=R*Math.PI*2,N=Math.sin(G),L=Math.cos(G);m.x=-y*L,m.y=x,m.z=y*N,l.push(m.x,m.y,m.z),g.set(-y*L,M,y*N),g.normalize(),o.push(g.x,g.y,g.z),c.push(R+P,S)}if(b>0){let D=(b-1)*_;for(let R=0;R<r;R++){let G=D+R,N=D+R+1,L=b*_+R,H=b*_+R+1;s.push(G,N,L),s.push(N,H,L)}}}this.setIndex(s),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ja=class i extends pt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],o=[],c=new w,u=new ae;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(s[p]/e+1)/2,u.y=(s[p+1]/e+1)/2,o.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ui=class i extends pt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,l=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:o};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],f=[],d=0,_=[],g=n/2,m=0;function b(v){let x=d,y=new ae,M=new w,S=0,P=v===!0?e:t,D=v===!0?1:-1;for(let G=1;G<=r;G++)h.push(0,g*D,0),p.push(0,D,0),f.push(.5,.5),d++;let R=d;for(let G=0;G<=r;G++){let N=G/r*o+l,L=Math.cos(N),H=Math.sin(N);M.x=P*H,M.y=g*D,M.z=P*L,h.push(M.x,M.y,M.z),p.push(0,D,0),y.x=.5*L+.5,y.y=.5*H*D+.5,f.push(y.x,y.y),d++}for(let G=0;G<r;G++){let N=x+G,L=R+G;v===!0?u.push(L,L+1,N):u.push(L+1,L,N),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}(function(){let v=new w,x=new w,y=0,M=(t-e)/n;for(let S=0;S<=a;S++){let P=[],D=S/a,R=D*(t-e)+e;for(let G=0;G<=r;G++){let N=G/r,L=N*o+l,H=Math.sin(L),q=Math.cos(L);x.x=R*H,x.y=-D*n+g,x.z=R*q,h.push(x.x,x.y,x.z),v.set(H,M,q).normalize(),p.push(v.x,v.y,v.z),f.push(N,1-D),P.push(d++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<a;P++){let D=_[P][S],R=_[P+1][S],G=_[P+1][S+1],N=_[P][S+1];(e>0||P!==0)&&(u.push(D,R,N),y+=3),(t>0||P!==a-1)&&(u.push(R,G,N),y+=3)}c.addGroup(m,y,0),m+=y})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(p,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cc=class i extends ui{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,n,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class i extends pt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function l(f,d,_,g){let m=g+1,b=[];for(let v=0;v<=m;v++){b[v]=[];let x=f.clone().lerp(_,v/m),y=d.clone().lerp(_,v/m),M=m-v;for(let S=0;S<=M;S++)b[v][S]=S===0&&v===m?x:x.clone().lerp(y,S/M)}for(let v=0;v<m;v++)for(let x=0;x<2*(m-v)-1;x++){let y=Math.floor(x/2);x%2==0?(o(b[v][y+1]),o(b[v+1][y]),o(b[v][y])):(o(b[v][y+1]),o(b[v+1][y+1]),o(b[v+1][y]))}}function o(f){a.push(f.x,f.y,f.z)}function c(f,d){let _=3*f;d.x=e[_+0],d.y=e[_+1],d.z=e[_+2]}function u(f,d,_,g){g<0&&f.x===1&&(s[d]=f.x-1),_.x===0&&_.z===0&&(s[d]=g/2/Math.PI+.5)}function h(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let d=new w,_=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],_),c(t[m+2],g),l(d,_,g,f)})(r),(function(f){let d=new w;for(let _=0;_<a.length;_+=3)d.x=a[_+0],d.y=a[_+1],d.z=a[_+2],d.normalize().multiplyScalar(f),a[_+0]=d.x,a[_+1]=d.y,a[_+2]=d.z})(n),(function(){let f=new w;for(let d=0;d<a.length;d+=3){f.x=a[d+0],f.y=a[d+1],f.z=a[d+2];let _=h(f)/2/Math.PI+.5,g=p(f)/Math.PI+.5;s.push(_,1-g)}(function(){let d=new w,_=new w,g=new w,m=new w,b=new ae,v=new ae,x=new ae;for(let y=0,M=0;y<a.length;y+=9,M+=6){d.set(a[y+0],a[y+1],a[y+2]),_.set(a[y+3],a[y+4],a[y+5]),g.set(a[y+6],a[y+7],a[y+8]),b.set(s[M+0],s[M+1]),v.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),m.copy(d).add(_).add(g).divideScalar(3);let S=h(m);u(b,M+0,d,S),u(v,M+2,_,S),u(x,M+4,g,S)}})(),(function(){for(let d=0;d<s.length;d+=6){let _=s[d+0],g=s[d+2],m=s[d+4],b=Math.max(_,g,m),v=Math.min(_,g,m);b>.9&&v<.1&&(_<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),m<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(a.slice(),3)),this.setAttribute("uv",new Ve(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},uc=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$l=new w,Zl=new w,ch=new w,Ql=new Ei,$a=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ka*t),s=e.getIndex(),l=e.getAttribute("position"),o=s?s.count:l.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),p=new Map,f=[];for(let d=0;d<o;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:_,b:g,c:m}=Ql;if(_.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),m.fromBufferAttribute(l,c[2]),Ql.getNormal(ch),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let b=0;b<3;b++){let v=(b+1)%3,x=h[b],y=h[v],M=Ql[u[b]],S=Ql[u[v]],P=`${x}_${y}`,D=`${y}_${x}`,R=p.get(D);R?(ch.dot(R.normal)<=a&&(f.push(M.x,M.y,M.z),f.push(S.x,S.y,S.z)),p.set(D,null)):p.has(P)||p.set(P,{index0:c[b],index1:c[v],normal:ch.clone()})}}for(let d of p.values())if(d){let{index0:_,index1:g}=d;$l.fromBufferAttribute(l,_),Zl.fromBufferAttribute(l,g),f.push($l.x,$l.y,$l.z),f.push(Zl.x,Zl.y,Zl.z)}this.setAttribute("position",new Ve(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let l,o=0,c=a-1;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-s,l<0)o=r+1;else{if(!(l>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),o=t||(s.isVector2?new ae:new w);return o.copy(l).sub(s).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],l=new w,o=new Ge;for(let f=0;f<=e;f++){let d=f/e;r[f]=this.getTangentAt(d,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),l.crossVectors(r[f-1],r[f]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(Ze(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(o.makeRotationAxis(l,d))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(Ze(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(f=-f);for(let d=1;d<=e;d++)a[d].applyMatrix4(o.makeRotationAxis(r[d],f*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Za=class extends Gn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new ae){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=o-this.aX,f=c-this.aY;o=p*u-f*h+this.aX,c=p*h+f*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends Za{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function kd(){let i=0,e=0,t=0,n=0;function r(a,s,l,o){i=a,e=l,t=-3*a+3*s-2*l-o,n=2*a-2*s+l+o}return{initCatmullRom:function(a,s,l,o,c){r(s,l,c*(l-a),c*(o-s))},initNonuniformCatmullRom:function(a,s,l,o,c,u,h){let p=(s-a)/c-(l-a)/(c+u)+(l-s)/u,f=(l-s)/u-(o-s)/(u+h)+(o-l)/h;p*=u,f*=u,r(s,l,p,f)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var gm=new w,_m=new w,uh=new kd,hh=new kd,dh=new kd,dc=class extends Gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,o,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?l=r[(c-1)%a]:(_m.subVectors(r[0],r[1]).add(r[0]),l=_m);let h=r[c%a],p=r[(c+1)%a];if(this.closed||c+2<a?o=r[(c+2)%a]:(gm.subVectors(r[a-1],r[a-2]).add(r[a-1]),o=gm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(o),f);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),uh.initNonuniformCatmullRom(l.x,h.x,p.x,o.x,d,_,g),hh.initNonuniformCatmullRom(l.y,h.y,p.y,o.y,d,_,g),dh.initNonuniformCatmullRom(l.z,h.z,p.z,o.z,d,_,g)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(l.x,h.x,p.x,o.x,this.tension),hh.initCatmullRom(l.y,h.y,p.y,o.y,this.tension),dh.initCatmullRom(l.z,h.z,p.z,o.z,this.tension));return n.set(uh.calc(u),hh.calc(u),dh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bm(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),l=i*i;return(2*t-2*n+a+s)*(i*l)+(-3*t+3*n-2*a-s)*l+a*i+t}function ev(i,e){let t=1-i;return t*t*e}function tv(i,e){return 2*(1-i)*i*e}function nv(i,e){return i*i*e}function eo(i,e,t,n){return ev(i,e)+tv(i,t)+nv(i,n)}function iv(i,e){let t=1-i;return t*t*t*e}function rv(i,e){let t=1-i;return 3*t*t*i*e}function av(i,e){return 3*(1-i)*i*i*e}function sv(i,e){return i*i*i*e}function to(i,e,t,n,r){return iv(i,e)+rv(i,t)+av(i,n)+sv(i,r)}var _o=class extends Gn{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(to(e,r.x,a.x,s.x,l.x),to(e,r.y,a.y,s.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends Gn{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(to(e,r.x,a.x,s.x,l.x),to(e,r.y,a.y,s.y,l.y),to(e,r.z,a.z,s.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends Gn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends Gn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Gn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(eo(e,r.x,a.x,s.x),eo(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Gn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(eo(e,r.x,a.x,s.x),eo(e,r.y,a.y,s.y),eo(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,o=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(bm(l,o.x,c.x,u.x,h.x),bm(l,o.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:dc,CubicBezierCurve:_o,CubicBezierCurve3:pc,EllipseCurve:Za,LineCurve:bo,LineCurve3:fc,QuadraticBezierCurve:vo,QuadraticBezierCurve3:xo,SplineCurve:yo}),gc=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,l=this.curves[a],o=l.getLength(),c=o===0?0:1-s/o;return l.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new mc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Mo=class extends gc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new vo(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let l=new _o(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,l,o),this}absellipse(e,t,n,r,a,s,l,o){let c=new Za(e,t,n,r,a,s,l,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},So=class extends Mo{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Mo().fromJSON(r))}return this}};function ov(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Tg(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,o,c;if(n&&(a=dv(i,e,a,t)),i.length>80*t){l=i[0],o=i[1];let u=l,h=o;for(let p=t;p<r;p+=t){let f=i[p],d=i[p+1];f<l&&(l=f),d<o&&(o=d),f>u&&(u=f),d>h&&(h=d)}c=Math.max(u-l,h-o),c=c!==0?32767/c:0}return Eo(a,s,t,l,o,c,0),s}function Tg(i,e,t,n,r){let a;if(r===Sv(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=vm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=vm(s/n|0,i[s],i[s+1],a);return a&&Qa(a,a.next)&&(wo(a),a=a.next),a}function Zr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Qa(n,n.next)&&Lt(n.prev,n,n.next)!==0)n=n.next;else{if(wo(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Eo(i,e,t,n,r,a,s){if(!i)return;!s&&a&&_v(i,n,r,a);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(a?cv(i,n,r,a):lv(i))e.push(o.i,i.i,c.i),wo(i),i=c.next,l=c.next;else if((i=c)===l){s?s===1?Eo(i=uv(Zr(i),e),e,t,n,r,a,2):s===2&&hv(i,e,t,n,r,a):Eo(Zr(i),e,t,n,r,a,1);break}}}function lv(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(l,o,c),p=Math.max(r,a,s),f=Math.max(l,o,c),d=n.next;for(;d!==e;){if(d.x>=u&&d.x<=p&&d.y>=h&&d.y<=f&&$s(r,l,a,o,s,c,d.x,d.y)&&Lt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function cv(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Lt(r,a,s)>=0)return!1;let l=r.x,o=a.x,c=s.x,u=r.y,h=a.y,p=s.y,f=Math.min(l,o,c),d=Math.min(u,h,p),_=Math.max(l,o,c),g=Math.max(u,h,p),m=_h(f,d,e,t,n),b=_h(_,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&$s(l,u,o,h,c,p,v.x,v.y)&&Lt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&$s(l,u,o,h,c,p,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&$s(l,u,o,h,c,p,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&$s(l,u,o,h,c,p,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function uv(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Qa(n,r)&&Ag(n,t,t.next,r)&&To(n,r)&&To(r,n)&&(e.push(n.i,t.i,r.i),wo(t),wo(t.next),t=i=r),t=t.next}while(t!==i);return Zr(t)}function hv(i,e,t,n,r,a){let s=i;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&xv(s,l)){let o=Rg(s,l);return s=Zr(s,s.next),o=Zr(o,o.next),Eo(s,e,t,n,r,a,0),void Eo(o,e,t,n,r,a,0)}l=l.next}s=s.next}while(s!==i)}function dv(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let l=Tg(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);l===l.next&&(l.steiner=!0),r.push(vv(l))}r.sort(pv);for(let a=0;a<r.length;a++)t=fv(r[a],t);return t}function pv(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function fv(i,e){let t=mv(i,e);if(!t)return e;let n=Rg(t,i);return Zr(n,n.next),Zr(t,t.next)}function mv(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(Qa(i,t))return t;do{if(Qa(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&wg(r<c?n:s,r,o,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);To(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&gv(a,t)))&&(a=t,u=h)}t=t.next}while(t!==l);return a}function gv(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function _v(i,e,t,n){let r=i;do r.z===0&&(r.z=_h(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,bv(r)}function bv(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,l=0;for(let c=0;c<t&&(l++,s=s.nextZ,s);c++);let o=t;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,l--):(n=s,s=s.nextZ,o--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function _h(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wg(i,e,t,n,r,a,s,l){return(r-s)*(e-l)>=(i-s)*(a-l)&&(i-s)*(n-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(n-l)}function $s(i,e,t,n,r,a,s,l){return!(i===s&&e===l)&&wg(i,e,t,n,r,a,s,l)}function xv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yv(i,e)&&(To(i,e)&&To(e,i)&&Mv(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||Qa(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qa(i,e){return i.x===e.x&&i.y===e.y}function Ag(i,e,t,n){let r=tc(Lt(i,e,t)),a=tc(Lt(i,e,n)),s=tc(Lt(t,n,i)),l=tc(Lt(t,n,e));return r!==a&&s!==l||!(r!==0||!ec(i,t,e))||!(a!==0||!ec(i,n,e))||!(s!==0||!ec(t,i,n))||!(l!==0||!ec(t,e,n))}function ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tc(i){return i>0?1:i<0?-1:0}function yv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ag(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function To(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Mv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rg(i,e){let t=bh(i.i,i.x,i.y),n=bh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function vm(i,e,t,n){let r=bh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sv(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var vh=class{static triangulate(e,t,n=2){return ov(e,t,n)}},Ti=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];xm(e),ym(n,e);let s=e.length;t.forEach(xm);for(let o=0;o<t.length;o++)r.push(s),s+=t[o].length,ym(n,t[o]);let l=vh.triangulate(n,r);for(let o=0;o<l.length;o+=3)a.push(l.slice(o,o+3));return a}};function xm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ym(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _c=class i extends pt{constructor(e=new So([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let l=0,o=e.length;l<o;l++)s(e[l]);function s(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Ev,v,x,y,M,S,P=!1;if(m){v=m.getSpacedPoints(u),P=!0,p=!1;let ie=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(u,ie),y=new w,M=new w,S=new w}p||(g=0,f=0,d=0,_=0);let D=l.extractPoints(c),R=D.shape,G=D.holes;if(!Ti.isClockWise(R)){R=R.reverse();for(let ie=0,me=G.length;ie<me;ie++){let O=G[ie];Ti.isClockWise(O)&&(G[ie]=O.reverse())}}function N(ie){let me=10000000000000001e-36,O=ie[0];for(let ee=1;ee<=ie.length;ee++){let T=ee%ie.length,E=ie[T],I=E.x-O.x,W=E.y-O.y,k=I*I+W*W,Y=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(O.x),Math.abs(O.y));k<=me*Y*Y?(ie.splice(T,1),ee--):O=E}}N(R),G.forEach(N);let L=G.length,H=R;for(let ie=0;ie<L;ie++){let me=G[ie];R=R.concat(me)}function q(ie,me,O){return me||We("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(me,O)}let K=R.length;function U(ie,me,O){let ee,T,E,I=ie.x-me.x,W=ie.y-me.y,k=O.x-ie.x,Y=O.y-ie.y,Z=I*I+W*W,F=I*Y-W*k;if(Math.abs(F)>Number.EPSILON){let se=Math.sqrt(Z),ye=Math.sqrt(k*k+Y*Y),Te=me.x-W/se,ce=me.y+I/se,qe=((O.x-Y/ye-Te)*Y-(O.y+k/ye-ce)*k)/(I*Y-W*k);ee=Te+I*qe-ie.x,T=ce+W*qe-ie.y;let Ae=ee*ee+T*T;if(Ae<=2)return new ae(ee,T);E=Math.sqrt(Ae/2)}else{let se=!1;I>Number.EPSILON?k>Number.EPSILON&&(se=!0):I<-Number.EPSILON?k<-Number.EPSILON&&(se=!0):Math.sign(W)===Math.sign(Y)&&(se=!0),se?(ee=-W,T=I,E=Math.sqrt(Z)):(ee=I,T=W,E=Math.sqrt(Z/2))}return new ae(ee/E,T/E)}let X=[];for(let ie=0,me=H.length,O=me-1,ee=ie+1;ie<me;ie++,O++,ee++)O===me&&(O=0),ee===me&&(ee=0),X[ie]=U(H[ie],H[O],H[ee]);let le=[],de,Ee,J=X.concat();for(let ie=0,me=L;ie<me;ie++){let O=G[ie];de=[];for(let ee=0,T=O.length,E=T-1,I=ee+1;ee<T;ee++,E++,I++)E===T&&(E=0),I===T&&(I=0),de[ee]=U(O[ee],O[E],O[I]);le.push(de),J=J.concat(de)}if(g===0)Ee=Ti.triangulateShape(H,G);else{let ie=[],me=[];for(let O=0;O<g;O++){let ee=O/g,T=f*Math.cos(ee*Math.PI/2),E=d*Math.sin(ee*Math.PI/2)+_;for(let I=0,W=H.length;I<W;I++){let k=q(H[I],X[I],E);Me(k.x,k.y,-T),ee===0&&ie.push(k)}for(let I=0,W=L;I<W;I++){let k=G[I];de=le[I];let Y=[];for(let Z=0,F=k.length;Z<F;Z++){let se=q(k[Z],de[Z],E);Me(se.x,se.y,-T),ee===0&&Y.push(se)}ee===0&&me.push(Y)}}Ee=Ti.triangulateShape(ie,me)}let he=Ee.length,pe=d+_;for(let ie=0;ie<K;ie++){let me=p?q(R[ie],J[ie],pe):R[ie];P?(M.copy(x.normals[0]).multiplyScalar(me.x),y.copy(x.binormals[0]).multiplyScalar(me.y),S.copy(v[0]).add(M).add(y),Me(S.x,S.y,S.z)):Me(me.x,me.y,0)}for(let ie=1;ie<=u;ie++)for(let me=0;me<K;me++){let O=p?q(R[me],J[me],pe):R[me];P?(M.copy(x.normals[ie]).multiplyScalar(O.x),y.copy(x.binormals[ie]).multiplyScalar(O.y),S.copy(v[ie]).add(M).add(y),Me(S.x,S.y,S.z)):Me(O.x,O.y,h/u*ie)}for(let ie=g-1;ie>=0;ie--){let me=ie/g,O=f*Math.cos(me*Math.PI/2),ee=d*Math.sin(me*Math.PI/2)+_;for(let T=0,E=H.length;T<E;T++){let I=q(H[T],X[T],ee);Me(I.x,I.y,h+O)}for(let T=0,E=G.length;T<E;T++){let I=G[T];de=le[T];for(let W=0,k=I.length;W<k;W++){let Y=q(I[W],de[W],ee);P?Me(Y.x,Y.y+v[u-1].y,v[u-1].x+O):Me(Y.x,Y.y,h+O)}}}function fe(ie,me){let O=ie.length;for(;--O>=0;){let ee=O,T=O-1;T<0&&(T=ie.length-1);for(let E=0,I=u+2*g;E<I;E++){let W=K*E,k=K*(E+1);Ce(me+ee+W,me+T+W,me+T+k,me+ee+k)}}}function Me(ie,me,O){o.push(ie),o.push(me),o.push(O)}function be(ie,me,O){De(ie),De(me),De(O);let ee=r.length/3,T=b.generateTopUV(n,r,ee-3,ee-2,ee-1);ge(T[0]),ge(T[1]),ge(T[2])}function Ce(ie,me,O,ee){De(ie),De(me),De(ee),De(me),De(O),De(ee);let T=r.length/3,E=b.generateSideWallUV(n,r,T-6,T-3,T-2,T-1);ge(E[0]),ge(E[1]),ge(E[3]),ge(E[1]),ge(E[2]),ge(E[3])}function De(ie){r.push(o[3*ie+0]),r.push(o[3*ie+1]),r.push(o[3*ie+2])}function ge(ie){a.push(ie.x),a.push(ie.y)}(function(){let ie=r.length/3;if(p){let me=0,O=K*me;for(let ee=0;ee<he;ee++){let T=Ee[ee];be(T[2]+O,T[1]+O,T[0]+O)}me=u+2*g,O=K*me;for(let ee=0;ee<he;ee++){let T=Ee[ee];be(T[0]+O,T[1]+O,T[2]+O)}}else{for(let me=0;me<he;me++){let O=Ee[me];be(O[2],O[1],O[0])}for(let me=0;me<he;me++){let O=Ee[me];be(O[0]+K*u,O[1]+K*u,O[2]+K*u)}}n.addGroup(ie,r.length/3-ie,0)})(),(function(){let ie=r.length/3,me=0;fe(H,me),me+=H.length;for(let O=0,ee=G.length;O<ee;O++){let T=G[O];fe(T,me),me+=T.length}n.addGroup(ie,r.length/3-ie,1)})()}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Tv(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];n.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new mc[r.type]().fromJSON(r)),new i(n,e.options)}},Ev={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],l=e[3*n],o=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new ae(a,s),new ae(l,o),new ae(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],l=e[3*t+1],o=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],p=e[3*r],f=e[3*r+1],d=e[3*r+2],_=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(l-u)<Math.abs(s-c)?[new ae(s,1-o),new ae(c,1-h),new ae(p,1-d),new ae(_,1-m)]:[new ae(l,1-o),new ae(u,1-h),new ae(f,1-d),new ae(g,1-m)]}};function Tv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bc=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},es=class i extends pt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ze(r,0,2*Math.PI);let a=[],s=[],l=[],o=[],c=[],u=1/t,h=new w,p=new ae,f=new w,d=new w,_=new w,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=1*m,f.y=-g,f.z=0*m,_.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=1*m,f.y=-g,f.z=0*m,d.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),o.push(f.x,f.y,f.z),_.copy(d)}for(let b=0;b<=t;b++){let v=n+b*u*r,x=Math.sin(v),y=Math.cos(v);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*x,h.y=e[M].y,h.z=e[M].x*y,s.push(h.x,h.y,h.z),p.x=b/t,p.y=M/(e.length-1),l.push(p.x,p.y);let S=o[3*M+0]*x,P=o[3*M+1],D=o[3*M+0]*y;c.push(S,P,D)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let x=v+b*e.length,y=x,M=x+e.length,S=x+e.length+1,P=x+1;a.push(y,M,P),a.push(S,P,M)}this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(l,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},vc=class i extends wr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ts=class i extends pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(n),o=Math.floor(r),c=l+1,u=o+1,h=e/l,p=t/o,f=[],d=[],_=[],g=[];for(let m=0;m<u;m++){let b=m*p-s;for(let v=0;v<c;v++){let x=v*h-a;d.push(x,-b,0),_.push(0,0,1),g.push(v/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let b=0;b<l;b++){let v=b+c*m,x=b+c*(m+1),y=b+1+c*(m+1),M=b+1+c*m;f.push(v,x,M),f.push(x,y,M)}this.setIndex(f),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xc=class i extends pt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let l=[],o=[],c=[],u=[],h=e,p=(t-e)/(r=Math.max(1,r)),f=new w,d=new ae;for(let _=0;_<=r;_++){for(let g=0;g<=n;g++){let m=a+g/n*s;f.x=h*Math.cos(m),f.y=h*Math.sin(m),o.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(f.x/t+1)/2,d.y=(f.y/t+1)/2,u.push(d.x,d.y)}h+=p}for(let _=0;_<r;_++){let g=_*(n+1);for(let m=0;m<n;m++){let b=m+g,v=b,x=b+n+1,y=b+n+2,M=b+1;l.push(v,x,M),l.push(x,y,M)}}this.setIndex(l),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},yc=class i extends pt{constructor(e=new So([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(l,o,u),l+=o,o=0;function c(u){let h=r.length/3,p=u.extractPoints(t),f=p.shape,d=p.holes;Ti.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=d.length;g<m;g++){let b=d[g];Ti.isClockWise(b)===!0&&(d[g]=b.reverse())}let _=Ti.triangulateShape(f,d);for(let g=0,m=d.length;g<m;g++){let b=d[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,m=_.length;g<m;g++){let b=_[g],v=b[0]+h,x=b[1]+h,y=b[2]+h;n.push(v,x,y),o+=3}}this.setIndex(n),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return wv(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function wv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Ar=class i extends pt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(s+l,Math.PI),c=0,u=[],h=new w,p=new w,f=[],d=[],_=[],g=[];for(let m=0;m<=n;m++){let b=[],v=m/n,x=s+v*l,y=e*Math.cos(x),M=Math.sqrt(e*e-y*y),S=0;m===0&&s===0?S=.5/t:m===n&&o===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){let D=P/t,R=r+D*a;h.x=-M*Math.cos(R),h.y=y,h.z=M*Math.sin(R),d.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),g.push(D+S,1-v),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let v=u[m][b+1],x=u[m][b],y=u[m+1][b],M=u[m+1][b+1];(m!==0||s>0)&&f.push(v,x,M),(m!==n-1||o<Math.PI)&&f.push(x,y,M)}this.setIndex(f),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mc=class i extends wr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sc=class i extends pt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,l=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],u=[],h=[],p=new w,f=new w,d=new w;for(let _=0;_<=n;_++){let g=s+_/n*l;for(let m=0;m<=r;m++){let b=m/r*a;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),p.x=e*Math.cos(b),p.y=e*Math.sin(b),d.subVectors(f,p).normalize(),u.push(d.x,d.y,d.z),h.push(m/r),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,b=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,x=(r+1)*_+g;o.push(m,b,x),o.push(b,v,x)}this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ec=class i extends pt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let l=[],o=[],c=[],u=[],h=new w,p=new w,f=new w,d=new w,_=new w,g=new w,m=new w;for(let v=0;v<=n;++v){let x=v/n*a*Math.PI*2;b(x,a,s,e,f),b(x+.01,a,s,e,d),g.subVectors(d,f),m.addVectors(d,f),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let y=0;y<=r;++y){let M=y/r*Math.PI*2,S=-t*Math.cos(M),P=t*Math.sin(M);h.x=f.x+(S*m.x+P*_.x),h.y=f.y+(S*m.y+P*_.y),h.z=f.z+(S*m.z+P*_.z),o.push(h.x,h.y,h.z),p.subVectors(h,f).normalize(),c.push(p.x,p.y,p.z),u.push(v/n),u.push(y/r)}}for(let v=1;v<=n;v++)for(let x=1;x<=r;x++){let y=(r+1)*(v-1)+(x-1),M=(r+1)*v+(x-1),S=(r+1)*v+x,P=(r+1)*(v-1)+x;l.push(y,M,P),l.push(M,S,P)}function b(v,x,y,M,S){let P=Math.cos(v),D=Math.sin(v),R=y/x*v,G=Math.cos(R);S.x=M*(2+G)*.5*P,S.y=M*(2+G)*D*.5,S.z=M*Math.sin(R)*.5}this.setIndex(l),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Tc=class i extends pt{constructor(e=new xo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new w,o=new w,c=new ae,u=new w,h=[],p=[],f=[],d=[];function _(g){u=e.getPointAt(g/t,u);let m=s.normals[g],b=s.binormals[g];for(let v=0;v<=r;v++){let x=v/r*Math.PI*2,y=Math.sin(x),M=-Math.cos(x);o.x=M*m.x+y*b.x,o.y=M*m.y+y*b.y,o.z=M*m.z+y*b.z,o.normalize(),p.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,h.push(l.x,l.y,l.z)}}(function(){for(let g=0;g<t;g++)_(g);_(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let b=(r+1)*(g-1)+(m-1),v=(r+1)*g+(m-1),x=(r+1)*g+m,y=(r+1)*(g-1)+m;d.push(b,v,y),d.push(v,x,y)}})()})(),this.setIndex(d),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(p,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},wc=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,l=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:l.count,materialIndex:0}]);for(let c=0,u=o.length;c<u;++c){let h=o[c],p=h.start;for(let f=p,d=p+h.count;f<d;f+=3)for(let _=0;_<3;_++){let g=l.getX(f+_),m=l.getX(f+(_+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),Mm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,o=s.count/3;l<o;l++)for(let c=0;c<3;c++){let u=3*l+c,h=3*l+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),Mm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Mm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Cw=Object.freeze({__proto__:null,BoxGeometry:ci,CapsuleGeometry:$r,CircleGeometry:Ja,ConeGeometry:cc,CylinderGeometry:ui,DodecahedronGeometry:uc,EdgesGeometry:$a,ExtrudeGeometry:_c,IcosahedronGeometry:bc,LatheGeometry:es,OctahedronGeometry:vc,PlaneGeometry:ts,PolyhedronGeometry:wr,RingGeometry:xc,ShapeGeometry:yc,SphereGeometry:Ar,TetrahedronGeometry:Mc,TorusGeometry:Sc,TorusKnotGeometry:Ec,TubeGeometry:Tc,WireframeGeometry:wc});function sa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Sm(r))r.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Sm(r[0])){let a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=sa(i[t]);for(let r in n)e[r]=n[r]}return e}function Sm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Av(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Cg={clone:sa,merge:cn},Rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rv,this.fragmentShader=Cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=Av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ac=class extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qr=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends Qr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rc=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Zs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Pv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function Em(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let l=t[a]*e;for(let o=0;o!==e;++o)r[s++]=i[l+o]}return r}function Lv(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Ci=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let o=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let l=n+s>>>1;e<t[l]?s=l:n=l+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends Ci{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],o=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,l=2*t-n;break;case 2402:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*n-t;break;case 2402:s=1,o=n+r[1]-r[0];break;default:s=e-1,o=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-t)/(r-t),_=d*d,g=_*d,m=-p*g+2*p*_-p*d,b=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*d+1,v=(-1-f)*g+(1.5+f)*_+.5*d,x=f*g-f*_;for(let y=0;y!==l;++y)a[y]=m*s[u+y]+b*s[c+y]+v*s[o+y]+x*s[h+y];return a}},Lc=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(r-t),h=1-u;for(let p=0;p!==l;++p)a[p]=s[c+p]*h+s[o+p]*u;return a}},Ic=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Dc=class extends Ci{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-t)/(r-t),_=1-d;for(let g=0;g!==l;++g)a[g]=s[c+g]*_+s[o+g]*d;return a}let p=2*l,f=e-1;for(let d=0;d!==l;++d){let _=s[c+d],g=s[o+d],m=f*p+2*d,b=h[m],v=h[m+1],x=e*p+2*d,y=u[x],M=u[x+1],S=Dv(n,t,b,y,r);a[d]=Pg(S,_,v,M,g)}return a}};function Pg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function Iv(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function Dv(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let l=Pg(a,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;let o=Iv(a,e,t,n,r);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var Cn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Zs(e.settings)&&(n.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Zs(this.settings)&&(Tm(this.settings.inTangents,e),Tm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Zs(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){We("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(s!==null&&s>o){We("KeyframeTrack: Out of order keys.",this,l,o,s),e=!1;break}s=o}if(r!==void 0&&gb(r))for(let l=0,o=r.length;l!==o;++l){let c=r[l];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let l=1;l<a;++l){let o=!1,c=e[l];if(c!==e[l+1]&&(l!==1||c!==e[0]))if(r)o=!0;else{let u=l*n,h=u-n,p=u+n;for(let f=0;f!==n;++f){let d=t[u+f];if(d!==t[h+f]||d!==t[p+f]){o=!0;break}}}if(o){if(l!==s){e[s]=e[l];let u=l*n,h=s*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++s}}if(a>0){e[s]=e[a];for(let l=a*n,o=s*n,c=0;c!==n;++c)t[o+c]=t[l+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Zs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="",Cn.prototype.TimeBufferType=Float32Array,Cn.prototype.ValueBufferType=Float32Array,Cn.prototype.DefaultInterpolation=2301;var Qi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool",Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=2300,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};Ao.prototype.ValueTypeName="color";var or=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};or.prototype.ValueTypeName="number";var Nc=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=(n-t)/(r-t),c=e*l;for(let u=c+l;c!==u;c+=4)Rt.slerpFlat(a,0,s,c-l,s,c,o);return a}},Pi=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion",Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Cn{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="string",er.prototype.ValueBufferType=Array,er.prototype.DefaultInterpolation=2300,er.prototype.InterpolantFactoryMethodLinear=void 0,er.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};lr.prototype.ValueTypeName="vector";var ns=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,l=n.length;s!==l;++s)t.push(Ov(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(Cn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let l=0;l<a;l++){let o=[],c=[];o.push((l+a-1)%a,l,(l+1)%a),c.push(0,1,0);let u=Pv(o);o=Em(o,1,u),c=Em(c,1,u),r||o[0]!==0||(o.push(a),c.push(c[0])),s.push(new or(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c.name.match(a);if(u&&u.length>1){let h=u[1],p=r[h];p||(r[h]=p=[]),p.push(c)}}let s=[];for(let l in r)s.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Nv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return or;case"vector":case"vector2":case"vector3":case"vector4":return lr;case"color":return Ao;case"quaternion":return Pi;case"bool":case"boolean":return Qi;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ov(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Nv(i.type);if(i.times===void 0){let n=[],r=[];Lv(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),Zs(i.settings)&&(t.settings={inTangents:Sr(i.settings.inTangents,Float32Array),outTangents:Sr(i.settings.outTangents,Float32Array)}),t}var wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Am(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Am(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Am(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oc=class{constructor(e,t,n){let r=this,a,s=!1,l=0,o=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,l,o),s=!0},this.itemEnd=function(u){l++,r.onProgress!==void 0&&r.onProgress(u,l,o),l===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let f=c[h],d=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lg=new Oc,Li=class{constructor(e){this.manager=e!==void 0?e:Lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},xh=class extends Error{constructor(e,t){super(e),this.response=t}},is=class extends Li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=wi.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Zi[e]!==void 0)return void Zi[e].push({onLoad:t,onProgress:n,onError:r});Zi[e]=[],Zi[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Zi[e],h=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=p?parseInt(p):0,d=f!==0,_=0,g=new ReadableStream({start(m){(function b(){h.read().then(({done:v,value:x})=>{if(v)m.close();else{_+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:d,loaded:_,total:f});for(let M=0,S=u.length;M<S;M++){let P=u[M];P.onProgress&&P.onProgress(y)}m.enqueue(x),b()}},v=>{m.error(v)})})()}});return new Response(g)}throw new xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),h=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(f=>p.decode(f))}}}).then(c=>{wi.add(`file:${e}`,c);let u=Zi[e];delete Zi[e];for(let h=0,p=u.length;h<p;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Zi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let h=0,p=u.length;h<p;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ba=new WeakMap,Fc=class extends Li{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=wi.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=Ba.get(s);h===void 0&&(h=[],Ba.set(s,h)),h.push({onLoad:t,onError:r})}return s}let l=Ga("img");function o(){u(),t&&t(this);let h=Ba.get(this)||[];for(let p=0;p<h.length;p++){let f=h[p];f.onLoad&&f.onLoad(this)}Ba.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),wi.remove(`image:${e}`);let p=Ba.get(this)||[];for(let f=0;f<p.length;f++){let d=p[f];d.onError&&d.onError(h)}Ba.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,l),a.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Ro=class extends Li{constructor(e){super(e)}load(e,t,n,r){let a=new Ht,s=new Fc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(l){a.image=l,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},rs=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ph=new Ge,Rm=new w,Cm=new w,as=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rm),Cm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,o=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nc=new w,ic=new Rt,Si=new w,ss=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nc,ic,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mr=new w,Pm=new ae,Lm=new ae,Ot=class extends ss{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Kr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ka*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Kr*Math.atan(Math.tan(.5*ka*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Pm,Lm),t.subVectors(Lm,Pm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ka*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*n/c,r*=s.width/o,n*=s.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yh=class extends as{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Kr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Co=class extends rs{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Mh=class extends as{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},Po=class extends rs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Mh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ea=class extends ss{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,l=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends as{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fh=new WeakMap,Io=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=wi.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{fh.has(s)===!0?(r&&r(fh.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),fh.set(o,c),wi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pw=new Ge,Lw=new Ge,Iw=new Ge;var os=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Ot(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Ot(-90,1,e,t);s.layers=this.layers,this.add(s);let l=new Ot(-90,1,e,t);l.layers=this.layers,this.add(l);let o=new Ot(-90,1,e,t);o.layers=this.layers,this.add(o);let c=new Ot(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,l,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,o,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Uc=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dw=new w,Nw=new Rt,Ow=new w,Fw=new w,Uw=new w;var Bw=new w,kw=new Rt,zw=new w,Gw=new w;var Fv=new RegExp("[\\[\\]\\.:\\/]","g"),Gd="[^\\[\\]\\.:\\/]",Uv="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Bv=/((?:WC+[\/:])*)/.source.replace("WC",Gd),kv=/(WCOD+)?/.source.replace("WCOD",Uv),zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),Gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),Hv=new RegExp("^"+Bv+kv+zv+Gv+"$"),Vv=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fv,"")}static parseTrackName(e){let t=Hv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Vv.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Be("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void We("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void We("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void We("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void We("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Eh,vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray],vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hw=new Float32Array(1);var Im=new Ge,Ii=class{constructor(e,t,n=0,r=1/0){this.ray=new Ai(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Im.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Im),this}intersectObject(e,t=!0,n=[]){return Th(e,this,n,t),n.sort(Dm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Th(e[r],this,n,t);return n.sort(Dm),n}};function Dm(i,e){return i.distance-e.distance}function Th(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,l=a.length;s<l;s++)Th(a[s],e,t,!0)}}var Rr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xd=class Xd{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Xd.prototype.isMatrix2=!0;var wh=Xd,Vw=new ae;var jw=new w,Ww=new w,qw=new w,Xw=new w,Kw=new w,Yw=new w,Jw=new w;var $w=new w;var Zw=new w,Qw=new Ge,eA=new Ge;var tA=new w,nA=new Ue,iA=new Ue;var rA=new w,aA=new w,sA=new w;var oA=new w,lA=new ss;var cA=new _t;var uA=new w;var Do=class extends li{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Hd(i,e,t,n){let r=jv(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jv(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zg(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Kv(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let l=a.array,o=a.usage,c=l.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,l,o),a.onUploadCallback(),l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,l){let o=s.array,c=s.updateRanges;if(i.bindBuffer(l,a),c.length===0)i.bufferSubData(l,0,o);else{c.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<c.length;h++){let p=c[u],f=c[h];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++u,c[u]=f)}c.length=u+1;for(let h=0,p=c.length;h<p;h++){let f=c[h];i.bufferSubData(l,f.start*o.BYTES_PER_ELEMENT,o,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jv=`#ifdef USE_ALPHAHASH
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
#endif`,$v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ox=`#ifdef USE_GRADIENTMAP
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
}`,Fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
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
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`ToonMaterial material;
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
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,qx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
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
#endif`,cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`#ifdef USE_MORPHTARGETS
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
#endif`,hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,My=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gy=`#ifndef saturate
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Yy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform float backgroundBlurriness;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,n1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,h1=`#define LAMBERT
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
}`,d1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define PHONG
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
}`,_1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
}`,x1=`#define TOON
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
}`,y1=`#define TOON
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
}`,M1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,w1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Yv,alphahash_pars_fragment:Jv,alphamap_fragment:$v,alphamap_pars_fragment:Zv,alphatest_fragment:Qv,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:rx,begin_vertex:ax,beginnormal_vertex:sx,bsdfs:ox,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:dx,clipping_planes_vertex:px,color_fragment:fx,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:_x,common:bx,defaultnormal_vertex:vx,displacementmap_pars_vertex:xx,displacementmap_vertex:yx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Sx,colorspace_fragment:Ex,colorspace_pars_fragment:Tx,envmap_fragment:wx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Rx,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:zx,envmap_vertex:Px,fog_vertex:Lx,fog_pars_vertex:Ix,fog_fragment:Dx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Ox,lightmap_pars_fragment:Fx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Bx,lights_pars_begin:kx,lights_toon_fragment:Gx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Vx,lights_phong_pars_fragment:jx,lights_physical_fragment:Wx,lights_physical_pars_fragment:qx,lights_fragment_begin:Xx,lights_fragment_maps:Kx,lights_fragment_end:Yx,lightprobes_pars_fragment:Jx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:ey,map_fragment:ty,map_pars_fragment:ny,map_particle_fragment:iy,map_particle_pars_fragment:ry,metalnessmap_fragment:ay,metalnessmap_pars_fragment:sy,morphinstance_vertex:oy,morphcolor_vertex:ly,morphnormal_vertex:cy,morphtarget_pars_vertex:uy,morphtarget_vertex:hy,normal_fragment_begin:dy,normal_fragment_maps:py,normal_pars_fragment:fy,normal_pars_vertex:my,normal_vertex:gy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:xy,iridescence_pars_fragment:yy,opaque_fragment:My,packing:Sy,premultiplied_alpha_fragment:Ey,project_vertex:Ty,dithering_fragment:wy,dithering_pars_fragment:Ay,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Cy,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Ly,shadowmap_vertex:Iy,shadowmask_pars_fragment:Dy,skinbase_vertex:Ny,skinning_pars_vertex:Oy,skinning_vertex:Fy,skinnormal_vertex:Uy,specularmap_fragment:By,specularmap_pars_fragment:ky,tonemapping_fragment:zy,tonemapping_pars_fragment:Gy,transmission_fragment:Hy,transmission_pars_fragment:Vy,uv_pars_fragment:jy,uv_pars_vertex:Wy,uv_vertex:qy,worldpos_vertex:Xy,background_vert:Ky,background_frag:Yy,backgroundCube_vert:Jy,backgroundCube_frag:$y,cube_vert:Zy,cube_frag:Qy,depth_vert:e1,depth_frag:t1,distance_vert:n1,distance_frag:i1,equirect_vert:r1,equirect_frag:a1,linedashed_vert:s1,linedashed_frag:o1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:u1,meshlambert_frag:h1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:f1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:_1,meshphysical_vert:b1,meshphysical_frag:v1,meshtoon_vert:x1,meshtoon_frag:y1,points_vert:M1,points_frag:S1,shadow_vert:E1,shadow_frag:T1,sprite_vert:w1,sprite_frag:A1},Re={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ui={basic:{uniforms:cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:cn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:cn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:cn([Re.points,Re.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:cn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:cn([Re.common,Re.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:cn([Re.sprite,Re.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:cn([Re.common,Re.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:cn([Re.lights,Re.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ui.physical={uniforms:cn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Zc={r:0,b:0,g:0},R1=new Ge,Qg=new Ye;function C1(i,e,t,n,r,a){let s=new Ue(0),l,o,c=r===!0?0:1,u=null,h=0,p=null;function f(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let m=_.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(_,g){_.getRGB(Zc,zd(i)),t.buffers.color.setClear(Zc.r,Zc.g,Zc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(_,g=1){s.set(_),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(s,c)},render:function(_){let g=!1,m=f(_);m===null?d(s,c):m&&m.isColor&&(d(m,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(_,g){let m=f(g);m&&m.isCubeTexture?(o===void 0&&(o=new lt(new ci(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:sa(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(b,v,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=m,o.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Qg),o.material.toneMapped=nt.getTransfer(m.colorSpace)!==xt,u===m&&h===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,u=m,h=m.version,p=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new lt(new ts(2,2),new vn({name:"BackgroundMaterial",uniforms:sa(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=nt.getTransfer(m.colorSpace)!==xt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),u===m&&h===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=m,h=m.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function P1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function l(m){return i.bindVertexArray(m)}function o(m){return i.deleteVertexArray(m)}function c(m){let b=[],v=[],x=[];for(let y=0;y<t;y++)b[y]=0,v[y]=0,x[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:v,attributeDivisors:x,object:m,attributes:{},index:null}}function u(){let m=a.newAttributes;for(let b=0,v=m.length;b<v;b++)m[b]=0}function h(m){p(m,0)}function p(m,b){let v=a.newAttributes,x=a.enabledAttributes,y=a.attributeDivisors;v[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),y[m]!==b&&(i.vertexAttribDivisor(m,b),y[m]=b)}function f(){let m=a.newAttributes,b=a.enabledAttributes;for(let v=0,x=b.length;v<x;v++)b[v]!==m[v]&&(i.disableVertexAttribArray(v),b[v]=0)}function d(m,b,v,x,y,M,S){S===!0?i.vertexAttribIPointer(m,b,v,y,M):i.vertexAttribPointer(m,b,v,x,y,M)}function _(){g(),s=!0,a!==r&&(a=r,l(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,b,v,x,y){let M=!1,S=(function(P,D,R,G){let N=G.wireframe===!0,L=n[D.id];L===void 0&&(L={},n[D.id]=L);let H=P.isInstancedMesh===!0?P.id:0,q=L[H];q===void 0&&(q={},L[H]=q);let K=q[R.id];K===void 0&&(K={},q[R.id]=K);let U=K[N];return U===void 0&&(U=c(i.createVertexArray()),K[N]=U),U})(m,x,v,b);a!==S&&(a=S,l(a.object)),M=(function(P,D,R,G){let N=a.attributes,L=D.attributes,H=0,q=R.getAttributes();for(let K in q)if(q[K].location>=0){let U=N[K],X=L[K];if(X===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),U===void 0||U.attribute!==X||X&&U.data!==X.data)return!0;H++}return a.attributesNum!==H||a.index!==G})(m,x,v,y),M&&(function(P,D,R,G){let N={},L=D.attributes,H=0,q=R.getAttributes();for(let K in q)if(q[K].location>=0){let U=L[K];U===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));let X={};X.attribute=U,U&&U.data&&(X.data=U.data),N[K]=X,H++}a.attributes=N,a.attributesNum=H,a.index=G})(m,x,v,y),y!==null&&e.update(y,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(P,D,R,G){u();let N=G.attributes,L=R.getAttributes(),H=D.defaultAttributeValues;for(let q in L){let K=L[q];if(K.location>=0){let U=N[q];if(U===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let X=U.normalized,le=U.itemSize,de=e.get(U);if(de===void 0)continue;let Ee=de.buffer,J=de.type,he=de.bytesPerElement,pe=J===i.INT||J===i.UNSIGNED_INT||U.gpuType===jh;if(U.isInterleavedBufferAttribute){let fe=U.data,Me=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,be=U.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ce=0;Ce<K.locationSize;Ce++)p(K.location+Ce,fe.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<K.locationSize;Ce++)h(K.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let Ce=0;Ce<K.locationSize;Ce++)d(K.location+Ce,le/K.locationSize,J,X,Me*he,(be+le/K.locationSize*Ce)*he,pe)}else{if(U.isInstancedBufferAttribute){for(let fe=0;fe<K.locationSize;fe++)p(K.location+fe,U.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let fe=0;fe<K.locationSize;fe++)h(K.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let fe=0;fe<K.locationSize;fe++)d(K.location+fe,le/K.locationSize,J,X,le*he,le/K.locationSize*fe*he,pe)}}else if(H!==void 0){let X=H[q];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(K.location,X);break;case 3:i.vertexAttrib3fv(K.location,X);break;case 4:i.vertexAttrib4fv(K.location,X);break;default:i.vertexAttrib1fv(K.location,X)}}}}f()})(m,b,v,x),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let m in n){let b=n[m];for(let v in b){let x=b[v];for(let y in x){let M=x[y];for(let S in M)o(M[S].object),delete M[S];delete x[y]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let b=n[m.id];for(let v in b){let x=b[v];for(let y in x){let M=x[y];for(let S in M)o(M[S].object),delete M[S];delete x[y]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let b in n){let v=n[b],x=m.isInstancedMesh===!0?m.id:0,y=v[x];if(y!==void 0){for(let M in y){let S=y[M];for(let P in S)o(S[P].object),delete S[P];delete y[M]}delete v[x],Object.keys(v).length===0&&delete n[b]}}},releaseStatesOfProgram:function(m){for(let b in n){let v=n[b];for(let x in v){let y=v[x];if(y[m.id]===void 0)continue;let M=y[m.id];for(let S in M)o(M[S].object),delete M[S];delete y[m.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:f}}function L1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let l=0;for(let o=0;o<s;o++)l+=a[o];t.update(l,n,1)}}function I1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",l=a(s);l!==s&&(Be("WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let o=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&o===!1;return t.reversedDepthBuffer===!0&&o===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&o===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===hr||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==pi&&u!==ur&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function D1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new gn,l=new Ye,o={value:null,needsUpdate:!1};function c(u,h,p,f){let d=u!==null?u.length:0,_=null;if(d!==0){if(_=o.value,f!==!0||_===null){let g=p+4*d,m=h.matrixWorldInverse;l.getNormalMatrix(m),(_===null||_.length<g)&&(_=new Float32Array(g));for(let b=0,v=p;b!==d;++b,v+=4)s.copy(u[b]).applyMatrix4(m,l),s.normal.toArray(_,v),_[v+3]=s.constant}o.value=_,o.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,_}this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||r;return r=h,n=u.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,p){let f=u.clippingPlanes,d=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!r||f===null||f.length===0||a&&!_)a?c(null):(function(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,b=4*m,v=g.clippingState||null;o.value=v,v=c(f,h,b,p);for(let x=0;x!==b;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}Qg.set(-1,0,0,0,1,0,0,0,1);var Go=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ci(5,5,5),a=new vn({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ta});a.uniforms.tEquirect.value=t;let s=new lt(r,a),l=t.minFilter;return t.minFilter===di&&(t.minFilter=ln),new os(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var N1=new w,O1=new Ue,eu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new os(1,10,null),this._boxMesh=new lt(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:l=N1}=a,o=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,p=o.autoClearColor,f=o.autoClearDepth,d=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(O1));let g=new os(n,r,u);return g.position.copy(l),g.update(o,e),o.autoClear=h,o.autoClearColor=p,o.autoClearDepth=f,o.autoClearStencil=d,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Fd(e))}_fromTexture(e,t){e.mapping===Fo||e.mapping===us?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ig(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ig(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fo||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ng()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F1(),this._integrationMaterial=U1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let l=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=o,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function Ig(i,e,t){return new Go(i,{minFilter:di,generateMipmaps:e,type:Oi,colorSpace:Ln,depthBuffer:t})}function Ho(i,e,t){return new vn({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:tn,blending:ta,depthTest:!1,depthWrite:!1})}function F1(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function U1(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function B1(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Dg(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ng(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function k1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(l,o){return o===zc?l.mapping=Fo:o===Gc&&(l.mapping=us),l}function a(l){let o=l.target;o.removeEventListener("dispose",a);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(l){let o=l.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}return{get:function(l,o=!1){return l==null?null:o?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===zc||u===Gc,p=u===Fo||u===us;if(h||p){let f=t.get(c),d=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new eu(i)),f=h?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{let _=c.image;return h&&_&&_.height>0||p&&_&&(function(g){let m=0,b=6;for(let v=0;v<b;v++)g[v]!==void 0&&m++;return m===b})(_)?(n===null&&(n=new eu(i)),f=h?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",s),f.texture):null}}}return c})(l):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===zc||u===Gc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let p=new Go(h.height);return p.fromEquirectangularTexture(i,c),e.set(c,p),c.addEventListener("dispose",a),r(p.texture,c.mapping)}return null}}}return c})(l)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function z1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xr("WebGLRenderer: "+n+" extension not supported."),r}}}function G1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function l(u){o(u.target)}function o(u){u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",l),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,p=u.attributes.position,f=0;if(p===void 0)return;let d=h!==null?h.array.length:p.array.length/3-1,_=new(p.count>=65535?so:ao)(6*Math.ceil(d/3),1),g=_.array;if(h!==null){let b=h.array;f=h.version;for(let v=0,x=0;v<d;v+=3){let y=b[v+0],M=b[v+1],S=b[v+2];g[x++]=y,g[x++]=M,g[x++]=M,g[x++]=S,g[x++]=S,g[x++]=y}}else{f=p.version;for(let b=0,v=0;b<d;b+=3){let x=b+0,y=b+1,M=b+2;g[v++]=x,g[v++]=y,g[v++]=y,g[v++]=M,g[v++]=M,g[v++]=x}}_.version=f;let m=a.get(u);m&&e.remove(m),a.set(u,_)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",l),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&o(h)}}}}function H1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,l){i.drawElements(n,l,r,s*a),t.update(l,n,1)},this.renderInstances=function(s,l,o){o!==0&&(i.drawElementsInstanced(n,l,r,s*a,o),t.update(l,n,o))},this.renderMultiDraw=function(s,l,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,s,0,o);let c=0;for(let u=0;u<o;u++)c+=l[u];t.update(c,n,1)}}function V1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:We("WebGLInfo: Unknown draw mode:",n)}}}}function j1(i,e,t){let n=new WeakMap,r=new gt;return{update:function(a,s,l){let o=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let p=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],b=0;p===!0&&(b=1),f===!0&&(b=2),d===!0&&(b=3);let v=s.attributes.position.count*b,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*x*4*u),M=new io(y,v,x,u);M.type=ur,M.needsUpdate=!0;let S=4*b;for(let P=0;P<u;P++){let D=_[P],R=g[P],G=m[P],N=v*x*4*P;for(let L=0;L<D.count;L++){let H=L*S;p===!0&&(r.fromBufferAttribute(D,L),y[N+H+0]=r.x,y[N+H+1]=r.y,y[N+H+2]=r.z,y[N+H+3]=0),f===!0&&(r.fromBufferAttribute(R,L),y[N+H+4]=r.x,y[N+H+5]=r.y,y[N+H+6]=r.z,y[N+H+7]=0),d===!0&&(r.fromBufferAttribute(G,L),y[N+H+8]=r.x,y[N+H+9]=r.y,y[N+H+10]=r.z,y[N+H+11]=G.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new ae(v,x)},n.set(s,h),s.addEventListener("dispose",function P(){M.dispose(),n.delete(s),s.removeEventListener("dispose",P)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let d=0;d<o.length;d++)p+=o[d];let f=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function W1(i,e,t,n,r){let a=new WeakMap;function s(l){let o=l.target;o.removeEventListener("dispose",s),n.releaseStatesOfObject(o),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(l){let o=r.render.frame,c=l.geometry,u=e.get(l,c);if(a.get(u)!==o&&(e.update(u),a.set(u,o)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==o&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,o))),l.isSkinnedMesh){let h=l.skeleton;a.get(h)!==o&&(h.update(),a.set(h,o))}return u},dispose:function(){a=new WeakMap}}}var q1={[Uh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function X1(i,e,t,n,r,a){let s=new zn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new pt;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let h=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new lt(u,h),f=new ea(-1,1,1,-1,0,1),d,_=null,g=null,m=!1,b=null,v=[],x=!1;this.setSize=function(y,M){s.setSize(y,M),l!==null&&l.setSize(y,M),o!==null&&o.setSize(y,M);for(let S=0;S<v.length;S++){let P=v[S];P.setSize&&P.setSize(y,M)}},this.setEffects=function(y){v=y,x=v.length>0&&v[0].isRenderPass===!0;let M=s.width,S=s.height;v.length>0&&l===null&&(l=new zn(M,S,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),o=new zn(M,S,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&v.some(D=>D.needsDepthTexture===!0);P!==(s.depthTexture!==null)&&(P===!0&&c===null&&(c=new sr(M,S),a===!0&&(c.format=Dr,c.type=ia)),s.dispose(),s.depthTexture=P?c:null,s.resolveDepthBuffer=P,s.storeMultisampledDepthBuffer=P);for(let D=0;D<v.length;D++){let R=v[D];R.setSize&&R.setSize(M,S),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,M){if(m||y.toneMapping===Ni&&v.length===0)return!1;if(b=M,M!==null){let S=M.width,P=M.height;s.width===S&&s.height===P||this.setSize(S,P)}return x===!1&&y.setRenderTarget(s),d=y.toneMapping,y.toneMapping=Ni,!0},this.hasRenderPass=function(){return x},this.end=function(y,M){y.toneMapping=d,m=!0;let S=s,P=l;for(let D=0;D<v.length;D++){let R=v[D];R.enabled!==!1&&(R.render(y,P,S,M),R.needsSwap!==!1&&(S=P,P=P===l?o:l))}if(_!==y.outputColorSpace||g!==y.toneMapping){_=y.outputColorSpace,g=y.toneMapping,h.defines={},nt.getTransfer(_)===xt&&(h.defines.SRGB_TRANSFER="");let D=q1[g];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(b),y.render(p,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),u.dispose(),h.dispose()}}var e0=new Ht,t0=new sr(1,1),n0=new mo(1),i0=new io,r0=new sc,a0=new fo,Og=[],Fg=[],Ug=new Float32Array(16),Bg=new Float32Array(9),kg=new Float32Array(4);function _s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Og[r];if(a===void 0&&(a=new Float32Array(r),Og[r]=a),e!==0){n.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,i[s].toArray(a,l)}return a}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nu(i,e){let t=Fg[e];t===void 0&&(t=new Int32Array(e),Fg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;kg.set(n),i.uniformMatrix2fv(this.addr,!1,kg),jt(t,n)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;Bg.set(n),i.uniformMatrix3fv(this.addr,!1,Bg),jt(t,n)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;Ug.set(n),i.uniformMatrix4fv(this.addr,!1,Ug),jt(t,n)}}function tM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function aM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function iu(i){return i.version===0&&(i.compareFunction=Id,i.needsUpdate=!0),i}function cM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?iu(t0):e0,t.setTexture2D(e||a,r)}function uM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||r0,r)}function hM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?iu(n0):a0,t.setTextureCube(e||a,r)}function dM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||i0,r)}function pM(i){switch(i){case 5126:return K1;case 35664:return Y1;case 35665:return J1;case 35666:return $1;case 35674:return Z1;case 35675:return Q1;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return rM;case 5125:return aM;case 36294:return sM;case 36295:return oM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return dM}}function fM(i,e){i.uniform1fv(this.addr,e)}function mM(i,e){let t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function gM(i,e){let t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function _M(i,e){let t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function bM(i,e){let t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vM(i,e){let t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xM(i,e){let t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yM(i,e){i.uniform1iv(this.addr,e)}function MM(i,e){i.uniform2iv(this.addr,e)}function SM(i,e){i.uniform3iv(this.addr,e)}function EM(i,e){i.uniform4iv(this.addr,e)}function TM(i,e){i.uniform1uiv(this.addr,e)}function wM(i,e){i.uniform2uiv(this.addr,e)}function AM(i,e){i.uniform3uiv(this.addr,e)}function RM(i,e){i.uniform4uiv(this.addr,e)}function CM(i,e,t){let n=this.cache,r=e.length,a=nu(t,r),s;Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?iu(t0):e0;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||s,a[l])}function PM(i,e,t){let n=this.cache,r=e.length,a=nu(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||r0,a[s])}function LM(i,e,t){let n=this.cache,r=e.length,a=nu(t,r),s;Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?iu(n0):a0;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||s,a[l])}function IM(i,e,t){let n=this.cache,r=e.length,a=nu(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||i0,a[s])}function DM(i){switch(i){case 5126:return fM;case 35664:return mM;case 35665:return gM;case 35666:return _M;case 35674:return bM;case 35675:return vM;case 35676:return xM;case 5124:case 35670:return yM;case 35667:case 35671:return MM;case 35668:case 35672:return SM;case 35669:case 35673:return EM;case 5125:return TM;case 36294:return wM;case 36295:return AM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return CM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return IM}}var Jd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pM(t.type)}},$d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DM(t.type)}},Zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],n)}}},Kd=/(\w+)(\])?(\[|\.)?/g;function zg(i,e){i.seq.push(e),i.map[e.id]=e}function NM(i,e,t){let n=i.name,r=n.length;for(Kd.lastIndex=0;;){let a=Kd.exec(n),s=Kd.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l|=0),c===void 0||c==="["&&s+2===r){zg(t,c===void 0?new Jd(l,i,e):new $d(l,i,e));break}{let u=t.map[l];u===void 0&&(u=new Zd(l),zg(t,u)),t=u}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let l=e.getActiveUniform(t,s);NM(l,e.getUniformLocation(t,l.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Gg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var OM=0;function FM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let l=s+1;n.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return n.join(`
`)}var Hg=new Ye;function UM(i){nt._getMatrix(Hg,nt.workingColorSpace,i);let e=`mat3( ${Hg.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Cd:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+FM(i.getShaderSource(e),s)}return r}function BM(i,e){let t=UM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kM={[Uh]:"Linear",[Bh]:"Reinhard",[kh]:"Cineon",[zh]:"ACESFilmic",[Hh]:"AgX",[Vh]:"Neutral",[Gh]:"Custom"};function zM(i,e){let t=kM[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new w;function GM(){return nt.getLuminanceCoefficients(Qc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Qc.x.toFixed(4)}, ${Qc.y.toFixed(4)}, ${Qc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function VM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:l}}return t}function zo(i){return i!==""}function jg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var WM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(i){return i.replace(WM,qM)}function qM(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qd(t)}var XM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qg(i){return i.replace(XM,KM)}function KM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Xg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var YM={[No]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function JM(i){return YM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $M={[us]:"ENVMAP_MODE_REFRACTION"};function ZM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$M[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QM={[ig]:"ENVMAP_BLENDING_MULTIPLY",[rg]:"ENVMAP_BLENDING_MIX",[ag]:"ENVMAP_BLENDING_ADD"};function eS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":QM[i.combine]||"ENVMAP_BLENDING_NONE"}function tS(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,o=JM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ZM(t),h=eS(t),p=HM(t),f=VM(a),d=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zo).join(`
`),g.length>0&&(g+=`
`)):(_=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),g=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?zM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,BM("linearToOutputTexel",t.outputColorSpace),GM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),s=Qd(s),s=jg(s,t),s=Wg(s,t),l=Qd(l),l=jg(l,t),l=Wg(l,t),s=qg(s),l=qg(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+_+s,v=m+g+l,x=Gg(r,r.VERTEX_SHADER,b),y=Gg(r,r.FRAGMENT_SHADER,v);function M(R){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(d)||"",N=r.getShaderInfoLog(x)||"",L=r.getShaderInfoLog(y)||"",H=G.trim(),q=N.trim(),K=L.trim(),U=!0,X=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,y);else{let le=Vg(r,x,"vertex"),de=Vg(r,y,"fragment");We("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+le+`
`+de)}else H!==""?Be("WebGLProgram: Program Info Log:",H):q!==""&&K!==""||(X=!1);X&&(R.diagnostics={runnable:U,programLog:H,vertexShader:{log:q,prefix:_},fragmentShader:{log:K,prefix:g}})}r.deleteShader(x),r.deleteShader(y),S=new gs(r,d),P=jM(r,d)}let S,P;r.attachShader(d,x),r.attachShader(d,y),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return S===void 0&&M(this),S},this.getAttributes=function(){return P===void 0&&M(this),P};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(d,37297)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=y,this}var nS=0,ep=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tp(e),t.set(e,n)),n}},tp=class{constructor(e){this.id=nS++,this.code=e,this.usedTimes=0}};function iS(i){return i===ra||i===Kc||i===Yc}function rS(i,e,t,n,r,a){let s=new ja,l=new ep,o=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return o.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,_,g,m,b,v){let x=m.fog,y=b.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=e.get(d.envMap||M,S),D=p[d.type],R=n.precision;d.precision!==null&&(R=n.getMaxPrecision(d.precision),R!==d.precision&&Be("WebGLProgram.getParameters:",d.precision,"not supported, using",R,"instead."));let G=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,N=G!==void 0?G.length:0,L,H,q,K,U=0;if(y.morphAttributes.position!==void 0&&(U=1),y.morphAttributes.normal!==void 0&&(U=2),y.morphAttributes.color!==void 0&&(U=3),D){let je=Ui[D];L=je.vertexShader,H=je.fragmentShader}else{L=d.vertexShader,H=d.fragmentShader;let je=l.getVertexShaderStage(d),Qe=l.getFragmentShaderStage(d);l.update(d,je,Qe),q=je.id,K=Qe.id}let X=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),de=b.isInstancedMesh===!0,Ee=b.isBatchedMesh===!0,J=!!d.map,he=!!d.matcap,pe=!!P,fe=pe&&P.isPMREMTexture===!0,Me=!!d.aoMap,be=!!d.lightMap,Ce=!!d.bumpMap&&d.wireframe===!1,De=!!d.normalMap,ge=!!d.displacementMap,ie=!!d.emissiveMap,me=!!d.metalnessMap,O=!!d.roughnessMap,ee=d.anisotropy>0,T=d.clearcoat>0,E=d.diffuseRoughness>0,I=d.dispersion>0,W=d.retroreflectivity>0,k=d.iridescence>0,Y=d.sheen>0,Z=d.transmission>0,F=ee&&!!d.anisotropyMap,se=T&&!!d.clearcoatMap,ye=T&&!!d.clearcoatNormalMap,Te=T&&!!d.clearcoatRoughnessMap,ce=E&&!!d.diffuseRoughnessMap,qe=k&&!!d.iridescenceMap,Ae=k&&!!d.iridescenceThicknessMap,xe=Y&&!!d.sheenColorMap,Xe=Y&&!!d.sheenRoughnessMap,Ne=!!d.specularMap,Se=!!d.specularColorMap,ke=!!d.specularIntensityMap,Je=Z&&!!d.transmissionMap,Mt=Z&&!!d.thicknessMap,z=!!d.gradientMap,$=!!d.alphaMap,ue=d.alphaTest>0,ne=!!d.alphaHash,ve=!!d.extensions,j=Ni;d.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(j=i.toneMapping));let _e=fe?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Le={shaderID:D,shaderType:d.type,shaderName:d.name,vertexShader:L,fragmentShader:H,defines:d.defines,customVertexShaderID:q,customFragmentShaderID:K,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:R,batching:Ee,batchingColor:Ee&&b._colorsTexture!==null,instancing:de,instancingColor:de&&b.instanceColor!==null,instancingMorph:de&&b.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:J,matcap:he,envMap:pe,envMapMode:pe&&P.mapping,envMapPMREM:fe,envMapMaxLod:fe?_e.length-1:null,envMapSize:fe?_e[0].width:null,aoMap:Me,lightMap:be,bumpMap:Ce,normalMap:De,displacementMap:ge,emissiveMap:ie,normalMapObjectSpace:De&&d.normalMapType===pg,normalMapTangentSpace:De&&d.normalMapType===Rd,packedNormalMap:De&&d.normalMapType===Rd&&iS(d.normalMap.format),metalnessMap:me,roughnessMap:O,anisotropy:ee,anisotropyMap:F,clearcoat:T,clearcoatMap:se,clearcoatNormalMap:ye,clearcoatRoughnessMap:Te,diffuseRoughness:E,diffuseRoughnessMap:ce,dispersion:I,retroreflection:W,iridescence:k,iridescenceMap:qe,iridescenceThicknessMap:Ae,sheen:Y,sheenColorMap:xe,sheenRoughnessMap:Xe,specularMap:Ne,specularColorMap:Se,specularIntensityMap:ke,transmission:Z,transmissionMap:Je,thicknessMap:Mt,gradientMap:z,opaque:d.transparent===!1&&d.blending===Oo&&d.alphaToCoverage===!1,alphaMap:$,alphaTest:ue,alphaHash:ne,combine:d.combine,mapUv:J&&f(d.map.channel),aoMapUv:Me&&f(d.aoMap.channel),lightMapUv:be&&f(d.lightMap.channel),bumpMapUv:Ce&&f(d.bumpMap.channel),normalMapUv:De&&f(d.normalMap.channel),displacementMapUv:ge&&f(d.displacementMap.channel),emissiveMapUv:ie&&f(d.emissiveMap.channel),metalnessMapUv:me&&f(d.metalnessMap.channel),roughnessMapUv:O&&f(d.roughnessMap.channel),anisotropyMapUv:F&&f(d.anisotropyMap.channel),clearcoatMapUv:se&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:ye&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:qe&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&f(d.sheenRoughnessMap.channel),specularMapUv:Ne&&f(d.specularMap.channel),specularColorMapUv:Se&&f(d.specularColorMap.channel),specularIntensityMapUv:ke&&f(d.specularIntensityMap.channel),transmissionMapUv:Je&&f(d.transmissionMap.channel),thicknessMapUv:Mt&&f(d.thicknessMap.channel),alphaMapUv:$&&f(d.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(De||ee),vertexNormals:!!y.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!y.attributes.uv&&(J||$),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||y.attributes.normal===void 0&&De===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:U,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:v.filter(je=>je.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:j,decodeVideoTexture:J&&d.map.isVideoTexture===!0&&nt.getTransfer(d.map.colorSpace)===xt,decodeVideoTextureEmissive:ie&&d.emissiveMap.isVideoTexture===!0&&nt.getTransfer(d.emissiveMap.colorSpace)===xt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===nn,flipSided:d.side===tn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ve&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&d.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Le.vertexUv1s=o.has(1),Le.vertexUv2s=o.has(2),Le.vertexUv3s=o.has(3),o.clear(),Le},getProgramCacheKey:function(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)_.push(g),_.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(_,d),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(_,d),_.push(i.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()},getUniforms:function(d){let _=p[d.type],g;if(_){let m=Ui[_];g=Cg.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,_){let g=u.get(_);return g!==void 0?++g.usedTimes:(g=new tS(i,_,d,r),c.push(g),u.set(_,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){l.remove(d)},programs:c,dispose:function(){l.dispose()}}}function aS(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function sS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yg(){let i=[],e=0,t=[],n=[],r=[];function a(l){let o=0;return l.isInstancedMesh&&(o+=2),l.isSkinnedMesh&&(o+=1),o}function s(l,o,c,u,h,p){let f=i[e];return f===void 0?(f={id:l.id,object:l,geometry:o,material:c,materialVariant:a(l),groupOrder:u,renderOrder:l.renderOrder,z:h,group:p},i[e]=f):(f.id=l.id,f.object=l,f.geometry=o,f.material=c,f.materialVariant=a(l),f.groupOrder=u,f.renderOrder=l.renderOrder,f.z=h,f.group=p),e++,f}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(l,o,c,u,h,p,f){f.reversedDepth===!0&&(h=-h);let d=s(l,o,c,u,h,p);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(l,o,c,u,h,p){let f=s(l,o,c,u,h,p);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):t.unshift(f)},finish:function(){for(let l=e,o=i.length;l<o;l++){let c=i[l];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(l,o){t.length>1&&t.sort(l||sS),n.length>1&&n.sort(o||Kg),r.length>1&&r.sort(o||Kg)}}}function oS(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Yg,i.set(e,[r])):t>=n.length?(r=new Yg,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function lS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Ue};break;case"SpotLight":t={position:new w,direction:new w,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function cS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var uS=0;function hS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dS(i){let e=new lS,t=cS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let r=new w,a=new Ge,s=new Ge;return{setup:function(l){let o=0,c=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,p=0,f=0,d=0,_=0,g=0,m=0,b=0,v=0,x=0,y=0,M=0,S=0,P=0;l.sort(hS);for(let R=0,G=l.length;R<G;R++){let N=l[R],L=N.color,H=N.intensity,q=N.distance,K=null;if(N.shadow&&N.shadow.map&&(K=N.shadow.map.texture.format===ra?N.shadow.map.texture:N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)o+=L.r*H,c+=L.g*H,u+=L.b*H;else if(N.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(N.sh.coefficients[U],H);P++}else if(N.isSunLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,le=t.get(N);le.shadowIntensity=X.intensity,le.shadowBias=X.bias,le.shadowNormalBias=X.normalBias,le.shadowRadius=X.radius,le.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=le,n.sunShadowMap[p]=K;let de=X.getViewportCount();for(let Ee=0;Ee<de;Ee++)n.sunShadowMatrix[f+Ee]=X.getMatrix(Ee),n.sunShadowCascade[f+Ee]=X._cascadeData[Ee];f+=de,p++}n.sun[h]=U,h++}else if(N.isDirectionalLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,le=t.get(N);le.shadowIntensity=X.intensity,le.shadowBias=X.bias,le.shadowNormalBias=X.normalBias,le.shadowRadius=X.radius,le.shadowMapSize=X.mapSize,n.directionalShadow[d]=le,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=N.shadow.matrix,v++}n.directional[d]=U,d++}else if(N.isSpotLight){let U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(L).multiplyScalar(H),U.distance=q,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,n.spot[g]=U;let X=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,X.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[g]=X.matrix,N.castShadow){let le=t.get(N);le.shadowIntensity=X.intensity,le.shadowBias=X.bias,le.shadowNormalBias=X.normalBias,le.shadowRadius=X.radius,le.shadowMapSize=X.mapSize,n.spotShadow[g]=le,n.spotShadowMap[g]=K,y++}g++}else if(N.isRectAreaLight){let U=e.get(N);U.color.copy(L).multiplyScalar(H),U.halfWidth.set(.5*N.width,0,0),U.halfHeight.set(0,.5*N.height,0),n.rectArea[m]=U,m++}else if(N.isPointLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let X=N.shadow,le=t.get(N);le.shadowIntensity=X.intensity,le.shadowBias=X.bias,le.shadowNormalBias=X.normalBias,le.shadowRadius=X.radius,le.shadowMapSize=X.mapSize,le.shadowCameraNear=X.camera.near,le.shadowCameraFar=X.camera.far,n.pointShadow[_]=le,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=N.shadow.matrix,x++}n.point[_]=U,_++}else if(N.isHemisphereLight){let U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(H),U.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[b]=U,b++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=c,n.ambient[2]=u;let D=n.hash;D.sunLength===h&&D.directionalLength===d&&D.pointLength===_&&D.spotLength===g&&D.rectAreaLength===m&&D.hemiLength===b&&D.numSunShadows===p&&D.numDirectionalShadows===v&&D.numPointShadows===x&&D.numSpotShadows===y&&D.numSpotMaps===M&&D.numLightProbes===P||(n.sun.length=h,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=P,D.sunLength=h,D.directionalLength=d,D.pointLength=_,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=b,D.numSunShadows=p,D.numDirectionalShadows=v,D.numPointShadows=x,D.numSpotShadows=y,D.numSpotMaps=M,D.numLightProbes=P,n.version=uS++)},setupView:function(l,o){let c=0,u=0,h=0,p=0,f=0,d=0,_=o.matrixWorldInverse;for(let g=0,m=l.length;g<m;g++){let b=l[g];if(b.isSunLight){let v=n.sun[c];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),c++}else if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),u++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),p++}else if(b.isRectAreaLight){let v=n.rectArea[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),s.identity(),a.copy(b.matrixWorld),a.premultiply(_),s.extractRotation(a),v.halfWidth.set(.5*b.width,0,0),v.halfHeight.set(0,.5*b.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),f++}else if(b.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),h++}else if(b.isHemisphereLight){let v=n.hemi[d];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),d++}}},state:n}}function Jg(i){let e=new dS(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,l)=>s.priority-l.priority||s.id-l.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function pS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Jg(i),e.set(t,[a])):n>=r.length?(a=new Jg(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var fS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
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
}`,gS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],_S=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],$g=new Ge,ko=new w,Yd=new w;function bS(i,e,t){let n=new rr,r=new ae,a=new ae,s=new gt,l=new Rc,o=new Cc,c={},u=t.maxTextureSize,h={[Lr]:tn,[tn]:Lr,[nn]:nn},p=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:fS,fragmentShader:mS}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new pt;d.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let m=this.type;function b(M,S){let P=e.update(_);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new zn(r.x,r.y,{format:ra,type:Oi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,P,p,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,P,f,_,null)}function v(M,S,P,D){let R=null,G=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)R=G;else if(R=P.isPointLight===!0?o:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let N=R.uuid,L=S.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let q=H[L];q===void 0&&(q=R.clone(),H[L]=q,S.addEventListener("dispose",y)),R=q}return R.visible=S.visible,R.wireframe=S.wireframe,R.side=D===ls?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,P.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=P),R}function x(M,S,P,D,R,G){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&G===ls)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let L=e.update(M),H=M.material;if(Array.isArray(H)){let q=L.groups;for(let K=0,U=q.length;K<U;K++){let X=q[K],le=H[X.materialIndex];if(le&&le.visible){let de=v(M,le,D,G);M.onBeforeShadow(i,M,S,P,L,de,X),i.renderBufferDirect(P,null,L,de,M,X),M.onAfterShadow(i,M,S,P,L,de,X)}}}else if(H.visible){let q=v(M,H,D,G);M.onBeforeShadow(i,M,S,P,L,q,null),i.renderBufferDirect(P,null,L,q,M,null),M.onAfterShadow(i,M,S,P,L,q,null)}}let N=M.children;for(let L=0,H=N.length;L<H;L++)x(N[L],S,P,D,R,G)}function y(M){M.target.removeEventListener("dispose",y);for(let S in c){let P=c[S],D=M.target.uuid;D in P&&(P[D].dispose(),delete P[D])}}this.render=function(M,S,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Fm&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ta),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=m!==this.type;L&&S.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=M.length;H<q;H++){let K=M[H],U=K.shadow;if(U===void 0){Be("WebGLShadowMap:",K,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let X=U.getFrameExtents();r.multiply(X),a.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/X.x),r.x=a.x*X.x,U.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/X.y),r.y=a.y*X.y,U.mapSize.y=a.y));let le=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=le,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ls){if(K.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new zn(r.x,r.y,{format:ra,type:Oi,minFilter:ln,magFilter:ln,generateMipmaps:!1}),U.map.texture.name=K.name+".shadowMap",U.map.depthTexture=new sr(r.x,r.y,ur),U.map.depthTexture.name=K.name+".shadowMapDepth",U.map.depthTexture.format=fs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=hi,U.map.depthTexture.magFilter=hi}else K.isPointLight?(U.map=new Go(r.x),U.map.depthTexture=new mo(r.x,Ir)):(U.map=new zn(r.x,r.y),U.map.depthTexture=new sr(r.x,r.y,Ir)),U.map.depthTexture.name=K.name+".shadowMap",U.map.depthTexture.format=fs,this.type===No?(U.map.depthTexture.compareFunction=le?Ld:Pd,U.map.depthTexture.minFilter=ln,U.map.depthTexture.magFilter=ln):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=hi,U.map.depthTexture.magFilter=hi);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let de=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();K.isPointLight!==!0&&U.updateMatrices(K,P);let Ee=4294967294&U.camera.layers.mask?U.camera.layers:P.layers;for(let J=0;J<de;J++){let he=U.getCamera(J);if(K.isPointLight){let pe=U.camera,fe=U.matrix,Me=K.distance||pe.far;Me!==pe.far&&(pe.far=Me,pe.updateProjectionMatrix()),ko.setFromMatrixPosition(K.matrixWorld),pe.position.copy(ko),Yd.copy(pe.position),Yd.add(gS[J]),pe.up.copy(_S[J]),pe.lookAt(Yd),pe.updateMatrixWorld(),fe.makeTranslation(-ko.x,-ko.y,-ko.z),$g.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),U._frustum.setFromProjectionMatrix($g,pe.coordinateSystem,pe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let pe=U.getViewport(J);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),N.viewport(s)}n=U.getFrustum(J),x(S,P,he,K,Ee,this.type)}U.isPointLightShadow!==!0&&this.type===ls&&b(U,P),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,R,G)}}function vS(i,e){let t=new function(){let O=!1,ee=new gt,T=null,E=new gt(0,0,0,0);return{setMask:function(I){T===I||O||(i.colorMask(I,I,I,I),T=I)},setLocked:function(I){O=I},setClear:function(I,W,k,Y,Z){Z===!0&&(I*=Y,W*=Y,k*=Y),ee.set(I,W,k,Y),E.equals(ee)===!1&&(i.clearColor(I,W,k,Y),E.copy(ee))},reset:function(){O=!1,T=null,E.set(-1,0,0,0)}}},n=new function(){let O=!1,ee=!1,T=null,E=null,I=null;return{setReversed:function(W){if(ee!==W){let k=e.get("EXT_clip_control");W?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),ee=W;let Y=I;I=null,this.setClear(Y)}},getReversed:function(){return ee},setTest:function(W){W?fe(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(W){T===W||O||(i.depthMask(W),T=W)},setFunc:function(W){if(ee&&(W=Mg[W]),E!==W){switch(W){case Ph:i.depthFunc(i.NEVER);break;case Lh:i.depthFunc(i.ALWAYS);break;case Ih:i.depthFunc(i.LESS);break;case kc:i.depthFunc(i.LEQUAL);break;case Dh:i.depthFunc(i.EQUAL);break;case Nh:i.depthFunc(i.GEQUAL);break;case Oh:i.depthFunc(i.GREATER);break;case Fh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=W}},setLocked:function(W){O=W},setClear:function(W){I!==W&&(I=W,ee&&(W=1-W),i.clearDepth(W))},reset:function(){O=!1,T=null,E=null,I=null,ee=!1}}},r=new function(){let O=!1,ee=null,T=null,E=null,I=null,W=null,k=null,Y=null,Z=null;return{setTest:function(F){O||(F?fe(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(F){ee===F||O||(i.stencilMask(F),ee=F)},setFunc:function(F,se,ye){T===F&&E===se&&I===ye||(i.stencilFunc(F,se,ye),T=F,E=se,I=ye)},setOp:function(F,se,ye){W===F&&k===se&&Y===ye||(i.stencilOp(F,se,ye),W=F,k=se,Y=ye)},setLocked:function(F){O=F},setClear:function(F){Z!==F&&(i.clearStencil(F),Z=F)},reset:function(){O=!1,ee=null,T=null,E=null,I=null,W=null,k=null,Y=null,Z=null}}},a={},s=new WeakMap,l={},o={},c={},u=new WeakMap,h=[],p=null,f=!1,d=null,_=null,g=null,m=null,b=null,v=null,x=null,y=new Ue(0,0,0),M=0,S=!1,P=null,D=null,R=null,G=null,N=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=q>=1):K.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=q>=2);let U=null,X={},le=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Ee=new gt().fromArray(le),J=new gt().fromArray(de);function he(O,ee,T,E){let I=new Uint8Array(4),W=i.createTexture();i.bindTexture(O,W),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let k=0;k<T;k++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(ee+k,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return W}let pe={};function fe(O){l[O]!==!0&&(i.enable(O),l[O]=!0)}function Me(O){l[O]!==!1&&(i.disable(O),l[O]=!1)}pe[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),fe(i.DEPTH_TEST),n.setFunc(kc),ge(!1),ie(Ah),fe(i.CULL_FACE),De(ta);let be={[cs]:i.FUNC_ADD,[Bm]:i.FUNC_SUBTRACT,[km]:i.FUNC_REVERSE_SUBTRACT};be[zm]=i.MIN,be[Gm]=i.MAX;let Ce={[Hm]:i.ZERO,[Vm]:i.ONE,[jm]:i.SRC_COLOR,[qm]:i.SRC_ALPHA,[Zm]:i.SRC_ALPHA_SATURATE,[Jm]:i.DST_COLOR,[Km]:i.DST_ALPHA,[Wm]:i.ONE_MINUS_SRC_COLOR,[Xm]:i.ONE_MINUS_SRC_ALPHA,[$m]:i.ONE_MINUS_DST_COLOR,[Ym]:i.ONE_MINUS_DST_ALPHA,[Qm]:i.CONSTANT_COLOR,[eg]:i.ONE_MINUS_CONSTANT_COLOR,[tg]:i.CONSTANT_ALPHA,[ng]:i.ONE_MINUS_CONSTANT_ALPHA};function De(O,ee,T,E,I,W,k,Y,Z,F){if(O!==ta){if(f===!1&&(fe(i.BLEND),f=!0),O===Um)I=I||ee,W=W||T,k=k||E,ee===_&&I===b||(i.blendEquationSeparate(be[ee],be[I]),_=ee,b=I),T===g&&E===m&&W===v&&k===x||(i.blendFuncSeparate(Ce[T],Ce[E],Ce[W],Ce[k]),g=T,m=E,v=W,x=k),Y.equals(y)!==!1&&Z===M||(i.blendColor(Y.r,Y.g,Y.b,Z),y.copy(Y),M=Z),d=O,S=!1;else if(O!==d||F!==S){if(_===cs&&b===cs||(i.blendEquation(i.FUNC_ADD),_=cs,b=cs),F)switch(O){case Oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",O)}else switch(O){case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",O)}g=null,m=null,v=null,x=null,y.set(0,0,0),M=0,d=O,S=F}}else f===!0&&(Me(i.BLEND),f=!1)}function ge(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function ie(O){O!==Nm?(fe(i.CULL_FACE),O!==D&&(O===Ah?i.cullFace(i.BACK):O===Om?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),D=O}function me(O,ee,T){O?(fe(i.POLYGON_OFFSET_FILL),G===ee&&N===T||(G=ee,N=T,n.getReversed()&&(ee=-ee,T=-T),i.polygonOffset(ee,T))):Me(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:fe,disable:Me,bindFramebuffer:function(O,ee){return c[O]!==ee&&(i.bindFramebuffer(O,ee),c[O]=ee,O===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=ee),O===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=ee),!0)},drawBuffers:function(O,ee){let T=h,E=!1;if(O){T=u.get(ee),T===void 0&&(T=[],u.set(ee,T));let I=O.textures;if(T.length!==I.length||T[0]!==i.COLOR_ATTACHMENT0){for(let W=0,k=I.length;W<k;W++)T[W]=i.COLOR_ATTACHMENT0+W;T.length=I.length,E=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,E=!0);E&&i.drawBuffers(T)},useProgram:function(O){return p!==O&&(i.useProgram(O),p=O,!0)},setBlending:De,setMaterial:function(O,ee){O.side===nn?Me(i.CULL_FACE):fe(i.CULL_FACE);let T=O.side===tn;ee&&(T=!T),ge(T),O.blending===Oo&&O.transparent===!1?De(ta):De(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),n.setFunc(O.depthFunc),n.setTest(O.depthTest),n.setMask(O.depthWrite),t.setMask(O.colorWrite);let E=O.stencilWrite;r.setTest(E),E&&(r.setMask(O.stencilWriteMask),r.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),r.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ge,setCullFace:ie,setLineWidth:function(O){O!==R&&(H&&i.lineWidth(O),R=O)},setPolygonOffset:me,setScissorTest:function(O){O?fe(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)},activeTexture:function(O){O===void 0&&(O=i.TEXTURE0+L-1),U!==O&&(i.activeTexture(O),U=O)},bindTexture:function(O,ee,T){T===void 0&&(T=U===null?i.TEXTURE0+L-1:U);let E=X[T];E===void 0&&(E={type:void 0,texture:void 0},X[T]=E),E.type===O&&E.texture===ee||(U!==T&&(i.activeTexture(T),U=T),i.bindTexture(O,ee||pe[O]),E.type=O,E.texture=ee)},unbindTexture:function(){let O=X[U];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(O){We("WebGLState:",O)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(O){We("WebGLState:",O)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(O){We("WebGLState:",O)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(O){We("WebGLState:",O)}},pixelStorei:function(O,ee){o[O]!==ee&&(i.pixelStorei(O,ee),o[O]=ee)},getParameter:function(O){return o[O]!==void 0?o[O]:i.getParameter(O)},updateUBOMapping:function(O,ee){let T=s.get(ee);T===void 0&&(T=new WeakMap,s.set(ee,T));let E=T.get(O);E===void 0&&(E=i.getUniformBlockIndex(ee,O.name),i.uniformBlockBinding(ee,E,E),T.set(O,E))},uniformBlockBinding:function(O,ee,T){let E=s.get(ee).get(O);a[E]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(O){We("WebGLState:",O)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(O){We("WebGLState:",O)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(O){We("WebGLState:",O)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(O){We("WebGLState:",O)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(O){We("WebGLState:",O)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(O){We("WebGLState:",O)}},scissor:function(O){Ee.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ee.copy(O))},viewport:function(O){J.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),J.copy(O))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},o={},U=null,X={},c={},a={},u=new WeakMap,h=[],p=null,f=!1,d=null,_=null,g=null,m=null,b=null,v=null,x=null,y=new Ue(0,0,0),M=0,S=!1,P=null,D=null,R=null,G=null,N=null,Ee.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function xS(i,e,t,n,r,a,s){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h=new Set,p,f=new WeakMap,d=new Set,_=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):Ga("canvas")}function b(T,E,I){let W=1,k=ee(T);if((k.width>I||k.height>I)&&(W=I/Math.max(k.width,k.height)),W<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(W*k.width),Z=Math.floor(W*k.height);p===void 0&&(p=m(Y,Z));let F=E?m(Y,Z):p;return F.width=Y,F.height=Z,F.getContext("2d").drawImage(T,0,0,Y,Z),Be("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+Y+"x"+Z+")."),F}return"data"in T&&Be("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),T}return T}function v(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,E,I,W,k,Y=!1){if(T!==null){if(i[T]!==void 0)return i[T];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z;W&&(Z=e.get("EXT_texture_norm16"),Z||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=E;if(E===i.RED&&(I===i.FLOAT&&(F=i.R32F),I===i.HALF_FLOAT&&(F=i.R16F),I===i.UNSIGNED_BYTE&&(F=i.R8),I===i.UNSIGNED_SHORT&&Z&&(F=Z.R16_EXT),I===i.SHORT&&Z&&(F=Z.R16_SNORM_EXT)),E===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.R8UI),I===i.UNSIGNED_SHORT&&(F=i.R16UI),I===i.UNSIGNED_INT&&(F=i.R32UI),I===i.BYTE&&(F=i.R8I),I===i.SHORT&&(F=i.R16I),I===i.INT&&(F=i.R32I)),E===i.RG&&(I===i.FLOAT&&(F=i.RG32F),I===i.HALF_FLOAT&&(F=i.RG16F),I===i.UNSIGNED_BYTE&&(F=i.RG8),I===i.UNSIGNED_SHORT&&Z&&(F=Z.RG16_EXT),I===i.SHORT&&Z&&(F=Z.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RG8UI),I===i.UNSIGNED_SHORT&&(F=i.RG16UI),I===i.UNSIGNED_INT&&(F=i.RG32UI),I===i.BYTE&&(F=i.RG8I),I===i.SHORT&&(F=i.RG16I),I===i.INT&&(F=i.RG32I)),E===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RGB8UI),I===i.UNSIGNED_SHORT&&(F=i.RGB16UI),I===i.UNSIGNED_INT&&(F=i.RGB32UI),I===i.BYTE&&(F=i.RGB8I),I===i.SHORT&&(F=i.RGB16I),I===i.INT&&(F=i.RGB32I)),E===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),I===i.UNSIGNED_INT&&(F=i.RGBA32UI),I===i.BYTE&&(F=i.RGBA8I),I===i.SHORT&&(F=i.RGBA16I),I===i.INT&&(F=i.RGBA32I)),E===i.RGB&&(I===i.UNSIGNED_SHORT&&Z&&(F=Z.RGB16_EXT),I===i.SHORT&&Z&&(F=Z.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),E===i.RGBA){let se=Y?Cd:nt.getTransfer(k);I===i.FLOAT&&(F=i.RGBA32F),I===i.HALF_FLOAT&&(F=i.RGBA16F),I===i.UNSIGNED_BYTE&&(F=se===xt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&Z&&(F=Z.RGBA16_EXT),I===i.SHORT&&Z&&(F=Z.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function S(T,E){let I;return T?E===null||E===Ir||E===ia?I=i.DEPTH24_STENCIL8:E===ur?I=i.DEPTH32F_STENCIL8:E===Uo&&(I=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ir||E===ia?I=i.DEPTH_COMPONENT24:E===ur?I=i.DEPTH_COMPONENT32F:E===Uo&&(I=i.DEPTH_COMPONENT16),I}function P(T,E){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==hi&&T.minFilter!==ln?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function D(T){let E=new WeakRef(T);n.get(T).__ref=E,d.add(E),_.register(T,E,E)}function R(T){let E=n.get(T).__ref;E!==void 0&&(d.delete(E),_.unregister(E))}function G(T){L(T.target)}function N(T){H(T.target)}function L(T){T.removeEventListener("dispose",G),R(T),(function(E){let I=n.get(E);if(I.__webglInit===void 0)return;let W=E.source,k=f.get(W);if(k){let Y=k[I.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&q(E),Object.keys(k).length===0&&f.delete(W)}n.remove(E)})(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function H(T){T.removeEventListener("dispose",N),R(T),(function(E){let I=n.get(E);I.__depthDisposeCallback&&I.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E&&L(W),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(I.__webglFramebuffer[Y]))for(let Z=0;Z<I.__webglFramebuffer[Y].length;Z++)i.deleteFramebuffer(I.__webglFramebuffer[Y][Z]);else i.deleteFramebuffer(I.__webglFramebuffer[Y]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[Y])}else{if(Array.isArray(I.__webglFramebuffer))for(let Y=0;Y<I.__webglFramebuffer.length;Y++)i.deleteFramebuffer(I.__webglFramebuffer[Y]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Y=0;Y<I.__webglColorRenderbuffer.length;Y++)I.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[Y]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let k=E.textures;for(let Y=0,Z=k.length;Y<Z;Y++){let F=n.get(k[Y]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),s.memory.textures--),n.remove(k[Y])}n.remove(E)})(T)}function q(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let I=T.source;delete f.get(I)[E.__cacheKey],s.memory.textures--}let K=0;function U(T,E){let I=n.get(T);if(T.isVideoTexture&&(function(W){let k=s.render.frame;u.get(W)!==k&&(u.set(W,k),W.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&I.__version!==T.version){let W=T.image;if(W===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void fe(I,T,E);Be("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+E)}function X(T,E){let I=n.get(T);T.version>0&&I.__version!==T.version?(function(W,k,Y){if(k.image.length!==6)return;let Z=he(W,k),F=k.source;t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+Y);let se=n.get(F);if(F.version!==se.__version||Z===!0){t.activeTexture(i.TEXTURE0+Y);let ye=nt.getPrimaries(nt.workingColorSpace),Te=k.colorSpace===aa?null:nt.getPrimaries(k.colorSpace),ce=k.colorSpace===aa||ye===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,k.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let qe=k.isCompressedTexture||k.image[0].isCompressedTexture,Ae=k.image[0]&&k.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++)xe[ne]=qe||Ae?Ae?k.image[ne].image:k.image[ne]:b(k.image[ne],!0,r.maxCubemapSize),xe[ne]=O(k,xe[ne]);let Xe=xe[0],Ne=a.convert(k.format,k.colorSpace),Se=a.convert(k.type),ke=M(k.internalFormat,Ne,Se,k.normalized,k.colorSpace),Je=k.isVideoTexture!==!0,Mt=se.__version===void 0||Z===!0,z=F.dataReady,$,ue=P(k,Xe);if(J(i.TEXTURE_CUBE_MAP,k),k.isDepthTexture){if(ke=S(k.format===Dr,k.type),Mt)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,Xe.width,Xe.height);else for(let ne=0;ne<6;ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ke,Xe.width,Xe.height,0,Ne,Se,null)}else if(qe){Je&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,ke,Xe.width,Xe.height);for(let ne=0;ne<6;ne++){$=xe[ne].mipmaps;for(let ve=0;ve<$.length;ve++){let j=$[ve];k.format!==hr?Ne!==null?Je?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve,0,0,j.width,j.height,Ne,j.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve,ke,j.width,j.height,0,j.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve,0,0,j.width,j.height,Ne,Se,j.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve,ke,j.width,j.height,0,Ne,Se,j.data)}}}else{if($=k.mipmaps,Je&&Mt){$.length>0&&ue++;let ne=ee(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,ke,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(Ae){Je?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,Ne,Se,xe[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ke,xe[ne].width,xe[ne].height,0,Ne,Se,xe[ne].data);for(let ve=0;ve<$.length;ve++){let j=$[ve].image[ne].image;Je?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve+1,0,0,j.width,j.height,Ne,Se,j.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve+1,ke,j.width,j.height,0,Ne,Se,j.data)}}else{Je?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ne,Se,xe[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ke,Ne,Se,xe[ne]);for(let ve=0;ve<$.length;ve++){let j=$[ve];Je?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve+1,0,0,Ne,Se,j.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve+1,ke,Ne,Se,j.image[ne])}}}v(k)&&k.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),se.__version=F.version,k.onUpdate&&k.onUpdate(k)}W.__version=k.version})(I,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+E)}let le={[hs]:i.REPEAT,[ds]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},de={[hi]:i.NEAREST,[Vc]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[ps]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Ee={[fg]:i.NEVER,[Id]:i.ALWAYS,[mg]:i.LESS,[Pd]:i.LEQUAL,[gg]:i.EQUAL,[Ld]:i.GEQUAL,[_g]:i.GREATER,[bg]:i.NOTEQUAL};function J(T,E){if(E.type!==ur||e.has("OES_texture_float_linear")!==!1||E.magFilter!==ln&&E.magFilter!==ps&&E.magFilter!==na&&E.magFilter!==di&&E.minFilter!==ln&&E.minFilter!==ps&&E.minFilter!==na&&E.minFilter!==di||Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,le[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,le[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,le[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hi||E.minFilter!==na&&E.minFilter!==di||E.type===ur&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(T,E){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",G),D(E));let W=E.source,k=f.get(W);k===void 0&&(k={},f.set(W,k));let Y=(function(Z){let F=[];return F.push(Z.wrapS),F.push(Z.wrapT),F.push(Z.wrapR||0),F.push(Z.magFilter),F.push(Z.minFilter),F.push(Z.anisotropy),F.push(Z.internalFormat),F.push(Z.format),F.push(Z.type),F.push(Z.generateMipmaps),F.push(Z.mipmapsAutoUpdate),F.push(Z.premultiplyAlpha),F.push(Z.flipY),F.push(Z.unpackAlignment),F.push(Z.colorSpace),F.join()})(E);if(Y!==T.__cacheKey){k[Y]===void 0&&(k[Y]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,I=!0),k[Y].usedTimes++;let Z=k[T.__cacheKey];Z!==void 0&&(k[T.__cacheKey].usedTimes--,Z.usedTimes===0&&q(E)),T.__cacheKey=Y,T.__webglTexture=k[Y].texture}return I}function pe(T,E,I){return Math.floor(Math.floor(T/I)/E)}function fe(T,E,I){let W=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(W=i.TEXTURE_3D);let k=he(T,E),Y=E.source;t.bindTexture(W,T.__webglTexture,i.TEXTURE0+I);let Z=n.get(Y);if(Y.version!==Z.__version||k===!0){if(t.activeTexture(i.TEXTURE0+I),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let Se=nt.getPrimaries(nt.workingColorSpace),ke=E.colorSpace===aa?null:nt.getPrimaries(E.colorSpace),Je=E.colorSpace===aa||Se===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let F=b(E.image,!1,r.maxTextureSize);F=O(E,F);let se=a.convert(E.format,E.colorSpace),ye=a.convert(E.type),Te,ce=M(E.internalFormat,se,ye,E.normalized,E.colorSpace,E.isVideoTexture);J(W,E);let qe=E.mipmaps,Ae=E.isVideoTexture!==!0,xe=Z.__version===void 0||k===!0,Xe=Y.dataReady,Ne=P(E,F);if(E.isDepthTexture)ce=S(E.format===Dr,E.type),xe&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,ce,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,ce,F.width,F.height,0,se,ye,null));else if(E.isDataTexture)if(qe.length>0){Ae&&xe&&t.texStorage2D(i.TEXTURE_2D,Ne,ce,qe[0].width,qe[0].height);for(let Se=0,ke=qe.length;Se<ke;Se++)Te=qe[Se],Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Te.width,Te.height,se,ye,Te.data):t.texImage2D(i.TEXTURE_2D,Se,ce,Te.width,Te.height,0,se,ye,Te.data);E.generateMipmaps=!1}else Ae?(xe&&t.texStorage2D(i.TEXTURE_2D,Ne,ce,F.width,F.height),Xe&&(function(Se,ke,Je,Mt){let z=Se.updateRanges;if(z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke.width,ke.height,Je,Mt,ke.data);else{z.sort((j,_e)=>j.start-_e.start);let $=0;for(let j=1;j<z.length;j++){let _e=z[$],Le=z[j],je=_e.start+_e.count,Qe=pe(Le.start,ke.width,4),at=pe(_e.start,ke.width,4);Le.start<=je+1&&Qe===at&&pe(Le.start+Le.count-1,ke.width,4)===Qe?_e.count=Math.max(_e.count,Le.start+Le.count-_e.start):(++$,z[$]=Le)}z.length=$+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,ke.width);for(let j=0,_e=z.length;j<_e;j++){let Le=z[j],je=Math.floor(Le.start/4),Qe=Math.ceil(Le.count/4),at=je%ke.width,B=Math.floor(je/ke.width),fn=Qe;t.pixelStorei(i.UNPACK_SKIP_PIXELS,at),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,at,B,fn,1,Je,Mt,ke.data)}Se.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}})(E,F,se,ye)):t.texImage2D(i.TEXTURE_2D,0,ce,F.width,F.height,0,se,ye,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ae&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ce,qe[0].width,qe[0].height,F.depth);for(let Se=0,ke=qe.length;Se<ke;Se++)if(Te=qe[Se],E.format!==hr)if(se!==null)if(Ae){if(Xe)if(E.layerUpdates.size>0){let Je=Hd(Te.width,Te.height,E.format,E.type);for(let Mt of E.layerUpdates){let z=Te.data.subarray(Mt*Je/Te.data.BYTES_PER_ELEMENT,(Mt+1)*Je/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Mt,Te.width,Te.height,1,se,z)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Te.width,Te.height,F.depth,se,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,ce,Te.width,Te.height,F.depth,0,Te.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Te.width,Te.height,F.depth,se,ye,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,ce,Te.width,Te.height,F.depth,0,se,ye,Te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ae&&xe&&t.texStorage2D(i.TEXTURE_2D,Ne,ce,qe[0].width,qe[0].height);for(let Se=0,ke=qe.length;Se<ke;Se++)Te=qe[Se],E.format!==hr?se!==null?Ae?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Te.width,Te.height,se,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,ce,Te.width,Te.height,0,Te.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Te.width,Te.height,se,ye,Te.data):t.texImage2D(i.TEXTURE_2D,Se,ce,Te.width,Te.height,0,se,ye,Te.data)}else if(E.isDataArrayTexture)if(Ae){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ce,F.width,F.height,F.depth),Xe)if(E.layerUpdates.size>0){let Se=Hd(F.width,F.height,E.format,E.type);for(let ke of E.layerUpdates){let Je=F.data.subarray(ke*Se/F.data.BYTES_PER_ELEMENT,(ke+1)*Se/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,F.width,F.height,1,se,ye,Je)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,se,ye,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,F.width,F.height,F.depth,0,se,ye,F.data);else if(E.isData3DTexture)Ae?(xe&&t.texStorage3D(i.TEXTURE_3D,Ne,ce,F.width,F.height,F.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,se,ye,F.data)):t.texImage3D(i.TEXTURE_3D,0,ce,F.width,F.height,F.depth,0,se,ye,F.data);else if(E.isFramebufferTexture){if(xe)if(Ae)t.texStorage2D(i.TEXTURE_2D,Ne,ce,F.width,F.height);else{let Se=F.width,ke=F.height;for(let Je=0;Je<Ne;Je++)t.texImage2D(i.TEXTURE_2D,Je,ce,Se,ke,0,se,ye,null),Se>>=1,ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),F.parentNode!==Se)return Se.appendChild(F),h.add(E),Se.onpaint=ke=>{let Je=ke.changedElements;for(let Mt of h)Je.includes(Mt.image)&&(Mt.needsUpdate=!0)},void Se.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let Je=i.RGBA,Mt=i.RGBA,z=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Mt,z,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Ae&&xe){let Se=ee(qe[0]);t.texStorage2D(i.TEXTURE_2D,Ne,ce,Se.width,Se.height)}for(let Se=0,ke=qe.length;Se<ke;Se++)Te=qe[Se],Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,se,ye,Te):t.texImage2D(i.TEXTURE_2D,Se,ce,se,ye,Te);E.generateMipmaps=!1}else if(Ae){if(xe){let Se=ee(F);t.texStorage2D(i.TEXTURE_2D,Ne,ce,Se.width,Se.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ye,F)}else t.texImage2D(i.TEXTURE_2D,0,ce,se,ye,F);v(E)&&E.mipmapsAutoUpdate===!0&&x(W),Z.__version=Y.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Me(T,E,I,W,k,Y){let Z=a.convert(I.format,I.colorSpace),F=a.convert(I.type),se=M(I.internalFormat,Z,F,I.normalized,I.colorSpace),ye=n.get(E),Te=n.get(I);if(Te.__renderTarget=E,!ye.__hasExternalTextures){let ce=Math.max(1,E.width>>Y),qe=Math.max(1,E.height>>Y);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,Y,se,ce,qe,E.depth,0,Z,F,null):t.texImage2D(k,Y,se,ce,qe,0,Z,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),me(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,k,Te.__webglTexture,0,ie(E)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,k,Te.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(T,E,I){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer){let W=E.depthTexture,k=W&&W.isDepthTexture?W.type:null,Y=S(E.stencilBuffer,k),Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(E),Y,E.width,E.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(E),Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,T)}else{let W=E.textures;for(let k=0;k<W.length;k++){let Y=W[k],Z=a.convert(Y.format,Y.colorSpace),F=a.convert(Y.type),se=M(Y.internalFormat,Z,F,Y.normalized,Y.colorSpace);me(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(E),se,E.width,E.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(E),se,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,se,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(T,E,I){let W=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(E.depthTexture);k.__renderTarget=E;let Y=W?E.depthTexture.image[0]:E.depthTexture.image;k.__webglTexture&&Y.width===E.width&&Y.height===E.height||(Y.width=E.width,Y.height=E.height,E.depthTexture.needsUpdate=!0),W?X(E.depthTexture,0):U(E.depthTexture,0);let Z=k.__webglTexture,F=ie(E),se=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,ye=E.depthTexture.format===Dr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===fs)me(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,se,Z,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ye,se,Z,0);else{if(E.depthTexture.format!==Dr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");me(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,se,Z,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ye,se,Z,0)}}function De(T){let E=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),W){let k=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,W.removeEventListener("dispose",k)};W.addEventListener("dispose",k),E.__depthDisposeCallback=k}E.__boundDepthTexture=W}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(I)for(let W=0;W<6;W++)Ce(E.__webglFramebuffer[W],T,W);else T.texture.mipmaps.length>0?Ce(E.__webglFramebuffer[0],T,0):Ce(E.__webglFramebuffer,T,0);else if(I){E.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[W]),E.__webglDepthbuffer[W]===void 0)E.__webglDepthbuffer[W]=i.createRenderbuffer(),be(E.__webglDepthbuffer[W],T,!1);else{let k=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,Y)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),be(E.__webglDepthbuffer,T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,k)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ge=[];function ie(T){return Math.min(r.maxSamples,T.samples)}function me(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function O(T,E){let I=T.colorSpace,W=T.format,k=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==Ln&&I!==aa&&(nt.getTransfer(I)===xt?W===hr&&k===pi||Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",I)),E}function ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=K;return T>=r.maxTextures&&Be("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,T},this.resetTextureUnits=function(){K=0},this.getTextureUnits=function(){return K},this.setTextureUnits=function(T){K=T},this.setTexture2D=U,this.setTexture2DArray=function(T,E){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?fe(I,T,E):(T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(T,E){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?fe(I,T,E):t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=X,this.rebindTextures=function(T,E,I){let W=n.get(T);E!==void 0&&Me(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&De(T)},this.setupRenderTarget=function(T){let E=T.texture,I=n.get(T),W=n.get(E);T.addEventListener("dispose",N),D(T);let k=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Z=k.length>1;if(Z||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=E.version,s.memory.textures++),Y){I.__webglFramebuffer=[];for(let F=0;F<6;F++)if(E.mipmaps.length>0){I.__webglFramebuffer[F]=[];for(let se=0;se<E.mipmaps.length;se++)I.__webglFramebuffer[F][se]=i.createFramebuffer()}else I.__webglFramebuffer[F]=i.createFramebuffer()}else{if(E.mipmaps.length>0){I.__webglFramebuffer=[];for(let F=0;F<E.mipmaps.length;F++)I.__webglFramebuffer[F]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(Z)for(let F=0,se=k.length;F<se;F++){let ye=n.get(k[F]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&me(T)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let F=0;F<k.length;F++){let se=k[F];I.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[F]);let ye=a.convert(se.format,se.colorSpace),Te=a.convert(se.type),ce=M(se.internalFormat,ye,Te,se.normalized,se.colorSpace,T.isXRRenderTarget===!0),qe=ie(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,I.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),be(I.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let F=0;F<6;F++)if(E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)Me(I.__webglFramebuffer[F][se],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,se);else Me(I.__webglFramebuffer[F],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);v(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Z){for(let F=0,se=k.length;F<se;F++){let ye=k[F],Te=n.get(ye),ce=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Te.__webglTexture),J(ce,ye),Me(I.__webglFramebuffer,T,ye,i.COLOR_ATTACHMENT0+F,ce,0),v(ye)&&x(ce)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(F=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,W.__webglTexture),J(F,E),E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)Me(I.__webglFramebuffer[se],T,E,i.COLOR_ATTACHMENT0,F,se);else Me(I.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,F,0);v(E)?x(F):E.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&De(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let I=0,W=E.length;I<W;I++){let k=E[I];if(v(k)&&k.mipmapsAutoUpdate===!0){let Y=y(T),Z=n.get(k).__webglTexture;t.bindTexture(Y,Z),x(Y),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(me(T)===!1){let E=T.textures,I=T.width,W=T.height,k=i.COLOR_BUFFER_BIT,Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(T),F=E.length>1;if(F)for(let se=0;se<E.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let se=0;se<E.length;se++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[se]);let ye=n.get(E[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,I,W,0,0,I,W,k,i.NEAREST),o===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+se),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ge.push(Y),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let se=0;se<E.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[se]);let ye=n.get(E[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=me,this.dispose=function(){for(let T of d){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):L(E))}d.clear(),h.clear()}}function yS(i,e){return{convert:function(t,n=aa){let r,a=nt.getTransfer(n);if(t===pi)return i.UNSIGNED_BYTE;if(t===Wh)return i.UNSIGNED_SHORT_4_4_4_4;if(t===qh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===lg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===cg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===sg)return i.BYTE;if(t===og)return i.SHORT;if(t===Uo)return i.UNSIGNED_SHORT;if(t===jh)return i.INT;if(t===Ir)return i.UNSIGNED_INT;if(t===ur)return i.FLOAT;if(t===Oi)return i.HALF_FLOAT;if(t===ug)return i.ALPHA;if(t===hg)return i.RGB;if(t===hr)return i.RGBA;if(t===fs)return i.DEPTH_COMPONENT;if(t===Dr)return i.DEPTH_STENCIL;if(t===dg)return i.RED;if(t===Xh)return i.RED_INTEGER;if(t===ra)return i.RG;if(t===Kh)return i.RG_INTEGER;if(t===Yh)return i.RGBA_INTEGER;if(t===jc||t===Wc||t===qc||t===Xc)if(a===xt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===qc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Jh||t===$h||t===Zh||t===Qh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Jh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===$h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ed||t===td||t===nd||t===id||t===rd||t===Kc||t===ad){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===ed||t===td)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===nd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===id)return r.COMPRESSED_R11_EAC;if(t===rd)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Kc)return r.COMPRESSED_RG11_EAC;if(t===ad)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===sd||t===od||t===ld||t===cd||t===ud||t===hd||t===dd||t===pd||t===fd||t===md||t===gd||t===_d||t===bd||t===vd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===sd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===od)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ld)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===cd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ud)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===hd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===dd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===pd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===fd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===md)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===gd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===_d)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===bd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===vd)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===xd||t===yd||t===Md){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===xd)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===yd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Md)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Sd||t===Ed||t===Yc||t===Td){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Sd)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Ed)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Td)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ia?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var MS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SS=`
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

}`,np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new go(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:MS,fragmentShader:SS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ip=class extends li{constructor(e,t){super();let n=this,r=null,a=1,s=null,l="local-floor",o=1,c=null,u=null,h=null,p=null,f=null,d=null,_=typeof XRWebGLBinding<"u",g=new np,m={},b=t.getContextAttributes(),v=null,x=null,y=[],M=[],S=new ae,P=null,D=null,R=new Ot;R.viewport=new gt;let G=new Ot;G.viewport=new gt;let N=[R,G],L=new Uc,H=null,q=null;function K(J){let he=M.indexOf(J.inputSource);if(he===-1)return;let pe=y[he];pe!==void 0&&(pe.update(J.inputSource,J.frame,c||s),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",X);for(let J=0;J<y.length;J++){let he=M[J];he!==null&&(M[J]=null,y[J].disconnect(he))}H=null,q=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(v),f=null,p=null,h=null,r=null,x=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(S.width,S.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}function X(J){for(let he=0;he<J.removed.length;he++){let pe=J.removed[he],fe=M.indexOf(pe);fe>=0&&(M[fe]=null,y[fe].disconnect(pe))}for(let he=0;he<J.added.length;he++){let pe=J.added[he],fe=M.indexOf(pe);if(fe===-1){for(let be=0;be<y.length;be++){if(be>=M.length){M.push(pe),fe=be;break}if(M[be]===null){M[be]=pe,fe=be;break}}if(fe===-1)break}let Me=y[fe];Me&&Me.connect(pe)}}function le(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=y[J];return he===void 0&&(he=new Wa,y[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=y[J];return he===void 0&&(he=new Wa,y[J]=he),he.getGripSpace()},this.getHand=function(J){let he=y[J];return he===void 0&&(he=new Wa,y[J]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",U),r.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,pe=null,fe=null;b.depth&&(fe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=b.stencil?Dr:fs,pe=b.stencil?ia:Ir);let Me={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};h=this.getBinding(),p=h.createProjectionLayer(Me),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new zn(p.textureWidth,p.textureHeight,{format:hr,type:pi,depthTexture:new sr(p.textureWidth,p.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let he={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new zn(f.framebufferWidth,f.framebufferHeight,{format:hr,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,s=await r.requestReferenceSpace(l),Ee.setContext(r),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(J){if(r===null)return;let he=J.near,pe=J.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),L.near=G.near=R.near=he,L.far=G.far=R.far=pe,H===L.near&&q===L.far||(r.updateRenderState({depthNear:L.near,depthFar:L.far}),H=L.near,q=L.far),L.layers.mask=6|J.layers.mask,R.layers.mask=-5&L.layers.mask,G.layers.mask=-3&L.layers.mask;let fe=J.parent,Me=L.cameras;le(L,fe);for(let be=0;be<Me.length;be++)le(Me[be],fe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),(function(be,Ce,De){De===null?be.matrix.copy(Ce.matrixWorld):(be.matrix.copy(De.matrixWorld),be.matrix.invert(),be.matrix.multiply(Ce.matrixWorld)),be.matrix.decompose(be.position,be.quaternion,be.scale),be.updateMatrixWorld(!0),be.projectionMatrix.copy(Ce.projectionMatrix),be.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),be.isPerspectiveCamera&&(be.fov=2*Kr*Math.atan(1/be.projectionMatrix.elements[5]),be.zoom=1)})(J,L,fe)},this.getCamera=function(){return L},this.getFoveation=function(){if(p!==null||f!==null)return o},this.setFoveation=function(J){o=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let de=null,Ee=new Zg;Ee.setAnimationLoop(function(J,he){if(u=he.getViewerPose(c||s),d=he,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let fe=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,fe=!0);for(let be=0;be<pe.length;be++){let Ce=pe[be],De=null;if(f!==null)De=f.getViewport(Ce);else{let ie=h.getViewSubImage(p,Ce);De=ie.viewport,be===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let ge=N[be];ge===void 0&&(ge=new Ot,ge.layers.enable(be),ge.viewport=new gt,N[be]=ge),ge.matrix.fromArray(Ce.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Ce.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(De.x,De.y,De.width,De.height),be===0&&(L.matrix.copy(ge.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),fe===!0&&L.cameras.push(ge)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let be=h.getDepthInformation(pe[0]);be&&be.isValid&&be.texture&&g.init(be,r.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let be=0;be<pe.length;be++){let Ce=pe[be].camera;if(Ce){let De=m[Ce];De||(De=new go,m[Ce]=De);let ge=h.getCameraImage(Ce);De.sourceTexture=ge}}}}for(let pe=0;pe<y.length;pe++){let fe=M[pe],Me=y[pe];fe!==null&&Me!==void 0&&Me.update(fe,he,c||s)}de&&de(J,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),d=null}),this.setAnimationLoop=function(J){de=J},this.dispose=function(){}}},ES=new Ge,s0=new Ye;function TS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===tn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===tn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),l=s.envMap,o=s.envMapRotation;l&&(r.envMap.value=l,r.envMapRotation.value.setFromMatrix4(ES.makeRotationFromEuler(o)).transpose(),l.isCubeTexture&&l.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(s0),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,zd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,o){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===tn&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,o)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,p){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*p,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function wS(i,e,t,n){let r={},a={};function s(h,p,f,d){if((function(_,g,m,b){let v=_.value,x=g+"_"+m;if(Array.isArray(v)){b[x]===void 0&&(b[x]=[]);let y=b[x],M=!1;for(let S=0;S<v.length;S++)o(v[S],y,S)===!0&&(M=!0);return M}return o(v,b,x)})(h,p,f,d)===!0){let _=h.__offset,g=h.value;if(Array.isArray(g)){let m=0;for(let b=0;b<g.length;b++){let v=g[b],x=c(v,!0);l(v,h.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else l(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,h.__data)}}function l(h,p,f){typeof h=="number"||typeof h=="boolean"?p[f]=h:h.isMatrix3?(p[f]=h.elements[0],p[f+1]=h.elements[1],p[f+2]=h.elements[2],p[f+3]=0,p[f+4]=h.elements[3],p[f+5]=h.elements[4],p[f+6]=h.elements[5],p[f+7]=0,p[f+8]=h.elements[6],p[f+9]=h.elements[7],p[f+10]=h.elements[8],p[f+11]=0):ArrayBuffer.isView(h)?p.set(h.subarray(0,p.length-f),f):h.toArray(p,f)}function o(h,p,f){if(p[f]===void 0)return typeof h=="number"||typeof h=="boolean"?p[f]=h:ArrayBuffer.isView(h)?p[f]=h.slice():p[f]=h.clone(),!0;{let d=p[f];if(typeof h=="number"||typeof h=="boolean"){if(d!==h)return p[f]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(d.equals(h)===!1)return d.copy(h),!0}}return!1}function c(h,p){let f={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(f.boundary=4,f.storage=4):h.isVector2?(f.boundary=8,f.storage=8):h.isVector3||h.isColor?(f.boundary=16,f.storage=12):h.isVector4?(f.boundary=16,f.storage=16):h.isMatrix3?(f.boundary=16,f.storage=48):h.isMatrix4?(f.boundary=16,f.storage=64):h.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(f.boundary=16,f.storage=h.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",h),p===!0&&(f.boundary=16,f.storage=16*Math.ceil(f.storage/16)),f}function u(h){let p=h.target;p.removeEventListener("dispose",u),i.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(h,p){let f=p.program;n.uniformBlockBinding(h,f,r[h.id])},update:function(h,p){let f=r[h.id];f===void 0&&((function(g){let m=g.uniforms,b=0,v=16;for(let y=0,M=m.length;y<M;y++){let S=Array.isArray(m[y])?m[y]:[m[y]];for(let P=0,D=S.length;P<D;P++){let R=S[P],G=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(m[y])||Array.isArray(R.value),L=b;for(let q=0,K=G.length;q<K;q++){let U=c(G[q],N),X=b%v,le=X%U.boundary,de=X+le;b+=le,de!==0&&v-de<U.storage&&(b+=v-de),q===0&&(L=b),b+=U.storage}let H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((b-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let x=b%v;x>0&&(b+=v-x),g.__size=b,g.__cache={}})(h),f=(function(g){let m=i.createBuffer(),b=g.__size,v=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,b,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(h),r[h.id]=f,h.addEventListener("dispose",u));let d=p.program;n.updateUBOMapping(h,d);let _=e.render.frame;a[h.id]!==_&&((function(g){let m=r[g.id],b=g.uniforms,v=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,y=b.length;x<y;x++){let M=b[x];if(Array.isArray(M))for(let S=0,P=M.length;S<P;S++)s(M[S],x,S,v);else s(M,x,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=_)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}s0.set(-1,0,0,0,1,0,0,0,1);var AS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function RS(){return Fi===null&&(Fi=new Xa(AS,16,16,ra,Oi),Fi.name="DFG_LUT",Fi.minFilter=ln,Fi.magFilter=ln,Fi.wrapS=ds,Fi.wrapT=ds,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var tu=class{constructor(e={}){let{canvas:t=vg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:f=pi}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=s;let _=f,g=new Set([Yh,Kh,Xh]),m=new Set([pi,Ir,Uo,ia,Wh,qh]),b=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,M=null,S=[],P=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,G=!1,N=null,L=null,H=null,q=null;this._outputColorSpace=Pn;let K=0,U=0,X=null,le=-1,de=null,Ee=new gt,J=new gt,he=null,pe=new Ue(0),fe=0,Me=t.width,be=t.height,Ce=1,De=null,ge=null,ie=new gt(0,0,Me,be),me=new gt(0,0,Me,be),O=!1,ee=new rr,T=new uo,E=!1,I=!1,W=new Ge,k=new w,Y=new gt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function se(){return X===null?Ce:1}let ye,Te,ce,qe,Ae,xe,Xe,Ne,Se,ke,Je,Mt,z,$,ue,ne,ve,j,_e,Le,je,Qe,at,B=n;function fn(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",An,!1),t.addEventListener("webglcontextrestored",ei,!1),t.addEventListener("webglcontextcreationerror",rt,!1),B===null){let V="webgl2";if(B=fn(V,A),B===null)throw fn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}On()}catch(A){throw t.removeEventListener("webglcontextlost",An,!1),t.removeEventListener("webglcontextrestored",ei,!1),t.removeEventListener("webglcontextcreationerror",rt,!1),We("WebGLRenderer: "+A.message),A}function On(){ye=new z1(B),ye.init(),je=new yS(B,ye),Te=new I1(B,ye,e,je),ce=new vS(B,ye),Te.reversedDepthBuffer&&p&&ce.buffers.depth.setReversed(!0),L=B.createFramebuffer(),H=B.createFramebuffer(),q=B.createFramebuffer(),qe=new V1(B),Ae=new aS,xe=new xS(B,ye,ce,Ae,Te,je,qe),Xe=new k1(R),Ne=new Kv(B),Qe=new P1(B,Ne),Se=new G1(B,Ne,qe,Qe),ke=new W1(B,Se,Ne,Qe,qe),j=new j1(B,Te,xe),ue=new D1(Ae),Je=new rS(R,Xe,ye,Te,Qe,ue),Mt=new TS(R,Ae),z=new oS,$=new pS(ye),ve=new C1(R,Xe,ce,ke,d,o),ne=new bS(R,ke,Te),at=new wS(B,qe,Te,ce),_e=new L1(B,ye,qe),Le=new H1(B,ye,qe),qe.programs=Je.programs,R.capabilities=Te,R.extensions=ye,R.properties=Ae,R.renderLists=z,R.shadowMap=ne,R.state=ce,R.info=qe}_!==pi&&(D=new X1(_,t.width,t.height,l,r,a));let ut=new ip(R,B);function An(A){A.preventDefault(),no("WebGLRenderer: Context Lost."),G=!0}function ei(){no("WebGLRenderer: Context Restored."),G=!1;let A=qe.autoReset,V=ne.enabled,te=ne.autoUpdate,oe=ne.needsUpdate,re=ne.type;On(),qe.autoReset=A,ne.enabled=V,ne.autoUpdate=te,ne.needsUpdate=oe,ne.type=re}function rt(A){We("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function kt(A){let V=A.target;V.removeEventListener("dispose",kt),(function(te){(function(oe){let re=Ae.get(oe).programs;re!==void 0&&(re.forEach(function(we){Je.releaseProgram(we)}),oe.isShaderMaterial&&Je.releaseShaderCache(oe))})(te),Ae.remove(te)})(V)}function Zt(A,V,te,oe){N!==null&&A.isNodeMaterial&&N.setObject(oe,A),E===!0&&ue.setState(A,te,!1),A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,Ns(A,V,oe),A.side=Lr,A.needsUpdate=!0,Ns(A,V,oe),A.side=nn):Ns(A,V,oe)}this.xr=ut,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=ye.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ye.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(A){A!==void 0&&(Ce=A,this.setSize(Me,be,!1))},this.getSize=function(A){return A.set(Me,be)},this.setSize=function(A,V,te=!0){ut.isPresenting?Be("WebGLRenderer: Can't change size while VR device is presenting."):(Me=A,be=V,t.width=Math.floor(A*Ce),t.height=Math.floor(V*Ce),te===!0&&(t.style.width=A+"px",t.style.height=V+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,V))},this.getDrawingBufferSize=function(A){return A.set(Me*Ce,be*Ce).floor()},this.setDrawingBufferSize=function(A,V,te){Me=A,be=V,Ce=te,t.width=Math.floor(A*te),t.height=Math.floor(V*te),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(_!==pi){if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])}else We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(Ee)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,V,te,oe){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,V,te,oe),ce.viewport(Ee.copy(ie).multiplyScalar(se()).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,V,te,oe){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,V,te,oe),ce.scissor(J.copy(me).multiplyScalar(se()).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(A){ce.setScissorTest(O=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,te=!0){let oe=0;if(A){let re=!1;if(X!==null){let we=X.texture.format;re=g.has(we)}if(re){let we=X.texture.type,Pe=m.has(we),Ie=ve.getClearColor(),Oe=ve.getClearAlpha(),He=Ie.r,ct=Ie.g,ft=Ie.b;Pe?(b[0]=He,b[1]=ct,b[2]=ft,b[3]=Oe,B.clearBufferuiv(B.COLOR,0,b)):(v[0]=He,v[1]=ct,v[2]=ft,v[3]=Oe,B.clearBufferiv(B.COLOR,0,v))}else oe|=B.COLOR_BUFFER_BIT}V&&(oe|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(oe|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&B.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",An,!1),t.removeEventListener("webglcontextrestored",ei,!1),t.removeEventListener("webglcontextcreationerror",rt,!1),ve.dispose(),z.dispose(),$.dispose(),xe.dispose(),Ae.dispose(),Xe.dispose(),ke.dispose(),Se.dispose(),Qe.dispose(),at.dispose(),Je.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Fn),ut.removeEventListener("sessionend",ti),yi.stop()},this.renderBufferDirect=function(A,V,te,oe,re,we){V===null&&(V=Z);let Pe=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ie=(function(ot,Tt,Qt,Ke,$e){Tt.isScene!==!0&&(Tt=Z),xe.resetTextureUnits();let ni=Tt.fog,Nu=Ke.isMeshStandardMaterial||Ke.isMeshLambertMaterial||Ke.isMeshPhongMaterial?Tt.environment:null,Os=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:nt.workingColorSpace,Fs=Ke.isMeshStandardMaterial||Ke.isMeshLambertMaterial&&!Ke.envMap||Ke.isMeshPhongMaterial&&!Ke.envMap,Mi=Xe.get(Ke.envMap||Nu,Fs),ya=Ke.vertexColors===!0&&!!Qt.attributes.color&&Qt.attributes.color.itemSize===4,Wi=!!Qt.attributes.tangent&&(!!Ke.normalMap||Ke.anisotropy>0),Ou=!!Qt.morphAttributes.position,Ma=!!Qt.morphAttributes.normal,pb=!!Qt.morphAttributes.color,Fu=Ni;Ke.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(Fu=R.toneMapping));let Df=Qt.morphAttributes.position||Qt.morphAttributes.normal||Qt.morphAttributes.color,fb=Df!==void 0?Df.length:0,et=Ae.get(Ke),qi=M.state.lights;if(E===!0&&(I===!0||ot!==de)){let St=ot===de&&Ke.id===le;ue.setState(Ke,ot,St)}let ii=!1,Uu=!1;Ke.version===et.__version?et.needsLights&&et.lightsStateVersion!==qi.state.version||$e.isBatchedMesh&&et.batching===!1?ii=!0:$e.isBatchedMesh||et.batching!==!0?$e.isBatchedMesh&&et.batchingColor===!0&&$e._colorsTexture===null||$e.isBatchedMesh&&et.batchingColor===!1&&$e._colorsTexture!==null||$e.isInstancedMesh&&et.instancing===!1?ii=!0:$e.isInstancedMesh||et.instancing!==!0?$e.isSkinnedMesh&&et.skinning===!1?ii=!0:$e.isSkinnedMesh||et.skinning!==!0?$e.isInstancedMesh&&et.instancingColor===!0&&$e.instanceColor===null||$e.isInstancedMesh&&et.instancingColor===!1&&$e.instanceColor!==null||$e.isInstancedMesh&&et.instancingMorph===!0&&$e.morphTexture===null||$e.isInstancedMesh&&et.instancingMorph===!1&&$e.morphTexture!==null||et.envMap!==Mi||Ke.fog===!0&&et.fog!==ni?ii=!0:et.numClippingPlanes===void 0||et.numClippingPlanes===ue.numPlanes&&et.numIntersection===ue.numIntersection?et.vertexAlphas!==ya||et.vertexTangents!==Wi||et.morphTargets!==Ou||et.morphNormals!==Ma||et.morphColors!==pb||et.morphTargetsCount!==fb||et.numLightProbeGrids!==Cf(M.state.lightProbeGridArray)?ii=!0:et.outputColorSpace===Os&&et.toneMapping===Fu||(Uu=!0):ii=!0:ii=!0:ii=!0:ii=!0:(ii=!0,et.__version=Ke.version);let _r=et.currentProgram;ii!==!0&&Uu!==!0||(_r=Uu===!0?(function(St,Kn,ri,Bs,Of){let Hr=Ae.get(St),Ff=Hr.currentProgram.id+","+Bs+","+Of,ks=Hr.programVariants.get(Ff);return ks===void 0?(ks=Ns(St,Kn,ri),Hr.programVariants.set(Ff,ks)):(Hr.currentProgram=ks,Hr.uniformsList=null,Hr.outputColorSpace=Bs,Hr.toneMapping=Of),ks})(Ke,Tt,$e,Os,Fu):Ns(Ke,Tt,$e),N&&Ke.isNodeMaterial&&N.onUpdateProgram(Ke,_r,et));let Nf=!1,Us=!1,Bu=!1,wt=_r.getUniforms(),qn=et.uniforms;if(ce.useProgram(_r.program)&&(Nf=!0,Us=!0,Bu=!0),Ke.id!==le&&(le=Ke.id,Us=!0),Nf||de!==ot){ce.buffers.depth.getReversed()&&ot.reversedDepth!==!0&&(ot._reversedDepth=!0,ot.updateProjectionMatrix()),wt.setValue(B,"projectionMatrix",ot.projectionMatrix),wt.setValue(B,"viewMatrix",ot.matrixWorldInverse);let St=wt.map.cameraPosition;St!==void 0&&St.setValue(B,k.setFromMatrixPosition(ot.matrixWorld)),Te.logarithmicDepthBuffer&&wt.setValue(B,"logDepthBufFC",2/(Math.log(ot.far+1)/Math.LN2)),(Ke.isMeshPhongMaterial||Ke.isMeshToonMaterial||Ke.isMeshLambertMaterial||Ke.isMeshBasicMaterial||Ke.isMeshStandardMaterial||Ke.isShaderMaterial)&&wt.setValue(B,"isOrthographic",ot.isOrthographicCamera===!0),de!==ot&&(de=ot,Us=!0,Bu=!0)}if(et.needsLights&&(qi.state.sunShadowMap.length>0&&wt.setValue(B,"sunShadowMap",qi.state.sunShadowMap,xe),qi.state.directionalShadowMap.length>0&&wt.setValue(B,"directionalShadowMap",qi.state.directionalShadowMap,xe),qi.state.spotShadowMap.length>0&&wt.setValue(B,"spotShadowMap",qi.state.spotShadowMap,xe),qi.state.pointShadowMap.length>0&&wt.setValue(B,"pointShadowMap",qi.state.pointShadowMap,xe)),$e.isSkinnedMesh){wt.setOptional(B,$e,"bindMatrix"),wt.setOptional(B,$e,"bindMatrixInverse");let St=$e.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),wt.setValue(B,"boneTexture",St.boneTexture,xe))}$e.isBatchedMesh&&(wt.setOptional(B,$e,"batchingTexture"),wt.setValue(B,"batchingTexture",$e._matricesTexture,xe),wt.setOptional(B,$e,"batchingIdTexture"),wt.setValue(B,"batchingIdTexture",$e._indirectTexture,xe),wt.setOptional(B,$e,"batchingColorTexture"),$e._colorsTexture!==null&&wt.setValue(B,"batchingColorTexture",$e._colorsTexture,xe));let ku=Qt.morphAttributes;if(ku.position===void 0&&ku.normal===void 0&&ku.color===void 0||j.update($e,Qt,_r),(Us||et.receiveShadow!==$e.receiveShadow)&&(et.receiveShadow=$e.receiveShadow,wt.setValue(B,"receiveShadow",$e.receiveShadow)),(Ke.isMeshStandardMaterial||Ke.isMeshLambertMaterial||Ke.isMeshPhongMaterial)&&Ke.envMap===null&&Tt.environment!==null&&(qn.envMapIntensity.value=Tt.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=RS()),Us){if(wt.setValue(B,"toneMappingExposure",R.toneMappingExposure),et.needsLights&&(Un=Bu,(Xn=qn).ambientLightColor.needsUpdate=Un,Xn.lightProbe.needsUpdate=Un,Xn.sunLights.needsUpdate=Un,Xn.sunLightShadows.needsUpdate=Un,Xn.directionalLights.needsUpdate=Un,Xn.directionalLightShadows.needsUpdate=Un,Xn.pointLights.needsUpdate=Un,Xn.pointLightShadows.needsUpdate=Un,Xn.spotLights.needsUpdate=Un,Xn.spotLightShadows.needsUpdate=Un,Xn.rectAreaLights.needsUpdate=Un,Xn.hemisphereLights.needsUpdate=Un),ni&&Ke.fog===!0&&Mt.refreshFogUniforms(qn,ni),Mt.refreshMaterialUniforms(qn,Ke,Ce,be,M.state.transmissionRenderTarget[ot.id]),et.needsLights&&et.numLightProbeGrids>0){let St=x,Kn=0;for(let ri of M.state.lightProbeGridArray)ri.texture!==null&&(St.textures[Kn]=ri.texture,St.min[Kn]=ri.boundingBox.min,St.max[Kn]=ri.boundingBox.max,St.resolution[Kn]=ri.resolution,Kn++);for(let ri in St)St[ri].length=Kn;qn.probesSH.value=St.textures,qn.probesMin.value=St.min,qn.probesMax.value=St.max,qn.probesResolution.value=St.resolution}gs.upload(B,Pf(et),qn,xe)}var Xn,Un;if(Ke.isShaderMaterial&&Ke.uniformsNeedUpdate===!0&&(gs.upload(B,Pf(et),qn,xe),Ke.uniformsNeedUpdate=!1),Ke.isSpriteMaterial&&wt.setValue(B,"center",$e.center),wt.setValue(B,"modelViewMatrix",$e.modelViewMatrix),wt.setValue(B,"normalMatrix",$e.normalMatrix),wt.setValue(B,"modelMatrix",$e.matrixWorld),Ke.uniformsGroups!==void 0){let St=Ke.uniformsGroups;for(let Kn=0,ri=St.length;Kn<ri;Kn++){let Bs=St[Kn];at.update(Bs,_r),at.bind(Bs,_r)}}return _r})(A,V,te,oe,re);ce.setMaterial(oe,Pe);let Oe=te.index,He=1;if(oe.wireframe===!0){if(Oe=Se.getWireframeAttribute(te),Oe===void 0)return;He=2}let ct=te.drawRange,ft=te.attributes.position,Fe=ct.start*He,st=(ct.start+ct.count)*He;we!==null&&(Fe=Math.max(Fe,we.start*He),st=Math.min(st,(we.start+we.count)*He)),Oe!==null?(Fe=Math.max(Fe,0),st=Math.min(st,Oe.count)):ft!=null&&(Fe=Math.max(Fe,0),st=Math.min(st,ft.count));let Yt=st-Fe;if(Yt<0||Yt===1/0)return;let Ct;Qe.setup(re,oe,Ie,te,Oe);let Pt=_e;if(Oe!==null&&(Ct=Ne.get(Oe),Pt=Le,Pt.setIndex(Ct)),re.isMesh)oe.wireframe===!0?(ce.setLineWidth(oe.wireframeLinewidth*se()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if(re.isLine){let ot=oe.linewidth;ot===void 0&&(ot=1),ce.setLineWidth(ot*se()),re.isLineSegments?Pt.setMode(B.LINES):re.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else re.isPoints?Pt.setMode(B.POINTS):re.isSprite&&Pt.setMode(B.TRIANGLES);if(re.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Pt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let ot=re._multiDrawStarts,Tt=re._multiDrawCounts,Qt=re._multiDrawCount,Ke=Oe?Ne.get(Oe).bytesPerElement:1,$e=Ae.get(oe).currentProgram.getUniforms();for(let ni=0;ni<Qt;ni++)$e.setValue(B,"_gl_DrawID",ni),Pt.render(ot[ni]/Ke,Tt[ni])}else if(re.isInstancedMesh)Pt.renderInstances(Fe,Yt,re.count);else if(te.isInstancedBufferGeometry){let ot=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Tt=Math.min(te.instanceCount,ot);Pt.renderInstances(Fe,Yt,Tt)}else Pt.render(Fe,Yt)},this.compile=function(A,V,te=null){te===null&&(te=A),N!==null&&N.renderStart(A,V,te),M=$.get(te),M.init(V),P.push(M),te.traverseVisible(function(re){re.isLight&&re.layers.test(V.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),A!==te&&A.traverseVisible(function(re){re.isLight&&re.layers.test(V.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),I=this.localClippingEnabled,E=ue.init(this.clippingPlanes,I),E===!0&&ue.setGlobalState(this.clippingPlanes,V),N!==null&&ne.render(M.state.shadowsArray,te,V);let oe=new Set;return A.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let we=re.material;if(we)if(Array.isArray(we))for(let Pe=0;Pe<we.length;Pe++){let Ie=we[Pe];Zt(Ie,te,V,re),oe.add(Ie)}else Zt(we,te,V,re),oe.add(we)}),M=P.pop(),N!==null&&N.renderEnd(),oe},this.compileAsync=function(A,V,te=null){let oe=this.compile(A,V,te);return new Promise(re=>{function we(){oe.forEach(function(Pe){let Ie=Ae.get(Pe).currentProgram;(Ie===void 0||Ie.isReady())&&oe.delete(Pe)}),oe.size!==0?setTimeout(we,10):re(A)}ye.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Kt=null;function Fn(){yi.stop()}function ti(){yi.start()}let yi=new Zg;function va(A,V,te,oe){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let we=V.isArrayCamera?T:ee;if(!A.frustumCulled||A.intersectsFrustum(we)){oe&&Y.setFromMatrixPosition(A.matrixWorld).applyMatrix4(W);let Pe=ke.update(A),Ie=A.material;Ie.visible&&y.push(A,Pe,Ie,te,Y.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let we=V.isArrayCamera?T:ee;if(!A.frustumCulled||A.intersectsFrustum(we)){let Pe=ke.update(A),Ie=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Y.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Y.copy(Pe.boundingSphere.center)),Y.applyMatrix4(A.matrixWorld).applyMatrix4(W)),Array.isArray(Ie)){let Oe=Pe.groups;for(let He=0,ct=Oe.length;He<ct;He++){let ft=Oe[He],Fe=Ie[ft.materialIndex];Fe&&Fe.visible&&y.push(A,Pe,Fe,te,Y.z,ft,V)}}else Ie.visible&&y.push(A,Pe,Ie,te,Y.z,null,V)}}}let re=A.children;for(let we=0,Pe=re.length;we<Pe;we++)va(re[we],V,te,oe)}function Sl(A,V,te,oe){let{opaque:re,transmissive:we,transparent:Pe}=A;M.setupLightsView(te),E===!0&&ue.setGlobalState(R.clippingPlanes,te),oe&&ce.viewport(Ee.copy(oe)),re.length>0&&xa(re,V,te),we.length>0&&xa(we,V,te),Pe.length>0&&xa(Pe,V,te),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function El(A,V,te,oe){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[oe.id]===void 0){let ft=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[oe.id]=new zn(1,1,{generateMipmaps:!0,type:ft?Oi:pi,minFilter:di,samples:Math.max(4,Te.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let re=M.state.transmissionRenderTarget[oe.id],we=oe.viewport||Ee;re.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let Pe=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(re),R.getClearColor(pe),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),F&&ve.render(te);let He=R.toneMapping;R.toneMapping=Ni;let ct=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),M.setupLightsView(oe),E===!0&&ue.setGlobalState(R.clippingPlanes,oe),xa(A,te,oe),xe.updateMultisampleRenderTarget(re),xe.updateRenderTargetMipmap(re),ye.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Fe=0,st=V.length;Fe<st;Fe++){let Yt=V[Fe],{object:Ct,geometry:Pt,material:ot,group:Tt}=Yt;if(ot.side===nn&&Ct.layers.test(oe.layers)){let Qt=ot.side;ot.side=tn,ot.needsUpdate=!0,Rf(Ct,te,oe,Pt,ot,Tt),ot.side=Qt,ot.needsUpdate=!0,ft=!0}}ft===!0&&(xe.updateMultisampleRenderTarget(re),xe.updateRenderTargetMipmap(re))}R.setRenderTarget(Pe,Ie,Oe),R.setClearColor(pe,fe),ct!==void 0&&(oe.viewport=ct),R.toneMapping=He}function xa(A,V,te){let oe=V.isScene===!0?V.overrideMaterial:null;for(let re=0,we=A.length;re<we;re++){let Pe=A[re],{object:Ie,geometry:Oe,group:He}=Pe,ct=Pe.material;ct.allowOverride===!0&&oe!==null&&(ct=oe),Ie.layers.test(te.layers)&&Rf(Ie,V,te,Oe,ct,He)}}function Rf(A,V,te,oe,re,we){N!==null&&re.isNodeMaterial&&N.setObject(A,re),A.onBeforeRender(R,V,te,oe,re,we),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),re.onBeforeRender(R,V,te,oe,A,we),re.transparent===!0&&re.side===nn&&re.forceSinglePass===!1?(re.side=tn,re.needsUpdate=!0,R.renderBufferDirect(te,V,oe,re,A,we),re.side=Lr,re.needsUpdate=!0,R.renderBufferDirect(te,V,oe,re,A,we),re.side=nn):R.renderBufferDirect(te,V,oe,re,A,we),A.onAfterRender(R,V,te,oe,re,we)}function Cf(A){let V=0;for(let te of A)te.texture!==null&&V++;return V}function Ns(A,V,te){V.isScene!==!0&&(V=Z);let oe=Ae.get(A),re=M.state.lights,we=M.state.shadowsArray,Pe=re.state.version,Ie=Je.getParameters(A,re.state,we,V,te,M.state.lightProbeGridArray),Oe=Je.getProgramCacheKey(Ie),He=oe.programs;oe.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,oe.fog=V.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;oe.envMap=Xe.get(A.envMap||oe.environment,ct),oe.envMapRotation=oe.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",kt),He=new Map,oe.programs=He,oe.programVariants=new Map);let ft=He.get(Oe);if(ft!==void 0){if(oe.currentProgram===ft&&oe.lightsStateVersion===Pe)return Lf(A,Ie),ft}else Ie.uniforms=Je.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,te,Ie),A.onBeforeCompile(Ie,R),ft=Je.acquireProgram(Ie,Oe),He.set(Oe,ft),oe.uniforms=Ie.uniforms;let Fe=oe.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Fe.clippingPlanes=ue.uniform),Lf(A,Ie),oe.needsLights=(function(st){return st.isMeshLambertMaterial||st.isMeshToonMaterial||st.isMeshPhongMaterial||st.isMeshStandardMaterial||st.isShadowMaterial||st.isShaderMaterial&&st.lights===!0})(A),oe.lightsStateVersion=Pe,oe.needsLights&&(Fe.ambientLightColor.value=re.state.ambient,Fe.lightProbe.value=re.state.probe,Fe.sunLights.value=re.state.sun,Fe.sunLightShadows.value=re.state.sunShadow,Fe.directionalLights.value=re.state.directional,Fe.directionalLightShadows.value=re.state.directionalShadow,Fe.spotLights.value=re.state.spot,Fe.spotLightShadows.value=re.state.spotShadow,Fe.rectAreaLights.value=re.state.rectArea,Fe.ltc_1.value=re.state.rectAreaLTC1,Fe.ltc_2.value=re.state.rectAreaLTC2,Fe.pointLights.value=re.state.point,Fe.pointLightShadows.value=re.state.pointShadow,Fe.hemisphereLights.value=re.state.hemi,Fe.sunShadowMatrix.value=re.state.sunShadowMatrix,Fe.sunShadowCascade.value=re.state.sunShadowCascade,Fe.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Fe.spotLightMatrix.value=re.state.spotLightMatrix,Fe.spotLightMap.value=re.state.spotLightMap,Fe.pointShadowMatrix.value=re.state.pointShadowMatrix),oe.numLightProbeGrids=Cf(M.state.lightProbeGridArray),oe.currentProgram=ft,oe.uniformsList=null,ft}function Pf(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=gs.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Lf(A,V){let te=Ae.get(A);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function If(A){let V=Ae.get(A);return V.__readFormat===A.format&&V.__readType===A.type||(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=Te.textureFormatReadable(A.format),V.__typeReadable=Te.textureTypeReadable(A.type)),V}yi.setAnimationLoop(function(A){Kt&&Kt(A)}),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(A){Kt=A,ut.setAnimationLoop(A),A===null?yi.stop():yi.start()},ut.addEventListener("sessionstart",Fn),ut.addEventListener("sessionend",ti),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0)return void We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(G===!0)return;N!==null&&N.renderStart(A,V);let te=ut.enabled===!0&&ut.isPresenting===!0,oe=D!==null&&(X===null||te)&&D.begin(R,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled!==!0||ut.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,V,X),M=$.get(A,P.length),M.init(V),M.state.textureUnits=xe.getTextureUnits(),P.push(M),W.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?T.setFromArrayCamera(V):ee.setFromProjectionMatrix(W,Nd,V.reversedDepth),I=this.localClippingEnabled,E=ue.init(this.clippingPlanes,I),y=z.get(A,S.length),y.init(),S.push(y),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&va(we,V,-1/0,R.sortObjects)}va(A,V,0,R.sortObjects),y.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&y.sort(De,ge),F=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,F&&ve.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),E===!0&&ue.beginShadows();let re=M.state.shadowsArray;if(ne.render(re,A,V),E===!0&&ue.endShadows(),(oe&&D.hasRenderPass())===!1){let we=y.opaque,Pe=y.transmissive;if(M.setupLights(),V.isArrayCamera){let Ie=V.cameras;if(Pe.length>0)for(let Oe=0,He=Ie.length;Oe<He;Oe++)El(we,Pe,A,Ie[Oe]);F&&ve.render(A);for(let Oe=0,He=Ie.length;Oe<He;Oe++){let ct=Ie[Oe];Sl(y,A,ct,ct.viewport)}}else Pe.length>0&&El(we,Pe,A,V),F&&ve.render(A),Sl(y,A,V)}X!==null&&U===0&&(xe.updateMultisampleRenderTarget(X),xe.updateRenderTargetMipmap(X)),oe&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,V),Qe.resetDefaultState(),le=-1,de=null,P.pop(),P.length>0?(M=P[P.length-1],xe.setTextureUnits(M.state.textureUnits),E===!0&&ue.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),y=S.length>0?S[S.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,V,te){let oe=Ae.get(A);oe.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Ae.get(A.texture).__webglTexture=V,Ae.get(A.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:te,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let te=Ae.get(A);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,te=0){X=A,K=V,U=te;let oe=null,re=!1,we=!1;if(A){let Pe=Ae.get(A);if(Pe.__useDefaultFramebuffer!==void 0)return ce.bindFramebuffer(B.FRAMEBUFFER,Pe.__webglFramebuffer),Ee.copy(A.viewport),J.copy(A.scissor),he=A.scissorTest,ce.viewport(Ee),ce.scissor(J),ce.setScissorTest(he),void(le=-1);if(Pe.__webglFramebuffer===void 0)xe.setupRenderTarget(A);else if(Pe.__hasExternalTextures)xe.rebindTextures(A,Ae.get(A.texture).__webglTexture,Ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Pe.__boundDepthTexture!==He){if(He!==null&&Ae.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(A)}}let Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);let Oe=Ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(oe=Array.isArray(Oe[V])?Oe[V][te]:Oe[V],re=!0):oe=A.samples>0&&xe.useMultisampledRTT(A)===!1?Ae.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[te]:Oe,Ee.copy(A.viewport),J.copy(A.scissor),he=A.scissorTest}else Ee.copy(ie).multiplyScalar(Ce).floor(),J.copy(me).multiplyScalar(Ce).floor(),he=O;if(te!==0&&(oe=L),ce.bindFramebuffer(B.FRAMEBUFFER,oe)&&ce.drawBuffers(A,oe),ce.viewport(Ee),ce.scissor(J),ce.setScissorTest(he),re){let Pe=Ae.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,te)}else if(we){let Pe=V;for(let Ie=0;Ie<A.textures.length;Ie++){let Oe=Ae.get(A.textures[Ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ie,Oe.__webglTexture,te,Pe)}}else if(A!==null&&te!==0){let Pe=Ae.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pe.__webglTexture,te)}le=-1},this.readRenderTargetPixels=function(A,V,te,oe,re,we,Pe,Ie=0){if(!A||!A.isWebGLRenderTarget)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){ce.bindFramebuffer(B.FRAMEBUFFER,Oe);try{let He=A.textures[Ie],ct=He.format,ft=He.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ie);let Fe=If(He);if(Fe.__formatReadable===!1)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)return void We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=A.width-oe&&te>=0&&te<=A.height-re&&B.readPixels(V,te,oe,re,je.convert(ct),je.convert(ft),we)}finally{let He=X!==null?Ae.get(X).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,V,te,oe,re,we,Pe,Ie=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){if(V>=0&&V<=A.width-oe&&te>=0&&te<=A.height-re){ce.bindFramebuffer(B.FRAMEBUFFER,Oe);let He=A.textures[Ie],ct=He.format,ft=He.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ie);let Fe=If(He);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(V,te,oe,re,je.convert(ct),je.convert(ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Yt=X!==null?Ae.get(X).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,Yt);let Ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await yg(B,Ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(st),B.deleteSync(Ct),we}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,te=0){let oe=Math.pow(2,-te),re=Math.floor(A.image.width*oe),we=Math.floor(A.image.height*oe),Pe=V!==null?V.x:0,Ie=V!==null?V.y:0;xe.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,Pe,Ie,re,we),ce.unbindTexture()},this.copyTextureToTexture=function(A,V,te=null,oe=null,re=0,we=0){let Pe,Ie,Oe,He,ct,ft,Fe,st,Yt,Ct=A.isCompressedTexture?A.mipmaps[we]:A.image;if(te!==null)Pe=te.max.x-te.min.x,Ie=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,ct=te.min.y,ft=te.isBox3?te.min.z:0;else{let Mi=Math.pow(2,-re);Pe=Math.floor(Ct.width*Mi),Ie=Math.floor(Ct.height*Mi),Oe=A.isDataArrayTexture?Ct.depth:A.isData3DTexture?Math.floor(Ct.depth*Mi):1,He=0,ct=0,ft=0}oe!==null?(Fe=oe.x,st=oe.y,Yt=oe.z):(Fe=0,st=0,Yt=0);let Pt=je.convert(V.format),ot=je.convert(V.type),Tt;V.isData3DTexture?(xe.setTexture3D(V,0),Tt=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(xe.setTexture2DArray(V,0),Tt=B.TEXTURE_2D_ARRAY):(xe.setTexture2D(V,0),Tt=B.TEXTURE_2D),ce.activeTexture(B.TEXTURE0),ce.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),ce.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ce.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let Qt=ce.getParameter(B.UNPACK_ROW_LENGTH),Ke=ce.getParameter(B.UNPACK_IMAGE_HEIGHT),$e=ce.getParameter(B.UNPACK_SKIP_PIXELS),ni=ce.getParameter(B.UNPACK_SKIP_ROWS),Nu=ce.getParameter(B.UNPACK_SKIP_IMAGES);ce.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,He),ce.pixelStorei(B.UNPACK_SKIP_ROWS,ct),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let Os=A.isDataArrayTexture||A.isData3DTexture,Fs=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Mi=Ae.get(A),ya=Ae.get(V),Wi=Ae.get(Mi.__renderTarget),Ou=Ae.get(ya.__renderTarget);ce.bindFramebuffer(B.READ_FRAMEBUFFER,Wi.__webglFramebuffer),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ou.__webglFramebuffer);for(let Ma=0;Ma<Oe;Ma++)Os&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.get(A).__webglTexture,re,ft+Ma),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.get(V).__webglTexture,we,Yt+Ma)),B.blitFramebuffer(He,ct,He+Pe,ct+Ie,Fe,st,Fe+Pe,st+Ie,B.DEPTH_BUFFER_BIT,B.NEAREST);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(re!==0||A.isRenderTargetTexture||Ae.has(A)){let Mi=Ae.get(A),ya=Ae.get(V);ce.bindFramebuffer(B.READ_FRAMEBUFFER,H),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Wi=0;Wi<Oe;Wi++)Os?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mi.__webglTexture,re,ft+Wi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mi.__webglTexture,re),Fs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ya.__webglTexture,we,Yt+Wi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ya.__webglTexture,we),re!==0?B.blitFramebuffer(He,ct,He+Pe,ct+Ie,Fe,st,Fe+Pe,st+Ie,B.COLOR_BUFFER_BIT,B.NEAREST):Fs?B.copyTexSubImage3D(Tt,we,Fe,st,Yt+Wi,He,ct,Pe,Ie):B.copyTexSubImage2D(Tt,we,Fe,st,He,ct,Pe,Ie);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Tt,we,Fe,st,Yt,Pe,Ie,Oe,Pt,ot,Ct.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Tt,we,Fe,st,Yt,Pe,Ie,Oe,Pt,Ct.data):B.texSubImage3D(Tt,we,Fe,st,Yt,Pe,Ie,Oe,Pt,ot,Ct):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,Fe,st,Pe,Ie,Pt,ot,Ct.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,Fe,st,Ct.width,Ct.height,Pt,Ct.data):B.texSubImage2D(B.TEXTURE_2D,we,Fe,st,Pe,Ie,Pt,ot,Ct);ce.pixelStorei(B.UNPACK_ROW_LENGTH,Qt),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ke),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),ce.pixelStorei(B.UNPACK_SKIP_ROWS,ni),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,Nu),we===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&B.generateMipmap(Tt),ce.unbindTexture()},this.initRenderTarget=function(A){Ae.get(A).__webglFramebuffer===void 0&&xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?xe.setTextureCube(A,0):A.isData3DTexture?xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?xe.setTexture2DArray(A,0):xe.setTexture2D(A,0),ce.unbindTexture()},this.resetState=function(){K=0,U=0,X=null,ce.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function rp(i,e){if(e===Ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ms||e===Bo){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ms)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function o0(i){let e=new Map,t=new Map,n=i.clone();return l0(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),l=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=l.map(function(o){return t.get(o)}),a.bind(a.skeleton,a.bindMatrix)}),n}function l0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)l0(i.children[n],e.children[n],t)}var ru=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new au(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new au(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tp(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=cr.extractUrlBase(e);s=cr.resolveURL(c,this.path)}else s=cr.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},o=new is(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},l={},o=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===p0){try{s[it.KHR_BINARY_GLTF]=new wp(e)}catch(h){r&&r(h);return}a=JSON.parse(s[it.KHR_BINARY_GLTF].content)}else a=JSON.parse(o.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],p=a.extensionsRequired||[];switch(h){case it.KHR_MATERIALS_UNLIT:s[h]=new cp;break;case it.KHR_DRACO_MESH_COMPRESSION:s[h]=new Ap(a,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:s[h]=new Rp;break;case it.KHR_MESH_QUANTIZATION:s[h]=new Cp;break;default:p.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(l),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function CS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function It(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lp=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],Ln);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Lo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Po(u),c.distance=h;break;case"spot":c=new Co(u),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Bi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],l=(a.extensions&&a.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},cp=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let r=[];e.color=new Ue(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Ln),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,Pn))}return Promise.all(r)}},up=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},hp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},dp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},pp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},fp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},mp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},_p=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],Ln),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},vp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],Ln),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pn)),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Sp=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},Ep=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},au=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(l){let o=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,p=new Uint8Array(l,o,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,p,r.mode,r.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(f),u,h,p,r.mode,r.filter),f})})}else return null}},Tp=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,l=[],o={};for(let c in s)l.push(this.parser.getDependency("accessor",s[c]).then(u=>(o[c]=u,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],p=c[0].count,f=[];for(let d of h){let _=new Ge,g=new w,m=new Rt,b=new w(1,1,1),v=new co(d.geometry,d.material,p);for(let y=0;y<p;y++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,y),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,y),o.SCALE&&b.fromBufferAttribute(o.SCALE,y),v.setMatrixAt(y,_.compose(g,m,b));let x=null;for(let y in o)if(y==="_COLOR_0"){let M=o[y];v.instanceColor=new ir(M.array,M.itemSize,M.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(x===null){let S=v.geometry;x=new pt,x.name=S.name;for(let P in S.attributes)x.setAttribute(P,S.attributes[P]);for(let P in S.morphAttributes)x.morphAttributes[P]=S.morphAttributes[P];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let P of S.groups)x.addGroup(P.start,P.count,P.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),v.geometry=x}let M=o[y];x.setAttribute(y,new ir(M.array,M.itemSize,M.normalized))}At.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},p0="glTF",Vo=12,c0={JSON:1313821514,BIN:5130562},wp=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==p0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Vo,a=new DataView(e,Vo),s=0;for(;s<r;){let l=a.getUint32(s,!0);s+=4;let o=a.getUint32(s,!0);if(s+=4,o===c0.JSON){let c=new Uint8Array(e,Vo+s,l);this.content=n.decode(c)}else if(o===c0.BIN){let c=Vo+s;this.body=e.slice(c,c+l)}s+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ap=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,l={},o={},c={};for(let u in s){let h=Lp[u]||u.toLowerCase();l[h]=s[u]}for(let u in e.attributes){let h=Lp[u]||u.toLowerCase();if(s[u]!==void 0){let p=n.accessors[e.attributes[u]],f=vs[p.componentType];c[h]=f.name,o[h]=p.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,p){r.decodeDracoFile(u,function(f){for(let d in f.attributes){let _=f.attributes[d],g=o[d];g!==void 0&&(_.normalized=g)}h(f)},l,c,Ln,p)})})}},Rp=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Cp=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},su=class extends Ci{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,u=r-t,h=(n-t)/u,p=h*h,f=p*h,d=e*c,_=d-c,g=-2*f+3*p,m=f-p,b=1-g,v=m-p+h;for(let x=0;x!==l;x++){let y=s[_+x+l],M=s[_+x+o]*u,S=s[d+x+l],P=s[d+x]*u;a[x]=b*y+v*M+g*S+m*P}return a}},PS=new Rt,Pp=class extends su{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return PS.fromArray(a).normalize().toArray(a),a}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},u0={9728:hi,9729:ln,9984:Vc,9985:ps,9986:na,9987:di},h0={33071:ds,33648:Hc,10497:hs},ap={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Nr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},LS={CUBICSPLINE:void 0,LINEAR:Jc,STEP:wd},sp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function IS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Lr})),i.DefaultMaterial}function oa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function DS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],l=[],o=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let p=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(p)}if(r){let p=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(p)}if(a){let p=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;o.push(p)}}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o)]).then(function(c){let u=c[0],h=c[1],p=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=p),i.morphTargetsRelative=!0,i})}function NS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function OS(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+op(t.attributes):e=i.indices+":"+op(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+op(i.targets[n]);return e}function op(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ip(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function FS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var US=new Ge,Dp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new CS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);r=n&&o?parseInt(o[1],10):-1,a=l.indexOf("Firefox")>-1,s=a?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new Ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new is(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let l={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return oa(a,l,r),Bi(l,r),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let l=0,o=s.length;l<o;l++)e[s[l]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,l)=>{let o=this.associations.get(s);o!=null&&this.associations.set(l,o);for(let[c,u]of s.children.entries())a(u,l.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(cr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=ap[r.type],l=vs[r.componentType],o=r.normalized===!0,c=new l(r.count*s);return Promise.resolve(new $t(c,s,o))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let l=s[0],o=ap[r.type],c=vs[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*o,p=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,_,g;if(f&&f!==h){let m=Math.floor(p/f),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(b);v||(_=new c(l,m*f,r.count*f/u),v=new Yr(_,f/u),t.cache.add(b,v)),g=new Er(v,o,p%f/u,d)}else l===null?_=new c(r.count*o):_=new c(l,p,r.count*o),g=new $t(_,o,d);if(r.sparse!==void 0){let m=ap.SCALAR,b=vs[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,y=new b(s[1],v,r.sparse.count*m),M=new c(s[2],x,r.sparse.count*o);l!==null&&(g=new $t(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,P=y.length;S<P;S++){let D=y[S];if(g.setX(D,M[S*o]),o>=2&&g.setY(D,M[S*o+1]),o>=3&&g.setZ(D,M[S*o+2]),o>=4&&g.setW(D,M[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],l=this.textureLoader;if(s.uri){let o=n.manager.getHandler(s.uri);o!==null&&(l=o)}return this.loadTextureImage(e,a,l)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],l=a.images[t],o=(l.uri||l.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let p=(a.samplers||{})[s.sampler]||{};return u.magFilter=u0[p.magFilter]||ln,u.minFilter=u0[p.minFilter]||di,u.wrapS=h0[p.wrapS]||hs,u.wrapT=h0[p.wrapT]||hs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hi&&u.minFilter!==ln,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(p=>p.clone());let s=r.images[e],l=self.URL||self.webkitURL,o=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=n.getDependency("bufferView",s.bufferView).then(function(p){return new Promise(function(f,d){t.parse(p,f,d)})});else{if(s.bufferView!==void 0)o=n.getDependency("bufferView",s.bufferView).then(function(p){c=!0;let f=new Blob([p],{type:s.mimeType});return o=l.createObjectURL(f),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(p){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new Ht(g);m.needsUpdate=!0,f(m)}),t.load(cr.resolveURL(p,a.path),_,void 0,d)})})}let h=u.then(function(p){return c===!0&&l.revokeObjectURL(o),Bi(p,s),p.userData.mimeType=s.mimeType||FS(s.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),p});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[it.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=a.associations.get(s);s=a.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(s,l),a.associations.set(s,o)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Ka,bn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Ri,bn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(r||a||s){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),a&&(l+="vertex-colors:"),s&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),a&&(o.vertexColors=!0),s&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Qr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,l={},o=a.extensions||{},c=[];if(o[it.KHR_MATERIALS_UNLIT]){let h=r[it.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(l,a,t))}else{let h=a.pbrMetallicRoughness||{};if(l.color=new Ue(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let p=h.baseColorFactor;l.color.setRGB(p[0],p[1],p[2],Ln),l.opacity=p[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Pn)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,l)})))}a.doubleSided===!0&&(l.side=nn);let u=a.alphaMode||sp.OPAQUE;if(u===sp.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===sp.MASK&&(l.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Bt&&(c.push(t.assignTexture(l,"normalMap",a.normalTexture)),l.normalScale=new ae(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;l.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==Bt&&(c.push(t.assignTexture(l,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Bt){let h=a.emissiveFactor;l.emissive=new Ue().setRGB(h[0],h[1],h[2],Ln)}return a.emissiveTexture!==void 0&&s!==Bt&&c.push(t.assignTexture(l,"emissiveMap",a.emissiveTexture,Pn)),Promise.all(c).then(function(){let h=new s(l);return a.name&&(h.name=a.name),Bi(h,a),t.associations.set(h,{materials:e}),a.extensions&&oa(r,h,a),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(l){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return d0(o,l,t)})}let s=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],u=OS(c),h=r[u];if(h)s.push(h.promise);else{let p;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?p=a(c):p=d0(new pt,c,t),c.mode===Jn.TRIANGLE_STRIP?p=p.then(f=>rp(f,Bo)):c.mode===Jn.TRIANGLE_FAN&&(p=p.then(f=>rp(f,ms))),r[u]={primitive:c,promise:p},s.push(p)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,l=[];for(let o=0,c=s.length;o<c;o++){let u=s[o].material===void 0?IS(this.cache):this.getDependency("material",s[o].material);l.push(u)}return l.push(t.loadGeometries(s)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let f=0,d=u.length;f<d;f++){let _=u[f],g=s[f],m,b=c[f];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0){let v=a.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&x?new oo(_,b):new lt(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Jn.LINES)m=new ar(_,b);else if(g.mode===Jn.LINE_STRIP)m=new Jr(_,b);else if(g.mode===Jn.LINE_LOOP)m=new ho(_,b);else if(g.mode===Jn.POINTS)m=new po(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&NS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Bi(m,a),g.extensions&&oa(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,d=h.length;f<d;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&oa(r,h[0],a),h[0];let p=new Rn;a.extensions&&oa(r,p,a),t.associations.set(p,{meshes:e});for(let f=0,d=h.length;f<d;f++)p.add(h[f]);return p})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(yn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ea(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,l=[],o=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){l.push(h);let p=new Ge;a!==null&&p.fromArray(a.array,c*16),o.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new lo(l,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],l=[],o=[],c=[],u=[];for(let h=0,p=r.channels.length;h<p;h++){let f=r.channels[h],d=r.samplers[f.sampler],_=f.target,g=_.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,b=r.parameters!==void 0?r.parameters[d.output]:d.output;_.node!==void 0&&(s.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",b)),c.push(d),u.push(_))}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(u)]).then(function(h){let p=h[0],f=h[1],d=h[2],_=h[3],g=h[4],m=[];for(let v=0,x=p.length;v<x;v++){let y=p[v],M=f[v],S=d[v],P=_[v],D=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=n._createAnimationTracks(y,M,S,P,D);if(R)for(let G=0;G<R.length;G++)m.push(R[G])}let b=new ns(a,void 0,m);return Bi(b,r),b})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(l){if(l.isMesh)for(let o=0,c=r.weights.length;o<c;o++)l.morphTargetInfluences[o]=r.weights[o]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],l=r.children||[];for(let c=0,u=l.length;c<u;c++)s.push(n.getDependency("node",l[c]));let o=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),o]).then(function(c){let u=c[0],h=c[1],p=c[2];p!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(p,US)});for(let f=0,d=h.length;f<d;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,d=h[0];u.pivot=new w().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",l=[],o=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),a.camera!==void 0&&l.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(a.isBone===!0?u=new qa:c.length>1?u=new Rn:c.length===1?u=c[0]:u=new At,u!==c[0])for(let h=0,p=c.length;h<p;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),Bi(u,a),a.extensions&&oa(n,u,a),a.matrix!==void 0){let h=new Ge;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Rn;n.name&&(a.name=r.createUniqueName(n.name)),Bi(a,n),n.extensions&&oa(t,a,n);let s=n.nodes||[],l=[];for(let o=0,c=s.length;o<c;o++)l.push(r.getDependency("node",s[o]));return Promise.all(l).then(function(o){for(let u=0,h=o.length;u<h;u++){let p=o[u];p.parent!==null?a.add(o0(p)):a.add(p)}let c=u=>{let h=new Map;for(let[p,f]of r.associations)(p instanceof bn||p instanceof Ht)&&h.set(p,f);return u.traverse(p=>{let f=r.associations.get(p);f!=null&&h.set(p,f)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],l=e.name?e.name:e.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Nr[a.path]===Nr.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let u;switch(Nr[a.path]){case Nr.weights:u=or;break;case Nr.rotation:u=Pi;break;case Nr.translation:case Nr.scale:u=lr;break;default:n.itemSize===1?u=or:u=lr;break}let h=r.interpolation!==void 0?LS[r.interpolation]:Jc,p=this._getArrayFromAccessor(n);for(let f=0,d=o.length;f<d;f++){let _=new u(o[f]+"."+Nr[a.path],t.array,p,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),s.push(_)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ip(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Pi?Pp:su;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function BS(i,e,t){let n=e.attributes,r=new _t;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(r.set(new w(o[0],o[1],o[2]),new w(c[0],c[1],c[2])),l.normalized){let u=Ip(vs[l.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let l=new w,o=new w;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let p=t.json.accessors[h.POSITION],f=p.min,d=p.max;if(f!==void 0&&d!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(d[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(d[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(d[2]))),p.normalized){let _=Ip(vs[p.componentType]);o.multiplyScalar(_)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let s=new _n;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function d0(i,e,t){let n=e.attributes,r=[];function a(s,l){return t.getDependency("accessor",s).then(function(o){i.setAttribute(l,o)})}for(let s in n){let l=Lp[s]||s.toLowerCase();l in i.attributes||r.push(a(n[s],l))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(s)}return nt.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Bi(i,e),BS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?DS(i,e.targets,t):i})}var f0={type:"change"},Op={type:"start"},g0={type:"end"},ou=new Ai,m0=new gn,kS=Math.cos(70*yn.DEG2RAD),Wt=new w,In=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Np=1e-6,lu=class extends Do{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cr.ROTATE,MIDDLE:Cr.DOLLY,RIGHT:Cr.PAN},this.touches={ONE:Pr.ROTATE,TWO:Pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Rt,this._lastTargetPosition=new w,this._quat=new Rt().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new w,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new w,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=GS.bind(this),this._onPointerDown=zS.bind(this),this._onPointerUp=HS.bind(this),this._onContextMenu=YS.bind(this),this._onMouseWheel=WS.bind(this),this._onKeyDown=qS.bind(this),this._onTouchStart=XS.bind(this),this._onTouchMove=KS.bind(this),this._onMouseDown=VS.bind(this),this._onMouseMove=jS.bind(this),this._interceptControlDown=JS.bind(this),this._interceptControlUp=$S.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(f0),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),r<-Math.PI?r+=In:r>Math.PI&&(r-=In),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let l=Wt.length();s=this._clampDistance(l*this._scale);let o=l-s;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),s=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(ou.origin.copy(this.object.position),ou.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ou.direction))<kS?this.object.lookAt(this.target):(m0.setFromNormalAndCoplanarPoint(this.object.up,this.target),ou.intersectPlane(m0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Np||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Np||this._lastTargetPosition.distanceToSquared(this.target)>Np?(this.dispatchEvent(f0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Wt.copy(r).sub(this.target);let a=Wt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,l=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(s,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function zS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function GS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function HS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(g0),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function VS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Cr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Cr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Cr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Op)}function jS(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function WS(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(Op),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(g0))}function qS(i){this.enabled!==!1&&this._handleKeyDown(i)}function XS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pr.ROTATE:if(this.enableRotate===!1){this.state=mt.NONE;break}this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case Pr.PAN:if(this.enablePan===!1){this.state=mt.NONE;break}this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case Pr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case Pr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Op)}function KS(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function YS(i){this.enabled!==!1&&i.preventDefault()}function JS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $S(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ZS=`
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
}`,QS=`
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
}`,b0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,v0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var eE=`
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
}`,nE={value:0},jo={value:new w},Up={value:0},Fp=new Map,e2=new Ue("#fff3c4"),iE=new Ue("#c9c2ae"),rE={led:null};function aE(i){let e=new Ue("#"+i),t={};return e.getHSL(t,Pn),new Ue().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,Pn)}var _0=!1;var sE={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function la(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(Fp.has(i.name))return Fp.get(i.name);let r;if(t==="flama"||t==="luz")r=new vn({vertexShader:eE,fragmentShader:tE,transparent:!0,depthWrite:!1,blending:Di,side:nn,uniforms:{uColor:{value:new Ue("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:nE,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new Bt({color:"#"+n}),t==="led"&&(rE.led=r,r.color.copy(iE));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new vn({vertexShader:ZS,fragmentShader:QS,uniforms:{uColor:{value:new Ue("#"+n)},uSol:jo,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Up,..._0?{uPapel:{value:t==="toon"?sE[n]??.2:0}}:{}},..._0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:nn})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,Fp.set(i.name,r),r}function ki(i,e,t=null){let n=new lt(i.geometry,t||new vn({vertexShader:b0,fragmentShader:v0,side:tn,uniforms:{uGrosor:{value:e},uColor:{value:aE(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function xs(i="#a8323e"){return new vn({vertexShader:b0,fragmentShader:v0,side:tn,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Ue(i)}}})}var oE=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],lE=["#vistas",".barra","#pasos","#b-sonido"],cE=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],x0=["#pasos"];function y0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:l=()=>!0,margen:o=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{}}){let p={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function f(){let z=t.getBoundingClientRect();if(!z.width||!z.height)return null;let $=_e=>{let Le=document.querySelector(_e);if(!Le||Le.hidden||Le.closest("[hidden]"))return null;let je=Le.getBoundingClientRect(),Qe=z.left+z.width*.3,at=z.right-z.width*.3;return je.width&&je.height&&je.right>Qe&&je.left<at&&je.bottom>z.top&&je.top<z.bottom?je:null},ue=z.top+z.height*.5,ne=_e=>(_e.top+_e.bottom)/2,ve=_e=>{let Le=0,je=z.height;for(let Qe of lE){let at=x0.includes(Qe);if(at&&!_e)continue;let B=$(Qe);B&&(at?ne(B)<ue:B.top-z.top<z.height*.5)&&(Le=Math.max(Le,B.bottom-z.top+6))}for(let Qe of cE){let at=x0.includes(Qe);if(at&&!_e)continue;let B=$(Qe);B&&(at?ne(B)>=ue:B.bottom-z.top>z.height*.5)&&(je=Math.min(je,B.top-z.top-6))}return{a:Le,b:je}},j=ve(!0);return j.b-j.a<z.height*.3&&(j=ve(!1)),j.b-j.a<z.height*.3?{a:0,b:z.height}:j}function d(){let z=t.clientWidth,$=t.clientHeight;if(!(!z||!$)){if(p.a<=.5&&Math.abs(p.b-$)<=.5)i.clearViewOffset(),i.aspect=z/$,p.puesto=!1;else{let ue=Math.max(1,p.b-p.a);i.aspect=z/ue,i.setViewOffset(z,ue,0,-p.a,z,$),p.puesto=!0}p.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function _(z){if(z-p.t>160){p.t=z;let ve=f();ve&&(p.b||(p.a=ve.a,p.b=ve.b),p.ta=ve.a,p.tb=ve.b)}let $=(ve,j)=>Math.abs(ve-j)<.5,ue=$(p.a,p.ta)?p.ta:p.a+(p.ta-p.a)*.22,ne=$(p.b,p.tb)?p.tb:p.b+(p.tb-p.b)*.22;(ue!==p.a||ne!==p.b||Math.abs(i.aspect-p.aspecto)>1e-6)&&(p.a=ue,p.b=ne,d())}function g(){p.a=0,p.b=0,p.t=-1e9,p.puesto&&(i.clearViewOffset(),p.puesto=!1)}let m=new Ii,b=new w,v=new w,x=new _t,y={rescates:0,dobles:0,encuadres:0,agarres:0,selecciones:0},M=!1,S=0,P=0,D=-1e9,R=null,G=null;e.zoomToCursor=!0,t.addEventListener("pointerdown",z=>{e.enablePan=z.pointerType==="mouse"},{capture:!0});let N=new w(1e9,0,0);function L(){e.maxDistance=Math.max(e.minDistance*2,r()*o)}function H(z,$,ue){v.subVectors($,z);let ne=v.length();return m.set(z,v.divideScalar(ne)),m.near=0,m.far=ne,m.intersectObjects(ue,!1).length}function q(z=n(),$=i.position){if(!z.length)return!1;for(let ue of oE)if(b.copy($).addScaledVector(ue,4),H(b,$,z)<=H($,b,z))return!1;return!0}function K(z=n()){return z.length?(i.getWorldDirection(v),m.set(i.position,v),m.near=0,m.far=c,m.intersectObjects(z,!1).length>0):!1}function U(){let z=n(),$=new _t,ue=new w,ne=new Ii,ve={dentro:null,pegada:null};for(let j of z){if($.setFromObject(j),$.isEmpty())continue;let _e=$.max.x-$.min.x>.03&&$.max.z-$.min.z>.03;$.getCenter(ue),ne.set(ue.clone().setY($.max.y+.05),new w(0,-1,0));let Le=ne.intersectObject(j,!1)[0];ne.set(ue.clone().setY($.min.y-.05),new w(0,1,0));let je=ne.intersectObject(j,!1)[0];if(Le){if(!ve.pegada&&_e&&(ve.pegada={p:[Le.point.x+5e-4,Le.point.y+.012,Le.point.z],t:[Le.point.x,Le.point.y-.2,Le.point.z]}),!ve.dentro&&je&&Le.point.y-je.point.y>.004){let Qe=Le.point.clone().lerp(je.point,.5);q(z,Qe)&&(ve.dentro={p:Qe.toArray(),t:[Qe.x+.1,Qe.y-.08,Qe.z+.08]})}if(ve.dentro&&ve.pegada)break}}return ve}let X=(z,$)=>!!l({clientX:z,clientY:$}),le=()=>i.position.distanceTo(e.target);function de(z){if(u&&_(z),R){Te(z);return}if(z-D>2e3){D=z,x.makeEmpty();for(let ue of n())x.expandByObject(ue);x.isEmpty()||x.expandByScalar(x.getSize(b).length()*.1)}if(x.isEmpty()||e.target.clamp(x.min,x.max),M||!s()||z-S<220||(S=z,N.distanceToSquared(i.position)<1e-10&&!P))return;N.copy(i.position);let $=n();q($)||K($)?++P>=2&&(P=0,y.rescates++,a()):P=0}e.addEventListener("start",()=>{M=!0,R=null}),e.addEventListener("end",()=>{M=!1,N.set(1e9,0,0)});let Ee=new Set,J=null,he=null;t.addEventListener("pointerdown",z=>{Ee.add(z.pointerId),J=Ee.size===1?{x:z.clientX,y:z.clientY,t:performance.now(),id:z.pointerId}:null,Ee.size>1&&(he=null)});let pe=z=>{Ee.delete(z.pointerId),J?.id===z.pointerId&&(J=null)};t.addEventListener("pointercancel",pe),t.addEventListener("pointerup",z=>{let $=J;pe(z);let ue=performance.now();if(!$||$.id!==z.pointerId||ue-$.t>300||Math.hypot(z.clientX-$.x,z.clientY-$.y)>10){he=null;return}let ne=z.pointerType==="mouse";if(he&&ue-he.t<380&&Math.hypot(z.clientX-he.x,z.clientY-he.y)<36){if(he=null,G?.ocupada())return;if(!ne&&ie){I();return}if(!ne&&De(z.clientX,z.clientY)){W(z.clientX,z.clientY);return}let ve=ne?ye(z.clientX,z.clientY):null;(ve||l(z))&&setTimeout(()=>{s()!==!1&&(ve?ce(ve):(y.dobles++,a()))},0);return}he={x:z.clientX,y:z.clientY,t:ue}});let fe=20,Me=xs("#2f7fd0"),be=()=>document.getElementById("b-conocer")?.getAttribute("aria-pressed")==="true",Ce=(z,$)=>document.elementFromPoint(z,$)===t,De=(z,$)=>!be()&&!X(z,$),ge=null,ie=null,me=new Set;function O(z,$){for(let ue=5;ue<=fe;ue+=5)for(let ne=0;ne<12;ne++){let ve=z+ue*Math.cos(ne*Math.PI/6),j=$+ue*Math.sin(ne*Math.PI/6);if(Ce(ve,j)&&De(ve,j))return[ve,j]}return null}function ee(z,$,ue,ne,ve=$.timeStamp){let j=new PointerEvent(z,{pointerId:$.pointerId,pointerType:$.pointerType,isPrimary:$.isPrimary,clientX:ue,clientY:ne,button:$.button,buttons:z==="pointerup"||z==="pointercancel"?0:1,pressure:$.pressure,width:$.width,height:$.height,bubbles:!0,cancelable:!0,composed:!0});Object.defineProperty(j,"timeStamp",{value:ve}),t.dispatchEvent(j)}let T=z=>{z.stopImmediatePropagation(),z.cancelable&&z.preventDefault()},E=z=>z.isTrusted&&z.pointerType!=="mouse";function I(){if(ie){for(let z of ie.hulls)z.removeFromParent();ie=null,h()}}function W(z,$){let ue=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ae((z-ue.left)/ue.width*2-1,-($-ue.top)/ue.height*2+1),i);let ne=m.intersectObjects(n(),!1)[0];if(!ne)return;I();let ve=se(ne.object);ie={o:ve,malla:ne.object,local:ne.object.worldToLocal(ne.point.clone()),hulls:[]},ve.traverse(j=>{j.isMesh&&j.visible&&j.material?.visible!==!1&&j.raycast===lt.prototype.raycast&&ie.hulls.push(ki(j,.0018,Me))});for(let j of ie.hulls)j.renderOrder=3;y.selecciones++,h()}function k(){let z=ie.malla.localToWorld(ie.local.clone()).project(i),$=t.getBoundingClientRect();return z.z>1?null:[$.left+(z.x+1)/2*$.width,$.top+(1-z.y)/2*$.height]}addEventListener("pointerdown",z=>{if(!E(z)||(me.add(z.pointerId),z.target!==t)||G?.atiende(z))return;if(me.size>1){if(ge&&!ge.espera&&!ge.movio&&ee("pointercancel",ge.ev0,ge.ev0.clientX+ge.dx,ge.ev0.clientY+ge.dy),ge&&(ge.espera||!ge.movio)){let ve=ge;ge=null,ee("pointerdown",ve.ev0,ve.ev0.clientX,ve.ev0.clientY)}return}let $=z.clientX,ue=z.clientY;if(De($,ue))return;let ne=O($,ue);if(ne){T(z),y.agarres++,ge={ev0:z,dx:ne[0]-$,dy:ne[1]-ue,espera:!1},ee("pointerdown",z,ne[0],ne[1]);return}ie&&(T(z),ge={ev0:z,dx:0,dy:0,espera:!0})},!0),addEventListener("pointermove",z=>{if(!(!ge||!E(z)||z.pointerId!==ge.ev0.pointerId)){if(T(z),!ge.movio&&Math.hypot(z.clientX-ge.ev0.clientX,z.clientY-ge.ev0.clientY)>6&&(ge.movio=!0),ge.espera){if(Math.hypot(z.clientX-ge.ev0.clientX,z.clientY-ge.ev0.clientY)<=6)return;let $=ie&&k();if(!$){ge=null;return}ge.espera=!1,ge.dx=$[0]-ge.ev0.clientX,ge.dy=$[1]-ge.ev0.clientY,y.agarres++,ee("pointerdown",ge.ev0,$[0],$[1],z.timeStamp)}ee("pointermove",z,z.clientX+ge.dx,z.clientY+ge.dy)}},!0);let Y=z=>{if(!E(z)||(me.delete(z.pointerId),!ge||z.pointerId!==ge.ev0.pointerId))return;T(z);let $=ge;if(ge=null,$.espera){z.type==="pointerup"&&I();return}ee(z.type,z,z.clientX+$.dx,z.clientY+$.dy)};addEventListener("pointerup",Y,!0),addEventListener("pointercancel",Y,!0);let Z=new _t,F=z=>Z.setFromObject(z).isEmpty()?0:Z.getSize(b).length();function se(z){Z.makeEmpty();for(let ne of n())Z.expandByObject(ne);let $=Z.isEmpty()?0:Z.getSize(b).length(),ue=z;for(;ue.parent&&!ue.parent.isScene;)ue=ue.parent;if($&&F(ue)>$*.6)for(ue=z;ue.parent&&!ue.parent.isScene&&F(ue.parent)<$*.3;)ue=ue.parent;return ue}function ye(z,$){let ue=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ae((z-ue.left)/ue.width*2-1,-($-ue.top)/ue.height*2+1),i);let ne=m.intersectObjects(n(),!1)[0];return ne?se(ne.object):null}function Te(z){let $=R;$.inicio==null&&($.inicio=z);let ue=$.dur?Math.min(1,(z-$.inicio)/$.dur):1,ne=1-Math.pow(1-ue,3);i.position.lerpVectors($.p0,$.p,ne),e.target.lerpVectors($.t0,$.t,ne),i.lookAt(e.target),ue>=1&&(R=null,Bp(e)),h()}function ce(z){let $=Je({objetos:[z],margen:.8});if(!$)return;let ue=Math.max($.d,e.minDistance*1.02),ne=i.position.clone().sub(e.target).normalize();y.encuadres++,qe({p:$.t.clone().addScaledVector(ne,ue),t:$.t})}function qe(z,$=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),R={p0:i.position.clone(),t0:e.target.clone(),p:z.p.clone(),t:z.t.clone(),inicio:null,dur:$},h()}function Ae(z){let $=t.getBoundingClientRect(),ue=1/0,ne=1/0,ve=-1/0,j=-1/0;i.updateMatrixWorld();for(let _e of ke([z])){Xe.copy(_e).project(i);let Le=$.left+(Xe.x+1)/2*$.width,je=$.top+(1-Xe.y)/2*$.height;ue=Math.min(ue,Le),ve=Math.max(ve,Le),ne=Math.min(ne,je),j=Math.max(j,je)}return[ue,ne,ve,j]}let xe=new Ot,Xe=new w,Ne=new _t;function Se(z=[]){let $=t.getBoundingClientRect(),ue=f()||{a:0,b:$.height};for(let ne of z)for(let ve of document.querySelectorAll(ne)){if(ve.hidden||ve.closest("[hidden]"))continue;let j=ve.getBoundingClientRect();!j.width||!j.height||j.bottom<=$.top||j.top>=$.bottom||((j.top+j.bottom)/2<$.top+$.height/2?ue.a=Math.max(ue.a,j.bottom-$.top+6):ue.b=Math.min(ue.b,j.top-$.top-6))}return ue.b-ue.a<$.height*.3?{a:0,b:$.height}:ue}let ke=z=>{let $=[];for(let ue of z)if(ue&&(Ne.setFromObject(ue),!Ne.isEmpty()))for(let ne=0;ne<8;ne++)$.push(new w(ne&1?Ne.max.x:Ne.min.x,ne&2?Ne.max.y:Ne.min.y,ne&4?Ne.max.z:Ne.min.z));return $};function Je({objetos:z=n(),dir:$=null,margen:ue=.92,evitar:ne=[]}={}){let ve=ke(z);if(!ve.length)return null;let j=new _t().setFromPoints(ve),_e=j.getCenter(new w),Le=$?new w(...$).normalize():i.position.clone().sub(e.target).normalize(),je=t.clientWidth,Qe=t.clientHeight,at=Se(ne),B=Math.max(1,at.b-at.a);xe.fov=i.fov,xe.aspect=je/B,xe.near=.005,xe.far=50,xe.updateProjectionMatrix();let fn=rt=>{let kt=Fn=>(xe.position.copy(rt).addScaledVector(Le,Fn),xe.lookAt(rt),xe.updateMatrixWorld(),ve.every(ti=>(Xe.copy(ti).project(xe),Xe.z<1&&Math.abs(Xe.x)<=ue&&Math.abs(Xe.y)<=ue))),Zt=.02,Kt=20;for(let Fn=0;Fn<36;Fn++){let ti=(Zt+Kt)/2;kt(ti)?Kt=ti:Zt=ti}return kt(Kt),Kt},On=_e.clone(),ut=fn(On);for(let rt=0;rt<4;rt++){let kt=1/0,Zt=-1/0,Kt=1/0,Fn=-1/0;for(let xa of ve)Xe.copy(xa).project(xe),kt=Math.min(kt,Xe.x),Zt=Math.max(Zt,Xe.x),Kt=Math.min(Kt,Xe.y),Fn=Math.max(Fn,Xe.y);let ti=(kt+Zt)/2,yi=(Kt+Fn)/2;if(Math.abs(ti)<.01&&Math.abs(yi)<.01)break;let va=2*Math.tan(yn.degToRad(xe.fov)/2)*ut,Sl=new w().setFromMatrixColumn(xe.matrixWorld,0),El=new w().setFromMatrixColumn(xe.matrixWorld,1);On.addScaledVector(Sl,ti*va*xe.aspect/2).addScaledVector(El,yi*va/2),ut=fn(On)}let An=u?f()||{a:0,b:Qe}:{a:0,b:Qe},ei=Math.max(1,An.b-An.a);if(Math.abs(at.a-An.a)>.5||Math.abs(at.b-An.b)>.5){ut=ut*ei/B;let rt=new w().setFromMatrixColumn(xe.matrixWorld,1),kt=2*Math.tan(yn.degToRad(i.fov)/2)*ut;On.addScaledVector(rt,((at.a+at.b)/2-(An.a+An.b)/2)/ei*kt)}return ut*1.02>e.maxDistance&&(e.maxDistance=ut*1.05),{p:On.clone().addScaledVector(Le,ut),t:On,d:ut}}function Mt({objetos:z=n(),evitar:$=[],holgura:ue=2}={}){let ne=t.getBoundingClientRect(),ve=Se($),j=[];i.updateMatrixWorld();for(let _e of z)if(_e)for(let Le of ke([_e])){Xe.copy(Le).project(i);let je=(Xe.x+1)/2*ne.width,Qe=(1-Xe.y)/2*ne.height;if(Xe.z>1||je<-ue||je>ne.width+ue||Qe<ve.a-ue||Qe>ve.b+ue){j.push(_e.name||"(sin nombre)");break}}return j}return L(),Object.assign(y,{limites:L,revisar:de,sinMarco:g,dentro:q,pegada:K,posesDePrueba:U,libreEn:X,distancia:le,marco:()=>({a:p.a,b:p.b}),medirMarco:f,verTodo:Je,cortadas:Mt,mallas:n,objetoDe:se,objetoEn:ye,pantallaDe:Ae,ir:qe,viajando:()=>!!R,seleccion:()=>ie?.o.name??null,soltarSeleccion:I,conMano:z=>{G=z}})}var i2=new Rr,r2=new w;function Bp(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var a2=new Ot;function M0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],l=null,o=null,c=0;function u(_){o=null,cancelAnimationFrame(c),delete n.dataset.viaja,l=_&&_.length?_:null,l||(n.hidden=!0)}function h(_){let g=typeof _=="function"?_():_;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function p(_,{hacia:g=null,ciclo:m=1700}={}){if(l=null,cancelAnimationFrame(c),o=_?{que:_,hacia:g,ciclo:m,t0:performance.now()}:null,!o){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let b=()=>{o&&(f(),c=requestAnimationFrame(b))};b()}function f(_=performance.now()){let g=h(o.que),m=o.hacia?h(o.hacia):null;if(!g){n.hidden=!0;return}let b=g.x,v=g.y-6;if(m){let M=(_-o.t0)%o.ciclo/o.ciclo,S=Math.min(1,Math.max(0,(M-.15)/.6)),P=S*S*(3-2*S);b=g.x+(m.x-g.x)*P,v=g.y-6+(m.y-g.y)*P}let x=(n.parentElement||i).getBoundingClientRect(),y=22;b=Math.min(x.right-y,Math.max(x.left+y,b)),v=Math.min(x.bottom-4,Math.max(x.top+50,v)),n.hidden=!1,n.style.left=`${b-x.left}px`,n.style.top=`${v-x.top}px`,n.style.setProperty("--giro","0deg")}function d(){if(o){f();return}if(!l||!e||!t){n.hidden=!0;return}a.length=0;for(let R of l)R.traverse(G=>{var H;let N=G.geometry;if(!N?.attributes?.position)return;N.boundingBox||N.computeBoundingBox();let L=N.boundingBox;if(!L.isEmpty()){G.updateWorldMatrix(!0,!1);for(let q=0;q<8;q++){let K=s[H=a.length]||(s[H]=new w);a.push(K.set(q&1?L.max.x:L.min.x,q&2?L.max.y:L.min.y,q&4?L.max.z:L.min.z).applyMatrix4(G.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let _=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!_.width||!_.height){n.hidden=!0;return}let m=1/0,b=-1/0,v=1/0,x=-1/0,y=0;for(let R of a){if(r.copy(R).project(e),r.z>1){y++;continue}let G=(r.x+1)/2*_.width,N=(1-r.y)/2*_.height;m=Math.min(m,G),b=Math.max(b,G),v=Math.min(v,N),x=Math.max(x,N)}if(y===a.length){n.hidden=!0;return}let M=(m+b)/2,S=Math.max(v-10,(v+x)/2-24),P=0,D=30;if(M<D||M>_.width-D||S<D+26||S>_.height-D){let R=_.width/2,G=_.height/2,N=Math.min(_.width-D,Math.max(D,M)),L=Math.min(_.height-D,Math.max(D+26,S));(N!==M||L!==S+0)&&(P=Math.atan2(S-G,M-R)*180/Math.PI-90),M=N,S=L}n.hidden=!1,n.style.left=`${_.left-g.left+M}px`,n.style.top=`${_.top-g.top+S}px`,n.style.setProperty("--giro",`${P}deg`)}return{apuntar:u,apuntar2D:p,colocar:d,el:n,en2D:()=>!!o}}var uE={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function S0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],l=document.createElement("section");l.className="kit-bienvenida",l.id="bienvenida",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","bienvenida-titulo"),l.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(l);let o=p=>l.querySelector("#"+p),c=0,u=()=>{let p=s[c];o("bienvenida-dibujo").innerHTML=uE[p.dibujo]||"",o("bienvenida-num").textContent=`${c+1} de ${s.length}`,o("bienvenida-titulo").textContent=p.titulo,o("bienvenida-texto").textContent=p.texto,o("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",o("bienvenida-saltar").hidden=c===s.length-1},h=p=>{l.remove();try{localStorage.setItem(i,"1")}catch{}n?.(p)};return o("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?h(!0):(c++,u())}),o("bienvenida-saltar").addEventListener("click",()=>h(!1)),l.addEventListener("keydown",p=>{p.key==="Escape"&&h(!1)}),u(),o("bienvenida-sig").focus(),{cerrar:h,el:l}}var E0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?l(e):l(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function l(m){for(var b=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);b[v]=x>96?x-97:x>64?x-39:x+4}for(var y=0,v=0;v<m.length;++v)b[y++]=b[v]<60?n[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,y)}function o(m,b,v,x,y,M,S){var P=m.exports.sbrk,D=x+3&-4,R=P(D*y),G=P(M.length),N=new Uint8Array(m.exports.memory.buffer);N.set(M,G);var L=b(R,x,y,G,M.length);if(L==0&&S&&S(R,D,y),v.set(N.subarray(R,R+x*y)),P(R-P(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],p=0;function f(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(v){var x=v.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function d(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),v=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(v),y=h.length;y<m;++y)h[y]=f(x);for(var y=m;y<h.length;++y)h[y].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function _(m,b,v,x,y){for(var M=h[0],S=1;S<h.length;++S)h[S].pending<M.pending&&(M=h[S]);return new Promise(function(P,D){var R=new Uint8Array(v),G=++p;M.pending+=m,M.requests[G]={resolve:P,reject:D},M.object.postMessage({id:G,count:m,size:b,source:R,mode:x,filter:y},[R.buffer])})}function g(m){var b=m.data;self.ready.then(function(v){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);o(v,v.exports[b.mode],x,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,b,v,x,y){o(a,a.exports.meshopt_decodeVertexBuffer,m,b,v,x,a.exports[c[y]])},decodeIndexBuffer:function(m,b,v,x){o(a,a.exports.meshopt_decodeIndexBuffer,m,b,v,x)},decodeIndexSequence:function(m,b,v,x){o(a,a.exports.meshopt_decodeIndexSequence,m,b,v,x)},decodeGltfBuffer:function(m,b,v,x,y,M){o(a,a.exports[u[y]],m,b,v,x,a.exports[c[M]])},decodeGltfBufferAsync:function(m,b,v,x,y){return h.length>0?_(m,b,v,u[x],c[y]):s.then(function(){var M=new Uint8Array(m*b);return o(a,a.exports[u[x]],M,m,b,v,a.exports[c[y]]),M})}}})();var ze=null,mi=null,Xo=null,P0=null,Wo=null,Hn=!1,hE=!1,L0="codice-volumen",Or=(()=>{try{let i=parseFloat(localStorage.getItem(L0));return i>=0&&i<=1?i:.6}catch{return .6}})(),uu=()=>Or,I0=i=>i*i*1.1;function dE(i){Or=Math.min(1,Math.max(0,i));try{localStorage.setItem(L0,String(Or))}catch{}Xo&&Xo.gain.setTargetAtTime(I0(Or),ze.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Or*100)&&(e.value=String(Math.round(Or*100)))}var ha=()=>Hn;function D0(){if(!ze){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;ze=new i,mi=ze.createGain(),mi.gain.value=0;let e=ze.createBiquadFilter(),t=ze.createBiquadFilter(),n=ze.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,Xo=ze.createGain(),Xo.gain.value=I0(Or),mi.connect(e).connect(t).connect(n).connect(Xo).connect(ze.destination);let r=ze.sampleRate,a=ze.createBuffer(1,r,r),s=a.getChannelData(0);for(let l=0;l<r;l++)s[l]=Math.random()*2-1;P0=a}Hn=!Hn,Hn&&(ze.resume?.(),EE()),mi.gain.setTargetAtTime(Hn?1:0,ze.currentTime,.015),wE();for(let i of Object.keys(Ms))Gp(i);return Hn}var N0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),pE=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],Ko={},Ms={},cu={},fE=.2;function mE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,fE/n):1}var O0={},qo={};function gE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let p=0;p<r;p++){let f=0;for(let d=p*n;d<(p+1)*n;d++)f+=e[d]*e[d];a[p]=Math.sqrt(f/n),s=Math.max(s,a[p])}let l=s*.02,o=18,c=[],u=-1,h=0;for(let p=0;p<=r;p++)if(p<r&&a[p]>l)u<0&&(u=p),h=0;else if(u>=0&&(++h>=o||p===r)){let d=p-h+1;(d-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(d-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function _E(i){let e=O0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(qo[i]??-1)&&qo[i]!==void 0&&t++,qo[i]=t%e.length,e[qo[i]]}var bE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),vE="codice-sonidos-elegidos",F0={},xE=i=>i.includes("/")?new URL(i+".mp3",bE):new URL(i+".mp3",N0),yE=i=>F0[i]||U0[i]?.archivo;function ME(){let i={};try{i=JSON.parse(localStorage.getItem(vE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",N0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{F0={...e.elecciones||{},...i}})}var T0=!1,SE=null;function w0(i){return!i||Ko[i]||kp[i]?kp[i]:kp[i]=fetch(xE(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>ze.decodeAudioData(e,t,n))).then(e=>{Ko[i]=e,cu[i]=mE(e);let t=gE(e);t&&(O0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(Ms))Gp(n)}).catch(()=>{})}var kp={};function EE(){if(!(T0||!ze)){T0=!0;for(let i of pE)w0(i);(SE=ME()).then(()=>{for(let i of Object.keys(U0))w0(yE(i))})}}var U0={};function dr(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let l=Ko[i];if(!l)return!1;if(Fr>=B0)return!0;e*=cu[i]||1;let o=ze.currentTime+a,c=ze.createBufferSource(),u=ze.createGain();c.buffer=l,c.playbackRate.value=t,Fr++,c.onended=()=>{Fr--};let h=s?_E(i):null;if(h){let p=h[1]/t;return u.gain.setValueAtTime(e,o),u.gain.setValueAtTime(e,o+Math.max(0,p-.012)),u.gain.linearRampToValueAtTime(1e-4,o+p),c.connect(u).connect(mi),c.start(o,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${qo[i]}`),!0}return r?(u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(e,o+.04),u.gain.setValueAtTime(e,o+r-.08),u.gain.linearRampToValueAtTime(1e-4,o+r)):u.gain.value=e,c.connect(u).connect(mi),r?c.start(o,n,r+.02):c.start(o,n),!0}function hu(i,e,t=1){let n=Ms[i]||(Ms[i]={on:!1,vol:1,nodo:null});n.on===!!e&&n.vol===t||(n.on=!!e,n.vol=t,Gp(i))}function Gp(i){let e=Ms[i];if(!e||!ze)return;let t=Hn&&e.on&&Ko[i];if(t&&!e.nodo){let n=ze.createBufferSource(),r=ze.createGain(),a=Ko[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,ze.currentTime),r.gain.setTargetAtTime(e.vol*.6*(cu[i]||1),ze.currentTime,.12),n.connect(r).connect(mi),n.start(0,.15),e.nodo={f:n,g:r},Mn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(cu[i]||1),ze.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,ze.currentTime,.08),n.stop(ze.currentTime+.5)}}function Mn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var B0=8,A0={},Fr=0;function TE(i,e){let t=performance.now();return t-(A0[i]??-1e9)<e?!1:(A0[i]=t,!0)}function un(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=ze.createBufferSource(),l=ze.createBiquadFilter(),o=ze.createGain();s.buffer=P0,l.type=a,l.frequency.value=e,l.Q.value=t,o.gain.setValueAtTime(r,i),o.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(l).connect(o).connect(mi),Fr++,s.onended=()=>{Fr--},s.start(i,Math.random()*.5,n+.02)}function ca(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=ze.createOscillator(),s=ze.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(mi),Fr++,a.onended=()=>{Fr--},a.start(i),a.stop(i+t+.02)}var Dn=(i,e=90)=>Hn&&ze&&ze.state!=="closed"&&Fr<B0&&TE(i,e),Vn={revolver(){if(!Dn("revolver",150)||(Mn("revolver"),dr("clic",{gan:.8,tono:.8})))return;let i=ze.currentTime;un(i,{f:2600,q:5,dur:.025,gan:.55}),ca(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),un(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!Dn("trinquete",45)||(Mn("trinquete"),dr("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=ze.currentTime;un(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!Dn("interruptor",90)||(Mn("interruptor"),dr("interruptor",{gan:.8})))return;let i=ze.currentTime;un(i,{f:1800,q:2,dur:.02,gan:.5}),ca(i,{f:180,dur:.05,gan:.25}),un(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!Dn("pinza",120)||(Mn("pinza"),dr("clic",{gan:.6,tono:1.15})))return;let i=ze.currentTime;un(i,{f:3e3,q:4,dur:.02,gan:.5}),ca(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),un(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!Dn("vidrio",200)||(Mn("vidrio"),dr("vidrio",{gan:.6})))return;let i=ze.currentTime;un(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])ca(i+.003,{f:e,dur:n,gan:t});un(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!Dn("crujido",500))return;Mn("crujido");let i=ze.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;un(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}ca(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!Dn("pesa",90)||(Mn("pesa"),dr("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=ze.currentTime;un(i,{f:1500,q:4,dur:.018,gan:.45}),ca(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!Dn("tope",120))return;Mn("tope");let e=ze.currentTime;un(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),ca(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!Dn("gota",70))return;Mn("gota");let e=ze.currentTime,t=ze.createOscillator(),n=ze.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(mi),t.start(e),t.stop(e+.09)},verter(i=.5){if(!Dn("verter",100)||(Mn("verter"),dr("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=ze.currentTime,t=Math.min(1,i);un(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!Dn("hervor",250))return;Mn("hervor");let i=ze.currentTime;for(let e=0;e<3;e++)un(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(Dn("servir",1200)&&(Mn("servir"),!dr("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)un(ze.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!Dn("vertido",400))return;Mn("vertido");let i=ze.currentTime;un(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function wE(){if(!ze)return;let i=Hn&&hE;if(i&&!Wo){let e=ze.createOscillator(),t=ze.createOscillator(),n=ze.createBiquadFilter(),r=ze.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,ze.currentTime),r.gain.linearRampToValueAtTime(.012,ze.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(mi),e.start(),t.start(),Wo={o:e,o2:t,g:r},Mn("zumbido")}else if(!i&&Wo){let e=Wo,t=ze.currentTime;Wo=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function hn(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var ys=!1,R0=0;function ua(i){ys=i,clearTimeout(R0),i&&(R0=setTimeout(()=>ua(!1),6e3)),zp()}function zp(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=Hn&&ys&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function C0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(Or*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{dE(+n.value/100),ua(!0)}),n.addEventListener("change",()=>{Dn("prueba-volumen",250)&&dr("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(Hn&&!ys){a.stopImmediatePropagation(),a.preventDefault(),ua(!0);return}if(Hn&&ys){ua(!1);return}setTimeout(()=>ua(Hn),0)},!0),addEventListener("pointerdown",a=>{let s=a.target;ys&&!e.contains(s)&&!i.contains(s)&&ua(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&ys&&ua(!1)}),new MutationObserver(zp).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",zp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",C0):C0());var AE=new URL("./",new URL("../../sonidos-piezas/sonidos.js",import.meta.url).href),RE=.2,jn=null,Yo=null,k0=new Set,Vp=new Set,Hp={},G0={},z0={},CE=i=>i*i*1.1;function PE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,RE/n):1}function LE(){for(let i of Vp)k0.has(i)||(k0.add(i),fetch(new URL(i+".mp3",AE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>jn.decodeAudioData(e,t,n))).then(e=>{Hp[i]=e,G0[i]=PE(e),(window.__sonidosPiezas||(window.__sonidosPiezas=[])).push(i)}).catch(()=>{}))}function H0(){if(!ha())return!1;if(!jn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;jn=new i;let e=jn.createBiquadFilter(),t=jn.createBiquadFilter(),n=jn.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,Yo=jn.createGain(),e.connect(t).connect(n).connect(Yo).connect(jn.destination),Yo.entrada=e}return jn.state==="suspended"&&jn.resume?.(),Yo.gain.setTargetAtTime(CE(uu()),jn.currentTime,.03),LE(),!0}function V0(i){for(let t of i)Vp.add(t);let e=()=>{H0()&&removeEventListener("pointerdown",e,!0)};addEventListener("pointerdown",e,!0)}function jp(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(z0[i]??-1e9)<n||(z0[i]=r,(window.__sonidos||(window.__sonidos=[])).push("pieza:"+i),Vp.add(i),!H0()||!Hp[i]))return;let a=jn.createBufferSource(),s=jn.createGain();a.buffer=Hp[i],a.playbackRate.value=t,s.gain.value=e*(G0[i]||1),a.connect(s).connect(Yo.entrada),a.start()}var j0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},IE=new Set(["y","o","no"]),W0="A-Za-z_áéíóúñÁÉÍÓÚÑ",Wp=`\\w${W0.slice(7)}`,DE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Wp}])|(?![${Wp}.]))|([${W0}\\d][${Wp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function NE(i){let e=[],t=DE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(IE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Ss(i){if(typeof i!="string")return null;let e=NE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=l();for(;a("p","o");){t++;let m=l(),b=g;g=v=>b(v)||m(v)}return g}function l(){let g=o();for(;a("p","y");){t++;let m=o(),b=g;g=v=>b(v)&&m(v)}return g}function o(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],b=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(b)m={n:+b[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let v=null;return x=>{let y=x.__t??globalThis.performance.now();return g(x)?(v??(v=y),y-v>=m.n*1e3):(v=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return u()}function u(){let g=p(),m=r();if(a("id","entre")){t++;let b=p();if(!a("p","y"))throw 0;t++;let v=p();return x=>{let y=g(x);return y>=b(x)-1e-9&&y<=v(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let b=p(),v=m.op,x=h();if(x&&(v==="=="||v==="!="))return v==="=="?M=>Math.abs(g(M)-b(M))<=x(M)+1e-9:M=>Math.abs(g(M)-b(M))>x(M)+1e-9;if(x)throw 0;let y=(M,S)=>typeof M=="number"&&typeof S=="number"?Math.abs(M-S)<1e-9:M===S;return{"==":M=>y(g(M),b(M)),"!=":M=>!y(g(M),b(M)),"<":M=>g(M)<b(M)-1e-9,">":M=>g(M)>b(M)+1e-9,"<=":M=>g(M)<=b(M)+1e-9,">=":M=>g(M)>=b(M)-1e-9}[v]}return g}function h(){if(a("op","±"))return t++,p();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=p();if(!a("op",")"))throw 0;return t++,g}return null}function p(){let g=f();for(;a("op","+")||a("op","-");){let m=e[t++].op,b=f(),v=g;g=m==="+"?x=>v(x)+b(x):x=>v(x)-b(x)}return g}function f(){let g=d();for(;a("op","*")||a("op","/");){let m=e[t++].op,b=d(),v=g;g=m==="*"?x=>v(x)*b(x):x=>v(x)/b(x)}return g}function d(){if(a("op","-")){t++;let g=d();return m=>-g(m)}return _()}function _(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&j0[g.id]){let b=j0[g.id];t++;let v=[];if(!a("op",")"))for(v.push(s());a("op",",");)t++,v.push(s());if(!a("op",")"))throw 0;return t++,x=>b(...v.map(y=>y(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:b=>m in b?b[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var qp=["secundaria","prepa","examen"],OE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function X0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return BE(await t.json(),e)}function q0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var FE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function UE(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return qp.includes(i)?i:"secundaria"}function BE(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=UE()}={}){let a=OE.filter(S=>!(S in i)),s=[],l=qp.indexOf(r),o=S=>qp.indexOf(S.nivel||"secundaria")<=l,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),u=(i.derivadas||[]).map(S=>{let P=t[S.id]||Ss(S.formula);return!P&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,P]});function h(S){let P={...S};for(let[D,R]of u)R&&(P[D]=R(P));return P}let p=(S,P,D,R)=>{if(D)return D;let G=Ss(P);if(!G)return s.push(`${R} ${S}: ${P}`),null;let N=L=>!!G(h(L));return N.durante=G.durante,N},f=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),d=(S,P,D)=>{let R=S.id||`${D}${P+1}`,G=p(R,S.se_cumple,e[R],"paso"),N=(S.textos||[]).map((K,U)=>({f:p(`${R}.textos${U+1}`,K.si,null,"texto"),texto:K.texto})).filter(K=>K.f),L=S.pide_respuesta,H=typeof L=="object"&&L?L:{},q=L?{variable:H.variable||"respuesta",unidad:H.unidad??FE(S.se_cumple),etiqueta:H.etiqueta||S.titulo||q0(S.texto),opciones:H.opciones||S.opciones||null,boton:H.boton||null}:null;return{id:R,titulo:S.titulo||q0(S.texto),corto:S.corto,apunta:S.apunta||null,texto:N.length?K=>N.find(U=>U.f(K))?.texto??S.texto:S.texto,control:S.control||(S.apunta?f[S.apunta]||S.apunta:null),hecho:G||(()=>!1),manual:!G,cadaCuadro:!!G?.durante,pide:q}},_=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:p(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(o).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((P,D)=>{let R=typeof P=="string",G=R?P:P.texto,N=!R&&P.se_cumple?p(`${S.id}.${D+1}`,P.se_cumple,null,"reto"):null;return{...R?{}:P,texto:G,f:N,manual:!N}})})),m=(i.guia||[]).map((S,P)=>d(S,P,"paso")),b={antes:(i.cuidado?.antes||[]).map((S,P)=>d(S,P,"antes")),despues:(i.cuidado?.despues||[]).map((S,P)=>d(S,P,"despues")),seguridad:i.cuidado?.seguridad||[]},v=Object.fromEntries([...b.antes,...m,...b.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])v[S]||a.push(`orden_guiame: ${S}`);let{nota:y,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(P=>[P,S.nodo]))),controles:i.controles||[],controlDe:f,pasos:m,cuidado:b,guiame:x?x.filter(S=>v[S]).map(S=>v[S]):m,arranqueGuia:M,errores:_,resumenErrores:_.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(o).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var $n=i=>document.getElementById(i),Kp=()=>innerWidth<600,Ur=i=>!!i&&!i.hidden&&i.getClientRects().length>0,Jo={guia:0,conocer:0,avisos:0},du=()=>{let i=$n("pasos");return Ur(i)&&!i.classList.contains("minimizada")},pu=()=>Ur($n("conocer-banda"))||$n("b-conocer")?.getAttribute("aria-pressed")==="true";function K0(){let i=$n("pasos");!Kp()||!du()||!$n("pasos-pastilla")||(i.classList.add("minimizada"),Jo.guia++)}function kE(){if(!Kp()||!pu())return;let i=$n("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),Jo.conocer++):Ur($n("ficha"))&&($n("ficha").hidden=!0,Jo.conocer++)}var zE="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function Xp(i){if(!Kp()||!Ur(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(zE)].filter(l=>!i.contains(l)&&!l.closest(".aviso")&&Ur(l)&&!l.closest("[hidden]")).map(l=>l.getBoundingClientRect()).filter(l=>l.width>0&&l.height>0&&l.right>n.left&&l.left<n.right),a=l=>r.some(o=>o.bottom>l-4&&o.top<l+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let l=8;l<=t.height;l+=8)for(let o of[n.top+l,n.top-l])if(!(o<t.top+4||o>s||a(o))){i.style.top=`${Math.round(o-t.top)}px`,Jo.avisos++;return}}var Y0=!1;function GE(){if(Y0||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;Y0=!0,window.__paneles=Jo,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=$n("pasos"),t=$n("conocer-banda"),n=$n("ficha"),r={guia:du(),conocer:pu(),ficha:Ur(n)},a=()=>{let o={guia:du(),conocer:pu(),ficha:Ur(n)};o.guia&&!r.guia?kE():(o.conocer&&!r.conocer||o.ficha&&!r.ficha||o.guia&&(o.conocer||o.ficha))&&K0(),r={guia:du(),conocer:pu(),ficha:Ur(n)}},s=new MutationObserver(a);for(let o of[e,t,n,$n("b-conocer")])o&&s.observe(o,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let l=o=>{o.__paneles||(o.__paneles=!0,new MutationObserver(()=>Xp(o)).observe(o,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),Xp(o))};document.querySelectorAll(".aviso").forEach(l),new MutationObserver(o=>{for(let c of o)for(let u of c.addedNodes)u.nodeType===1&&(u.matches?.(".aviso")&&l(u),u.querySelectorAll?.(".aviso").forEach(l))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(Xp)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}GE();var HE=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function J0(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},l=d=>t.includes(d.id),o=[...i].sort((d,_)=>l(_)-l(d)||d.x-_.x||d.y-_.y),c=d=>[d.y+n,d.y-n-d.h,d.y+n+d.h+2,d.y-n-2*d.h-2].map(_=>({x:d.x-d.w/2,y:_})),u=d=>(a||c)(d).map((_,g)=>{let m=Math.min(Math.max(_.x,s.x0),Math.max(s.x0,s.x1-d.w));return{x:m,y:_.y,lugar:g,x0:m,y0:_.y,x1:m+d.w,y1:_.y+d.h}}),h=[],p={},f=!1;for(let d of o){let _=u(d),g=_.filter(b=>b.y0>=s.y0&&b.y1<=s.y1),m=(g.length?g:_).find(b=>h.every(v=>!HE(b,v,r)));if(m)h.push(m),p[d.id]={x:m.x,y:m.y,lugar:m.lugar};else if(l(d)){let b=g[0]||_[0];h.push(b),p[d.id]={x:b.x,y:b.y,lugar:b.lugar},f=!0}else p[d.id]=null,f=!0}if(f)for(let d of i)l(d)||(p[d.id]=null);return p}var $0=!1;function VE({cada:i=120}={}){if($0||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;$0=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let l=document.getElementById("rotulos");if(!l||l.hidden||!l.getClientRects().length)return;let o=l.getBoundingClientRect(),c=[],u=new Map,h=0;for(let d of l.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let _=d.getBoundingClientRect();if(!_.width||!_.height)continue;let g=d.__kx||0,m=d.__ky||0,b="r"+h++;c.push({id:b,x:_.left-g+_.width/2,y:_.top-m,w:_.width,h:_.height}),u.set(b,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let p=[];for(let d of c)u.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&p.push(d.id);if(t&&s-t.t<4e3){let d=null,_=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<_&&(_=m,d=g.id)}d&&!p.includes(d)&&p.push(d)}let f=J0(c,{zona:{x0:o.left+2,y0:o.top,x1:o.right-2,y1:o.bottom},primero:p,margen:2,lugares:d=>[0,1,2,3].map(_=>({x:d.x-d.w/2,y:d.y+_*(d.h+3)}))});for(let d of c){let _=u.get(d.id),g=f[d.id];if(_.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(d.x-d.w/2)),b=Math.round(g.y-d.y);(m||b)&&r.corridos++,(m!==(_.__kx||0)||b!==(_.__ky||0))&&(_.__kx=m,_.__ky=b,_.style.translate=m||b?`${m}px ${b}px`:"")}}requestAnimationFrame(a)}VE();var zi=i=>document.getElementById(i),Z0=(i,e,t)=>Math.min(t,Math.max(e,i));function Q0(i){zi("ficha-titulo").textContent=i[0],zi("ficha-sirve").textContent=i[1],zi("ficha-uso").textContent=i[2],zi("ficha-error").textContent=i[3],zi("ficha").hidden=!1}function e_({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:l,activo:o=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=xs(),p=new Ri({color:h.uniforms.uColor.value}),f=null,d={nombre:null,t:0,i:0,f:.4};function _(x){if(f?.nombre===x)return;g();let y=i[x];if(!y)return;let M=[];y.traverse(R=>{R.isMesh&&R.material.userData?.tipo&&e(R)===x&&M.push(R)});let S=[],P=new Map;for(let R of M){if(R.material.userData.tipo==="vidrio"){let G=new ar(new $a(R.geometry,30),p);G.renderOrder=3,R.add(G),S.push(G)}else{let G=ki(R,u,h);G.renderOrder=3,S.push(G)}if(R.material.isShaderMaterial){if(!P.has(R.material)){let G=R.material.clone();G.uniforms.uSol=jo,G.uniforms.uAtenuar={value:0},P.set(R.material,G)}R.userData.materialOriginal=R.material,R.material=P.get(R.material)}}let D=[];y.traverse(R=>{R.userData?.cvJunta&&R.material.uniforms?.uElegida&&e(R)===x&&(R.material.uniforms.uElegida.value=1,D.push(R))}),f={nombre:x,base:M,extras:S,juntas:D},zi("etiqueta").textContent=l(x),c()}function g(){if(f){for(let x of f.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of f.juntas)x.material.uniforms.uElegida.value=0;for(let x of f.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);f=null,zi("etiqueta").hidden=!0,zi("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,y){let M=1/0,S=1/0,P=-1/0,D=-1/0;for(let R=0;R<8;R++){let G=new w(R&1?x.max.x:x.min.x,R&2?x.max.y:x.min.y,R&4?x.max.z:x.min.z).project(n),N=(G.x+1)/2*y.width,L=(1-G.y)/2*y.height;M=Math.min(M,N),P=Math.max(P,N),S=Math.min(S,L),D=Math.max(D,L)}return{x0:M,y0:S,x1:P,y1:D}}function b(){let x=new _t;for(let y of f.base)x.expandByObject(y);return x}function v(){let x=zi("etiqueta"),y=zi("etiqueta-linea");if(!f||!o()){x.hidden=!0,y.toggleAttribute("hidden",!0);return}let M=b(),S=M.getCenter(new w).project(n),{r:P,arriba:D,abajo:R}=s(),G=a.getBoundingClientRect(),N=(S.x+1)/2*P.width,L=(1-S.y)/2*P.height;if(S.z>1||N<0||N>P.width||L<0||L>P.height){x.hidden=!0,y.toggleAttribute("hidden",!0);return}x.hidden=!1,y.toggleAttribute("hidden",!1);let H=x.offsetWidth,q=x.offsetHeight,K=8,U=26,X=m(M,P),le=(ge,ie)=>ge+d.f*(ie-ge),de=[{lx:X.x1+U+H/2,ly:L,aire:P.width-K-(X.x1+U+H),dx:le(N,X.x1),dy:L},{lx:X.x0-U-H/2,ly:L,aire:X.x0-U-H-K,dx:le(N,X.x0),dy:L},{lx:N,ly:X.y0-U-q/2,aire:X.y0-U-q-D,dx:N,dy:le(L,X.y0)},{lx:N,ly:X.y1+U+q/2,aire:R-(X.y1+U+q),dx:N,dy:le(L,X.y1)}],Ee=ge=>[Z0(ge.lx,H/2+K,P.width-H/2-K),Z0(ge.ly,D+q/2,Math.max(D+q/2,R-q/2))],J=performance.now();if(d.nombre!==f.nombre||J-d.t>250){let ge=k=>{let[Y,Z]=Ee(k);return[-.4,0,.4].every(F=>!t({clientX:P.left+Y+F*H,clientY:P.top+Z}))},ie=(k,Y)=>Y.aire>k.aire?Y:k,me=de.map((k,Y)=>({q:k,i:Y})).filter(k=>k.q.aire>=0),O=me.filter(k=>ge(k.q)),ee=k=>k.find(Y=>Y.i<2)||(k.length?k.reduce((Y,Z)=>ie(Y.q,Z.q)===Z.q?Z:Y):null),T=ee(O)||ee(me);d.i=T?T.i:de.indexOf(ie(ie(de[0],de[1]),ie(de[2],de[3])));let E=de[d.i],I=d.i===0?X.x1:d.i===1?X.x0:N,W=d.i<2?L:d.i===2?X.y0:X.y1;d.f=[.4,.6,.2,0,.8].find(k=>t({clientX:P.left+N+k*(I-N),clientY:P.top+L+k*(W-L)})===f.nombre)??.4,d.nombre=f.nombre,d.t=J,de[d.i]={...E,dx:N+d.f*(I-N),dy:L+d.f*(W-L)}}let he=de[d.i],[pe,fe]=Ee(he);x.dataset.lado=String(de.indexOf(he));let Me=P.left-G.left,be=P.top-G.top;x.style.left=`${Me+pe}px`,x.style.top=`${be+fe}px`;let Ce=y.querySelector("line"),De=y.querySelector("circle");Ce.setAttribute("x1",String(pe)),Ce.setAttribute("y1",String(fe)),Ce.setAttribute("x2",String(he.dx)),Ce.setAttribute("y2",String(he.dy)),De.setAttribute("cx",he.dx),De.setAttribute("cy",he.dy)}return{seleccionar:_,quitar:g,colocar:v,caja:b,rectPantalla:m,material:h,actual:()=>f}}function jE(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function fu(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let p=e(h);return typeof p=="string"?r(p):p!==!1&&(r(""),t.reset()),p};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let p of i.opciones){let f=document.createElement("button");f.type="button",f.className="boton",f.textContent=String(p),f.dataset.valor=String(p),f.addEventListener("click",()=>a(p)),h.append(f)}return t.append(h,n),t.addEventListener("submit",p=>p.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let l=document.createElement("span");l.className="kit-respuesta-etiqueta",l.textContent=i.etiqueta;let o=document.createElement("input");o.type="text",o.inputMode="decimal",o.autocomplete="off",o.placeholder="0.0",o.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),o.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(l,o,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(s,u,n),t.addEventListener("submit",h=>{h.preventDefault();let p=jE(o.value);if(!Number.isFinite(p)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),o.focus();return}a(p)}),t}var Br=i=>document.getElementById(i),t_=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function n_({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:l}){let o={activa:!1,paso:0,marcados:0,usado:{}};function c(f){o.activa=f,o.paso=0,o.marcados=0,o.usado={};let d=Br("paso-acciones");d&&(d.dataset.paso=""),f&&l&&l({...s||{}})}function u(f){if(!o.activa)return;for(;o.paso<i.length&&i[o.paso].hecho(f);)o.paso++;let d=Math.min(o.paso+1,i.length),_=o.paso>=i.length;Br("paso-num").textContent=_?"¡Listo!":`Paso ${d} de ${i.length}`,_&&n?.(),Br("paso-texto").textContent=_?t:t_(i[o.paso],f);let g=_?null:i[o.paso],m=g?.acciones,b=Br("paso-acciones");if(b.dataset.paso!==String(_?-1:o.paso)){b.dataset.paso=String(_?-1:o.paso);let v=(m||[]).map(([x,y])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=x,M.addEventListener("click",y),M});g?.pide&&a&&v.push(fu(g.pide,x=>a(g.pide.variable,x,g))),b.replaceChildren(...v),b.hidden=!v.length}o.paso>o.marcados&&(e?.pasos(o.paso-o.marcados),o.marcados=o.paso),Br("pasos-barra-txt").textContent=`${d}/${i.length}`,Br("pasos-relleno").style.width=`${Math.min(o.paso,i.length)/i.length*100}%`,Br("pasos-pastilla").textContent=_?"¡Listo!":`Paso ${d} · ${i[o.paso].titulo}`,r?.(o.paso),document.querySelectorAll("#pasos-lista li").forEach((v,x)=>{v.dataset.estado=x<o.paso?"hecho":x===o.paso?"actual":"",v.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<o.paso?" (hecho)":""}`)})}function h(f){let d=i[o.paso];return d?{paso:d,n:o.paso+1,de:i.length,texto:t_(d,f),control:typeof d.control=="function"?d.control(f):d.control,sentido:d.sentido?.(f)??0,cadaCuadro:!!d.cadaCuadro}:null}function p(f=Br("pasos-lista")){f.replaceChildren(...i.map((d,_)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(_),g}))}return{G:o,reiniciar:c,evaluar:u,actual:h,llenarLista:p,pasos:i}}var mu=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function i_(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function r_(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(l=>l.ok),a=r.length?Math.min(...r.map(l=>l.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([l,o])=>[o,String(i.errores[l]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":mu(a)]]}function a_(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}var gi=i=>document.getElementById(i);function Zn(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function s_({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:l=()=>{},aplicar:o,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},p={activo:!1,t0:0,reloj:0,i:0},f=t?.length?t:e?[e]:[],d=()=>f[p.i],_=new Proxy({},{get:(L,H)=>d()?.[H]});function g(L=!0,H="preguntas"){gi("prueba").hidden=!L,L&&(H==="preguntas"&&(h.i=0,h.aciertos=0,m()),gi("prueba-cerrar").focus())}function m(){let[L,H,q,K]=i[h.i],U=gi("prueba-cuerpo"),X=document.createElement("p");X.className="prueba-num",X.textContent=`Pregunta ${h.i+1} de ${i.length}`;let le=document.createElement("p");le.className="prueba-pregunta",le.textContent=L,le.id="prueba-q";let de=document.createElement("div");de.className="prueba-ops",de.setAttribute("role","group"),de.setAttribute("aria-labelledby","prueba-q");let Ee=document.createElement("p");Ee.className="prueba-explica",Ee.hidden=!0;let J=document.createElement("div");J.className="prueba-botones";let he=H.map((pe,fe)=>fe);if(c)for(let pe=he.length-1;pe>0;pe--){let fe=Math.floor(Math.random()*(pe+1));[he[pe],he[fe]]=[he[fe],he[pe]]}he.forEach(pe=>{let fe=H[pe],Me=document.createElement("button");Me.type="button",Me.className="prueba-op",Me.textContent=fe,Me.dataset.k=String(pe),Me.addEventListener("click",()=>{let be=pe===q;be&&h.aciertos++,n?.pregunta(be),de.querySelectorAll("button").forEach(De=>{De.disabled=!0,+De.dataset.k===q&&(De.dataset.estado="bien")}),be||(Me.dataset.estado="mal"),Ee.textContent=(be?"¡Correcto! ":`No: es «${H[q]}». `)+K,Ee.hidden=!1;let Ce=h.i===i.length-1;J.replaceChildren(Zn(Ce?"Ver resultado":"Siguiente",()=>{Ce?b():(h.i++,m())},!0)),J.querySelector("button").focus()}),de.appendChild(Me)}),J.append(Zn("Saltar al reto",v)),h.i===0&&r&&J.append(Zn("Resumen de la sesión",()=>{g(!1),r(!0)})),U.replaceChildren(X,le,de,Ee,J)}function b(){n?.examen(h.aciertos,i.length);let L=document.createElement("p");L.className="prueba-resultado",L.textContent=`${h.aciertos} de ${i.length} bien`;let H=document.createElement("p");H.className="prueba-explica",H.textContent=h.aciertos===i.length?a:s;let q=document.createElement("div");q.className="prueba-botones",q.append(Zn("Reto práctico",v,!0),Zn("Repetir preguntas",()=>g(!0))),gi("prueba-cuerpo").replaceChildren(L,H,q)}function v(){let L=document.createElement("p");L.className="prueba-pregunta",L.textContent=_.titulo;let H=document.createElement("p");H.className="prueba-explica",H.textContent=_.texto;let q=document.createElement("div");q.className="prueba-botones",q.append(Zn(_.boton,R,!0));let K=[L,H,q];if(f.length>1){let U=document.createElement("p");U.className="prueba-num",U.textContent=`Reto ${p.i+1} de ${f.length}`,K.unshift(U),q.append(Zn("Otro reto",()=>{D(p.i+1),v()}))}gi("prueba-cuerpo").replaceChildren(...K)}let x=null,y=null,M=document.documentElement;function S(){y?.disconnect(),y=null,x?.remove(),x=null,M.style.removeProperty("--reto-alto")}function P(){S();let L=d(),H=L?.pide;if(!u||!H)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let q=document.createElement("p");q.className="paso-texto",q.textContent=L.datos?.texto||L.texto;let K=document.createElement("div");K.className="kit-reto-respuesta",K.append(fu({etiqueta:H.etiqueta,unidad:H.unidad,opciones:H.opciones,boton:H.boton||"Listo"},X=>u.alResponder(H.variable,X,L))),x.append(q,K),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let U=()=>{x&&M.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};U(),typeof ResizeObserver=="function"&&(y=new ResizeObserver(U),y.observe(x))}function D(L){return!p.activo&&f.length&&(p.i=(L%f.length+f.length)%f.length),d()}function R(){g(!1),o&&d().arranque&&o({...d().arranque}),d().empezar?.(d()),Object.assign(p,{activo:!0,t0:performance.now()}),gi("reto-reloj").hidden=!1,clearInterval(p.reloj),p.reloj=setInterval(()=>{let L=_.limite-(performance.now()-p.t0);gi("reto-reloj").textContent=`Reto · ${mu(Math.max(0,L))}`,gi("reto-reloj").classList.toggle("poco",L<2e4),L<=0&&N(!1,_.fueraDeTiempo,"tiempo")},250),P(),d().alEmpezar?.(d())}function G(L,{final:H=!1}={}){if(!p.activo)return null;let q=(d().condiciones||[]).find(K=>K.f&&!K.f(L));return q?H?(N(!1,`Faltó: ${q.texto.charAt(0).toLowerCase()}${q.texto.slice(1)}.`,"condicion"),!1):null:(N(!0),!0)}function N(L,H="",q=L?"logrado":"tiempo"){if(!p.activo)return;let K=performance.now()-p.t0;p.activo=!1,clearInterval(p.reloj),gi("reto-reloj").hidden=!0,S();let U=d();n?.reto({ok:L,ms:Math.round(K),motivo:q,...U.id?{reto:U.id}:{}});let X=document.createElement("p");X.className="prueba-resultado",X.textContent=L?`¡Lo lograste en ${mu(K)}!`:"Esta vez no";let le=document.createElement("p");le.className="prueba-explica",le.textContent=L?typeof U.bien=="function"?U.bien(K):U.bien:H;let de=document.createElement("div");de.className="prueba-botones",L&&f.length>1?de.append(Zn("Siguiente reto",()=>{D(p.i+1),v()},!0),Zn("Repetir reto",R)):de.append(Zn("Repetir reto",R,!0)),de.append(Zn("Cerrar",()=>g(!1))),n&&r&&de.append(Zn("Resumen de la sesión",()=>{g(!1),r(!0)})),gi("prueba-cuerpo").replaceChildren(X,le,de),gi("prueba").hidden=!1,de.querySelector("button").focus(),L&&l(30)}return{abrir:g,mostrarReto:v,empezarReto:R,terminarReto:N,revisar:G,irReto:D,actual:d,retos:f,reto:p,estado:h,campo:()=>x}}var Es="#1c2333",Yp="#525a6b",WE="#d4202a",o_="#d9694f",qE="#f4f1e8",XE="#3e6fb0",Jp=(i,e,t)=>Math.min(t,Math.max(e,i)),KE=i=>i/120*1;function $p(i,e,t,n,{tabla:r=!0}={}){i.setTransform(1,0,0,1,0,0),i.fillStyle=qE,i.fillRect(0,0,e,t);let a=e/640,s=r?e*.52:e,l=Jp(n.lectura,-4,104),o=t*.86/12,c=t*.5,u=L=>c-(L-l)*o,h=s*(r?.56:.5),p=Math.min(s*.42,150*a*(r?1:1.3));i.save(),i.beginPath(),i.roundRect(h-p/2,-10,p,t+20,10*a),i.fillStyle="#e6f1f8",i.fill(),i.strokeStyle="#9db6c8",i.lineWidth=1.5*a,i.stroke(),i.fillStyle="#fbfaf6",i.fillRect(h-p*.36,-10,p*.72,t+20),i.clip(),i.strokeStyle=Es,i.fillStyle=Es,i.textAlign="right",i.textBaseline="middle",i.font=`700 ${Math.round(17*a)}px system-ui, sans-serif`;let f=h-p*.04;for(let L=Math.floor(l-8);L<=Math.ceil(l+8);L++){if(L<-10||L>110)continue;let H=u(L),q=L%10===0?.26:L%5===0?.18:.11;i.lineWidth=(L%10===0?2.2:1.3)*a,i.beginPath(),i.moveTo(f,H),i.lineTo(f-p*q,H),i.stroke(),L%10===0&&i.fillText(String(L),f-p*.3,H)}let d=n.lectura+KE(n.ojos||0),_=Math.max(4*a,p*.07),g=h+p*.09;if(i.fillStyle=WE,n.cortada?(i.fillRect(g-_/2,u(d-5),_,t),i.fillRect(g-_/2,u(d),_,u(d-3.8)-u(d))):i.fillRect(g-_/2,u(d),_,t),i.beginPath(),i.ellipse(g,u(d),_/2,_*.35,0,Math.PI,0),i.fill(),n.estrellado){i.strokeStyle="#5b6470",i.lineWidth=1.6*a,i.beginPath();let L=h-p*.45,H=t*.72;i.moveTo(L,H);for(let q=0;q<7;q++)L+=p*.13,H+=(q%2?-1:1)*9*a-3*a,i.lineTo(L,H);i.stroke()}i.fillStyle="rgba(255,255,255,.55)",i.fillRect(h+p*.28,-10,p*.05,t+20),i.restore();let m=n.ojos||0,b=Jp(u(n.lectura)-m/120*t*.4,18*a,t-18*a),v=Math.max(22*a,h-p/2-70*a);i.strokeStyle=Math.abs(m)<=5?"#2e8b57":o_,i.lineWidth=2*a,i.setLineDash([7*a,6*a]),i.beginPath(),i.moveTo(v+16*a,b),i.lineTo(g+p*.2,u(n.lectura)+(u(n.lectura)-b)*(p*.2/Math.max(1,g-v))),i.stroke(),i.setLineDash([]),i.fillStyle="#fff",i.strokeStyle=Es,i.lineWidth=1.6*a,i.beginPath(),i.ellipse(v,b,15*a,9*a,0,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=Es,i.beginPath(),i.arc(v+4*a,b,4.5*a,0,Math.PI*2),i.fill(),i.font=`600 ${Math.round(12*a)}px system-ui, sans-serif`,i.textAlign="left",i.fillStyle=Yp,i.fillText(Math.abs(m)<=5?"a nivel":m>0?"arriba":"abajo",v-15*a,b+21*a);let x={x0:0,x1:s,ppc:o,ojosPx:t*.4/120};if(!r)return x;let y=s+30*a,M=e-14*a,S=t*.2,P=t*.86,D=n.anotaciones||[],R=Math.max(10,Math.ceil((n.minuto||0)+1),...D.map(L=>L.m+1)),G=L=>y+(M-y)*(L/R),N=L=>P-(P-S)*(Jp(L,0,100)/100);i.fillStyle=Es,i.textAlign="left",i.font=`700 ${Math.round(14*a)}px system-ui, sans-serif`,i.fillText("Tu tabla",y-22*a,t*.07),i.font=`600 ${Math.round(11.5*a)}px system-ui, sans-serif`,i.fillStyle=Yp,i.fillText(`Minuto ${Math.floor(n.minuto||0)}${n.calentando?" · mechero encendido":""}`,y-22*a,t*.13),i.strokeStyle="#c8c4b8",i.lineWidth=1*a,i.textAlign="right";for(let L=0;L<=100;L+=20)i.beginPath(),i.moveTo(y,N(L)),i.lineTo(M,N(L)),i.stroke(),i.fillText(String(L),y-5*a,N(L));i.textAlign="center";for(let L=0;L<=R;L+=R>12?4:2)i.fillText(String(L),G(L),P+13*a);if(i.fillText("min",(y+M)/2,P+27*a),i.save(),i.translate(y-28*a,(S+P)/2),i.rotate(-Math.PI/2),i.fillText("°C",0,0),i.restore(),D.length){i.strokeStyle=XE,i.lineWidth=2*a,i.beginPath(),D.forEach((L,H)=>H?i.lineTo(G(L.m),N(L.t)):i.moveTo(G(L.m),N(L.t))),i.stroke(),i.fillStyle=o_,i.strokeStyle=Es,i.lineWidth=1*a;for(let L of D)i.beginPath(),i.arc(G(L.m),N(L.t),4.5*a,0,Math.PI*2),i.fill(),i.stroke()}else i.fillStyle=Yp,i.fillText("Sin lecturas: toca «Anotar»",(y+M)/2,(S+P)/2);return x}var l_=new Set,c_=window.__avisosError||(window.__avisosError=[]),Zp="",pr=null,Ts=null,YE=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,JE=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function Qn(i,e=""){let t=JE(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),l_.has(n)||(l_.add(n),console.error(`[${Zp||"kit"}] ${e}`,i),YE.test(t))?!1:(c_.push(n),h_(),!0)}function u_(i=""){if(Zp=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&Qn(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}Qn(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>Qn(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>Qn("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function h_(){if(!document.body){addEventListener("DOMContentLoaded",h_,{once:!0});return}if(!pr){document.getElementById("aviso-error")?.remove(),pr=document.createElement("div"),pr.id="aviso-error",pr.setAttribute("role","alert"),pr.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",Ts=document.createElement("div"),Ts.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{pr.hidden=!0}),pr.append(e,Ts,t),document.body.append(pr)}Ts.textContent="";for(let e of c_.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,Ts.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${Zp||"instrumento"} · ${$E()}`,Ts.append(i),pr.hidden=!1}function $E(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var p_="codice-lienzo-seguro",ZE=4096,QE=()=>{try{return localStorage.getItem(p_)==="1"}catch{return!1}},ef=new URLSearchParams(location.search).get("seguro");if(ef==="0")try{localStorage.removeItem(p_)}catch{}var eT={activo:ef==="1"||ef!=="0"&&QE(),porVigia:!1};function f_(i,e=eT.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var d_=i=>Math.max(1,Math.min(ZE,Math.round(i)));function tT(i,e=i){let t=document.createElement("canvas");return t.width=d_(i),t.height=d_(e),f_(t,!0),t}var Qp=null;function nT(i,e=.6){try{if(!i||!i.width||!i.height)return null;Qp||(Qp=tT(16,16));let t=f_(Qp,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,l=255;for(let o=0;o<r.length;o+=4){let c=(r[o]+r[o+1]+r[o+2])/3;a+=c,c>s&&(s=c),c<l&&(l=c)}return{media:a/256,max:s,min:l}}catch{return null}}var iT=(i,e=14)=>!!i&&i.max<=e;function m_({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,l=0,o=!0,c={fallas:0,ultima:null},u=()=>{s=0;let p=!1;try{p=!!t()}catch{return}if(!p||!o)return;let f=e(),d=nT(f);if(c.ultima=d,!iT(d)||(c.fallas=++l,l>2))return;let _="";try{_=n?.()||""}catch{}Qn(`${i} quedó en negro${l>1?" también en modo seguro":""}${_?` (${_})`:""}`,l>1?"campo, 2.ª vez":"campo");try{r?.(l)}catch(g){Qn(g,"modo seguro")}},h=()=>{clearTimeout(s);try{o=!!t()}catch{o=!1}s=setTimeout(u,a)};return h.ahora=()=>{o=!0,u()},h.estado=c,h.debe=()=>{try{return!!t()}catch{return!1}},h}function g_({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,l=!1,o={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),l||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return o;r=u;try{if(!t())return o;let p=e();if(!p||!p.width||p.getBoundingClientRect().width<2)return o;let f=p.getContext("webgl2")||p.getContext("webgl");if(!f||f.isContextLost())return o;let d=[255,255,255,255],_=[0,0,0,0],g=f.drawingBufferWidth,m=f.drawingBufferHeight,b=new Uint8Array(Math.max(g,m)*4),v=y=>{for(let M=0;M<y*4;M++){let S=M&3;b[M]<d[S]&&(d[S]=b[M]),b[M]>_[S]&&(_[S]=b[M])}};for(let y=0;y<12;y++)f.readPixels(0,Math.floor(m*(y+.5)/12),g,1,f.RGBA,f.UNSIGNED_BYTE,b),v(g),f.readPixels(Math.floor(g*(y+.5)/12),0,1,m,f.RGBA,f.UNSIGNED_BYTE,b),v(m);let x=_.every((y,M)=>y-d[M]<=4);if(a++,o.revisiones=a,o.ultima={plano:x,alfa:_[3]},!x)return s=0,o;if(o.planas++,++s>=2){l=!0;let y="";try{y=n?.()||""}catch{}Qn(`${i} quedó vacía${y?` (${y})`:""}`,"3D")}}catch{}return o};return c.estado=o,c}var rT=1.25,aT=160;function __({holgura:i=1.25,cuadros:e=160}={}){rT=Math.max(1,i),aT=Math.max(8,e|0)}var gu=["ligera","media","alta"],_u={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},sT=1e3/24,oT=1e3/12,lT=45,cT=250,uT=3e3;function hT(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var dT=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,pT=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function fT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function mT({gl:i,nav:e=globalThis.navigator||{}}={}){let t=hT(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",l="equipo con memoria y tarjeta suficientes";return dT.test(t)?(s="ligera",l=`dibujo por software (${t})`):n&&n<=2?(s="ligera",l=`memoria de ${n} GB`):pT.test(t)?(s="ligera",l=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",l=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:l,gpu:t,mem:n??null,nucleos:r}}function b_({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=gu.includes(n)?n:null,a=mT({gl:i?.getContext?.()||fT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return _u[s.nivel]},dpr(d=globalThis.devicePixelRatio||1){return Math.min(d,_u[s.nivel].dpr)},dprCampo(d=globalThis.devicePixelRatio||1){return Math.min(d,_u[s.nivel].dprCampo)},poner:h,bajar:p,cuadro:f,cps:0},l=0,o=[],c=0;function u(d=!1){let _=_u[s.nivel];if(__({holgura:_.holgura,cuadros:_.cuadros}),!d)try{e?.(_,s)}catch(g){console.warn("calidad:",g)}}function h(d,_=""){return!gu.includes(d)||d===s.nivel?!1:(s.nivel=d,s.historia.push({nivel:d,razon:_,t:Math.round(performance.now())}),u(),!0)}function p(d="cuadros lentos"){let _=gu.indexOf(s.nivel);return _>0?h(gu[_-1],d):!1}function f(d=performance.now()){let _=d-l;if(l=d,!(_>0)||_>cT||(o.push(_),o.length<lT))return;let g=[...o].sort((b,v)=>b-v),m=g[g.length>>1];s.cps=Math.round(1e3/m),o=[],!(s.forzada||d-c<uT)&&(m>oT&&s.nivel!=="ligera"?(c=d,h("ligera",`${s.cps} cuadros por segundo`)):m>sT&&(c=d,p(`${s.cps} cuadros por segundo`)))}return u(!0),globalThis.__calidad=s,s}function v_(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],l=s?.image,o=l?.width||0,c=l?.height||0;if(!o||Math.max(o,c)<=e||s.userData?.cvLimitada)continue;let u=e/Math.max(o,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(o*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(l,0,0,h.width,h.height),s.image=h,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function tf(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),l=!(e>0&&s<e);n.visible!==l&&(n.visible=l),l||t++}),t}var gT=new URL("./sonidos/",new URL("../../mechero/sonidos.js",import.meta.url).href),_T=["gas","cerillo","encendido","collarin"],bT=.2,qt=null,ws=null,x_=!1,$o={},rf={},y_={},nf={},vT=i=>i*i*1.1;function xT(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,bT/n):1}function M_(){if(!ha())return!1;if(!qt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;qt=new i;let e=qt.createBiquadFilter(),t=qt.createBiquadFilter(),n=qt.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,ws=qt.createGain(),e.connect(t).connect(n).connect(ws).connect(qt.destination),ws.entrada=e}if(qt.state==="suspended"&&qt.resume?.(),ws.gain.setTargetAtTime(vT(uu()),qt.currentTime,.03),!x_){x_=!0;for(let i of _T)fetch(new URL(i+".mp3",gT)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>qt.decodeAudioData(e,t,n))).then(e=>{$o[i]=e,rf[i]=xT(e),(window.__sonidosMechero||(window.__sonidosMechero=[])).push(i)}).catch(()=>{})}return!0}var S_=i=>(window.__sonidos||(window.__sonidos=[])).push("mechero:"+i);function kr(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(y_[i]??-1e9)<n||(y_[i]=r,S_(i),!M_()||!$o[i]))return;let a=qt.createBufferSource(),s=qt.createGain();a.buffer=$o[i],a.playbackRate.value=t,s.gain.value=e*(rf[i]||1),a.connect(s).connect(ws.entrada),a.start()}function E_(i,e,t=1){let n=nf[i]||(nf[i]={on:!1,vol:1,nodo:null});n.on=!!e,n.vol=t;let r=n.on&&ha()&&M_()&&$o[i];if(r&&!n.nodo){let a=qt.createBufferSource(),s=qt.createGain(),l=$o[i];a.buffer=l,a.loop=!0,a.loopStart=.15,a.loopEnd=Math.max(.3,l.duration-.15),s.gain.setValueAtTime(1e-4,qt.currentTime),a.connect(s).connect(ws.entrada),a.start(0,.15),n.nodo={f:a,g:s},S_("bucle:"+i)}if(n.nodo)if(r)n.nodo.g.gain.setTargetAtTime(Math.max(1e-4,n.vol*.6*(rf[i]||1)),qt.currentTime,.12);else{let{f:a,g:s}=n.nodo;n.nodo=null,s.gain.setTargetAtTime(1e-4,qt.currentTime,.08),a.stop(qt.currentTime+.5)}}var T_=18,yT=1.5,w_=(i,e,t)=>Math.min(t,Math.max(e,i)),As={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};function bu(i="255,255,255"){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},.45)`),n.addColorStop(1,`rgba(${i},0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Ya(e);return r.colorSpace=Pn,r}function A_({partes:i,escena:e,camara:t,lienzo:n,contenedor:r,aviso:a=()=>{},cambio:s=()=>{},activo:l=()=>!0}){let o={...As},c={},u=i,h=0,p=0,f=1e9,d=0,_=-1,g=null,m=null,b=null,v=!1,x=[u.mechero_flama_azul,u.mechero_flama_cono],y=u.mechero_flama_amarilla,M=u.mechero_flama_azul.position.y,S=u.mechero_flama_cono.position.y,P=y.position.y,D=u.mechero_cerillo,R=u.mechero_caja_cerillos,G={p:D.position.clone(),q:D.quaternion.clone(),padre:D.parent},N=y.clone(!0);N.visible=!1,N.position.set(0,0,0),N.scale.setScalar(.12),e.add(N);let L=u.mechero_flama_cono.clone(!0);L.visible=!1,L.scale.setScalar(.32),e.add(L);let H=new Bt({color:"#ff4a1c",transparent:!0,opacity:0,blending:Di,depthWrite:!1}),q=new lt(new ui(.0061,.0061,.05,20,1,!0),H);q.visible=!1,q.raycast=()=>{},e.add(q);let K=bu("214,224,236"),U=bu("255,170,60"),X=[];for(let j=0;j<7;j++){let _e=new Tr(new nr({map:K,transparent:!0,opacity:0,depthWrite:!1}));_e.userData.f=j/7,_e.visible=!1,e.add(_e),X.push(_e)}let le=new Tr(new nr({map:U,transparent:!0,opacity:0,depthWrite:!1,blending:Di}));le.visible=!1,e.add(le);let de=-1,Ee=.05,J=document.createElement("div");Object.assign(J.style,{position:"absolute",inset:"0",pointerEvents:"none",background:"radial-gradient(circle at 50% 60%, rgba(255,190,90,.75), rgba(255,120,40,.25) 55%, rgba(255,120,40,0) 80%)",opacity:"0",transition:"opacity .5s ease-out",zIndex:"3"}),J.className="destello-llamarada",r?.appendChild(J);let he=new w,pe=new w;function fe(){let j=u.mechero_flama_azul.parent;return j.updateMatrixWorld(!0),he.set(0,M,0).applyMatrix4(j.matrixWorld)}let Me=()=>o.llave/90,be=()=>o.collarin/90;function Ce(){if(!o.encendido)return"apagada";let j=be(),_e=Me();return j<.25?"luminosa":j<=.85?"azul":_e<.4?"calada":"sopla"}function De(j){o[j]=!0,c[j]=yT,s()}let ge=()=>.35+.65*Me(),ie=new w;function me(){return R.updateMatrixWorld(!0),ie.set(0,.06,0).applyMatrix4(R.matrixWorld)}let O=new Rt().setFromEuler(new en(0,0,.55)),ee=new Rt().setFromEuler(new en(0,.4,.25)),T=new w(.0225,0,0);function E(j,_e){D.parent!==e&&e.attach(D),D.quaternion.copy(_e),D.updateMatrixWorld(!0);let Le=T.clone().applyQuaternion(_e);D.position.copy(j).sub(Le)}function I(j=new w){return D.updateMatrixWorld(!0),j.copy(T).applyMatrix4(D.matrixWorld)}function W(){G.padre.attach(D),D.position.copy(G.p),D.quaternion.copy(G.q),o.cerillo="guardado",h=0,N.visible=!1}function k(){return o.huele_a_gas?(a("Con olor a gas no se enciende nada: cierra la llave (palanca cruzada) y espera a que se ventile."),hn(30),!1):o.cerillo!=="guardado"?!1:o.encendido?(a("El mechero ya está encendido."),!1):(kr("cerillo",{gan:.8}),hn(12),g={t0:performance.now(),dur:650,de:I(),q0:D.quaternion.clone()},e.attach(D),o.cerillo="encendido_lejos",h=T_,s(),!0)}function Y(){return o.cerillo==="guardado"?!1:(g=null,E(fe().clone().add(pe.set(.007,.003,.002)),ee),o.cerillo="encendido_en_la_boca",s(),!0)}function Z(j,_e=!0){let Le=o.llave;j=w_(j,0,90),!(Math.abs(j-Le)<.001)&&(o.llave=j,_e&&Math.floor(Le/15)!==Math.floor(j/15)&&kr("collarin",{gan:.35,tono:1.25,ms:220}),(j===0||j===90)&&Le!==j&&(Vn.interruptor(),hn(10)),s())}function F(j,_e=!0){let Le=o.collarin;if(j=w_(j,0,90),!(Math.abs(j-Le)<.001)){if(o.tubo_caliente){se();return}o.collarin=j,_e&&Math.floor(Le/15)!==Math.floor(j/15)&&kr("collarin",{gan:.45,ms:220}),s()}}function se(){o.quemadura||(De("quemadura"),hn(40),a("¡Quema! El tubo y el collarín siguen calientes. No los toques hasta que se enfríen."),J.style.transition="none",J.style.opacity="0.35",requestAnimationFrame(()=>{J.style.transition="opacity .5s ease-out",J.style.opacity="0"}))}let ye=j=>{m={meta:j===void 0?o.llave>45?0:90:j},s()},Te=j=>{if(o.tubo_caliente){se();return}b={meta:j===void 0?o.collarin>30?0:60:j},s()},ce=new Ii,qe=new ae,Ae=new gn,xe=new w;function Xe(j){let _e=n.getBoundingClientRect();qe.set((j.clientX-_e.left)/_e.width*2-1,-((j.clientY-_e.top)/_e.height)*2+1),ce.setFromCamera(qe,t)}let Ne=null;function Se(j){let _e=u.mechero_llave_palanca.getWorldPosition(new w);return Xe(j),Ae.set(new w(0,1,0),-_e.y),ce.ray.intersectPlane(Ae,xe)?yn.radToDeg(Math.atan2(xe.z-_e.z,xe.x-_e.x)):null}function ke(j,_e){return l()?j==="gas"?(Ne={control:j,a0:Se(_e),v0:o.llave,x0:_e.clientX},m=null,!0):j==="aire"?o.tubo_caliente?(se(),!1):(Ne={control:j,x0:_e.clientX,v0:o.collarin},b=null,!0):j==="cerillo"&&o.cerillo!=="guardado"?(Ne={control:j,x0:_e.clientX,y0:_e.clientY,movio:!1},g=null,!0):!1:!1}function Je(j){if(Ne){if(Ne.control==="gas"){let _e=Se(j);if(_e===null||Ne.a0===null){Z(Ne.v0+(j.clientX-Ne.x0)*.7);return}let Le=_e-Ne.a0;Le=(Le+540)%360-180,Z(Ne.v0+Le)}else if(Ne.control==="aire")F(Ne.v0+(j.clientX-Ne.x0)*.6);else if(Ne.control==="cerillo"){let _e=fe().clone();Xe(j),t.getWorldDirection(pe),Ae.setFromNormalAndCoplanarPoint(pe,_e),ce.ray.intersectPlane(Ae,xe)&&(E(xe,O),o.cerillo="encendido_lejos",Ne.movio=!0,s())}}}function Mt(){if(!Ne)return;let j=Ne;Ne=null,j.control==="cerillo"&&j.movio&&(I(pe).distanceTo(fe())<.03?Y():s())}function z(j){return l()?j==="cerillo"?o.cerillo==="guardado"?k():!1:j==="gas"?(ye(),!0):j==="aire"?(Te(),!0):j==="mechero"?o.cerillo==="encendido_lejos"?Y():o.tubo_caliente?(se(),!0):!1:!1:!1}function $(j){let _e=!1;for(let B of Object.keys(c))c[B]-=j,c[B]<=0&&(delete c[B],B!=="huele_a_gas"&&(o[B]=!1),_e=!0);if(m){let B=m.meta-o.llave,fn=220*j;Z(Math.abs(B)<=fn?m.meta:o.llave+Math.sign(B)*fn),o.llave===m.meta&&(m=null),_e=!0}if(b){let B=b.meta-o.collarin,fn=160*j;F(Math.abs(B)<=fn?b.meta:o.collarin+Math.sign(B)*fn),o.collarin===b.meta&&(b=null),_e=!0}let Le=Me();Le>0&&!o.encendido?o.gas_suelto_s+=j:o.llave===0?o.gas_suelto_s=Math.max(0,o.gas_suelto_s-j/2):o.gas_suelto_s=0,o.gas_suelto_s>10&&!o.huele_a_gas&&(o.huele_a_gas=!0,a("Huele a gas: la llave está abierta y no hay flama. Ciérrala (palanca cruzada) y espera a que se ventile."),hn(30),_e=!0),o.huele_a_gas&&o.gas_suelto_s<4&&(o.huele_a_gas=!1,_e=!0),Le>0&&!o.encendido&&o.gas_suelto_s>2&&!v&&o.cerillo==="guardado"&&(v=!0,a("Se oye el gas salir y no hay flama: ciérralo. El cerillo encendido va primero, luego se abre el gas.")),Le===0&&(v=!1),Le>0&&!o.encendido&&o.cerillo==="encendido_en_la_boca"&&(o.encendido=!0,_=0,d=0,o.gas_suelto_s>3?(de=0,Ee=.05+Math.min(.12,o.gas_suelto_s*.012),De("llamarada"),hn(60),kr("encendido",{gan:1.6,tono:.72,ms:400}),J.style.transition="none",J.style.opacity="1",requestAnimationFrame(()=>{J.style.transition="opacity .6s ease-out",J.style.opacity="0"}),a("¡Llamarada! Se juntó gas antes de acercar el cerillo. Primero el cerillo encendido en la boca y luego se abre el gas, despacio.")):kr("encendido",{gan:.6,ms:400}),o.gas_suelto_s=0,_e=!0),o.encendido&&Le===0&&(o.encendido=!1,f=0,_e=!0),o.cerillo!=="guardado"&&(h-=j,o.encendido&&_>=0&&(_+=j)>1.2?(W(),_=-1,_e=!0):(h<=0&&(W(),De("cerillo_consumido"),hn(30),a("¡Ay! El cerillo se consumió hasta los dedos. Enciéndelo solo cuando ya vayas a abrir el gas.")),_e=!0));let je=o.tipo_de_flama;o.tipo_de_flama=Ce(),o.tipo_de_flama==="calada"&&je!=="calada"&&(De("flama_calada"),kr("encendido",{gan:.7,tono:.5,ms:600}),a("La flama se metió al tubo (se «caló»): arde abajo, junto a la boquilla, y el tubo se pone al rojo. Cierra el gas y vuelve a encender con menos aire.")),o.tipo_de_flama==="sopla"?(d+=j,d>2.5&&(o.encendido=!1,o.tipo_de_flama="apagada",De("flama_sopla"),f=0,a("Demasiado aire: la flama se despegó de la boca y se apagó, pero el gas sigue saliendo. Cierra la llave."))):d=0,je!==o.tipo_de_flama&&(_e=!0),o.encendido?(p+=j*(o.tipo_de_flama==="calada"?7:1),f=0):(f+=j,f>120&&(p=0));let Qe=o.encendido?p>=20:p>=20&&f<=120;Qe!==o.tubo_caliente&&(o.tubo_caliente=Qe,_e=!0),(o.encendido||o.gas_suelto_s>0||de>=0||g)&&(_e=!0),E_("gas",Le>0&&!o.encendido,.25+.6*Le);let at=o.tipo_de_flama;return hu("flama",at==="azul"||at==="luminosa"||at==="sopla"||at==="calada",at==="azul"?2.4*(.45+.55*Le):at==="calada"?.9:1.1*(.4+.6*Le)),_e}function ue(j){let _e=o.tipo_de_flama,Le=Me(),je=be(),Qe=ge(),at=rt=>1+rt*Math.sin(j/53)*Math.sin(j/31);u.mechero_llave_palanca.rotation.y=-yn.degToRad(o.llave),u.mechero_collarin.rotation.y=yn.degToRad(o.collarin);let B=_e==="azul"||_e==="sopla",fn=_e==="luminosa",On=_e==="sopla"?.012+.004*Math.sin(j/40):0;for(let rt of x)rt.visible=B,rt.scale.set(1+.03*Math.sin(j/70),Qe*at(.04)*(rt===u.mechero_flama_cono?1.15-.4*je:1),1+.03*Math.cos(j/61));u.mechero_flama_azul.position.y=M+On,u.mechero_flama_cono.position.y=S+On,y.visible=fn,y.position.y=P,y.scale.set(1+.05*Math.sin(j/47),(.45+.55*Le)*at(.08),1+.05*Math.cos(j/59)),y.rotation.y=j/900,L.visible=_e==="calada",L.visible&&(u.mechero_esprea.getWorldPosition(L.position),L.position.y+=.004,L.scale.setScalar(.3*at(.1)));let ut=o.tubo_caliente?_e==="calada"?.55:o.encendido?.12:.12*Math.max(0,1-f/120):0;if(q.visible=ut>.01,q.visible&&(u.mechero_canon.getWorldPosition(q.position),q.position.y+=.035,H.opacity=ut),g){let rt=Math.min(1,(j-g.t0)/g.dur),kt=rt*rt*(3-2*rt),Zt=me(),Kt=g.de.clone().lerp(Zt,kt);Kt.y+=Math.sin(rt*Math.PI)*.02;let Fn=g.q0.clone().slerp(O,kt);E(Kt,Fn),rt>=1&&(g=null)}else o.cerillo==="encendido_lejos"&&!Ne&&D.parent===e&&I(pe).distanceTo(me())>.2&&E(me(),O);if(N.visible=o.cerillo!=="guardado"&&(!g||j-g.t0>g.dur*.55),N.visible){I(N.position),N.position.y+=.001;let rt=Math.max(.35,h/T_);N.scale.set(.11,.12*rt*at(.12),.11)}let An=Math.min(1,o.gas_suelto_s/10),ei=fe();if(X.forEach((rt,kt)=>{if(rt.visible=An>.02,!rt.visible)return;let Zt=(rt.userData.f+j/4200)%1;rt.position.set(ei.x+Math.sin(kt*2.1+j/1800)*.012*Zt,ei.y+.004+.06*Zt,ei.z+Math.cos(kt*1.7)*.01*Zt);let Kt=.02+.07*Zt*(.5+An);rt.scale.set(Kt,Kt,1),rt.material.opacity=.32*An*Math.sin(Zt*Math.PI)}),de>=0){de+=16;let rt=de/700;if(le.visible=rt<1,le.visible){le.position.copy(ei).add(pe.set(0,.02+.03*rt,0));let kt=Ee*(.4+1.4*Math.sqrt(rt));le.scale.set(kt,kt*1.2,1),le.material.opacity=.95*(1-rt)}else de=-1}}function ne(j={}){g=null,m=null,b=null,Ne=null,de=-1,le.visible=!1;for(let _e of Object.keys(c))delete c[_e];Object.assign(o,As,Object.fromEntries(Object.entries(j).filter(([_e])=>_e in As))),p=o.tubo_caliente?25:0,f=1e9,d=0,_=-1,v=!1,o.encendido&&o.llave===0&&(o.llave=90),W(),o.tipo_de_flama=Ce(),s()}function ve(j=!o.encendido){if(!j){m=null,Z(0),o.encendido&&(o.encendido=!1,o.tipo_de_flama="apagada",f=0),s();return}if(!o.encendido){if(o.huele_a_gas){k();return}o.gas_suelto_s=0,o.cerillo==="guardado"&&(k(),g=null),Y(),Z(90,!1),F(60,!1),o.encendido=!0,_=0,d=0,o.tipo_de_flama=Ce(),kr("encendido",{gan:.6,ms:400}),s()}}return{Q:o,paso:$,dibujar:ue,reiniciar:ne,empezar:ke,mover:Je,soltar:Mt,arrastrando:()=>!!Ne,tocarPieza:z,encenderCerillo:k,acercarCerillo:Y,gas:ye,aire:Te,mechero:ve,puntoBoca:fe,cabezaMundo:I,ponerLlave:j=>{m=null,Z(j)},ponerAire:j=>{b=null,F(j)},calor:()=>o.tipo_de_flama==="azul"?1:o.tipo_de_flama==="luminosa"?.35:o.tipo_de_flama==="sopla"?.5:o.tipo_de_flama==="calada"?.1:0}}V0(["termometro"]);var R_=new _t,vu=new w;function MT(i,e){for(let t=i;t;t=t.parent)if(t.name&&e[t.name])return e[t.name];return R_.setFromObject(i),R_.getSize(vu),Math.max(vu.x,vu.y,vu.z)<.02?6e-4:8e-4}u_("termómetro");var Q=i=>document.getElementById(i),mr=(i,e,t)=>Math.min(t,Math.max(e,i)),U_=i=>i*i*(3-2*i),Eu=new URLSearchParams(location.search).get("captura"),ST=["termometro","soporte","vaso","mechero"],ET=ST.map(i=>fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})),TT=X0("termometro.json"),Cu=.001,Pu=105,wT=.282,AT=.211,C_=8,RT=3,CT=34,PT=4,B_=20,ga=new w(.13,0,.13),LT=.24,C={alto:Pu,sujeto:"pinza",volumen_del_vaso:200,temperatura_del_agua:23,hielo:0,...As,hollin:!1,vaso_estrellado:!1,real:23,temperatura_del_bulbo:23,ojos:80,columna_cortada:!1,revisado:!1,avisado:!1,dedo_en_bulbo:!1,respondio:!1,anotando:!1,respuesta:"nada",respuestas_dadas:0,lecturas_bien:0,lecturas_anotadas:0,lecturas_en_ebullicion:0,toco_el_vaso:!1,en_la_orilla:!1,enfriado_al_aire:!0,guardado:!1,errores_de_paralaje:0,errores_de_cuidado:0,minuto:0,estable:!0,estrellado:!1,anotaciones:[],minAnotado:-1,ambiente:23,ebullicion:93,ojosMeta:null,modo:"normal",conocer:!1},IT={...C},bt=null,k_={llave:B_,tibia:40,hielo:0};function ba(){let i=Ds(),e={};for(let t of Object.keys(bt?.inicial||{}))t in C&&(e[t]=C[t]);return Object.assign(e,{lectura:z_(),temperatura_del_bulbo:C.temperatura_del_bulbo,inmersion_mm:i,toca:pf()?"fondo":"nada",estable:C.estable,respondio:C.respondio,anotando:C.anotando,respuesta:C.respuesta,sujeto:C.sujeto,ojos:C.ojos,de_cerca:C.modo==="ocular"}),bt?bt.derivar(e):e}var z_=()=>+(C.real+(C.columna_cortada?PT:0)).toFixed(2),Hi=[[0,.0026],[25,.01084],[50,.01852],[75,.02619],[100,.03387],[125,.04154],[150,.04922],[175,.05689],[200,.06457],[225,.07224],[250,.07992],[275,.08747]];function G_(i){for(let e=1;e<Hi.length;e++)if(i<=Hi[e][0]){let[t,n]=Hi[e-1],[r,a]=Hi[e];return n+(a-n)*(i-t)/(r-t)}return Hi[Hi.length-1][1]}var Lu=()=>C.volumen_del_vaso>0?(G_(C.volumen_del_vaso)-Hi[0][1])/Cu:0,Ds=()=>C.sujeto==="pinza"?+Math.max(0,Lu()-C.alto).toFixed(1):0,pf=()=>C.sujeto==="pinza"&&C.alto<=.5,H_={azul:1,sopla:.5,luminosa:.35},xu=()=>C.volumen_del_vaso>0&&!C.vaso_estrellado&&H_[C.tipo_de_flama]||0,Wn=()=>xu()>0,ff=()=>!!H_[C.tipo_de_flama],lf=()=>Wn()&&C.temperatura_del_agua>=C.ebullicion-.05,fa=b_({alCambiar:(i,e)=>{Dt.setPixelRatio(e.dpr()),i.contornoMin>0&&rn.children.length&&tf(rn,i.contornoMin),ul(),dt()}}),Dt=new tu({antialias:fa.p.antialias,alpha:!0,preserveDrawingBuffer:Eu==="portada"});Dt.setPixelRatio(fa.dpr());Dt.setClearColor(0,0);var rn=new ro,yt=new Ot(30,1,.005,10),DT=new w(-.5,.78,.55).normalize(),an,cl=null,Ls=null,Sn=null,fl="completa",_a=!1,Gi=!0,dt=()=>{Gi=!0};function yu(i){let e=yn.degToRad(yt.fov),t=2*Math.atan(Math.tan(e/2)*yt.aspect);return i/Math.sin(Math.min(e,t)/2)*(yt.aspect<1?.72:1.04)}var NT=new w;function OT(){let i=ht.termometro;return i.updateMatrixWorld(!0),NT.set(0,.085+(mr(z_(),-10,110)+10)*.0015833,.0013).applyMatrix4(i.matrixWorld)}function Tu(i){let e=(n,r,a,s)=>{let l=new w(...n);return{p:l.clone().addScaledVector(new w(...r).normalize(),yu(yt.aspect<1&&s||a)),t:l}};if(i==="completa")return e([.03,.31,.03],[.42,.32,1],.33,.37);if(i==="mechero")return e([.12,.12,-.08],[.5,.42,1],.19);if(i==="estuche")return e([ga.x,.03,ga.z],[.1,1.2,1],.17);if(!ht.termometro)return e([.03,.3,.02],[.42,.32,1],.33);if(i==="bulbo"){let n=ht.termometro.getWorldPosition(new w).add(new w(0,.03,0));return{p:n.clone().addScaledVector(new w(.35,.25,1).normalize(),yu(.06)),t:n}}let t=OT().clone();return{p:t.clone().add(new w(0,C.ojos*Cu,yu(.045))),t}}function mf(i){yt.position.copy(i.p),an&&(an.target.copy(i.t),an.update()),yt.lookAt(i.t)}function V_(i,e){if(!e){mf(i),Sn=null;return}Sn={t0:performance.now(),dur:e,p0:yt.position.clone(),p1:i.p,q0:an.target.clone(),q1:i.t}}function gr(i,e=!1){ul(),_a=!1,fl=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),V_(Tu(i),e?0:850)}function ul(){let i=Q("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Dt.setSize(e,t,!1),Dt.domElement.style.width=`${e}px`,Dt.domElement.style.height=`${t}px`,yt.aspect=e/t,yt.updateProjectionMatrix(),dt()}var ht={},hl=[],Cs=[],rl={},af={};function FT(i){return i?i.startsWith("termometro")||i.startsWith("soporte_pinza")||i==="estuche"?"termo":i.startsWith("vaso")?"servir":i.startsWith("mechero_caja_cerillos")||i.startsWith("mechero_cerillo")?"cerillo":i.startsWith("mechero_llave")?"gas":i.startsWith("mechero_collarin")?"aire":i.startsWith("mechero_flama")?null:i.startsWith("mechero")?"mechero":null:null}var P_={conocer:["termometro"],mirar:["termometro"],leer:["termometro"],anotar:["termometro"],sujetar:["termometro"],bajar:["termometro","soporte_pinza"],guardar:["termometro","estuche"],servir:["vaso_cuerpo"],cerillo:["mechero_caja_cerillos","mechero_cerillo"],gas:["mechero_llave_palanca"],aire:["mechero_collarin"]},fr=[],gf=null,Ut=null,dl=null,_f=.09,Gr=0,Ps=0,Qo=0,j_=[],W_=[],q_=[],Gt=null,cf=null,zr=null,pa=null,el=null,Rs=.03,ma=0,tl=0,nl=null,da=null,Zo=null;function X_(i){for(;i;){if(fr.some(e=>e.nodo===i.name))return i.name;i=i.parent}return null}function bf(i){for(;i;){if(i.name&&(ht[i.name]||i.name==="estuche"))return i.name;i=i.parent}return null}function uf(i){let e=new _t;return i.updateMatrixWorld(!0),i.traverse(t=>{t.isMesh&&bf(t.parent)===i.name&&e.expandByObject(t)}),e}var UT=i=>i.material?.userData?.tipo;function BT(i){let[e,t,n,r]=i;for(let m of i)rn.add(m),m.traverse(b=>{/^(termometro|soporte|vaso|mechero)/.test(b.name)&&(ht[b.name]=b)});for(let m of Object.keys(P_))rl[m]={material:xs(),mallas:[]};let a=[];for(let m of i)m.traverse(b=>{b.isMesh&&a.push(b)});for(let m of a){let b=m.material,v=bf(m);m.material=la(b);let x=UT(m);if(x==="flama"){m.material=new Bt({color:"#"+b.userData.cv_hex,transparent:!0,opacity:.8,blending:Di,depthWrite:!1}),m.material.userData.tipo="flama",m.raycast=()=>{};continue}if(x==="liquido"){m.material.transparent=!0,m.material.depthWrite=!1,m.material.uniforms.uOpacidad.value=.5,m.renderOrder=1,m.raycast=()=>{};continue}hl.push(m),v&&(x==="toon"||x==="metal"||x==="coral")&&ki(m,MT(m,{soporte_base:.0011,soporte_varilla:.0011,mechero_base:.0011}));for(let[y,M]of Object.entries(P_)){let S=x==="vidrio"?null:M.find(D=>{let R=m;for(;R;){if(R.name===D)return!0;R=R.parent}return!1});if(!S)continue;let P=ki(m,.0017,rl[y].material);P.visible=!1,P.renderOrder=2,P.userData.nodo=S,rl[y].mallas.push(P)}}for(let m of Object.keys(ht))af[m]={p:ht[m].position.clone(),q:ht[m].quaternion.clone()};t.updateMatrixWorld(!0);let s=new _t().setFromObject(t);t.position.y=-s.min.y,ht.soporte_anillo.position.y=AT,t.updateMatrixWorld(!0),Ps=uf(ht.soporte_tela).max.y,Qo=uf(ht.soporte_base).max.y,n.position.set(0,Ps,0),Gr=Ps+Hi[0][1],r.position.set(0,Qo,0),ht.mechero_llave_gas.position.y=af.mechero_llave_gas.p.y-Qo;for(let m of["mechero_caja_cerillos","mechero_cerillo"])ht[m]&&(ht[m].position.y=af[m].p.y-Qo,ht[m].position.x+=.02);dl=ht.vaso_liquido,n.updateMatrixWorld(!0),_f=new _t().setFromObject(dl).max.y-Ps;for(let m of["vaso_arena","vaso_sal"])ht[m].visible=!1;for(let m of["mechero_flama_azul","mechero_flama_cono","mechero_flama_amarilla"])ht[m].visible=!1;Ut=ht.termometro;let l=new lt(new ci(.62,.002,.52),la({name:"mesa_t",userData:{cv_tipo:"toon",cv_hex:"C9CFD8"}}));l.position.set(.03,-.0011,-.02),rn.add(l),Zo=new Rn,Zo.name="estuche";let o=la({name:"estuche_t",userData:{cv_tipo:"toon",cv_hex:"2F4A6B"}}),c=la({name:"estuche_fondo",userData:{cv_tipo:"toon",cv_hex:"D9D2C3"}});for(let[m,b,v,x,y,M,S]of[[.33,.004,.034,0,.002,0,o],[.322,.001,.026,0,.0045,0,c],[.33,.014,.004,0,.007,.015,o],[.33,.014,.004,0,.007,-.015,o],[.004,.014,.034,.163,.007,0,o],[.004,.014,.034,-.163,.007,0,o]]){let P=new lt(new ci(m,b,v),S);P.position.set(x,y,M),S===o&&ki(P,6e-4),Zo.add(P),hl.push(P)}Zo.position.copy(ga),rn.add(Zo);let u=la({name:"piel_t",userData:{cv_tipo:"toon",cv_hex:"D9A07A"}});nl=new Rn;for(let[m,b,v]of[[-.008,.006,.4],[.008,.006,-.4],[0,-.008,0]]){let x=new lt(new $r(.0055,.024,4,10),u);x.position.set(m,.29,b),x.rotation.z=v,ki(x,6e-4),nl.add(x)}nl.visible=!1,Ut.add(nl),da=new lt(new $r(.0062,.03,4,10),u),da.position.set(0,.008,.012),da.rotation.x=Math.PI/2,ki(da,6e-4),da.visible=!1,Ut.add(da);let h=new Bt({visible:!1}),p=new lt(new ui(.012,.012,.31,10),h);p.position.y=.152,p.userData.nombre="termometro_cuerpo",Ut.add(p),Cs.push(p);let f=new lt(new Ar(.03,10,8),h);f.userData.nombre="mechero_llave_palanca",ht.mechero_llave_palanca.add(f),Cs.push(f);let d=new lt(new ui(.016,.016,.03,12),h);d.position.y=.01,d.userData.nombre="mechero_collarin",ht.mechero_collarin.add(d),Cs.push(d);let _=new lt(new Ar(.016,10,8),h);_.position.x=.018,_.userData.nombre="mechero_cerillo",ht.mechero_cerillo.add(_),Cs.push(_),kT();let g=la({name:"hielo_t",userData:{cv_tipo:"vidrio",cv_hex:"EEF7FF"}});for(let m=0;m<4;m++){let b=new lt(new ci(.016,.014,.016),g);b.rotation.set(.3*m,.7*m,.2),b.userData={x:[-.016,.014,-.004,.019][m],z:[.012,.01,-.017,-.01][m]},b.visible=!1,rn.add(b),q_.push(b)}Gt=A_({partes:ht,escena:rn,camara:yt,lienzo:Dt.domElement,contenedor:Q("escena"),aviso:Nt,cambio:dt,activo:()=>C.modo==="normal"})}function kT(){let i=new _t().setFromObject(dl).getSize(new w);Rs=Math.min(i.x,i.z)/2;let e=uf(ht.vaso_cuerpo),t=e.getSize(new w),n=Math.max(t.x,t.z)/2,r=new Ar(1,8,6),a=new Bt({color:"#f4fbff",transparent:!0,opacity:.7,depthWrite:!1});for(let u=0;u<40;u++){let h=u<14,p=h?u*.45:u*2.39996,f=h?Rs*.96:Rs*.8*Math.sqrt(u*.618%1),d=new lt(r,a);d.userData={x:Math.cos(p)*f,z:Math.sin(p)*f,f:u*.37%1,k:.6+u*.29%1*.8,h:u*.53%1,pared:h},d.raycast=()=>{},d.visible=!1,d.renderOrder=2,rn.add(d),j_.push(d)}let s=bu("255,255,255");for(let u=0;u<12;u++){let h=new Tr(new nr({map:s,transparent:!0,opacity:0,depthWrite:!1}));h.userData={f:u/12,x:Math.cos(u*2.4)*Rs*.5,z:Math.sin(u*2.4)*Rs*.5},h.visible=!1,h.raycast=()=>{},rn.add(h),W_.push(h)}let l=Rs;cf=new lt(new es([new ae(l-.0032,0),new ae(l-.0016,3e-4),new ae(l-6e-4,.0011),new ae(l-1e-4,.0024)],48),new Bt({color:"#cfe6f7",transparent:!0,opacity:.75,side:nn,depthWrite:!1})),zr=new lt(new Ja(l-.003,40),new Bt({color:"#d9ecf8",transparent:!0,opacity:.28,depthWrite:!1})),zr.rotation.x=-Math.PI/2;for(let u of[cf,zr])u.raycast=()=>{},u.renderOrder=2,u.visible=!1,rn.add(u);pa=new lt(new ui(n+4e-4,n+4e-4,.014,40,1,!0),new Bt({color:"#1d1b1a",transparent:!0,opacity:0,depthWrite:!1})),pa.position.set(0,e.min.y+.007,0),pa.raycast=()=>{},pa.visible=!1,rn.add(pa);let o=[],c=n+6e-4;for(let u=0;u<5;u++){let h=-.9+u*.32,p=e.min.y+.004;for(let f=0;f<6;f++){let d=h+Math.sin(u*7+f*3)*.08,_=p+.006+(u+f)%3*.003;o.push(new w(Math.sin(h)*c,p,Math.cos(h)*c),new w(Math.sin(d)*c,_,Math.cos(d)*c)),h=d,p=_}}el=new ar(new pt().setFromPoints(o),new Ri({color:"#3a3f46"})),el.visible=!1,el.raycast=()=>{},rn.add(el)}function zT(i,e){let t=C.volumen_del_vaso>0&&!C.vaso_estrellado,n=C.temperatura_del_agua,r=C.ebullicion,a=Math.max(.004,e-Gr),s=t&&lf(),l=t?mr((n-40)/30,0,1):0,o=t&&Wn()?mr((n-72)/(r-72),0,1):0;j_.forEach((u,h)=>{let p=u.userData;if(p.pared){u.visible=h<Math.round(14*l*(s?.3:1)),u.visible&&(u.scale.setScalar(6e-4*p.k),u.position.set(p.x,Gr+.002+p.h*(a-.004),p.z));return}let f=0,d=0;if(s)d=(p.f+i/(700*p.k))%1,f=(.0012+.0016*p.k)*(.6+.6*d);else if(o>0&&h-14<Math.round(26*o)){d=(p.f+i/(1100*p.k))%1;let _=.25+.5*o;f=d<_?(9e-4+7e-4*p.k)*(1-d/_):0}u.visible=f>1e-4,u.visible&&(u.scale.setScalar(f),u.position.set(p.x+Math.sin(i/180+h)*6e-4,Gr+.002+(a-.003)*d,p.z))});let c=t?s?1:mr((n-85)/(r-85),0,1)*.35:0;W_.forEach(u=>{if(u.visible=c>.01,!u.visible)return;let h=(u.userData.f+i/3200)%1,p=.012+.05*h;u.position.set(u.userData.x+Math.sin(i/900+u.userData.f*9)*.006*h,e+.004+.09*h,u.userData.z),u.scale.set(p,p*1.3,1),u.material.opacity=.42*c*Math.sin(Math.PI*h)*(1-.3*h)});for(let u of[cf,zr])u.visible=t,u.position.set(0,e+(u===zr?1e-4:-2e-4),0);s?(zr.scale.set(1+.02*Math.sin(i/60),1+.02*Math.cos(i/47),1),zr.position.y+=6e-4*Math.sin(i/37)):zr.scale.set(1,1,1),pa.visible=ma>.02,pa.material.opacity=Math.min(.85,ma),el.visible=C.vaso_estrellado}function GT(i){C.tipo_de_flama==="luminosa"&&C.volumen_del_vaso>0&&!C.vaso_estrellado&&(ma=Math.min(1,ma+i/8),ma>.25&&(C.hollin=!0)),ff()&&C.volumen_del_vaso<=0&&!C.vaso_estrellado?(tl+=i,tl>4&&(C.vaso_estrellado=!0,tl=0,Vn.crujido(),hn(40),Nt("¡Crac! El vaso vacío se estrelló con la flama. Apaga el mechero y pon otro vaso en «Vaso»: el agua va antes de encender."))):tl=0}var dn=null,xi=null;function HT(i=C.sujeto){return i==="pinza"?{p:new w(0,Gr+C.alto*Cu,0),r:new en(0,0,0)}:i==="mano"?{p:new w(.05,Gr+.12,.13),r:new en(.12,0,-.18)}:{p:new w(ga.x-.152,.0095,ga.z),r:new en(0,0,-Math.PI/2)}}function Mu(i,e=650){let t={p:Ut.position.clone(),q:Ut.quaternion.clone()};C.sujeto=i,dn={t0:performance.now(),dur:e,de:t},dt()}var sf=new Rt;function VT(i){if(!Ut)return;let e=ba(),t=HT();if(xi){let r=Math.min(1,(i-xi.t0)/1600),a=ga.z+(LT-ga.z)*Math.min(1,r*1.6),s=Math.max(0,r*1.6-1)/.6;t={p:new w(.03,.0035-.25*s*s,a+.04*s),r:new en(r*9,0,-Math.PI/2)},r>=1&&XT()}if(sf.setFromEuler(t.r),dn){let r=Math.min(1,(i-dn.t0)/dn.dur),a=U_(r);Ut.position.lerpVectors(dn.de.p,t.p,a),Ut.position.y+=Math.sin(r*Math.PI)*.04,Ut.quaternion.slerpQuaternions(dn.de.q,sf,a),r>=1&&(dn=null,Vn.pinza())}else Ut.position.copy(t.p),Ut.quaternion.copy(sf);nl.visible=C.sujeto==="mano"&&!dn,da.visible=C.dedo_en_bulbo,C.sujeto==="pinza"&&!dn&&(ht.soporte_pinza.position.y=Ut.position.y+wT-ht.soporte.position.y),ht.termometro_columna.scale.y=(.085+(mr(e.lectura,-10,110)+10)*.0015833-.015)/(.275-.015),dl.visible=C.volumen_del_vaso>0,dl.scale.y=Math.max(.001,(G_(C.volumen_del_vaso)-Hi[0][1])/(_f-Hi[0][1]));let n=Gr+Lu()*Cu;Gt.dibujar(i),zT(i,n),q_.forEach((r,a)=>{r.visible=C.hielo>0&&C.volumen_del_vaso>0&&a<Math.ceil(C.hielo/.75),r.position.set(r.userData.x,n-.003,r.userData.z)})}var ml=23,bi=[];function K_(i){if(C.volumen_del_vaso<=0)return;let e=C.temperatura_del_agua;if(C.hielo>0?(C.hielo=Math.max(0,C.hielo-i*(Wn()?xu():.06)),e=0):Wn()?e=Math.min(C.ebullicion,110-(110-e)*Math.exp(-i*xu()/5)):e=C.ambiente+(e-C.ambiente)*Math.exp(-i/25),C.temperatura_del_agua=e,Wn()&&C.hielo<=0&&e>=C.ebullicion-.01){let t=C.volumen_del_vaso;C.volumen_del_vaso=Math.max(0,t-jT*xu()*i),t>60&&C.volumen_del_vaso<=60&&Nt("Queda poca agua: se está yendo en vapor. Apaga el mechero o sirve más antes de que el vaso se quede seco.")}}var jT=8;function gl(){let i=C.ambiente;if(C.dedo_en_bulbo)return CT;if(C.sujeto!=="pinza"||C.volumen_del_vaso<=0)return i;let e=Ds(),t=mr(e/14,0,1),n=C.temperatura_del_agua,r=n-(e<76?2*((76-e)/76)*(n-i)/(100-i):0);return pf()&&Wn()&&(r=n+6),i+(r-i)*t}function WT(i,e){if(!Q("respuesta").hidden)return!1;let n=i/1e3,r=C.real,a=C.temperatura_del_agua;GT(n),(Wn()||C.minuto>0)&&(C.minuto+=Wn()?n/C_:0),K_(Wn()?n/C_:n/60);let s=gl();for(ml=s,C.temperatura_del_bulbo=s,C.real+=(s-C.real)*(1-Math.pow(.5,n/RT)),Math.abs(s-C.real)<.004&&(C.real=s),bi.push([e,C.real]);bi.length>2&&bi[1][0]<=e-3e3;)bi.shift();if(C.estable=e-bi[0][0]>=2900?Math.abs(C.real-bi[0][1])<.2:bi.every(([,l])=>Math.abs(l-C.real)<.05)&&Math.abs(s-C.real)<.05,C.real>35?C.enfriado_al_aire=!1:Ds()===0&&Math.abs(C.real-C.ambiente)<2&&(C.enfriado_al_aire=!0),pf()&&Wn()&&(C.toco_el_vaso=!0),C.ojosMeta!==null){let l=C.ojosMeta-C.ojos,o=160*n;return C.ojos=Math.abs(l)<=o?C.ojosMeta:C.ojos+Math.sign(l)*o,C.ojos===C.ojosMeta&&(C.ojosMeta=null),!0}return Math.abs(C.real-r)>1e-4||Math.abs(C.temperatura_del_agua-a)>1e-5||Wn()||C.dedo_en_bulbo||C.volumen_del_vaso>0&&C.temperatura_del_agua>85||ff()}function wu(){if(C.volumen_del_vaso<=0){Nt("El vaso está vacío: sirve agua primero.");return}if(!Wn()&&C.minuto===0){Nt("Enciende el mechero: la tabla cuenta desde que se enciende.");return}let i=Math.floor(C.minuto);K_(i+1-C.minuto),C.minuto=i+1,wn(),Vn.interruptor()}var Y_=4500,L_=0;function Nt(i,e=Y_){let t=C.modo==="ocular"?Q("o-aviso"):Q("aviso");C.modo==="ocular"?t.textContent=i:Q("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(L_),L_=setTimeout(_l,e)}function _l(){Q("aviso").hidden=!0,Q("o-aviso").hidden=!0}var Is=[],vf={toca_el_fondo:()=>"¡El bulbo toca el fondo! Mide el vidrio caliente, no el agua: la columna brinca. Súbelo un poco.",medio_sumergido:()=>"Con el bulbo casi fuera del agua marca el aire, no el agua. Bájalo: el bulbo entero dentro.",paralaje:i=>`Leíste con los ojos ${i.ojos>0?"arriba":"abajo"} de la columna: la raya parece otra. Mira cómo cambia al bajar a nivel.`,leer_antes:()=>"La columna todavía se mueve: espera a que se detenga para leer.",sacarlo_para_leer:()=>"Fuera del agua la columna ya está bajando: esa lectura no es la del agua. Regrésalo y léelo dentro.",tocar_el_bulbo:()=>"¡Tu dedo calienta el bulbo! La columna sube hacia 34 °C. Tómalo por arriba, nunca por el bulbo.",choque_termico:()=>"¡Crac! Lo metiste caliente al agua fría: el vidrio del bulbo se estrelló. Déjalo enfriar al aire antes.",orilla:()=>"Acostado en la orilla rueda… y cae. Se rompió: no recojas el vidrio con la mano, avisa. Déjalo en su estuche.",columna_cortada:()=>"La columna está cortada (tiene un hueco): marca varios grados de más. No midas con él: avisa."},hf=["sacarlo_para_leer","medio_sumergido","paralaje","leer_antes","columna_cortada"],qT=["gas_antes","fuga","cerillo_consumido","calada","sopla","tocar_caliente","vaso_vacio"];vf.calentar_con_amarilla=()=>"La flama amarilla deja hollín negro en el vaso y casi no calienta: gira el collarín hasta que la flama sea azul.";function J_(i,e=!1){for(let t of Is){let n=(e||!hf.includes(t.id))&&!!t.f(i);n&&!t.activo&&(t.cuenta&&(Vi.error(t.id),C.errores_de_cuidado++),!hf.includes(t.id)&&!qT.includes(t.id)&&(Nt(vf[t.id]?.(i)||t.consecuencia),hn(30)),t.id==="toca_el_fondo"&&jp("termometro"),t.id==="choque_termico"&&(C.estrellado=!0,Vn.crujido()),t.id==="paralaje"&&(C.errores_de_paralaje++,C.ojosMeta=0,Vn.pinza()),dt()),t.activo=n}}function wn(){C.respondio=!1,C.anotando=!1,dt()}function bl(i,e=!1){if(C.sujeto!=="pinza")return;let t=+mr(i,0,Pu).toFixed(1);t!==C.alto&&(Math.floor(t/5)!==Math.floor(C.alto/5)&&Vn.trinquete(.3),t===0&&C.alto>0&&(jp("termometro",{gan:.8}),hn(15)),C.alto=t,wn(),e&&dt())}function $_(){dn||xi||(C.sujeto==="mesa"?(C.guardado=!1,C.en_la_orilla=!1,C.alto=Pu,Mu("pinza")):C.sujeto==="mano"?Mu("pinza"):Ds()>0?(Mu("mano"),Nt("Lo sacaste del agua: la columna ya empezó a bajar. Se lee dentro del líquido.",3500)):xf(),wn())}function xf(){if(!(dn||xi)){if(C.sujeto==="pinza"&&Ds()>0){Nt("Primero súbelo fuera del agua.");return}if(!C.enfriado_al_aire){Nt("Todavía está caliente: déjalo enfriar al aire antes de guardarlo.");return}C.en_la_orilla=!1,C.guardado=!0,C.estrellado=!1,C.sujeto!=="mesa"?Mu("mesa"):dt()}}function Z_(){dn||xi||(C.guardado=!1,C.sujeto="mesa",C.en_la_orilla=!0,xi={t0:performance.now()},dt())}function XT(){xi=null,Vn.crujido(),hn(40),dt()}function yf(i=50,e=B_){if(C.vaso_estrellado){Nt("Está estrellado: no lo uses. Pon otro vaso en «Vaso».");return}if(C.volumen_del_vaso>=250){Nt("Ya tiene 250 mL: con más se derrama al hervir.");return}let t=Math.min(250,C.volumen_del_vaso+i),n=t-C.volumen_del_vaso;C.temperatura_del_agua=C.volumen_del_vaso>0?(C.temperatura_del_agua*C.volumen_del_vaso+e*n)/t:e,C.volumen_del_vaso=t,Vn.servir(),hn(8),wn()}function il(i){if(ff()){Nt("Apaga el mechero antes de cambiar el agua.");return}C.vaso_estrellado=!1,C.hollin=!1,ma=0,C.anotaciones=[],C.minAnotado=-1,C.minuto=0,C.lecturas_anotadas=0,C.lecturas_en_ebullicion=0,i==="vaciar"?(C.volumen_del_vaso=0,C.hielo=0,C.temperatura_del_agua=C.ambiente):(C.volumen_del_vaso=200,C.temperatura_del_agua=k_[i],C.hielo=i==="hielo"?3:0),Vn.vidrio(),wn()}function KT(i=!C.encendido){Gt.mechero(i),Sf(),wn()}function Iu(i){C.ojosMeta=null,C.ojos=mr(Math.round((C.ojos+i)*10)/10,-120,120),wn()}var Q_={modo:"leer"};function ji(i=!0,e="leer"){if(Q("respuesta").hidden=!i,!i){dt();return}Q_.modo=e,Q("respuesta-titulo").textContent=e==="anotar"?`Minuto ${Math.floor(C.minuto)}: ¿qué marca?`:"¿Qué temperatura marca?",Q("respuesta-sub").textContent=e==="anotar"?"Anótala en tu tabla, con una décima. El reloj se detiene mientras escribes.":"Escríbela en grados Celsius, con una décima. El reloj se detiene mientras escribes.",Q("respuesta-nota").hidden=!0,Q("respuesta-valor").value="",Eu||Q("respuesta-valor").focus()}function eb(i){var s;let e=parseFloat(String(i).replace(",",".").replace(/[^\d.\-]/g,"")),t=l=>{Q("respuesta-nota").textContent=l,Q("respuesta-nota").hidden=!1};if(!Number.isFinite(e))return t("Escribe la temperatura con números, por ejemplo 23.5"),!1;C.respuesta=e,C.respondio=!0,C.anotando=Q_.modo==="anotar",C.respuestas_dadas++;let n=ba();J_(n,!0);let r=hf.map(l=>Is.find(o=>o.id===l&&o.activo)).find(Boolean);if(vi?.reto.activo&&rb(n,{bloqueo:r?.id||null,v:e}),r)return C.respondio=!1,C.anotando=!1,t(vf[r.id](n)),hn(30),dt(),!1;if(((s=Vi.datos()).respuestas||(s.respuestas=[])).push({dif:+(e-n.lectura).toFixed(2),dif_agua:+(e-C.temperatura_del_agua).toFixed(2),reto:vi?.reto.activo?Ft.id:null}),Vi.pasos(0),ji(!1),vi?.reto.activo&&!C.anotando)return dt(),!0;let a=Math.abs(e-n.lectura);if(C.anotando){let l=Math.floor(C.minuto);l===C.minAnotado?Nt(`Ya anotaste el minuto ${l}: espera al siguiente.`):(C.anotaciones.push({m:l,t:e}),C.minAnotado=l,a<=1?(C.lecturas_anotadas++,n.hirviendo&&C.lecturas_en_ebullicion++,Nt(`Anotado: minuto ${l}, ${e.toFixed(1)} °C.`,2200)):Nt("Anotado, pero no coincide con la columna (± 1 °C): esa no cuenta. Revisa la raya de la punta."))}else a>.5?(Nt("No coincide con la columna: lee el número de abajo y cuenta las rayas hasta la punta."),C.respondio=!1):Nt(`¡Bien! Marca ${e.toFixed(1)} °C.`);return dt(),!0}function tb(){if(C.avisado=!0,wn(),vi?.reto.activo){rb(ba(),{avisar:!0});return}Nt(C.columna_cortada?"Bien visto: la columna está cortada. Se reúne con golpecitos suaves, en vertical (lo hace el maestro).":C.estrellado?"Sí: el bulbo está estrellado. Pide otro termómetro.":"Revisa bien: este termómetro está entero.")}var Xt=null,Tn=null,vi=null,Vi=null,Su=[],Ft=null,df=null,En=null,al=0,sl=[],YT={normal:{conocer:"#b-conocer",mirar:"#b-ocular",leer:"#b-responder",anotar:"#b-ocular",esperar:"#b-ocular"},ocular:{mirar:".t-campo",leer:"#o-responder",anotar:"#o-anotar",esperar:"#o-esperar",bajar:"#o-volver"}};function JT(){let{nota:i,...e}=bt.datos.arranque_usar||{};return{...IT,...bt.inicial,...e,anotaciones:[],modo:C.modo,conocer:C.conocer}}function Mf(i){dn=null,xi=null;let{nota:e,inmersion_mm:t,temperaturas:n,...r}=i||{};Object.assign(C,JT(),r),t!==void 0&&(C.alto=t>0?+(Lu()-t).toFixed(1):Pu),C.real=C.temperatura_del_bulbo=ml=gl(),bi=[],ma=C.hollin?.5:0,tl=0,Gt?.reiniciar(C),Sf();for(let a of Is)a.activo=!1}function Sf(){if(Gt)for(let i of Object.keys(As))C[i]=Gt.Q[i]}function $T(){Is=bt.errores.filter(a=>a.en_esta_pagina!==!1).map(a=>({...a,f:Ss(a.cuando)||(()=>!1),activo:!1}));let i=Is.filter(a=>a.cuenta).map(a=>a.id);Vi=i_("termometro-sesion-v1",i),window.__sesion=Vi;let e=Object.fromEntries([...bt.cuidado.antes,...bt.pasos,...bt.cuidado.despues].map(a=>[a.id,a])),t=Object.fromEntries([...bt.datos.guia,...bt.datos.cuidado.antes,...bt.datos.cuidado.despues].map(a=>[a.id,a])),n={leer:[["Escribir la temperatura",()=>ji(!0,"leer")]],anotar:[["Anotar",()=>ji(!0,"anotar")],["Esperar 1 min",wu]],hervir:[["Anotar",()=>ji(!0,"anotar")],["Esperar 1 min",wu]],concluir:(t.concluir.opciones||[]).map((a,s)=>[t.concluir.textos_opciones?.[s]||a,()=>nb(a)]),guardado:[["En su estuche",xf],["Acostado en la orilla",Z_]]},r=()=>!C.encendido&&C.cerillo!=="encendido_en_la_boca"?"cerillo":"gas";sl=(bt.datos.orden_guiame||bt.pasos.map(a=>a.id)).map(a=>({...e[a],acciones:n[a]||null,...a==="gas"?{control:r}:{}})),Xt=n_({pasos:sl,sesion:Vi,listo:"Mediste como en el laboratorio: bulbo dentro sin tocar el vaso, ojos a nivel, la curva hasta hervir y el termómetro frío en su estuche.",alListo:()=>{al||(al=setTimeout(()=>{al=0,Xt.G.paso>=sl.length&&pl(!1)},Y_))}}),Xt.llenarLista(),Tn=e_({partes:ht,parteDe:X_,parteEn:Tf,camara:yt,lienzo:Dt.domElement,escena:Q("escena"),zonaLibre:tw,titulo:()=>gf?.f[0]||"",activo:()=>C.modo==="normal",cambio:dt,grosor:9e-4}),Su=bt.retos.map(a=>({...a,cond:a.condiciones.map(s=>({texto:s.texto,f:Ss(s.se_cumple)||(()=>!1)}))})),df={empezar(){Xt.G.activa&&pl(!1),Mf(Ft.arranque),Ft.temperaturas&&(C.temperatura_del_agua=Ft.temperaturas[0],C.real=C.temperatura_del_bulbo=ml=gl(),bi=[]),C.modo==="normal"&&gr("completa"),dt()},alEmpezar(){Nt(`¡Reto! ${Ft.texto}`),dt()}},ib(0),vi=s_({preguntas:bt.preguntas,sesion:Vi,abrirResumen:vl,vibrar:hn,reto:df,perfecto:"¡Perfecto! Ahora demuéstralo con el termómetro.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico."})}function nb(i){C.respuesta=i,Nt(i==="se_queda_igual"?"Así es: mientras hierve, el calor se usa en volver vapor el agua y la temperatura no sube.":"Mira tu tabla: los últimos puntos, ¿siguen subiendo?"),dt()}function ib(i){Ft=Su[i%Su.length],Ft.i=i%Su.length,Object.assign(df,{titulo:Ft.titulo,texto:`${Ft.texto} Debes cumplir: ${Ft.condiciones.map(e=>e.texto.toLowerCase()).join("; ")}.`,boton:`Empezar reto (${Ft.tiempo_s} s)`,limite:Ft.tiempo_s*1e3,fueraDeTiempo:"Se acabó el tiempo. Recuerda: bulbo dentro sin tocar el vaso, ojos a la altura de la punta y esperar a que la columna se detenga.",bien:{leer_tres:"Tres lecturas bien y con los ojos a nivel. Así se lee un termómetro.",hervir:`El agua hirvió a ${C.ebullicion} °C y la temperatura se quedó quieta aunque la flama seguía.`,columna:"Bien: con la columna cortada marca de más. Se revisa antes de medir."}[Ft.id]||"¡Logrado!"})}function rb(i,{bloqueo:e=null,v:t=null,avisar:n=!1}={}){if(!vi?.reto.activo)return;let r=()=>Ft.cond.find(l=>!l.f(ba())),a=(l,o)=>{l?(vi.terminarReto(!0),ib(Ft.i+1)):vi.terminarReto(!1,`Faltó: ${o.texto.toLowerCase()}.`,"condicion")};if(Ft.id==="leer_tres"){if(C.errores_de_paralaje>0){a(!1,Ft.cond[1]);return}if(e||t===null||C.anotando)return;if(Math.abs(t-i.lectura)>.5){Nt("No coincide: vuelve a leer la raya de la punta.");return}if(C.lecturas_bien++,C.lecturas_bien>=Ft.temperaturas.length){let l=r();a(!l,l);return}C.respondio=!1,C.temperatura_del_agua=Ft.temperaturas[C.lecturas_bien],C.real=C.temperatura_del_bulbo=ml=gl(),bi=[],C.ojos=80,Nt(`Bien. Siguiente vaso (${C.lecturas_bien+1} de 3): los ojos vuelven arriba.`);return}if(Ft.id==="columna"){if(t!==null){a(!1,Ft.cond[1]);return}if(n){let l=r();a(!l,l)}return}if(e||t===null||C.anotando)return;let s=r();a(!s,s)}function vl(i=!0){if(Q("resumen").hidden=!i,!i)return;let e=Vi.datos(),t=e.respuestas||[],n=r_(e,bt.resumenErrores.filter(([r])=>Is.some(a=>a.id===r)),bt.preguntas.length);n.push(["Lecturas escritas / diferencia media con la columna",t.length?`${t.length} / ${(t.reduce((r,a)=>r+Math.abs(a.dif),0)/t.length).toFixed(1)} °C`:"—"]),a_(Q("resumen-lista"),n),Q("resumen-ok").focus()}function pl(i=!0){clearTimeout(al),al=0,_l(),Xt.reiniciar(i),Q("pasos").hidden=!i,Q("b-guia").setAttribute("aria-pressed",String(i)),i?(Mf(bt.datos.arranque_guia),Q("ficha").hidden=!0,Q("pista").hidden=!0,Tn.quitar(),C.modo==="normal"&&gr("completa")):Q("pista").hidden=!1,dt()}function ZT(i){let e=Xt.actual(i);return e?{id:e.paso.id,control:e.control,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}var QT={revisar:"estuche",sujetar:"estuche",agua:"completa",bajar:"completa",cerca:"completa",leer:"completa",cerillo:"mechero",boca:"mechero",gas:"mechero",azul:"mechero",apagar:"mechero",sacar:"completa",enfriar:"completa",guardado:"completa"},I_="";function ew(){let i=En?`${C.modo}:${Xt.G.paso}`:"";if(i===I_)return;I_=i,En&&!Nn.activo&&!Q("ficha").hidden&&(Q("ficha").hidden=!0,Tn?.quitar());let e=En&&QT[En.id];e&&C.modo==="normal"&&!Nn.activo&&(e!==fl||_a)&&gr(e)}function ab(i){let e=rl[i.control]?.mallas;if(!e)return null;if(i.control!=="cerillo")return e;let t=i.id!=="cerillo"&&C.cerillo!=="guardado"?"mechero_cerillo":"mechero_caja_cerillos",n=e.filter(r=>r.userData.nodo===t);return n.length?n:e}function Au(i,e=fr.find(t=>t.nodo===i)){C.modo!=="normal"||!e||(gf=e,Q0(e.f),Q("pista").hidden=!0,Tn.seleccionar(e.nodo),Q("etiqueta").textContent=e.f[0],(e.nodo==="termometro_cuerpo"||e.nodo==="termometro_columna")&&(C.revisado=!0,dt()))}function xl(i=!C.conocer){C.conocer=i,Q("b-conocer").setAttribute("aria-pressed",String(i)),Q("conocer-banda").hidden=!i,Q("pista").hidden=i||Xt.G.activa,i||(ob(!1),Q("ficha").hidden=!0,Tn.quitar(),gf=null)}var Nn={activo:!1,i:0};function Du(i){Nn.i=mr(i,0,fr.length-1);let e=fr[Nn.i];Au(e.nodo,e),Q("rec-num").textContent=`${Nn.i+1} de ${fr.length}`,Q("rec-ant").disabled=Nn.i===0,Q("rec-sig").disabled=Nn.i===fr.length-1;let t,n;if(e.punto)Ut.updateMatrixWorld(!0),t=new w(...e.punto).applyMatrix4(Ut.matrixWorld),n=.05;else{let r=Tn.caja();t=r.getCenter(new w),n=Math.min(.16,r.getSize(new w).length())}_a=!1,V_({p:t.clone().addScaledVector(new w(.45,.4,1.1).normalize(),Math.max(yu(Math.max(n*.55,.03))*1.35,.12)),t},900)}function sb(){C.modo==="normal"&&(C.conocer||xl(!0),Nn.activo=!0,Q("conocer-banda").hidden=!0,Q("recorrido").hidden=!1,Q("escena").classList.add("enfoque"),Du(0))}function ob(i=!0){Nn.activo&&(Nn.activo=!1,Q("recorrido").hidden=!0,Q("escena").classList.remove("enfoque"),Q("conocer-banda").hidden=!C.conocer,Q("ficha").hidden=!0,Tn.quitar(),i&&gr("completa"))}function tw(){let i=Dt.domElement.getBoundingClientRect(),e=0;for(let r of[Q("vistas"),document.querySelector(".barra"),Q("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var Ef=new Ii,D_=new ae;function lb(i){let e=Dt.domElement.getBoundingClientRect();D_.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Ef.setFromCamera(D_,yt)}function Tf(i){lb(i);let e=Ef.intersectObjects([...hl,...Cs],!1)[0];return e?fr.some(t=>t.nodo===e.object.userData.nombre)?e.object.userData.nombre:X_(e.object):null}var of=new w;function ol(i){lb(i);let e=Ef.intersectObjects([...hl,...Cs],!1),t=null;for(let n of e){let r=n.object.userData.nombre||bf(n.object),a=FT(r);if(!a){if(!t)return null;break}let s={control:a,nombre:r,bulbo:!1};if(a==="termo"&&r?.startsWith("termometro")&&(Ut.worldToLocal(of.copy(n.point)),s.bulbo=of.y<.022&&Math.abs(of.x)<.02),!t)t=s;else if(t.control==="servir"&&a==="termo"){t=s;break}if(t.control!=="servir")break}return t}function _i(i){let e=Dt.domElement.getBoundingClientRect(),t=i.clone().project(yt);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}function nw(){Ut.updateMatrixWorld(!0);let i=_i(Ut.getWorldPosition(new w)),e=_i(Ut.localToWorld(new w(0,.1,0)));return Math.max(.2,Math.hypot(e.x-i.x,e.y-i.y)/100)}var Et=null;function iw(){let i=Dt.domElement;i.addEventListener("pointerdown",t=>{if(C.modo!=="normal"||Et)return;let n=C.conocer?null:ol(t);if(!n){Et={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}Et={...n,x0:t.clientX,y0:t.clientY,id:t.pointerId,movio:!1,alto0:C.alto,ppm:n.control==="termo"?nw():1,t0:performance.now()},(n.control==="gas"||n.control==="aire"||n.control==="cerillo")&&(Et.mech=Gt.empezar(n.control,t)),n.bulbo&&Ds()<14&&!dn&&(C.dedo_en_bulbo=!0),an.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}dt()}),i.addEventListener("pointermove",t=>{!Et||Et.conocer||t.pointerId!==Et.id||(!Et.movio&&Math.hypot(t.clientX-Et.x0,t.clientY-Et.y0)>6&&(Et.movio=!0,C.sujeto==="pinza"&&(C.dedo_en_bulbo=!1)),Et.movio&&(Et.control==="termo"&&C.sujeto==="pinza"&&bl(Et.alto0-(t.clientY-Et.y0)/Et.ppm),Et.mech&&(Gt.mover(t),wn())))});let e=t=>{if(!Et||t.pointerId!==Et.id)return;let n=Et;Et=null,an.enabled=!0;let r=C.dedo_en_bulbo;if(C.dedo_en_bulbo=!1,dt(),n.mech&&Gt.soltar(),n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)return;if(n.conocer){let s=Tf(t);s&&C.conocer&&Au(s);return}if(r&&performance.now()-n.t0>450)return;let a=Xt?.G.activa?En?.control:null;n.control==="termo"&&a==="conocer"&&!C.revisado?Au("termometro_cuerpo"):n.control==="termo"&&(a==="mirar"||a==="leer"||a==="anotar")&&C.sujeto==="pinza"?wf():n.control==="termo"?$_():n.control==="servir"?yf():Gt.tocarPieza(n.control)&&wn()};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{Et&&t.pointerId===Et.id&&(Et.mech&&Gt.soltar(),Et=null,C.dedo_en_bulbo=!1,an.enabled=!0,dt())})}var pn=Q("campo"),rw=pn.getContext("2d"),ll=null;function aw(i){return{lectura:i.lectura,ojos:C.ojos,cortada:C.columna_cortada,estrellado:C.estrellado,anotaciones:C.anotaciones,minuto:C.minuto,calentando:i.calentando}}var cb=m_({nombre:"la lectura de cerca del termómetro",lienzo:()=>pn,debeVerse:()=>C.modo==="ocular"&&pn.getBoundingClientRect().width>0,detalle:()=>`lado ${pn.width}×${pn.height}`}),ub=g_({nombre:"la vista 3D del termómetro",lienzo:()=>Dt.domElement,debeVerse:()=>Q("cargando").hidden});function hb(){let i=pn.getBoundingClientRect(),e=fa.dprCampo(),t=Math.round((i.width||640)*e),n=Math.round((i.height||440)*e);(pn.width!==t||pn.height!==n)&&(pn.width=t,pn.height=n);let r=ba();ll=$p(rw,t,n,aw(r)),ll.dpr=t/(i.width||640),Q("ocular-info").textContent=`La columna marca ${r.lectura.toFixed(1)} grados. Tus ojos están ${sw()}. ${C.anotaciones.length} lecturas en tu tabla; minuto ${Math.floor(C.minuto)}.`}var sw=()=>Math.abs(C.ojos)<=5?"a la altura de la punta":`${Math.abs(Math.round(C.ojos))} mm ${C.ojos>0?"arriba":"abajo"} de la punta`;function ow(){let i=null;pn.addEventListener("pointerdown",t=>{if(ll){i={id:t.pointerId,y:t.clientY};try{pn.setPointerCapture(t.pointerId)}catch{}}}),pn.addEventListener("pointermove",t=>{if(!i||t.pointerId!==i.id)return;let n=-(t.clientY-i.y)*ll.dpr/ll.ojosPx;i.y=t.clientY,Iu(n)});let e=t=>{!i||t.pointerId!==i.id||(i=null,C.ojos=Math.round(C.ojos),dt())};pn.addEventListener("pointerup",e),pn.addEventListener("pointercancel",e)}function wf(){C.modo!=="ocular"&&(C.modo="ocular",_l(),C.conocer&&xl(!1),Tn?.quitar(),Q("escena").hidden=!0,Q("ocular").hidden=!1,dt())}function Af(){C.modo==="ocular"&&(C.modo="normal",_l(),Q("ocular").hidden=!0,Q("escena").hidden=!1,ul(),dt())}function yl(i=!0){if(Q("cajon").hidden=!i,!i)return;let e=(n,r,a,s,l)=>{let o=document.createElement("button");o.type="button",o.className="laminilla",o.dataset.muestra=n,o.setAttribute("aria-pressed",String(s));let c=document.createElement("strong");c.textContent=r;let u=document.createElement("span");return u.className="laminilla-ve",u.textContent=a,o.append(c,u),o.addEventListener("click",()=>{l(),yl(!1)}),o},t=Object.fromEntries(bt.resultado.muestras.map(n=>[n.id,n]));Q("cajon-lista").replaceChildren(e("vaciar","Vaciar el vaso","Tira el agua y empieza otra tabla.",C.volumen_del_vaso===0,()=>il("vaciar")),e("llave",`${t.ambiente.nombre} (200 mL)`,"La de todos los días: ¿a cuánto estará?",!1,()=>il("llave")),e("tibia",`${t.tibia.nombre} (200 mL)`,"Para practicar la lectura.",!1,()=>il("tibia")),e("hielo",`${t.hielo.nombre} (200 mL)`,"Con flama: ¿sube la temperatura mientras se funde?",!1,()=>il("hielo"))),Q("cajon-cerrar").focus()}var Ru={i:0};function Ml(i=!0){if(Q("foto-tarjeta").hidden=!i,!i)return;let e=bt.resultado.muestras.filter(r=>r.temperatura_C!=null),t=e[Ru.i%e.length],n=Q("foto-lectura");$p(n.getContext("2d"),n.width,n.height,{lectura:t.temperatura_C,ojos:0},{tabla:!1}),Q("foto-pie").textContent=`${t.nombre}: ${t.temperatura_C} °C`,Q("foto-nota").textContent=(t.nota?t.nota.charAt(0).toUpperCase()+t.nota.slice(1)+". ":"")+bt.resultado.lectura.como_se_lee,Q("foto-otra").textContent=`Otra lectura (${Ru.i%e.length+1}/${e.length})`}function lw(i){return xi||C.en_la_orilla?"En la orilla de la mesa":C.sujeto==="mesa"?C.guardado?"En su estuche":"En la mesa":C.sujeto==="mano"?"En la mano, fuera del agua":i.toca==="fondo"?"Tocando el fondo":i.inmersion_mm>0?`${Math.round(i.inmersion_mm)} mm dentro del agua`:"En la pinza, fuera del agua"}function cw(i){Q("estado").textContent=`${lw(i)} · marca ${i.lectura.toFixed(1)} °C${i.calentando?` · min ${Math.floor(C.minuto)}`:""}`,Q("b-laminilla").textContent=`Vaso: ${Math.round(C.volumen_del_vaso)} mL${C.hielo>0?" con hielo":""}`,Q("t-altura-txt").textContent=i.toca==="fondo"?"Toca el fondo":i.inmersion_mm>0?`${Math.round(i.inmersion_mm)} mm dentro`:"Fuera del agua",document.querySelector(".t-altura").hidden=C.sujeto!=="pinza"||C.modo!=="normal",Q("v-ojos").textContent=Math.abs(C.ojos)<=5?"a nivel":`${Math.abs(Math.round(C.ojos))} mm ${C.ojos>0?"arriba":"abajo"}`,Q("v-inmersion").textContent=i.toca==="fondo"?"toca el fondo":`${Math.round(i.inmersion_mm)} mm`,Q("a-gas").textContent=C.llave>45?"Gas: cerrar":"Gas: abrir",Q("a-aire").textContent=C.collarin>30?"Aire: cerrar":"Aire: abrir",Q("a-acercar").disabled=C.cerillo!=="encendido_lejos",Q("a-cerillo").disabled=C.cerillo!=="guardado"||C.encendido,Q("o-anotar-txt").textContent=`Anotar (min ${Math.floor(C.minuto)})`}function uw(i){return C.sujeto==="mesa"?"El termómetro está en la mesa: vuelve al montaje y tócalo para ponerlo en la pinza.":C.sujeto==="mano"?"Lo tienes en la mano: fuera del agua la columna baja. Regrésalo a la pinza para leer.":i.inmersion_mm<14?"El bulbo no está dentro del agua: vuelve al montaje y arrastra el termómetro hacia abajo.":i.ojos_a_nivel?i.estable?"Ojos a nivel y columna quieta: lee el número de abajo y cuenta las rayas hasta la punta.":"La columna todavía se mueve: espera.":"Pon los ojos a la altura de la punta de la columna: arrastra arriba o abajo en el dibujo."}var N_=0;function hw(i){let e=Math.min(100,i-(N_||i));if(N_=i,cl&&C.modo==="normal"&&cl.revisar(i),hu("hervor",lf(),.45),Gt&&Q("respuesta").hidden&&(Gt.paso(e/1e3)&&(Gi=!0),Sf()),Wn()&&!lf()&&C.temperatura_del_agua>75&&Math.random()<e/600&&Vn.hervor(),Sn){let r=Math.min(1,(i-Sn.t0)/Sn.dur),a=U_(r);yt.position.lerpVectors(Sn.p0,Sn.p1,a);let s=new w().lerpVectors(Sn.q0,Sn.q1,a);an.target.copy(s),yt.lookAt(s),r>=1&&(Sn=null,Bp(an)),Gi=!0}else C.modo==="normal"&&an?.update()&&(Gi=!0);if((dn||xi)&&(Gi=!0),bt&&WT(e,i)&&(Gi=!0),!Gi)return;Gi=!1;let t=ba();Xt&&(J_(t),Xt.evaluar(t),En=Xt.G.activa?ZT(t):null,ew()),cw(t),VT(i),C.modo==="normal"&&fl==="columna"&&!_a&&!Sn&&mf(Tu("columna"));for(let[r,a]of Object.entries(rl)){let s=C.modo==="normal"&&En?.control===r;for(let l of a.mallas)l.visible=s}Ls?.apuntar(C.modo==="normal"&&En&&!Nn.activo?ab(En):null),document.querySelectorAll(".guiada").forEach(r=>r.classList.remove("guiada"));let n=En&&YT[C.modo==="ocular"?"ocular":"normal"][En.control];if(n&&document.querySelector(n)?.classList.add("guiada"),Q("o-pista-guia").textContent=En?En.texto:uw(t),Tn?.actual()&&(Tn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),Up.value=Tn?.actual()&&C.modo==="normal"?1:0,C.modo==="ocular"){try{hb()}catch(r){Qn(r,"pintar la lectura")}cb()}else yt.updateMatrixWorld(),jo.value.copy(DT).transformDirection(yt.matrixWorldInverse),Dt.render(rn,yt),fa.cuadro(i),ub(i),Ls?.colocar(),Tn?.colocar(),Tn?.actual()&&(Gi=!0)}var O_=!1;function db(){if(O_)return;O_=!0,Q("b-sonido").hidden=!1,Q("portada").hidden=!0,Q("escena").hidden=!1,Q("lienzo").appendChild(Dt.domElement),ul(),new ResizeObserver(()=>{ul(),cl?.limites(),C.modo==="normal"&&!_a&&!Sn&&mf(Tu(fl))}).observe(Q("lienzo")),new ResizeObserver(dt).observe(pn),an=new lu(yt,Dt.domElement),Object.assign(an,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.52,rotateSpeed:.8}),an.addEventListener("start",()=>{_a=!0}),Ls=M0({contenedor:Q("escena"),camara:yt,lienzo:Dt.domElement}),cl=y0({camara:yt,controles:an,lienzo:Dt.domElement,mallas:()=>hl,volver:()=>gr("completa"),lejos:()=>Math.max(...["completa","mechero","estuche"].map(e=>{let t=Tu(e);return t.p.distanceTo(t.t)})),marco:!0,cambio:dt,activo:()=>C.modo==="normal"&&!Sn&&!Et,libre:e=>!ol(e)&&!(C.conocer&&Tf(e))}),gr("completa",!0),iw(),ow();let i=e=>{Q("cargando").textContent="No se pudo cargar el montaje.",F_(e)};Promise.all([Promise.all(ET),TT]).then(([e,t])=>{bt=t,window.__termometro.L=bt,fr=bt.datos.partes.map(r=>({key:r.id_ficha||r.nodo,nodo:r.nodo,f:[r.nombre,r.para_que,r.como,r.error],punto:r.punto})),k_={llave:bt.resultado.muestras.find(r=>r.id==="ambiente").temperatura_C,tibia:bt.resultado.muestras.find(r=>r.id==="tibia").temperatura_C,hielo:0};let n=new ru().setMeshoptDecoder(E0);return Promise.all(e.map(r=>new Promise((a,s)=>n.parse(r,"",l=>a(l.scene),s)))).then(r=>{BT(r),$T(),Mf(null),Q("cargando").hidden=!0,gr("completa",!0),dt(),pw(),v_(rn,fa.p.texturas),fa.p.contornoMin>0&&tf(rn,fa.p.contornoMin),document.dispatchEvent(new Event("termometro-listo")),S0({clave:"termometro-bienvenida-v1",pieza:"el termómetro"})})}).catch(i),Dt.setAnimationLoop(e=>{try{hw(e)}catch(t){F_(t),Gi=!0}})}var dw=.14;function pw(){rn.traverse(i=>{if(!i.isMesh||i.material?.userData?.tipo!=="vidrio"||i.userData.cvVasoClaro||!i.material.uniforms?.uOpacidad)return;let e=i;for(;e&&!/^vaso/.test(e.name||"");)e=e.parent;if(!e)return;let t=i.material.clone();t.uniforms={...i.material.uniforms,uOpacidad:{value:dw}},t.userData={...i.material.userData},i.material=t,i.userData.cvVasoClaro=!0})}function F_(i){Qn(i,"termómetro")}Q("empezar").addEventListener("click",db);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>gr(i.dataset.vista)));Q("b-ocular").addEventListener("click",wf);Q("o-volver").addEventListener("click",Af);Q("o-nivel").addEventListener("click",()=>{C.ojosMeta=null,C.ojos=0,wn()});Q("o-anotar").addEventListener("click",()=>ji(!0,"anotar"));Q("o-esperar").addEventListener("click",wu);Q("a-cerillo").addEventListener("click",()=>{Gt?.encenderCerillo(),wn()});Q("a-acercar").addEventListener("click",()=>{Gt?.acercarCerillo(),wn()});Q("a-gas").addEventListener("click",()=>{Gt?.gas(),wn()});Q("a-aire").addEventListener("click",()=>{Gt?.aire(),wn()});Q("a-servir").addEventListener("click",()=>yf());Q("o-avisar").addEventListener("click",tb);Q("o-verfoto").addEventListener("click",()=>{Ru.i=0,Ml()});Q("foto-otra").addEventListener("click",()=>{Ru.i++,Ml()});Q("foto-cerrar").addEventListener("click",()=>Ml(!1));Q("b-laminilla").addEventListener("click",()=>yl());Q("cajon-cerrar").addEventListener("click",()=>yl(!1));Q("t-subir").addEventListener("click",()=>bl(C.alto+5,!0));Q("t-bajar").addEventListener("click",()=>bl(C.alto-5,!0));document.querySelectorAll(".b-paso button").forEach(i=>i.addEventListener("click",()=>{i.dataset.ojos?Iu(+i.dataset.ojos*5):bl(C.alto+ +i.dataset.alto*5,!0)}));document.querySelector(".b-paso[data-control=mirar]").addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="ArrowDown")&&(i.preventDefault(),Iu(i.key==="ArrowUp"?5:-5))});Q("b-responder").addEventListener("click",()=>ji(!0,"leer"));Q("o-responder").addEventListener("click",()=>ji(!0,"leer"));Q("respuesta-cerrar").addEventListener("click",()=>ji(!1));Q("respuesta-forma").addEventListener("submit",i=>{i.preventDefault(),eb(Q("respuesta-valor").value)});Q("b-guia").addEventListener("click",()=>pl(!Xt.G.activa));Q("pasos-cerrar").addEventListener("click",()=>pl(!1));Q("pasos-barra").addEventListener("click",()=>{let i=!Q("pasos").classList.contains("desplegada");Q("pasos").classList.toggle("desplegada",i),Q("pasos-barra").setAttribute("aria-expanded",String(i))});Q("pasos-min").addEventListener("click",()=>Q("pasos").classList.add("minimizada"));Q("pasos-pastilla").addEventListener("click",()=>Q("pasos").classList.remove("minimizada"));Q("b-conocer").addEventListener("click",()=>xl());Q("b-usar").addEventListener("click",()=>xl(!1));Q("b-recorrido").addEventListener("click",sb);Q("rec-ant").addEventListener("click",()=>Du(Nn.i-1));Q("rec-sig").addEventListener("click",()=>Du(Nn.i+1));Q("ficha-cerrar").addEventListener("click",()=>{Nn.activo?ob():(Q("ficha").hidden=!0,Tn.quitar())});Q("b-prueba").addEventListener("click",()=>vi?.abrir(!0));Q("prueba-cerrar").addEventListener("click",()=>vi?.abrir(!1));Q("resumen-ok").addEventListener("click",()=>vl(!1));Q("resumen-cerrar").addEventListener("click",()=>vl(!1));Q("resumen-nueva").addEventListener("click",()=>{Vi.reiniciar(),vl(!0)});Q("aviso-cerrar").addEventListener("click",_l);Q("b-sonido").addEventListener("click",()=>{let i=D0();Q("b-sonido").dataset.activo=String(i),Q("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(Q("respuesta").hidden?Q("cajon").hidden?Q("foto-tarjeta").hidden?C.modo==="ocular"&&Af():Ml(!1):yl(!1):ji(!1))});window.__termometro={sonda3d:()=>(Dt.render(rn,yt),ub(performance.now(),!0).ultima),campoDebe:()=>cb.debe(),E:C,estado:ba,abrirOcular:wf,cerrarOcular:Af,sujetar:$_,guardarEnEstuche:xf,dejarEnOrilla:Z_,servir:yf,llenar:il,mechero:KT,moverAlto:bl,moverOjos:Iu,esperarMinuto:wu,responder:eb,avisar:tb,elegir:nb,abrirGuia:pl,abrirCajon:yl,abrirFoto:Ml,abrirRespuesta:ji,modoConocer:xl,ficha:Au,abrirRecorrido:sb,irA:gr,irParte:Du,abrirResumen:vl,aviso:Nt,guia:()=>({activa:Xt?.G.activa,paso:Xt?.G.paso,de:sl.length,id:sl[Xt?.G.paso]?.id||null,control:En?.control||null}),prueba:()=>vi,reto:()=>Ft?.id,sesion:()=>JSON.parse(JSON.stringify(Vi.datos())),seleccion:()=>Tn?.actual()?.nombre||null,fichas:()=>fr.length,puntoQue(i,e){for(let t=0;t<=70;t+=4)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Dt.domElement)continue;let s=ol({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return i},pantalla(i){return yt.updateMatrixWorld(),Ut.updateMatrixWorld(!0),i==="termo"?this.puntoQue(_i(Ut.localToWorld(new w(0,.2,0))),e=>e.control==="termo"&&!e.bulbo):i==="bulbo"?this.puntoQue(_i(Ut.localToWorld(new w(0,.008,0))),e=>e.bulbo):i==="vaso"?this.puntoQue(_i(new w(.03,Ps+.03,.035)),e=>e.control==="servir"):i==="mechero"?this.puntoQue(_i(ht.mechero_canon.getWorldPosition(new w).add(new w(0,.06,0))),e=>e.control==="mechero"):i==="caja"?this.puntoQue(_i(ht.mechero_caja_cerillos.getWorldPosition(new w).add(new w(0,.008,0))),e=>e.control==="cerillo"):i==="cerillo"?this.puntoQue(_i(Gt.cabezaMundo()),e=>e.control==="cerillo"):i==="palanca"?this.puntoQue(_i(ht.mechero_llave_palanca.localToWorld(new w(.02,.004,0))),e=>e.control==="gas"):i==="collarin"?this.puntoQue(_i(ht.mechero_collarin.localToWorld(new w(0,.01,0))),e=>e.control==="aire"):i==="boca"?_i(Gt.puntoBoca().clone()):null},bajo:(i,e)=>ol({clientX:i,clientY:e}),aLaVista(){let i=En;if(!i||C.modo!=="normal")return null;let e=ab(i);if(!e)return null;let t={servir:"vaso",gas:"palanca",aire:"collarin",cerillo:e[0]?.userData.nodo==="mechero_cerillo"?"cerillo":"caja",bajar:(i.id==="sacar","termo")}[i.control]||"termo",n=this.pantalla(t);if(!n)return null;let r={vaso:"servir",palanca:"gas",collarin:"aire",cerillo:"cerillo",caja:"cerillo"}[t]||"termo",a=Dt.domElement.getBoundingClientRect(),s=ol({clientX:n.x,clientY:n.y}),l=n.x>=a.left&&n.x<=a.right&&n.y>=a.top&&n.y<=a.bottom,o=s?.control===r,c=document.elementFromPoint(n.x,n.y)===Dt.domElement,u=1/0,h=-1/0,p=1/0,f=-1/0,d=new w;yt.updateMatrixWorld();for(let b of e){let v=b.geometry;if(!v?.attributes?.position)continue;v.boundingBox||v.computeBoundingBox();let x=v.boundingBox;if(!x.isEmpty()){b.updateWorldMatrix(!0,!1);for(let y=0;y<8;y++){d.set(y&1?x.max.x:x.min.x,y&2?x.max.y:x.min.y,y&4?x.max.z:x.min.z).applyMatrix4(b.matrixWorld).project(yt);let M=a.left+(d.x+1)/2*a.width,S=a.top+(1-d.y)/2*a.height;u=Math.min(u,M),h=Math.max(h,M),p=Math.min(p,S),f=Math.max(f,S)}}}let _=Ls?.el&&!Ls.el.hidden?Ls.el.getBoundingClientRect():null,g=_&&{x:_.left+_.width/2,y:_.bottom},m=g?g.x>=u-12&&g.x<=h+12&&g.y>=p-40&&g.y<=f:null;return{id:i.id,c:i.control,dentro:l,tocable:o,libre:c,flecha:m,punta:g&&[Math.round(g.x),Math.round(g.y)],pieza:[u,p,h,f].map(Math.round),x:Math.round(n.x),y:Math.round(n.y)}},listo:()=>!!Xt,cambio:dt,sonido:ha,mq:()=>Gt,cam:()=>yt.position.toArray().map(i=>+i.toFixed(5)),irPaso(i){Xt.G.paso=i,Xt.G.marcados=i,dt()},camaraKit:()=>cl,ponerCam(i,e){yt.position.set(...i),e&&an.target.set(...e),an.update(),_a=!0,dt()},objetivo:()=>an.target.toArray(),viajando:()=>!!Sn,vista:()=>fl,asentar(){C.real=C.temperatura_del_bulbo=ml=gl(),bi=[],C.estable=!0,dt()},pintarCampo:hb,quieto:()=>C.estable&&!dn&&!xi&&!Sn&&C.ojosMeta===null,medidas:()=>({telaY:Ps,baseY:Qo,pisoVaso:Gr,liquidoTope:_f,agua:Lu(),pinza:ht.soporte_pinza.getWorldPosition(new w).toArray()})};Eu&&Eu!=="frio"&&db();
