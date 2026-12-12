import{a as Zf}from"./parte-25OKPY7N.js";import{A as Zn,B as rl,C as pm,D as xs,a as Qf,b as em,c as Wh,d as tm,e as im,f as nm,g as rm,h as am,i as ea,j as sm,k as ta,l as om,m as lm,n as cm,o as hm,p as qh,q as ia,r as At,u as na,v as um,y as dm,z as Xh}from"./parte-YXE35WBA.js";import{a as _s,c as $f}from"./parte-FGFWPUYC.js";import{a as Jf}from"./parte-23IWHAMO.js";var lr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ug=0,Ou=1,dg=2;var bo=1,pg=2,Ha=3,hr=0,Xt=1,oi=2,Or=0,vo=1,Fr=2,Fu=3,Uu=4,fg=5;var ja=100,mg=101,gg=102,bg=103,vg=104,_g=200,xg=201,yg=202,Mg=203,Sg=204,Eg=205,Tg=206,wg=207,Ag=208,Rg=209,Cg=210,Pg=211,Lg=212,Ig=213,Dg=214,zu=0,Bu=1,ku=2,Mc=3,Gu=4,Vu=5,Hu=6,ju=7,Ng=0,Og=1,Fg=2,pn=0,Wu=1,qu=2,Xu=3,Yu=4,Ku=5,Ju=6,$u=7;var _o=301,Wa=302,Sc=303,Ec=304,qa=1e3,Xa=1001,Tc=1002,Ki=1003,wc=1004;var Ur=1005;var li=1006,Ya=1007;var Ji=1008;var $i=1009,Ug=1010,zg=1011,xo=1012,Zu=1013,ur=1014,Hn=1015,fn=1016,Qu=1017,ed=1018,zr=1020,Bg=35902,kg=35899,Gg=1021,Vg=1022,jn=1023,Ka=1026,dr=1027,Hg=1028,td=1029,Br=1030,id=1031;var nd=1033,Ac=33776,Rc=33777,Cc=33778,Pc=33779,rd=35840,ad=35841,sd=35842,od=35843,ld=36196,cd=37492,hd=37496,ud=37488,dd=37489,Lc=37490,pd=37491,fd=37808,md=37809,gd=37810,bd=37811,vd=37812,_d=37813,xd=37814,yd=37815,Md=37816,Sd=37817,Ed=37818,Td=37819,wd=37820,Ad=37821,Rd=36492,Cd=36494,Pd=36495,Ld=36283,Id=36284,Ic=36285,Dd=36286;var Nd=2300,Dc=2301;var Od=0,yo=1,Ja=2;var Fd=0,jg=1,kr="",Ai="srgb",_i="srgb-linear",Ud="linear",gt="srgb";var Wg=512,qg=513,Xg=514,zd=515,Yg=516,Kg=517,Bd=518,kd=519;var Gd="300 es",Vd=2e3;function kv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jg(){let n=Ma("canvas");return n.style.display="block",n}var fm={},Sa=null;function Us(...n){let e="THREE."+n.shift();Sa?Sa("log",e,...n):console.log(e,...n)}function $g(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){let e="THREE."+(n=$g(n)).shift();if(Sa)Sa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){let e="THREE."+(n=$g(n)).shift();if(Sa)Sa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Tr(...n){let e=n.join(" ");e in fm||(fm[e]=!0,Pe(...n))}function Zg(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var Qg={[zu]:0,[ku]:6,[Gu]:4,[Mc]:5,[Bu]:1,[Hu]:2,[ju]:7,[Vu]:3},Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mm=1234567,xa=Math.PI/180,wr=180/Math.PI;function Zi(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ri[255&n]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[255&e]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[63&t|128]+ri[t>>8&255]+"-"+ri[t>>16&255]+ri[t>>24&255]+ri[255&i]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Hd(n,e){return(n%e+e)%e}function Vv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Hv(n,e,t){return n!==e?(t-n)/(e-n):0}function Ns(n,e,t){return(1-t)*n+t*e}function jv(n,e,t,i){return Ns(n,e,1-Math.exp(-t*i))}function Wv(n,e=1){return e-Math.abs(Hd(n,2*e)-e)}function qv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)}function Xv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)}function Yv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Kv(n,e){return n+Math.random()*(e-n)}function Jv(n){return n*(.5-Math.random())}function $v(n){n!==void 0&&(mm=n);let e=mm+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Zv(n){return n*xa}function Qv(n){return n*wr}function e_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function t_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function i_(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),f=s((e-i)/2),p=a((i-e)/2),d=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*d,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*d,o*c);break;case"ZYZ":n.set(l*d,l*p,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Nc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(n,e){if(e.constructor===Float32Array)return n;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qd(n,e){if(e.constructor===Float32Array)return n;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var mi={DEG2RAD:xa,RAD2DEG:wr,generateUUID:Zi,clamp:je,euclideanModulo:Hd,mapLinear:Vv,inverseLerp:Hv,lerp:Ns,damp:jv,pingpong:Wv,smoothstep:qv,smootherstep:Xv,randInt:Yv,randFloat:Kv,randFloatSpread:Jv,seededRandom:$v,degToRad:Zv,radToDeg:Qv,isPowerOfTwo:e_,ceilPowerOfTwo:t_,floorPowerOfTwo:jd,setQuaternionFromProperEuler:i_,normalize:qd,denormalize:Wd},$d=class $d{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$d.prototype.isVector2=!0;var ae=$d,Dt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=a[s+0],p=a[s+1],d=a[s+2],b=a[s+3];if(u!==b||l!==f||c!==p||h!==d){let g=l*f+c*p+h*d+u*b;g<0&&(f=-f,p=-p,d=-d,b=-b,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,l=l*m+f*(o=Math.sin(o*v)/_),c=c*m+p*o,h=h*m+d*o,u=u*m+b*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],f=a[s+1],p=a[s+2],d=a[s+3];return e[t]=o*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-o*p,e[t+2]=c*d+h*p+o*f-l*u,e[t+3]=h*d-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),f=l(i/2),p=l(r/2),d=l(a/2);switch(s){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zd=class Zd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zd.prototype.isVector3=!0;var w=Zd,Yh=new w,gm=new Dt,Qd=class Qd{constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],d=i[8],b=r[0],g=r[3],m=r[6],v=r[1],_=r[4],x=r[7],M=r[2],S=r[5],R=r[8];return a[0]=s*b+o*v+l*M,a[3]=s*g+o*_+l*S,a[6]=s*m+o*x+l*R,a[1]=c*b+h*v+u*M,a[4]=c*g+h*_+u*S,a[7]=c*m+h*x+u*R,a[2]=f*b+p*v+d*M,a[5]=f*g+p*_+d*S,a[8]=f*m+p*x+d*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,f=o*l-h*a,p=c*a-s*l,d=t*u+i*f+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/d;return e[0]=u*b,e[1]=(r*c-h*i)*b,e[2]=(o*i-r*s)*b,e[3]=f*b,e[4]=(h*t-r*l)*b,e[5]=(r*a-o*t)*b,e[6]=p*b,e[7]=(i*l-c*t)*b,e[8]=(s*t-i*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qd.prototype.isMatrix3=!0;var Be=Qd,Kh=new Be,bm=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n_(){let n={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=ya(r.r),r.g=ya(r.g),r.b=ya(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_i]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:bm,fromXYZ:vm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Ai]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:bm,fromXYZ:vm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),n}var Xe=n_();function On(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function ya(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var ra,zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ra===void 0&&(ra=Ma("canvas")),ra.width=e.width,ra.height=e.height;let r=ra.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ra}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*On(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*On(t[i]/255)):t[i]=On(t[i]);return{data:t,width:e.width,height:e.height}}return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r_=0,Ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Jh(r[s].image)):a.push(Jh(r[s]))}else a=Jh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var a_=0,$h=new w,Bt=class n extends Yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Zi(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:Pe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=300,Bt.DEFAULT_ANISOTROPY=1;var ep=class ep{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,M=(m+1)/2,S=(h+f)/4,R=(u+b)/4,I=(d+g)/4;return _>x&&_>M?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=S/i,a=R/i):x>M?x<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),i=S/r,a=I/r):M<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),i=R/a,r=I/a),this.set(i,r,a,t),this}let v=Math.sqrt((g-d)*(g-d)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(u-b)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ep.prototype.isVector4=!0;var dt=ep,Bl=class extends Yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Bt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ea(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zs=class extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yc=class yc{constructor(e,t,i,r,a,s,o,l,c,h,u,f,p,d,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,f,p,d,b,g)}set(e,t,i,r,a,s,o,l,c,h,u,f,p,d,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/aa.setFromMatrixColumn(e,0).length(),a=1/aa.setFromMatrixColumn(e,1).length(),s=1/aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let f=s*h,p=s*u,d=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=d+p*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,b=c*u;t[0]=f+b*o,t[4]=d*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-d,t[6]=b+f*o,t[10]=s*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,b=c*u;t[0]=f-b*o,t[4]=-s*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=s*h,t[9]=b-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let f=s*h,p=s*u,d=o*h,b=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,p=s*c,d=o*l,b=o*c;t[0]=l*h,t[4]=b-f*u,t[8]=d*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-b*u}else if(e.order==="XZY"){let f=s*l,p=s*c,d=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=s*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s_,e,o_)}lookAt(e,t,i){let r=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Qn.crossVectors(i,Mi),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Qn.crossVectors(i,Mi)),Qn.normalize(),al.crossVectors(Mi,Qn),r[0]=Qn.x,r[4]=al.x,r[8]=Mi.x,r[1]=Qn.y,r[5]=al.y,r[9]=Mi.y,r[2]=Qn.z,r[6]=al.z,r[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],d=i[2],b=i[6],g=i[10],m=i[14],v=i[3],_=i[7],x=i[11],M=i[15],S=r[0],R=r[4],I=r[8],D=r[12],C=r[1],q=r[5],F=r[9],z=r[13],H=r[2],J=r[6],Y=r[10],O=r[14],j=r[3],oe=r[7],he=r[11],me=r[15];return a[0]=s*S+o*C+l*H+c*j,a[4]=s*R+o*q+l*J+c*oe,a[8]=s*I+o*F+l*Y+c*he,a[12]=s*D+o*z+l*O+c*me,a[1]=h*S+u*C+f*H+p*j,a[5]=h*R+u*q+f*J+p*oe,a[9]=h*I+u*F+f*Y+p*he,a[13]=h*D+u*z+f*O+p*me,a[2]=d*S+b*C+g*H+m*j,a[6]=d*R+b*q+g*J+m*oe,a[10]=d*I+b*F+g*Y+m*he,a[14]=d*D+b*z+g*O+m*me,a[3]=v*S+_*C+x*H+M*j,a[7]=v*R+_*q+x*J+M*oe,a[11]=v*I+_*F+x*Y+M*he,a[15]=v*D+_*z+x*O+M*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],b=e[7],g=e[11],m=e[15],v=l*p-c*f,_=o*p-c*u,x=o*f-l*u,M=s*p-c*h,S=s*f-l*h,R=s*u-o*h;return t*(b*v-g*_+m*x)-i*(d*v-g*M+m*S)+r*(d*_-b*M+m*R)-a*(d*x-b*S+g*R)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-i*(a*h-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],b=e[13],g=e[14],m=e[15],v=t*o-i*s,_=t*l-r*s,x=t*c-a*s,M=i*l-r*o,S=i*c-a*o,R=r*c-a*l,I=h*b-u*d,D=h*g-f*d,C=h*m-p*d,q=u*g-f*b,F=u*m-p*b,z=f*m-p*g,H=v*z-_*F+x*q+M*C-S*D+R*I;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/H;return e[0]=(o*z-l*F+c*q)*J,e[1]=(r*F-i*z-a*q)*J,e[2]=(b*R-g*S+m*M)*J,e[3]=(f*S-u*R-p*M)*J,e[4]=(l*C-s*z-c*D)*J,e[5]=(t*z-r*C+a*D)*J,e[6]=(g*x-d*R-m*_)*J,e[7]=(h*R-f*x+p*_)*J,e[8]=(s*F-o*C+c*I)*J,e[9]=(i*C-t*F-a*I)*J,e[10]=(d*S-b*x+m*v)*J,e[11]=(u*x-h*S-p*v)*J,e[12]=(o*D-s*q-l*I)*J,e[13]=(t*q-i*D+r*I)*J,e[14]=(b*_-d*M-g*v)*J,e[15]=(h*M-u*_+f*v)*J,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,f=a*c,p=a*h,d=a*u,b=s*h,g=s*u,m=o*u,v=l*c,_=l*h,x=l*u,M=i.x,S=i.y,R=i.z;return r[0]=(1-(b+m))*M,r[1]=(p+x)*M,r[2]=(d-_)*M,r[3]=0,r[4]=(p-x)*S,r[5]=(1-(f+m))*S,r[6]=(g+v)*S,r[7]=0,r[8]=(d+_)*R,r[9]=(g-v)*R,r[10]=(1-(f+b))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=aa.set(r[0],r[1],r[2]).length(),o=aa.set(r[4],r[5],r[6]).length(),l=aa.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ji.copy(this);let c=1/s,h=1/o,u=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,t.setFromRotationMatrix(ji),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=2e3,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r),d,b;if(l)d=a/(s-a),b=s*a/(s-a);else if(o===2e3)d=-(s+a)/(s-a),b=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-s/(s-a),b=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r),d,b;if(l)d=1/(s-a),b=s/(s-a);else if(o===2e3)d=-2/(s-a),b=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(s-a),b=-a/(s-a)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};yc.prototype.isMatrix4=!0;var Ie=yc,aa=new w,ji=new Ie,s_=new w(0,0,0),o_=new w(1,1,1),Qn=new w,al=new w,Mi=new w,_m=new Ie,xm=new Dt,Fn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _m.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_m,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xm.setFromEuler(this),this.setFromQuaternion(xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},l_=0,ym=new w,sa=new Dt,An=new Ie,sl=new w,ys=new w,c_=new w,h_=new Dt,Mm=new w(1,0,0),Sm=new w(0,1,0),Em=new w(0,0,1),Tm={type:"added"},u_={type:"removed"},oa={type:"childadded",child:null},Zh={type:"childremoved",child:null},Mt=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new w,t=new Fn,i=new Dt,r=new w(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Be}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(Mm,e)}rotateY(e){return this.rotateOnAxis(Sm,e)}rotateZ(e){return this.rotateOnAxis(Em,e)}translateOnAxis(e,t){return ym.copy(e).applyQuaternion(this.quaternion),this.position.add(ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mm,e)}translateY(e){return this.translateOnAxis(Sm,e)}translateZ(e){return this.translateOnAxis(Em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sl.copy(e):sl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(ys,sl,this.up):An.lookAt(sl,ys,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),sa.setFromRotationMatrix(An),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tm),oa.child=e,this.dispatchEvent(oa),oa.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u_),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tm),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,c_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,h_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),f=s(e.skeletons),p=s(e.animations),d=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mt.DEFAULT_UP=new w(0,1,0),Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},d_={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},ol={h:0,s:0,l:0};function Qh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Xe.workingColorSpace){if(e=Hd(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Qh(s,a,e+1/3),this.g=Qh(s,a,e),this.b=Qh(s,a,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function i(a){a!==void 0&&parseFloat(a)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=e0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Xe.workingToColorSpace(ai.copy(this),e),65536*Math.round(je(255*ai.r,0,255))+256*Math.round(je(255*ai.g,0,255))+Math.round(je(255*ai.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(ai.copy(this),t);let i=ai.r,r=ai.g,a=ai.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e="srgb"){Xe.workingToColorSpace(ai.copy(this),e);let t=ai.r,i=ai.g,r=ai.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(er),this.setHSL(er.h+e,er.s+t,er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(er),e.getHSL(ol);let i=Ns(er.h,ol.h,t),r=Ns(er.s,ol.s,t),a=Ns(er.l,ol.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Re;Re.NAMES=e0;var Bs=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=new w,Rn=new w,eu=new w,Cn=new w,la=new w,ca=new w,wm=new w,tu=new w,iu=new w,nu=new w,ru=new dt,au=new dt,su=new dt,an=class n{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Wi.subVectors(e,t),r.cross(Wi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Wi.subVectors(r,t),Rn.subVectors(i,t),eu.subVectors(e,t);let s=Wi.dot(Wi),o=Wi.dot(Rn),l=Wi.dot(eu),c=Rn.dot(Rn),h=Rn.dot(eu),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(s*h-o*l)*f;return a.set(1-p-d,d,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Cn)!==null&&Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Cn.x),l.addScaledVector(s,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return ru.setScalar(0),au.setScalar(0),su.setScalar(0),ru.fromBufferAttribute(e,t),au.fromBufferAttribute(e,i),su.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ru,a.x),s.addScaledVector(au,a.y),s.addScaledVector(su,a.z),s}static isFrontFacing(e,t,i,r){return Wi.subVectors(i,t),Rn.subVectors(e,t),Wi.cross(Rn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),.5*Wi.cross(Rn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;la.subVectors(r,i),ca.subVectors(a,i),tu.subVectors(e,i);let l=la.dot(tu),c=ca.dot(tu);if(l<=0&&c<=0)return t.copy(i);iu.subVectors(e,r);let h=la.dot(iu),u=ca.dot(iu);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(i).addScaledVector(la,s);nu.subVectors(e,a);let p=la.dot(nu),d=ca.dot(nu);if(d>=0&&p<=d)return t.copy(a);let b=p*c-l*d;if(b<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(ca,o);let g=h*d-p*u;if(g<=0&&u-h>=0&&p-d>=0)return wm.subVectors(a,r),o=(u-h)/(u-h+(p-d)),t.copy(r).addScaledVector(wm,o);let m=1/(g+b+f);return s=b*m,o=f*m,t.copy(i).addScaledVector(la,s).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,qi):qi.fromBufferAttribute(a,s),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),cl.subVectors(this.max,Ms),ha.subVectors(e.a,Ms),ua.subVectors(e.b,Ms),da.subVectors(e.c,Ms),tr.subVectors(ua,ha),ir.subVectors(da,ua),yr.subVectors(ha,da);let t=[0,-tr.z,tr.y,0,-ir.z,ir.y,0,-yr.z,yr.y,tr.z,0,-tr.x,ir.z,0,-ir.x,yr.z,0,-yr.x,-tr.y,tr.x,0,-ir.y,ir.x,0,-yr.y,yr.x,0];return!!ou(t,ha,ua,da,cl)&&(t=[1,0,0,0,1,0,0,0,1],!!ou(t,ha,ua,da,cl)&&(hl.crossVectors(tr,ir),t=[hl.x,hl.y,hl.z],ou(t,ha,ua,da,cl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(qi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new w,new w,new w,new w,new w,new w,new w,new w],qi=new w,ll=new vt,ha=new w,ua=new w,da=new w,tr=new w,ir=new w,yr=new w,Ms=new w,cl=new w,hl=new w,Mr=new w;function ou(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Mr.fromArray(n,a);let o=r.x*Math.abs(Mr.x)+r.y*Math.abs(Mr.y)+r.z*Math.abs(Mr.z),l=e.dot(Mr),c=t.dot(Mr),h=i.dot(Mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pw=p_();function p_(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Ut=new w,ul=new ae,f_=0,pt=class extends Yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qd(e,this.array)}};var ks=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gs=class extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ue=class extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},m_=new vt,Ss=new w,lu=new w,Zt=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):m_.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ss,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(lu)),this.expandByPoint(Ss.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g_=0,Ni=new Ie,cu=new Mt,pa=new w,Si=new vt,Es=new vt,qt=new w,rt=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kv(e)?Gs:ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Be().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Si.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Si.min,Es.min),Si.expandByPoint(qt),qt.addVectors(Si.max,Es.max),Si.expandByPoint(qt)):(Si.expandByPoint(Es.min),Si.expandByPoint(Es.max))}Si.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)qt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(qt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(pa.fromBufferAttribute(e,c),qt.add(pa)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===i.count||(s=new pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new w,l[D]=new w;let h=new w,u=new w,f=new w,p=new ae,d=new ae,b=new ae,g=new w,m=new w;function v(D,C,q){c[D]=c[C]=c[q]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,q),p.fromBufferAttribute(a,D),d.fromBufferAttribute(a,C),b.fromBufferAttribute(a,q),u.sub(h),f.sub(h),d.sub(p),b.sub(p);let F=1/(d.x*b.y-b.x*d.y);isFinite(F)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(f,-d.y).multiplyScalar(F),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-b.x).multiplyScalar(F),o[D].add(g),o[C].add(g),o[q].add(g),l[D].add(m),l[C].add(m),l[q].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,C=_.length;D<C;++D){let q=_[D],F=q.start;for(let z=F,H=F+q.count;z<H;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new w,M=new w,S=new w,R=new w;function I(D){S.fromBufferAttribute(r,D),R.copy(S);let C=o[D];x.copy(C),x.sub(S.multiplyScalar(S.dot(C))).normalize(),M.crossVectors(R,C);let q=M.dot(l[D])<0?-1:1;s.setXYZW(D,x.x,x.y,x.z,q)}for(let D=0,C=i.count;D<C;++D)c[D]&&I(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new w,a=new w,s=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,g),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let b=0,g=l.length;b<g;b++){p=o.isInterleavedBufferAttribute?l[b]*o.data.stride+o.offset:l[b]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new pt(f,h,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let f=e(c[h],i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Am(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Am(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Am(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var di=new w,ar=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Nc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Us("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Us("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qd(e,this.data.array)}},hu=new w,b_=new w,v_=new Be,Ei=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=hu.subVectors(i,t).cross(b_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(hu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||v_.getNormalMatrix(e),r=this.coplanarPoint(hu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fa,__=0,pi=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:Pe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Aa=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts=new w,ma=new w,ga=new w,ba=new ae,ws=new ae,t0=new Ie,dl=new w,As=new w,pl=new w,Rm=new ae,uu=new ae,Cm=new ae,Vs=class extends Mt{constructor(e=new Aa){if(super(),this.isSprite=!0,this.type="Sprite",fa===void 0){fa=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ar(t,5);fa.setIndex([0,1,2,0,2,3]),fa.setAttribute("position",new ar(i,3,0,!1)),fa.setAttribute("uv",new ar(i,2,3,!1))}this.geometry=fa,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ma.setFromMatrixScale(this.matrixWorld),t0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ga.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;fl(dl.set(-.5,-.5,0),ga,s,ma,r,a),fl(As.set(.5,-.5,0),ga,s,ma,r,a),fl(pl.set(.5,.5,0),ga,s,ma,r,a),Rm.set(0,0),uu.set(1,0),Cm.set(1,1);let o=e.ray.intersectTriangle(dl,As,pl,!1,Ts);if(o===null&&(fl(As.set(-.5,.5,0),ga,s,ma,r,a),uu.set(0,1),o=e.ray.intersectTriangle(dl,pl,As,!1,Ts),o===null))return;let l=e.ray.origin.distanceTo(Ts);l<e.near||l>e.far||t.push({distance:l,point:Ts.clone(),uv:an.getInterpolation(Ts,dl,As,pl,Rm,uu,Cm,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fl(n,e,t,i,r,a){ba.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ws.x=a*ba.x-r*ba.y,ws.y=r*ba.x+a*ba.y):ws.copy(ba),n.copy(e),n.x+=ws.x,n.y+=ws.y,n.applyMatrix4(t0)}var Lw=new w,Iw=new w;var Ln=new w,du=new w,ml=new w,gl=new w,ln=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){du.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),gl.copy(this.origin).sub(du);let a=.5*e.distanceTo(t),s=-this.direction.dot(ml),o=gl.dot(this.direction),l=-gl.dot(ml),c=gl.lengthSq(),h=Math.abs(1-s*s),u,f,p,d;if(h>0)if(u=s*l-o,f=s*o-l,d=a*h,u>=0)if(f>=-d)if(f<=d){let b=1/h;u*=b,f*=b,p=u*(u+s*f+2*o)+f*(s*u+f+2*l)+c}else f=a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-s*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(u=Math.max(0,-(s*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c);else f=s>0?-a:a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(du).addScaledVector(ml,f),p}intersectSphere(e,t){if(e.radius<0)return null;Ln.subVectors(e.center,this.origin);let i=Ln.dot(this.direction),r=Ln.dot(Ln)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-s.x,f=e.y-s.y,p=e.z-s.z,d=t.x-s.x,b=t.y-s.y,g=t.z-s.z,m=i.x-s.x,v=i.y-s.y,_=i.z-s.z,x=Math.abs(l),M=Math.abs(c),S=Math.abs(h),R,I,D,C,q,F,z,H,J,Y,O,j;if(x>=M&&x>=S?(D=l,F=u,J=d,j=m,l>=0?(R=c,I=h,C=f,q=p,z=b,H=g,Y=v,O=_):(R=h,I=c,C=p,q=f,z=g,H=b,Y=_,O=v)):M>=S?(D=c,F=f,J=b,j=v,c>=0?(R=h,I=l,C=p,q=u,z=g,H=d,Y=_,O=m):(R=l,I=h,C=u,q=p,z=d,H=g,Y=m,O=_)):(D=h,F=p,J=g,j=_,h>=0?(R=l,I=c,C=u,q=f,z=d,H=b,Y=m,O=v):(R=c,I=l,C=f,q=u,z=b,H=d,Y=v,O=m)),D===0)return null;let oe=R/D,he=I/D,me=C-oe*F,te=q-he*F,le=z-oe*J,ce=H-he*J,ue=Y-oe*j,_e=O-he*j,de=ue*ce-_e*le,Se=me*_e-te*ue,Ce=le*te-ce*me;if(r){if(de<0||Se<0||Ce<0)return null}else if((de<0||Se<0||Ce<0)&&(de>0||Se>0||Ce>0))return null;let $=de+Se+Ce;if($===0)return null;let W=1/D*(de*F+Se*J+Ce*j);return($>0?W<0:W>0)?null:this.at(W/$,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pm=new Ie,Sr=new ln,bl=new Zt,Lm=new w,vl=new w,_l=new w,xl=new w,pu=new w,yl=new w,Im=new w,Ml=new w,Nt=class extends Mt{constructor(e=new rt,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){yl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(pu.fromBufferAttribute(u,e),s?yl.addScaledVector(pu,h):yl.addScaledVector(pu.sub(t),h))}t.add(yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(a),Sr.copy(e.ray).recast(e.near),bl.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(bl,Lm)===null||Sr.origin.distanceToSquared(Lm)>(e.far-e.near)**2))return;Pm.copy(a).invert(),Sr.copy(e.ray).applyMatrix4(Pm),i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Sr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,b=f.length;d<b;d++){let g=f[d],m=s[g.materialIndex];for(let v=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));v<_;v+=3)r=Sl(this,m,e,i,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);d<b;d+=3)r=Sl(this,s,e,i,c,h,u,o.getX(d),o.getX(d+1),o.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let d=0,b=f.length;d<b;d++){let g=f[d],m=s[g.materialIndex];for(let v=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));v<_;v+=3)r=Sl(this,m,e,i,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);d<b;d+=3)r=Sl(this,s,e,i,c,h,u,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function x_(n,e,t,i,r,a,s,o){let l;if(l=e.side===1?i.intersectTriangle(s,a,r,!0,o):i.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;Ml.copy(o),Ml.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ml);return c<t.near||c>t.far?null:{distance:c,point:Ml.clone(),object:n}}function Sl(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,vl),n.getVertexPosition(l,_l),n.getVertexPosition(c,xl);let h=x_(n,e,t,i,vl,_l,xl,Im);if(h){let u=new w;an.getBarycoord(Im,vl,_l,xl,u),r&&(h.uv=an.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.uv1=an.getInterpolatedAttribute(a,o,l,c,u,new ae)),s&&(h.normal=an.getInterpolatedAttribute(s,o,l,c,u,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new w,materialIndex:0};an.getNormal(vl,_l,xl,f.normal),h.face=f,h.barycoord=u}return h}var Rs=new dt,Dm=new dt,Nm=new dt,y_=new dt,Om=new Ie,El=new w,fu=new Zt,Fm=new Ie,mu=new ln,Hs=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,El),this.boundingBox.expandByPoint(El)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,El),this.boundingSphere.expandByPoint(El)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(r),e.ray.intersectsSphere(fu)!==!1&&(Fm.copy(r).invert(),mu.copy(e.ray).applyMatrix4(Fm),this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Dm.fromBufferAttribute(r.attributes.skinIndex,e),Nm.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Rs.copy(t),t.set(0,0,0,0)):(Rs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Rs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=Nm.getComponent(a);if(s!==0){let o=Dm.getComponent(a);Om.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(y_.copy(Rs).applyMatrix4(Om),s)}}return t.isVector4&&(t.w=Rs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ra=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ca=class extends Bt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,f){super(null,s,o,l,c,h,r,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Um=new Ie,M_=new Ie,js=class n{constructor(e=[],t=[]){this.uuid=Zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ie;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:M_;Um.multiplyMatrices(o,t[a]),Um.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ca(t,e,e,1023,1015);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(Pe("Skeleton: No bone found with UUID:",a),s=new Ra),this.bones.push(s),this.boneInverses.push(new Ie().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Un=class extends pt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},va=new Ie,zm=new Ie,Tl=[],Bm=new vt,S_=new Ie,Cs=new Nt,Ps=new Zt,Ws=class extends Nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,S_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,va),Bm.copy(e.boundingBox).applyMatrix4(va),this.boundingBox.union(Bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,va),Ps.copy(e.boundingSphere).applyMatrix4(va),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),e.ray.intersectsSphere(Ps)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,va),zm.multiplyMatrices(i,va),Cs.matrixWorld=zm,Cs.raycast(e,Tl);for(let s=0,o=Tl.length;s<o;s++){let l=Tl[s];l.instanceId=a,l.object=this,t.push(l)}Tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Er=new Zt,E_=new ae(.5,.5),wl=new w,zn=class{constructor(e=new Ei,t=new Ei,i=new Ei,r=new Ei,a=new Ei,s=new Ei){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],p=a[7],d=a[8],b=a[9],g=a[10],m=a[11],v=a[12],_=a[13],x=a[14],M=a[15];if(r[0].setComponents(c-s,p-h,m-d,M-v).normalize(),r[1].setComponents(c+s,p+h,m+d,M+v).normalize(),r[2].setComponents(c+o,p+u,m+b,M+_).normalize(),r[3].setComponents(c-o,p-u,m-b,M-_).normalize(),i)r[4].setComponents(l,f,g,x).normalize(),r[5].setComponents(c-l,p-f,m-g,M-x).normalize();else if(r[4].setComponents(c-l,p-f,m-g,M-x).normalize(),t===2e3)r[5].setComponents(c+l,p+f,m+g,M+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,f,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);let t=E_.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},km=new Ie,qs=class n{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];km.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new zn),i[r].setFromProjectionMatrix(km,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new zn),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Su=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},Dw=new Ie,Nw=new Re(1,1,1),Ow=new zn,Fw=new qs,Uw=new vt,zw=new Zt,Bw=new w,kw=new w,Gw=new w,Vw=new w,Hw=new Su,jw=new Nt;var sr=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gl=new w,Vl=new w,Gm=new Ie,Ls=new ln,Al=new Zt,gu=new w,Vm=new w,Rr=class extends Mt{constructor(e=new rt,t=new sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Gl.fromBufferAttribute(t,r-1),Vl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Gl.distanceTo(Vl);e.setAttribute("lineDistance",new Ue(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Al.radius+=a,e.ray.intersectsSphere(Al)===!1)return;Gm.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Gm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let d=f,b=p-1;d<b;d+=c){let g=h.getX(d),m=h.getX(d+1),v=Rl(this,e,Ls,l,g,m,d);v&&t.push(v)}if(this.isLineLoop){let d=h.getX(p-1),b=h.getX(f),g=Rl(this,e,Ls,l,d,b,p-1);g&&t.push(g)}}else{let f=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let d=f,b=p-1;d<b;d+=c){let g=Rl(this,e,Ls,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=Rl(this,e,Ls,l,p-1,f,p-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Rl(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(Gl.fromBufferAttribute(o,r),Vl.fromBufferAttribute(o,a),t.distanceSqToSegment(Gl,Vl,gu,Vm)>i)return;gu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(gu);return l<e.near||l>e.far?void 0:{distance:l,point:Vm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Hm=new w,jm=new w,Cr=class extends Rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Hm.fromBufferAttribute(t,r),jm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Hm.distanceTo(jm);e.setAttribute("lineDistance",new Ue(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xs=class extends Rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pa=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wm=new Ie,Eu=new ln,Cl=new Zt,Pl=new w,Ys=class extends Mt{constructor(e=new rt,t=new Pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=a,e.ray.intersectsSphere(Cl)===!1)return;Wm.copy(r).invert(),Eu.copy(e.ray).applyMatrix4(Wm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);u<f;u++){let p=c.getX(u);Pl.fromBufferAttribute(h,p),qm(Pl,p,l,r,e,t,this)}else for(let u=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);u<f;u++)Pl.fromBufferAttribute(h,u),qm(Pl,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function qm(n,e,t,i,r,a,s){let o=Eu.distanceSqToPoint(n);if(o<t){let l=new w;Eu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Ks=class extends Bt{constructor(e=[],t=301,i,r,a,s,o,l,c,h){super(e,t,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Js=class extends Bt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends Bt{constructor(e,t,i=1014,r,a,s,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$s=class extends Bn{constructor(e,t=1014,i=301,r,a,s=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,a,s,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zs=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pr=class n extends rt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=0,p=0;function d(b,g,m,v,_,x,M,S,R,I,D){let C=x/R,q=M/I,F=x/2,z=M/2,H=S/2,J=R+1,Y=I+1,O=0,j=0,oe=new w;for(let he=0;he<Y;he++){let me=he*q-z;for(let te=0;te<J;te++){let le=te*C-F;oe[b]=le*v,oe[g]=me*_,oe[m]=H,c.push(oe.x,oe.y,oe.z),oe[b]=0,oe[g]=0,oe[m]=S>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(te/R),u.push(1-he/I),O+=1}}for(let he=0;he<I;he++)for(let me=0;me<R;me++){let te=f+me+J*he,le=f+me+J*(he+1),ce=f+(me+1)+J*(he+1),ue=f+(me+1)+J*he;l.push(te,le,ue),l.push(le,ce,ue),j+=6}o.addGroup(p,j,D),p+=j,f+=O}d("z","y","x",-1,-1,i,t,e,s,a,0),d("z","y","x",1,-1,i,t,-e,s,a,1),d("x","z","y",1,1,e,i,t,r,s,2),d("x","z","y",1,-1,e,i,-t,r,s,3),d("x","y","z",1,-1,e,t,i,r,a,4),d("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Hl=class n extends rt{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=2*i+a,b=r+1,g=new w,m=new w;for(let v=0;v<=d;v++){let _=0,x=0,M=0,S=0;if(v<=i){let D=v/i,C=D*Math.PI/2;x=-h-e*Math.cos(C),M=e*Math.sin(C),S=-e*Math.cos(C),_=D*u}else if(v<=i+a){let D=(v-i)/a;x=D*t-h,M=e,S=0,_=u+D*f}else{let D=(v-i-a)/i,C=D*Math.PI/2;x=h+e*Math.sin(C),M=e*Math.cos(C),S=e*Math.sin(C),_=u+f+D*u}let R=Math.max(0,Math.min(1,_/p)),I=0;v===0?I=.5/r:v===d&&(I=-.5/r);for(let D=0;D<=r;D++){let C=D/r,q=C*Math.PI*2,F=Math.sin(q),z=Math.cos(q);m.x=-M*z,m.y=x,m.z=M*F,o.push(m.x,m.y,m.z),g.set(-M*z,S,M*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+I,R)}if(v>0){let D=(v-1)*b;for(let C=0;C<r;C++){let q=D+C,F=D+C+1,z=v*b+C,H=v*b+C+1;s.push(q,F,z),s.push(F,H,z)}}}this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},jl=class n extends rt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new w,h=new ae;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lr=class n extends rt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],d=0,b=[],g=i/2,m=0;function v(_){let x=d,M=new ae,S=new w,R=0,I=_===!0?e:t,D=_===!0?1:-1;for(let q=1;q<=r;q++)u.push(0,g*D,0),f.push(0,D,0),p.push(.5,.5),d++;let C=d;for(let q=0;q<=r;q++){let F=q/r*l+o,z=Math.cos(F),H=Math.sin(F);S.x=I*H,S.y=g*D,S.z=I*z,u.push(S.x,S.y,S.z),f.push(0,D,0),M.x=.5*z+.5,M.y=.5*H*D+.5,p.push(M.x,M.y),d++}for(let q=0;q<r;q++){let F=x+q,z=C+q;_===!0?h.push(z,z+1,F):h.push(z+1,z,F),R+=3}c.addGroup(m,R,_===!0?1:2),m+=R}(function(){let _=new w,x=new w,M=0,S=(t-e)/i;for(let R=0;R<=a;R++){let I=[],D=R/a,C=D*(t-e)+e;for(let q=0;q<=r;q++){let F=q/r,z=F*l+o,H=Math.sin(z),J=Math.cos(z);x.x=C*H,x.y=-D*i+g,x.z=C*J,u.push(x.x,x.y,x.z),_.set(H,S,J).normalize(),f.push(_.x,_.y,_.z),p.push(F,1-D),I.push(d++)}b.push(I)}for(let R=0;R<r;R++)for(let I=0;I<a;I++){let D=b[I][R],C=b[I+1][R],q=b[I+1][R+1],F=b[I][R+1];(e>0||I!==0)&&(h.push(D,C,F),M+=3),(t>0||I!==a-1)&&(h.push(C,q,F),M+=3)}c.addGroup(m,M,0),m+=M})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wl=class n extends Lr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},or=class n extends rt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(p,d,b,g){let m=g+1,v=[];for(let _=0;_<=m;_++){v[_]=[];let x=p.clone().lerp(b,_/m),M=d.clone().lerp(b,_/m),S=m-_;for(let R=0;R<=S;R++)v[_][R]=R===0&&_===m?x:x.clone().lerp(M,R/S)}for(let _=0;_<m;_++)for(let x=0;x<2*(m-_)-1;x++){let M=Math.floor(x/2);x%2==0?(l(v[_][M+1]),l(v[_+1][M]),l(v[_][M])):(l(v[_][M+1]),l(v[_+1][M+1]),l(v[_+1][M]))}}function l(p){a.push(p.x,p.y,p.z)}function c(p,d){let b=3*p;d.x=e[b+0],d.y=e[b+1],d.z=e[b+2]}function h(p,d,b,g){g<0&&p.x===1&&(s[d]=p.x-1),b.x===0&&b.z===0&&(s[d]=g/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new w,b=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],b),c(t[m+2],g),o(d,b,g,p)})(r),(function(p){let d=new w;for(let b=0;b<a.length;b+=3)d.x=a[b+0],d.y=a[b+1],d.z=a[b+2],d.normalize().multiplyScalar(p),a[b+0]=d.x,a[b+1]=d.y,a[b+2]=d.z})(i),(function(){let p=new w;for(let d=0;d<a.length;d+=3){p.x=a[d+0],p.y=a[d+1],p.z=a[d+2];let b=u(p)/2/Math.PI+.5,g=f(p)/Math.PI+.5;s.push(b,1-g)}(function(){let d=new w,b=new w,g=new w,m=new w,v=new ae,_=new ae,x=new ae;for(let M=0,S=0;M<a.length;M+=9,S+=6){d.set(a[M+0],a[M+1],a[M+2]),b.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),v.set(s[S+0],s[S+1]),_.set(s[S+2],s[S+3]),x.set(s[S+4],s[S+5]),m.copy(d).add(b).add(g).divideScalar(3);let R=u(m);h(v,S+0,d,R),h(_,S+2,b,R),h(x,S+4,g,R)}})(),(function(){for(let d=0;d<s.length;d+=6){let b=s[d+0],g=s[d+2],m=s[d+4],v=Math.max(b,g,m),_=Math.min(b,g,m);v>.9&&_<.1&&(b<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),m<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(a.slice(),3)),this.setAttribute("uv",new Ue(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},ql=class n extends or{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ll=new w,Il=new w,bu=new w,Dl=new an,La=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(xa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:b,b:g,c:m}=Dl;if(b.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Dl.getNormal(bu),u[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let _=(v+1)%3,x=u[v],M=u[_],S=Dl[h[v]],R=Dl[h[_]],I=`${x}_${M}`,D=`${M}_${x}`,C=f.get(D);C?(bu.dot(C.normal)<=a&&(p.push(S.x,S.y,S.z),p.push(R.x,R.y,R.z)),f.set(D,null)):f.has(I)||f.set(I,{index0:c[v],index1:c[_],normal:bu.clone()})}}for(let d of f.values())if(d){let{index0:b,index1:g}=d;Ll.fromBufferAttribute(o,b),Il.fromBufferAttribute(o,g),p.push(Ll.x,Ll.y,Ll.z),p.push(Il.x,Il.y,Il.z)}this.setAttribute("position",new Ue(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ae:new w);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new w,r=[],a=[],s=[],o=new w,l=new Ie;for(let p=0;p<=e;p++){let d=p/e;r[p]=this.getTangentAt(d,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(je(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,d))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(je(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let d=1;d<=e;d++)a[d].applyMatrix4(l.makeRotationAxis(r[d],p*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ia=class extends wi{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Ia{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Xd(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let f=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;f*=h,p*=h,r(s,o,f,p)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Xm=new w,Ym=new w,vu=new Xd,_u=new Xd,xu=new Xd,Yl=class extends wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new w){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Ym.subVectors(r[0],r[1]).add(r[0]),o=Ym);let u=r[c%a],f=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Xm.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Xm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(u),p),b=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(l),p);b<1e-4&&(b=1),d<1e-4&&(d=b),g<1e-4&&(g=b),vu.initNonuniformCatmullRom(o.x,u.x,f.x,l.x,d,b,g),_u.initNonuniformCatmullRom(o.y,u.y,f.y,l.y,d,b,g),xu.initNonuniformCatmullRom(o.z,u.z,f.z,l.z,d,b,g)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(o.x,u.x,f.x,l.x,this.tension),_u.initCatmullRom(o.y,u.y,f.y,l.y,this.tension),xu.initCatmullRom(o.z,u.z,f.z,l.z,this.tension));return i.set(vu.calc(h),_u.calc(h),xu.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Km(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function T_(n,e){let t=1-n;return t*t*e}function w_(n,e){return 2*(1-n)*n*e}function A_(n,e){return n*n*e}function Os(n,e,t,i){return T_(n,e)+w_(n,t)+A_(n,i)}function R_(n,e){let t=1-n;return t*t*t*e}function C_(n,e){let t=1-n;return 3*t*t*n*e}function P_(n,e){return 3*(1-n)*n*n*e}function L_(n,e){return n*n*n*e}function Fs(n,e,t,i,r){return R_(n,e)+C_(n,t)+P_(n,i)+L_(n,r)}var Qs=class extends wi{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Fs(e,r.x,a.x,s.x,o.x),Fs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends wi{constructor(e=new w,t=new w,i=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new w){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Fs(e,r.x,a.x,s.x,o.x),Fs(e,r.y,a.y,s.y,o.y),Fs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends wi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends wi{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends wi{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Os(e,r.x,a.x,s.x),Os(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends wi{constructor(e=new w,t=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new w){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Os(e,r.x,a.x,s.x),Os(e,r.y,a.y,s.y),Os(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Km(o,l.x,c.x,h.x,u.x),Km(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:Yl,CubicBezierCurve:Qs,CubicBezierCurve3:Kl,EllipseCurve:Ia,LineCurve:eo,LineCurve3:Jl,QuadraticBezierCurve:to,QuadraticBezierCurve3:io,SplineCurve:no}),Zl=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new $l[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ro=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new eo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new to(this.currentPoint.clone(),new ae(e,t),new ae(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Qs(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new no(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Ia(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ao=class extends ro{constructor(e){super(e),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ro().fromJSON(r))}return this}};function I_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=i0(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(i&&(a=U_(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<r;f+=t){let p=n[f],d=n[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return so(a,s,t,o,l,c,0),s}function i0(n,e,t,i,r){let a;if(r===Y_(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Jm(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Jm(s/i|0,n[s],n[s+1],a);return a&&Da(a,a.next)&&(lo(a),a=a.next),a}function Ir(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Da(i,i.next)&&Rt(i.prev,i,i.next)!==0)i=i.next;else{if(lo(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function so(n,e,t,i,r,a,s){if(!n)return;!s&&a&&V_(n,i,r,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?N_(n,i,r,a):D_(n))e.push(l.i,n.i,c.i),lo(n),n=c.next,o=c.next;else if((n=c)===o){s?s===1?so(n=O_(Ir(n),e),e,t,i,r,a,2):s===2&&F_(n,e,t,i,r,a):so(Ir(n),e,t,i,r,a,1);break}}}function D_(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(r,a,s),u=Math.min(o,l,c),f=Math.max(r,a,s),p=Math.max(o,l,c),d=i.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Is(r,o,a,l,s,c,d.x,d.y)&&Rt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function N_(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Rt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,f=s.y,p=Math.min(o,l,c),d=Math.min(h,u,f),b=Math.max(o,l,c),g=Math.max(h,u,f),m=Tu(p,d,e,t,i),v=Tu(b,g,e,t,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=m&&x&&x.z<=v;){if(_.x>=p&&_.x<=b&&_.y>=d&&_.y<=g&&_!==r&&_!==s&&Is(o,h,l,u,c,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=b&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Is(o,h,l,u,c,f,x.x,x.y)&&Rt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=b&&_.y>=d&&_.y<=g&&_!==r&&_!==s&&Is(o,h,l,u,c,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=b&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Is(o,h,l,u,c,f,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function O_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Da(i,r)&&r0(i,t,t.next,r)&&oo(i,r)&&oo(r,i)&&(e.push(i.i,t.i,r.i),lo(t),lo(t.next),t=n=r),t=t.next}while(t!==n);return Ir(t)}function F_(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&W_(s,o)){let l=a0(s,o);return s=Ir(s,s.next),l=Ir(l,l.next),so(s,e,t,i,r,a,0),void so(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function U_(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=i0(n,e[a]*i,a<s-1?e[a+1]*i:n.length,i,!1);o===o.next&&(o.steiner=!0),r.push(j_(o))}r.sort(z_);for(let a=0;a<r.length;a++)t=B_(r[a],t);return t}function z_(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function B_(n,e){let t=k_(n,e);if(!t)return e;let i=a0(t,n);return Ir(i,i.next),Ir(t,t.next)}function k_(n,e){let t=e,i=n.x,r=n.y,a,s=-1/0;if(Da(n,t))return t;do{if(Da(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&n0(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);oo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&G_(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function G_(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function V_(n,e,t,i){let r=n;do r.z===0&&(r.z=Tu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,H_(r)}function H_(n){let e,t=1;do{let i,r=n;n=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(i=r,r=r.nextZ,o--):(i=s,s=s.nextZ,l--),a?a.nextZ=i:n=i,i.prevZ=a,a=i;r=s}a.nextZ=null,t*=2}while(e>1);return n}function Tu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function j_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function n0(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Is(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&n0(n,e,t,i,r,a,s,o)}function W_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!q_(n,e)&&(oo(n,e)&&oo(e,n)&&X_(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||Da(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Da(n,e){return n.x===e.x&&n.y===e.y}function r0(n,e,t,i){let r=Ol(Rt(n,e,t)),a=Ol(Rt(n,e,i)),s=Ol(Rt(t,i,n)),o=Ol(Rt(t,i,e));return r!==a&&s!==o||!(r!==0||!Nl(n,t,e))||!(a!==0||!Nl(n,i,e))||!(s!==0||!Nl(t,n,i))||!(o!==0||!Nl(t,e,i))}function Nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ol(n){return n>0?1:n<0?-1:0}function q_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&r0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function oo(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function X_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function a0(n,e){let t=wu(n.i,n.x,n.y),i=wu(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Jm(n,e,t,i){let r=wu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y_(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}var Au=class{static triangulate(e,t,i=2){return I_(e,t,i)}},sn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];$m(e),Zm(i,e);let s=e.length;t.forEach($m);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Zm(i,t[l]);let o=Au.triangulate(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function $m(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ql=class n extends rt{constructor(e=new ao([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:K_,_,x,M,S,R,I=!1;if(m){_=m.getSpacedPoints(h),I=!0,f=!1;let W=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(h,W),M=new w,S=new w,R=new w}f||(g=0,p=0,d=0,b=0);let D=o.extractPoints(c),C=D.shape,q=D.holes;if(!sn.isClockWise(C)){C=C.reverse();for(let W=0,Z=q.length;W<Z;W++){let P=q[W];sn.isClockWise(P)&&(q[W]=P.reverse())}}function F(W){let Z=10000000000000001e-36,P=W[0];for(let K=1;K<=W.length;K++){let T=K%W.length,E=W[T],L=E.x-P.x,k=E.y-P.y,U=L*L+k*k,X=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(P.x),Math.abs(P.y));U<=Z*X*X?(W.splice(T,1),K--):P=E}}F(C),q.forEach(F);let z=q.length,H=C;for(let W=0;W<z;W++){let Z=q[W];C=C.concat(Z)}function J(W,Z,P){return Z||ze("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Z,P)}let Y=C.length;function O(W,Z,P){let K,T,E,L=W.x-Z.x,k=W.y-Z.y,U=P.x-W.x,X=P.y-W.y,Q=L*L+k*k,N=L*X-k*U;if(Math.abs(N)>Number.EPSILON){let ne=Math.sqrt(Q),pe=Math.sqrt(U*U+X*X),fe=Z.x-k/ne,se=Z.y+L/ne,Oe=((P.x-X/pe-fe)*X-(P.y+U/pe-se)*U)/(L*X-k*U);K=fe+L*Oe-W.x,T=se+k*Oe-W.y;let ge=K*K+T*T;if(ge<=2)return new ae(K,T);E=Math.sqrt(ge/2)}else{let ne=!1;L>Number.EPSILON?U>Number.EPSILON&&(ne=!0):L<-Number.EPSILON?U<-Number.EPSILON&&(ne=!0):Math.sign(k)===Math.sign(X)&&(ne=!0),ne?(K=-k,T=L,E=Math.sqrt(Q)):(K=L,T=k,E=Math.sqrt(Q/2))}return new ae(K/E,T/E)}let j=[];for(let W=0,Z=H.length,P=Z-1,K=W+1;W<Z;W++,P++,K++)P===Z&&(P=0),K===Z&&(K=0),j[W]=O(H[W],H[P],H[K]);let oe=[],he,me,te=j.concat();for(let W=0,Z=z;W<Z;W++){let P=q[W];he=[];for(let K=0,T=P.length,E=T-1,L=K+1;K<T;K++,E++,L++)E===T&&(E=0),L===T&&(L=0),he[K]=O(P[K],P[E],P[L]);oe.push(he),te=te.concat(he)}if(g===0)me=sn.triangulateShape(H,q);else{let W=[],Z=[];for(let P=0;P<g;P++){let K=P/g,T=p*Math.cos(K*Math.PI/2),E=d*Math.sin(K*Math.PI/2)+b;for(let L=0,k=H.length;L<k;L++){let U=J(H[L],j[L],E);_e(U.x,U.y,-T),K===0&&W.push(U)}for(let L=0,k=z;L<k;L++){let U=q[L];he=oe[L];let X=[];for(let Q=0,N=U.length;Q<N;Q++){let ne=J(U[Q],he[Q],E);_e(ne.x,ne.y,-T),K===0&&X.push(ne)}K===0&&Z.push(X)}}me=sn.triangulateShape(W,Z)}let le=me.length,ce=d+b;for(let W=0;W<Y;W++){let Z=f?J(C[W],te[W],ce):C[W];I?(S.copy(x.normals[0]).multiplyScalar(Z.x),M.copy(x.binormals[0]).multiplyScalar(Z.y),R.copy(_[0]).add(S).add(M),_e(R.x,R.y,R.z)):_e(Z.x,Z.y,0)}for(let W=1;W<=h;W++)for(let Z=0;Z<Y;Z++){let P=f?J(C[Z],te[Z],ce):C[Z];I?(S.copy(x.normals[W]).multiplyScalar(P.x),M.copy(x.binormals[W]).multiplyScalar(P.y),R.copy(_[W]).add(S).add(M),_e(R.x,R.y,R.z)):_e(P.x,P.y,u/h*W)}for(let W=g-1;W>=0;W--){let Z=W/g,P=p*Math.cos(Z*Math.PI/2),K=d*Math.sin(Z*Math.PI/2)+b;for(let T=0,E=H.length;T<E;T++){let L=J(H[T],j[T],K);_e(L.x,L.y,u+P)}for(let T=0,E=q.length;T<E;T++){let L=q[T];he=oe[T];for(let k=0,U=L.length;k<U;k++){let X=J(L[k],he[k],K);I?_e(X.x,X.y+_[h-1].y,_[h-1].x+P):_e(X.x,X.y,u+P)}}}function ue(W,Z){let P=W.length;for(;--P>=0;){let K=P,T=P-1;T<0&&(T=W.length-1);for(let E=0,L=h+2*g;E<L;E++){let k=Y*E,U=Y*(E+1);Se(Z+K+k,Z+T+k,Z+T+U,Z+K+U)}}}function _e(W,Z,P){l.push(W),l.push(Z),l.push(P)}function de(W,Z,P){Ce(W),Ce(Z),Ce(P);let K=r.length/3,T=v.generateTopUV(i,r,K-3,K-2,K-1);$(T[0]),$(T[1]),$(T[2])}function Se(W,Z,P,K){Ce(W),Ce(Z),Ce(K),Ce(Z),Ce(P),Ce(K);let T=r.length/3,E=v.generateSideWallUV(i,r,T-6,T-3,T-2,T-1);$(E[0]),$(E[1]),$(E[3]),$(E[1]),$(E[2]),$(E[3])}function Ce(W){r.push(l[3*W+0]),r.push(l[3*W+1]),r.push(l[3*W+2])}function $(W){a.push(W.x),a.push(W.y)}(function(){let W=r.length/3;if(f){let Z=0,P=Y*Z;for(let K=0;K<le;K++){let T=me[K];de(T[2]+P,T[1]+P,T[0]+P)}Z=h+2*g,P=Y*Z;for(let K=0;K<le;K++){let T=me[K];de(T[0]+P,T[1]+P,T[2]+P)}}else{for(let Z=0;Z<le;Z++){let P=me[Z];de(P[2],P[1],P[0])}for(let Z=0;Z<le;Z++){let P=me[Z];de(P[0]+Y*h,P[1]+Y*h,P[2]+Y*h)}}i.addGroup(W,r.length/3-W,0)})(),(function(){let W=r.length/3,Z=0;ue(H,Z),Z+=H.length;for(let P=0,K=q.length;P<K;P++){let T=q[P];ue(T,Z),Z+=T.length}i.addGroup(W,r.length/3-W,1)})()}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return J_(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new $l[r.type]().fromJSON(r)),new n(i,e.options)}},K_={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ae(a,s),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],f=e[3*r],p=e[3*r+1],d=e[3*r+2],b=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ae(s,1-l),new ae(c,1-u),new ae(f,1-d),new ae(b,1-m)]:[new ae(o,1-l),new ae(h,1-u),new ae(p,1-d),new ae(g,1-m)]}};function J_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ec=class n extends or{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},tc=class n extends rt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=je(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new w,f=new ae,p=new w,d=new w,b=new w,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=1*m,p.y=-g,p.z=0*m,b.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=1*m,p.y=-g,p.z=0*m,d.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),l.push(p.x,p.y,p.z),b.copy(d)}for(let v=0;v<=t;v++){let _=i+v*h*r,x=Math.sin(_),M=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*x,u.y=e[S].y,u.z=e[S].x*M,s.push(u.x,u.y,u.z),f.x=v/t,f.y=S/(e.length-1),o.push(f.x,f.y);let R=l[3*S+0]*x,I=l[3*S+1],D=l[3*S+0]*M;c.push(R,I,D)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,M=x,S=x+e.length,R=x+e.length+1,I=x+1;a.push(M,S,I),a.push(R,I,S)}this.setIndex(a),this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ic=class n extends or{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Na=class n extends rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,p=[],d=[],b=[],g=[];for(let m=0;m<h;m++){let v=m*f-s;for(let _=0;_<c;_++){let x=_*u-a;d.push(x,-v,0),b.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,x=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;p.push(_,x,S),p.push(x,M,S)}this.setIndex(p),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(b,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},nc=class n extends rt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/(r=Math.max(1,r)),p=new w,d=new ae;for(let b=0;b<=r;b++){for(let g=0;g<=i;g++){let m=a+g/i*s;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let b=0;b<r;b++){let g=b*(i+1);for(let m=0;m<i;m++){let v=m+g,_=v,x=v+i+1,M=v+i+2,S=v+1;o.push(_,x,S),o.push(x,M,S)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},rc=class n extends rt{constructor(e=new ao([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;sn.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=d.length;g<m;g++){let v=d[g];sn.isClockWise(v)===!0&&(d[g]=v.reverse())}let b=sn.triangulateShape(p,d);for(let g=0,m=d.length;g<m;g++){let v=d[g];p=p.concat(v)}for(let g=0,m=p.length;g<m;g++){let v=p[g];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let g=0,m=b.length;g<m;g++){let v=b[g],_=v[0]+u,x=v[1]+u,M=v[2]+u;i.push(_,x,M),l+=3}}this.setIndex(i),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return $_(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}};function $_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Oa=class n extends rt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new w,f=new w,p=[],d=[],b=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,x=s+_*o,M=e*Math.cos(x),S=Math.sqrt(e*e-M*M),R=0;m===0&&s===0?R=.5/t:m===i&&l===Math.PI&&(R=-.5/t);for(let I=0;I<=t;I++){let D=I/t,C=r+D*a;u.x=-S*Math.cos(C),u.y=M,u.z=S*Math.sin(C),d.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),g.push(D+R,1-_),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let _=h[m][v+1],x=h[m][v],M=h[m+1][v],S=h[m+1][v+1];(m!==0||s>0)&&p.push(_,x,S),(m!==i-1||l<Math.PI)&&p.push(x,M,S)}this.setIndex(p),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(b,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ac=class n extends or{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sc=class n extends rt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new w,p=new w,d=new w;for(let b=0;b<=i;b++){let g=s+b/i*o;for(let m=0;m<=r;m++){let v=m/r*a;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(m/r),u.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=r;g++){let m=(r+1)*b+g-1,v=(r+1)*(b-1)+g-1,_=(r+1)*(b-1)+g,x=(r+1)*b+g;l.push(m,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},oc=class n extends rt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new w,f=new w,p=new w,d=new w,b=new w,g=new w,m=new w;for(let _=0;_<=i;++_){let x=_/i*a*Math.PI*2;v(x,a,s,e,p),v(x+.01,a,s,e,d),g.subVectors(d,p),m.addVectors(d,p),b.crossVectors(g,m),m.crossVectors(b,g),b.normalize(),m.normalize();for(let M=0;M<=r;++M){let S=M/r*Math.PI*2,R=-t*Math.cos(S),I=t*Math.sin(S);u.x=p.x+(R*m.x+I*b.x),u.y=p.y+(R*m.y+I*b.y),u.z=p.z+(R*m.z+I*b.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(_/i),h.push(M/r)}}for(let _=1;_<=i;_++)for(let x=1;x<=r;x++){let M=(r+1)*(_-1)+(x-1),S=(r+1)*_+(x-1),R=(r+1)*_+x,I=(r+1)*(_-1)+x;o.push(M,S,I),o.push(S,R,I)}function v(_,x,M,S,R){let I=Math.cos(_),D=Math.sin(_),C=M/x*_,q=Math.cos(C);R.x=S*(2+q)*.5*I,R.y=S*(2+q)*D*.5,R.z=S*Math.sin(C)*.5}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},lc=class n extends rt{constructor(e=new io(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new w,l=new w,c=new ae,h=new w,u=[],f=[],p=[],d=[];function b(g){h=e.getPointAt(g/t,h);let m=s.normals[g],v=s.binormals[g];for(let _=0;_<=r;_++){let x=_/r*Math.PI*2,M=Math.sin(x),S=-Math.cos(x);l.x=S*m.x+M*v.x,l.y=S*m.y+M*v.y,l.z=S*m.z+M*v.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)b(g);b(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let v=(r+1)*(g-1)+(m-1),_=(r+1)*g+(m-1),x=(r+1)*g+m,M=(r+1)*(g-1)+m;d.push(v,_,M),d.push(_,x,M)}})()})(),this.setIndex(d),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},cc=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let b=0;b<3;b++){let g=o.getX(p+b),m=o.getX(p+(b+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),Qm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),Qm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Qm(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var Ww=Object.freeze({__proto__:null,BoxGeometry:Pr,CapsuleGeometry:Hl,CircleGeometry:jl,ConeGeometry:Wl,CylinderGeometry:Lr,DodecahedronGeometry:ql,EdgesGeometry:La,ExtrudeGeometry:Ql,IcosahedronGeometry:ec,LatheGeometry:tc,OctahedronGeometry:ic,PlaneGeometry:Na,PolyhedronGeometry:or,RingGeometry:nc,ShapeGeometry:rc,SphereGeometry:Oa,TetrahedronGeometry:ac,TorusGeometry:sc,TorusKnotGeometry:oc,TubeGeometry:lc,WireframeGeometry:cc});function Gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(eg(r))r.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(eg(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ci(n){let e={};for(let t=0;t<n.length;t++){let i=Gr(n[t]);for(let r in i)e[r]=i[r]}return e}function eg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Z_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var s0={clone:Gr,merge:ci},Q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q_,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=Z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(r.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new w().fromArray(r.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hc=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fi=class extends Dr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var uc=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function Ds(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function tx(n){let e=n.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(function(i,r){return n[i]-n[r]}),t}function tg(n,e,t){let i=n.length,r=new n.constructor(i);for(let a=0,s=0;s!==i;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=n[o+l]}return r}function ix(n,e,t,i){let r=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[r++];if(a===void 0)return;let s=a[i];if(s!==void 0)if(Array.isArray(s))do s=a[i],s!==void 0&&(e.push(a.time),t.push(...s)),a=n[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[i],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=n[r++];while(a!==void 0);else do s=a[i],s!==void 0&&(e.push(a.time),t.push(s)),a=n[r++];while(a!==void 0)}var cn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends cn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-i;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*i-t;break;case 2402:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-t)/(r-t),b=d*d,g=b*d,m=-f*g+2*f*b-f*d,v=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*d+1,_=(-1-p)*g+(1.5+p)*b+.5*d,x=p*g-p*b;for(let M=0;M!==o;++M)a[M]=m*s[h+M]+v*s[c+M]+_*s[l+M]+x*s[u+M];return a}},fc=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)a[f]=s[c+f]*u+s[l+f]*h;return a}},mc=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gc=class extends cn{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-t)/(r-t),b=1-d;for(let g=0;g!==o;++g)a[g]=s[c+g]*b+s[l+g]*d;return a}let f=2*o,p=e-1;for(let d=0;d!==o;++d){let b=s[c+d],g=s[l+d],m=p*f+2*d,v=u[m],_=u[m+1],x=e*f+2*d,M=h[x],S=h[x+1],R=rx(i,t,v,M,r);a[d]=o0(R,b,_,S,g)}return a}};function o0(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function nx(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function rx(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=o0(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=nx(a,e,t,i,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ds(e.settings)&&(i.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ds(this.settings)&&(ig(this.settings.inTangents,e),ig(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ds(this.settings)&&(ng(this.settings.inTangents,e),ng(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){ze("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Gv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,f=h+i;for(let p=0;p!==i;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[f+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let f=0;f!==i;++f)t[u+f]=t[h+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ds(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ig(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ng(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="",vi.prototype.TimeBufferType=Float32Array,vi.prototype.ValueBufferType=Float32Array,vi.prototype.DefaultInterpolation=2301;var Dn=class extends vi{constructor(e,t,i){super(e,t,i)}};Dn.prototype.ValueTypeName="bool",Dn.prototype.ValueBufferType=Array,Dn.prototype.DefaultInterpolation=2300,Dn.prototype.InterpolantFactoryMethodLinear=void 0,Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};co.prototype.ValueTypeName="color";var kn=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};kn.prototype.ValueTypeName="number";var bc=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Dt.slerpFlat(a,0,s,c-o,s,c,l);return a}},hn=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};hn.prototype.ValueTypeName="quaternion",hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends vi{constructor(e,t,i){super(e,t,i)}};Nn.prototype.ValueTypeName="string",Nn.prototype.ValueBufferType=Array,Nn.prototype.DefaultInterpolation=2300,Nn.prototype.InterpolantFactoryMethodLinear=void 0,Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};Gn.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,i=[],r=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let s=0,o=i.length;s!==o;++s)t.push(sx(i[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=i.length;a!==s;++a)t.push(vi.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=tx(l);l=tg(l,1,h),c=tg(c,1,h),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new kn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return s}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ax(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kn;case"vector":case"vector2":case"vector3":case"vector4":return Gn;case"color":return co;case"quaternion":return hn;case"bool":case"boolean":return Dn;case"string":return Nn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function sx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ax(n.type);if(n.times===void 0){let i=[],r=[];ix(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return t=e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation),Ds(n.settings)&&(t.settings={inTangents:rr(n.settings.inTangents,Float32Array),outTangents:rr(n.settings.outTangents,Float32Array)}),t}var on={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(rg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!rg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function rg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vc=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},l0=new vc,un=class{constructor(e){this.manager=e!==void 0?e:l0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};un.DEFAULT_MATERIAL_NAME="__DEFAULT";var In={},Ru=class extends Error{constructor(e,t){super(e),this.response=t}},Ua=class extends un{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=on.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(In[e]!==void 0)return void In[e].push({onLoad:t,onProgress:i,onError:r});In[e]=[],In[e].push({onLoad:t,onProgress:i,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=In[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,b=0,g=new ReadableStream({start(m){(function v(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{b+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:b,total:p});for(let S=0,R=h.length;S<R;S++){let I=h[S];I.onProgress&&I.onProgress(M)}m.enqueue(x),v()}},_=>{m.error(_)})})()}});return new Response(g)}throw new Ru(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{on.add(`file:${e}`,c);let h=In[e];delete In[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=In[e];if(h===void 0)throw this.manager.itemError(e),c;delete In[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _a=new WeakMap,_c=class extends un{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=on.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=_a.get(s);u===void 0&&(u=[],_a.set(s,u)),u.push({onLoad:t,onError:r})}return s}let o=Ma("img");function l(){h(),t&&t(this);let u=_a.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}_a.delete(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),on.remove(`image:${e}`);let f=_a.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}_a.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),on.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ho=class extends un{constructor(e){super(e)}load(e,t,i,r){let a=new Bt,s=new _c(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},za=class extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var yu=new Ie,ag=new w,sg=new w,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zn,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ag.setFromMatrixPosition(e.matrixWorld),t.position.copy(ag),sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=new w,Ul=new Dt,rn=new w,ka=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,Ul,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ul,rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fl,Ul,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ul,rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nr=new w,og=new ae,lg=new ae,It=class extends ka{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*wr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*xa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*wr*Math.atan(Math.tan(.5*xa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,og,lg),t.subVectors(lg,og)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*xa*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cu=class extends Ba{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=2*wr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uo=class extends za{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Pu=class extends Ba{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0}},po=class extends za{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Pu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nr=class extends ka{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends Ba{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fo=class extends za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Mu=new WeakMap,mo=class extends un{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=on.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{Mu.has(s)===!0?(r&&r(Mu.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return on.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Mu.set(l,c),on.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});on.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qw=new Ie,Xw=new Ie,Yw=new Ie;var Ga=class extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new It(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new It(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new It(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new It(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new It(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},xc=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kw=new w,Jw=new Dt,$w=new w,Zw=new w,Qw=new w;var eA=new w,tA=new Dt,iA=new w,nA=new w;var ox=new RegExp("[\\[\\]\\.:\\/]","g"),Kd="[^\\[\\]\\.:\\/]",lx="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",Kd),hx=/(WCOD+)?/.source.replace("WCOD",lx),ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kd),dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kd),px=new RegExp("^"+cx+hx+ux+dx+"$"),fx=["material","materials","bones","map"],Iu=class{constructor(e,t,i){let r=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(e){let t=px.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);fx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Pe("PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void ze("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void ze("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void ze("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void ze("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Iu,mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rA=new Float32Array(1);var cg=new Ie,dn=class{constructor(e,t,i=0,r=1/0){this.ray=new ln(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cg),this}intersectObject(e,t=!0,i=[]){return Du(e,this,i,t),i.sort(hg),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Du(e[r],this,i,t);return i.sort(hg),i}};function hg(n,e){return n.distance-e.distance}function Du(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)Du(a[s],e,t,!0)}}var Va=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var tp=class tp{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};tp.prototype.isMatrix2=!0;var Nu=tp,aA=new ae;var sA=new w,oA=new w,lA=new w,cA=new w,hA=new w,uA=new w,dA=new w;var pA=new w;var fA=new w,mA=new Ie,gA=new Ie;var bA=new w,vA=new Re,_A=new Re;var xA=new w,yA=new w,MA=new w;var SA=new w,EA=new ka;var TA=new vt;var wA=new w;var go=class extends Yi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Jd(n,e,t,i){let r=mx(i);switch(t){case 1021:return n*e;case 1028:case 1029:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mx(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function C0(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function _x(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=n.HALF_FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hx=`#define PI 3.141592653589793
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
} // validated`,jx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sy=`#ifdef USE_GRADIENTMAP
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
}`,oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uy=`#ifdef USE_ENVMAP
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
#endif`,dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gy=`PhysicalMaterial material;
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
#endif`,by=`uniform sampler2D dfgLUT;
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
}`,vy=`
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,My=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cy=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`#ifdef USE_MORPHTARGETS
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
#endif`,Fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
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
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform float backgroundBlurriness;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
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
}`,w1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,R1=`#define DISTANCE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
}`,U1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,B1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,G1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,j1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,q1=`#define TOON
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
}`,X1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,J1=`uniform vec3 color;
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
}`,$1=`uniform float rotation;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:xx,alphahash_pars_fragment:yx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:Ex,alphatest_pars_fragment:Tx,aomap_fragment:wx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Px,beginnormal_vertex:Lx,bsdfs:Ix,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:zx,color_fragment:Bx,color_pars_fragment:kx,color_pars_vertex:Gx,color_vertex:Vx,common:Hx,defaultnormal_vertex:jx,displacementmap_pars_vertex:Wx,displacementmap_vertex:qx,emissivemap_fragment:Xx,emissivemap_pars_fragment:Yx,colorspace_fragment:Kx,colorspace_pars_fragment:Jx,envmap_fragment:$x,envmap_common_pars_fragment:Zx,envmap_pars_fragment:Qx,envmap_pars_vertex:ey,envmap_physical_pars_fragment:uy,envmap_vertex:ty,fog_vertex:iy,fog_pars_vertex:ny,fog_fragment:ry,fog_pars_fragment:ay,gradientmap_pars_fragment:sy,lightmap_pars_fragment:oy,lights_lambert_fragment:ly,lights_lambert_pars_fragment:cy,lights_pars_begin:hy,lights_toon_fragment:dy,lights_toon_pars_fragment:py,lights_phong_fragment:fy,lights_phong_pars_fragment:my,lights_physical_fragment:gy,lights_physical_pars_fragment:by,lights_fragment_begin:vy,lights_fragment_maps:_y,lights_fragment_end:xy,lightprobes_pars_fragment:yy,logdepthbuf_fragment:My,logdepthbuf_pars_fragment:Sy,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:Ty,map_fragment:wy,map_pars_fragment:Ay,map_particle_fragment:Ry,map_particle_pars_fragment:Cy,metalnessmap_fragment:Py,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Iy,morphcolor_vertex:Dy,morphnormal_vertex:Ny,morphtarget_pars_vertex:Oy,morphtarget_vertex:Fy,normal_fragment_begin:Uy,normal_fragment_maps:zy,normal_pars_fragment:By,normal_pars_vertex:ky,normal_vertex:Gy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Hy,clearcoat_normal_fragment_maps:jy,clearcoat_pars_fragment:Wy,iridescence_pars_fragment:qy,opaque_fragment:Xy,packing:Yy,premultiplied_alpha_fragment:Ky,project_vertex:Jy,dithering_fragment:$y,dithering_pars_fragment:Zy,roughnessmap_fragment:Qy,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:i1,shadowmap_vertex:n1,shadowmask_pars_fragment:r1,skinbase_vertex:a1,skinning_pars_vertex:s1,skinning_vertex:o1,skinnormal_vertex:l1,specularmap_fragment:c1,specularmap_pars_fragment:h1,tonemapping_fragment:u1,tonemapping_pars_fragment:d1,transmission_fragment:p1,transmission_pars_fragment:f1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:b1,worldpos_vertex:v1,background_vert:_1,background_frag:x1,backgroundCube_vert:y1,backgroundCube_frag:M1,cube_vert:S1,cube_frag:E1,depth_vert:T1,depth_frag:w1,distance_vert:A1,distance_frag:R1,equirect_vert:C1,equirect_frag:P1,linedashed_vert:L1,linedashed_frag:I1,meshbasic_vert:D1,meshbasic_frag:N1,meshlambert_vert:O1,meshlambert_frag:F1,meshmatcap_vert:U1,meshmatcap_frag:z1,meshnormal_vert:B1,meshnormal_frag:k1,meshphong_vert:G1,meshphong_frag:V1,meshphysical_vert:H1,meshphysical_frag:j1,meshtoon_vert:W1,meshtoon_frag:q1,points_vert:X1,points_frag:Y1,shadow_vert:K1,shadow_frag:J1,sprite_vert:$1,sprite_frag:Z1},xe={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},gn={basic:{uniforms:ci([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:ci([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:ci([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:ci([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:ci([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Re(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:ci([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:ci([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:ci([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:ci([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:ci([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:ci([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:ci([xe.common,xe.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:ci([xe.lights,xe.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};gn.physical={uniforms:ci([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Oc={r:0,b:0,g:0},Q1=new Ie,P0=new Be;function eM(n,e,t,i,r,a){let s=new Re(0),o,l,c=r===!0?0:1,h=null,u=0,f=null;function p(b){let g=b.isScene===!0?b.background:null;if(g&&g.isTexture){let m=b.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(b,g){b.getRGB(Oc,Yd(n)),t.buffers.color.setClear(Oc.r,Oc.g,Oc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(b,g=1){s.set(b),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(s,c)},render:function(b){let g=!1,m=p(b);m===null?d(s,c):m&&m.isColor&&(d(m,1),g=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(b,g){let m=p(g);m&&m.isCubeTexture?(l===void 0&&(l=new Nt(new Pr(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Gr(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(P0),l.material.toneMapped=Xe.getTransfer(m.colorSpace)!==gt,h===m&&u===m.version&&f===n.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Nt(new Na(2,2),new Qt({name:"BackgroundMaterial",uniforms:Gr(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=Xe.getTransfer(m.colorSpace)!==gt,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&f===n.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,f=n.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function tM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(m){return n.bindVertexArray(m)}function l(m){return n.deleteVertexArray(m)}function c(m){let v=[],_=[],x=[];for(let M=0;M<t;M++)v[M]=0,_[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:_,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=a.newAttributes;for(let v=0,_=m.length;v<_;v++)m[v]=0}function u(m){f(m,0)}function f(m,v){let _=a.newAttributes,x=a.enabledAttributes,M=a.attributeDivisors;_[m]=1,x[m]===0&&(n.enableVertexAttribArray(m),x[m]=1),M[m]!==v&&(n.vertexAttribDivisor(m,v),M[m]=v)}function p(){let m=a.newAttributes,v=a.enabledAttributes;for(let _=0,x=v.length;_<x;_++)v[_]!==m[_]&&(n.disableVertexAttribArray(_),v[_]=0)}function d(m,v,_,x,M,S,R){R===!0?n.vertexAttribIPointer(m,v,_,M,S):n.vertexAttribPointer(m,v,_,x,M,S)}function b(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,v,_,x,M){let S=!1,R=(function(I,D,C,q){let F=q.wireframe===!0,z=i[D.id];z===void 0&&(z={},i[D.id]=z);let H=I.isInstancedMesh===!0?I.id:0,J=z[H];J===void 0&&(J={},z[H]=J);let Y=J[C.id];Y===void 0&&(Y={},J[C.id]=Y);let O=Y[F];return O===void 0&&(O=c(n.createVertexArray()),Y[F]=O),O})(m,x,_,v);a!==R&&(a=R,o(a.object)),S=(function(I,D,C,q){let F=a.attributes,z=D.attributes,H=0,J=C.getAttributes();for(let Y in J)if(J[Y].location>=0){let O=F[Y],j=z[Y];if(j===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),O===void 0||O.attribute!==j||j&&O.data!==j.data)return!0;H++}return a.attributesNum!==H||a.index!==q})(m,x,_,M),S&&(function(I,D,C,q){let F={},z=D.attributes,H=0,J=C.getAttributes();for(let Y in J)if(J[Y].location>=0){let O=z[Y];O===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(O=I.instanceColor));let j={};j.attribute=O,O&&O.data&&(j.data=O.data),F[Y]=j,H++}a.attributes=F,a.attributesNum=H,a.index=q})(m,x,_,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(S||s)&&(s=!1,(function(I,D,C,q){h();let F=q.attributes,z=C.getAttributes(),H=D.defaultAttributeValues;for(let J in z){let Y=z[J];if(Y.location>=0){let O=F[J];if(O===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){let j=O.normalized,oe=O.itemSize,he=e.get(O);if(he===void 0)continue;let me=he.buffer,te=he.type,le=he.bytesPerElement,ce=te===n.INT||te===n.UNSIGNED_INT||O.gpuType===Zu;if(O.isInterleavedBufferAttribute){let ue=O.data,_e=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,de=O.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)f(Y.location+Se,ue.meshPerAttribute);I.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Se=0;Se<Y.locationSize;Se++)u(Y.location+Se);n.bindBuffer(n.ARRAY_BUFFER,me);for(let Se=0;Se<Y.locationSize;Se++)d(Y.location+Se,oe/Y.locationSize,te,j,_e*le,(de+oe/Y.locationSize*Se)*le,ce)}else{if(O.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)f(Y.location+ue,O.meshPerAttribute);I.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ue=0;ue<Y.locationSize;ue++)u(Y.location+ue);n.bindBuffer(n.ARRAY_BUFFER,me);for(let ue=0;ue<Y.locationSize;ue++)d(Y.location+ue,oe/Y.locationSize,te,j,oe*le,oe/Y.locationSize*ue*le,ce)}}else if(H!==void 0){let j=H[J];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(Y.location,j);break;case 3:n.vertexAttrib3fv(Y.location,j);break;case 4:n.vertexAttrib4fv(Y.location,j);break;default:n.vertexAttrib1fv(Y.location,j)}}}}p()})(m,v,_,x),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:b,resetDefaultState:g,dispose:function(){b();for(let m in i){let v=i[m];for(let _ in v){let x=v[_];for(let M in x){let S=x[M];for(let R in S)l(S[R].object),delete S[R];delete x[M]}}delete i[m]}},releaseStatesOfGeometry:function(m){if(i[m.id]===void 0)return;let v=i[m.id];for(let _ in v){let x=v[_];for(let M in x){let S=x[M];for(let R in S)l(S[R].object),delete S[R];delete x[M]}}delete i[m.id]},releaseStatesOfObject:function(m){for(let v in i){let _=i[v],x=m.isInstancedMesh===!0?m.id:0,M=_[x];if(M!==void 0){for(let S in M){let R=M[S];for(let I in R)l(R[I].object),delete R[I];delete M[S]}delete _[x],Object.keys(_).length===0&&delete i[v]}}},releaseStatesOfProgram:function(m){for(let v in i){let _=i[v];for(let x in _){let M=_[x];if(M[m.id]===void 0)continue;let S=M[m.id];for(let R in S)l(S[R].object),delete S[R];delete M[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function iM(n,e,t){let i;this.setMode=function(r){i=r},this.render=function(r,a){n.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=function(r,a,s){s!==0&&(n.drawArraysInstanced(i,r,a,s),t.update(a,i,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,i,1)}}function nM(n,e,t,i){let r;function a(h){if(h==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Pe("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(h){return h===jn||i.convert(h)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==$i&&h!==Hn&&!u&&i.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:n.getParameter(n.MAX_SAMPLES),samples:n.getParameter(n.SAMPLES)}}function rM(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Ei,o=new Be,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,b=null;if(d!==0){if(b=l.value,p!==!0||b===null){let g=f+4*d,m=u.matrixWorldInverse;o.getNormalMatrix(m),(b===null||b.length<g)&&(b=new Float32Array(g));for(let v=0,_=f;v!==d;++v,_+=4)s.copy(h[v]).applyMatrix4(m,o),s.normal.toArray(b,_),b[_+3]=s.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,b}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||r;return r=u,i=h.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,b=h.clipShadows,g=n.get(h);if(!r||p===null||p.length===0||a&&!b)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let m=a?0:i,v=4*m,_=g.clippingState||null;l.value=_,_=c(p,u,v,f);for(let x=0;x!==v;++x)_[x]=t[x];g.clippingState=_,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}P0.set(-1,0,0,0,1,0,0,0,1);var Eo=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ks(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pr(5,5,5),a=new Qt({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Or});a.uniforms.tEquirect.value=t;let s=new Nt(r,a),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=li),new Ga(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var aM=new w,sM=new Re,Uc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ga(1,10,null),this._boxMesh=new Nt(new Pr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=aM}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(sM));let g=new Ga(i,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,jd(e))}_fromTexture(e,t){e.mapping===_o||e.mapping===Wa?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=c0(e,!1,!1),i=Math.log2(e)-3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=c0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_o||e.mapping===Wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oM(),this._integrationMaterial=lM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cM());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}};function c0(n,e,t){return new Eo(n,{minFilter:Ji,generateMipmaps:e,type:fn,colorSpace:_i,depthBuffer:t})}function To(n,e,t){return new Qt({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Xt,blending:Or,depthTest:!1,depthWrite:!1})}function oM(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function lM(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function cM(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function h0(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function u0(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hM(n){let e=new WeakMap,t=new WeakMap,i=null;function r(o,l){return l===Sc?o.mapping=_o:l===Ec&&(o.mapping=Wa),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===Sc||h===Ec,f=h===_o||h===Wa;if(u||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new Uc(n)),p=u?i.fromEquirectangular(c,p):i.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let b=c.image;return u&&b&&b.height>0||f&&b&&(function(g){let m=0,v=6;for(let _=0;_<v;_++)g[_]!==void 0&&m++;return m===v})(b)?(i===null&&(i=new Uc(n)),p=u?i.fromEquirectangular(c):i.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",s),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Sc||h===Ec){if(e.has(c))return r(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new Eo(u.height);return f.fromEquirectangularTexture(n,c),e.set(c,f),c.addEventListener("dispose",a),r(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function uM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Tr("WebGLRenderer: "+i+" extension not supported."),r}}}function dM(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(h=>delete r[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",o),delete r[h.id],s.unregister(h);let u=a.get(h);u&&(e.remove(u),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,b=new(f.count>=65535?Gs:ks)(6*Math.ceil(d/3),1),g=b.array;if(u!==null){let v=u.array;p=u.version;for(let _=0,x=0;_<d;_+=3){let M=v[_+0],S=v[_+1],R=v[_+2];g[x++]=M,g[x++]=S,g[x++]=S,g[x++]=R,g[x++]=R,g[x++]=M}}else{p=f.version;for(let v=0,_=0;v<d;v+=3){let x=v+0,M=v+1,S=v+2;g[_++]=x,g[_++]=M,g[_++]=M,g[_++]=S,g[_++]=S,g[_++]=x}}b.version=p;let m=a.get(h);m&&e.remove(m),a.set(h,b)}return{get:function(h,u){return r[u.id]!==void 0||(u.addEventListener("dispose",o),r[u.id]=new WeakRef(u),s.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=a.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return a.get(h)},dispose:function(){for(let h in r){let u=r[h].deref();u!==void 0&&l(u)}}}}function pM(n,e,t){let i,r,a;this.setMode=function(s){i=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){n.drawElements(i,o,r,s*a),t.update(o,i,1)},this.renderInstances=function(s,o,l){l!==0&&(n.drawElementsInstanced(i,o,r,s*a,l),t.update(o,i,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,r,s,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,i,1)}}function fM(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:ze("WebGLInfo: Unknown draw mode:",i)}}}}function mM(n,e,t){let i=new WeakMap,r=new dt;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,b=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),d===!0&&(v=3);let _=s.attributes.position.count*v,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*x*4*h),S=new zs(M,_,x,h);S.type=Hn,S.needsUpdate=!0;let R=4*v;for(let I=0;I<h;I++){let D=b[I],C=g[I],q=m[I],F=_*x*4*I;for(let z=0;z<D.count;z++){let H=z*R;f===!0&&(r.fromBufferAttribute(D,z),M[F+H+0]=r.x,M[F+H+1]=r.y,M[F+H+2]=r.z,M[F+H+3]=0),p===!0&&(r.fromBufferAttribute(C,z),M[F+H+4]=r.x,M[F+H+5]=r.y,M[F+H+6]=r.z,M[F+H+7]=0),d===!0&&(r.fromBufferAttribute(q,z),M[F+H+8]=r.x,M[F+H+9]=r.y,M[F+H+10]=r.z,M[F+H+11]=q.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new ae(_,x)},i.set(s,u),s.addEventListener("dispose",function I(){S.dispose(),i.delete(s),s.removeEventListener("dispose",I)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=s.morphTargetsRelative?1:1-f;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function gM(n,e,t,i,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=e.get(o,c);if(a.get(h)!==l&&(e.update(h),a.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;a.get(u)!==l&&(u.update(),a.set(u,l))}return h},dispose:function(){a=new WeakMap}}}var bM={[Wu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[Yu]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function vM(n,e,t,i,r,a){let s=new Ti(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new rt;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let u=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nt(h,u),p=new Nr(-1,1,1,-1,0,1),d,b=null,g=null,m=!1,v=null,_=[],x=!1;this.setSize=function(M,S){s.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let R=0;R<_.length;R++){let I=_[R];I.setSize&&I.setSize(M,S)}},this.setEffects=function(M){_=M,x=_.length>0&&_[0].isRenderPass===!0;let S=s.width,R=s.height;_.length>0&&o===null&&(o=new Ti(S,R,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(S,R,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&_.some(D=>D.needsDepthTexture===!0);I!==(s.depthTexture!==null)&&(I===!0&&c===null&&(c=new Bn(S,R),a===!0&&(c.format=dr,c.type=zr)),s.dispose(),s.depthTexture=I?c:null,s.resolveDepthBuffer=I,s.storeMultisampledDepthBuffer=I);for(let D=0;D<_.length;D++){let C=_[D];C.setSize&&C.setSize(S,R),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,S){if(m||M.toneMapping===pn&&_.length===0)return!1;if(v=S,S!==null){let R=S.width,I=S.height;s.width===R&&s.height===I||this.setSize(R,I)}return x===!1&&M.setRenderTarget(s),d=M.toneMapping,M.toneMapping=pn,!0},this.hasRenderPass=function(){return x},this.end=function(M,S){M.toneMapping=d,m=!0;let R=s,I=o;for(let D=0;D<_.length;D++){let C=_[D];C.enabled!==!1&&(C.render(M,I,R,S),C.needsSwap!==!1&&(R=I,I=I===o?l:o))}if(b!==M.outputColorSpace||g!==M.toneMapping){b=M.outputColorSpace,g=M.toneMapping,u.defines={},Xe.getTransfer(b)===gt&&(u.defines.SRGB_TRANSFER="");let D=bM[g];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var L0=new Bt,I0=new Bn(1,1),D0=new $s(1),N0=new zs,O0=new kl,F0=new Ks,d0=[],p0=[],f0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function Za(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=d0[r];if(a===void 0&&(a=new Float32Array(r),d0[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bc(n,e){let t=p0[e];t===void 0&&(t=new Int32Array(e),p0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _M(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function yM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function MM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function SM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;g0.set(i),n.uniformMatrix2fv(this.addr,!1,g0),Gt(t,i)}}function EM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;m0.set(i),n.uniformMatrix3fv(this.addr,!1,m0),Gt(t,i)}}function TM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;f0.set(i),n.uniformMatrix4fv(this.addr,!1,f0),Gt(t,i)}}function wM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function AM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function RM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function CM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function PM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function LM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function IM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function DM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function kc(n){return n.version===0&&(n.compareFunction=kd,n.needsUpdate=!0),n}function NM(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),a=this.type===n.SAMPLER_2D_SHADOW?kc(I0):L0,t.setTexture2D(e||a,r)}function OM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||O0,r)}function FM(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),a=this.type===n.SAMPLER_CUBE_SHADOW?kc(D0):F0,t.setTextureCube(e||a,r)}function UM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||N0,r)}function zM(n){switch(n){case 5126:return _M;case 35664:return xM;case 35665:return yM;case 35666:return MM;case 35674:return SM;case 35675:return EM;case 35676:return TM;case 5124:case 35670:return wM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return LM;case 36295:return IM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return UM}}function BM(n,e){n.uniform1fv(this.addr,e)}function kM(n,e){let t=Za(e,this.size,2);n.uniform2fv(this.addr,t)}function GM(n,e){let t=Za(e,this.size,3);n.uniform3fv(this.addr,t)}function VM(n,e){let t=Za(e,this.size,4);n.uniform4fv(this.addr,t)}function HM(n,e){let t=Za(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jM(n,e){let t=Za(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function WM(n,e){let t=Za(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qM(n,e){n.uniform1iv(this.addr,e)}function XM(n,e){n.uniform2iv(this.addr,e)}function YM(n,e){n.uniform3iv(this.addr,e)}function KM(n,e){n.uniform4iv(this.addr,e)}function JM(n,e){n.uniform1uiv(this.addr,e)}function $M(n,e){n.uniform2uiv(this.addr,e)}function ZM(n,e){n.uniform3uiv(this.addr,e)}function QM(n,e){n.uniform4uiv(this.addr,e)}function eS(n,e,t){let i=this.cache,r=e.length,a=Bc(t,r),s;kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a)),s=this.type===n.SAMPLER_2D_SHADOW?kc(I0):L0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function tS(n,e,t){let i=this.cache,r=e.length,a=Bc(t,r);kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||O0,a[s])}function iS(n,e,t){let i=this.cache,r=e.length,a=Bc(t,r),s;kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a)),s=this.type===n.SAMPLER_CUBE_SHADOW?kc(D0):F0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function nS(n,e,t){let i=this.cache,r=e.length,a=Bc(t,r);kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||N0,a[s])}function rS(n){switch(n){case 5126:return BM;case 35664:return kM;case 35665:return GM;case 35666:return VM;case 35674:return HM;case 35675:return jM;case 35676:return WM;case 5124:case 35670:return qM;case 35667:case 35671:return XM;case 35668:case 35672:return YM;case 35669:case 35673:return KM;case 5125:return JM;case 36294:return $M;case 36295:return ZM;case 36296:return QM;case 35678:case 36198:case 36298:case 36306:case 35682:return eS;case 35679:case 36299:case 36307:return tS;case 35680:case 36300:case 36308:case 36293:return iS;case 36289:case 36303:case 36311:case 36292:return nS}}var rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zM(t.type)}},ap=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rS(t.type)}},sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},ip=/(\w+)(\])?(\[|\.)?/g;function b0(n,e){n.seq.push(e),n.map[e.id]=e}function aS(n,e,t){let i=n.name,r=i.length;for(ip.lastIndex=0;;){let a=ip.exec(i),s=ip.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){b0(t,c===void 0?new rp(o,n,e):new ap(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new sp(o),b0(t,h)),t=h}}}var $a=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s);aS(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function v0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var sS=0;function oS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var _0=new Be;function lS(n){Xe._getMatrix(_0,Xe.workingColorSpace,n);let e=`mat3( ${_0.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(n)){case Ud:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function x0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+oS(n.getShaderSource(e),s)}return r}function cS(n,e){let t=lS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hS={[Wu]:"Linear",[qu]:"Reinhard",[Xu]:"Cineon",[Yu]:"ACESFilmic",[Ju]:"AgX",[$u]:"Neutral",[Ku]:"Custom"};function uS(n,e){let t=hS[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fc=new w;function dS(){return Xe.getLuminanceCoefficients(Fc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Fc.x.toFixed(4)}, ${Fc.y.toFixed(4)}, ${Fc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function fS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function So(n){return n!==""}function y0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function M0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gS=/^[ \t]*#include +<([\w\d./]+)>/gm;function op(n){return n.replace(gS,bS)}function bS(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return op(t)}var vS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S0(n){return n.replace(vS,_S)}function _S(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function E0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var xS={[bo]:"SHADOWMAP_TYPE_PCF",[Ha]:"SHADOWMAP_TYPE_VSM"};function yS(n){return xS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MS={[Wa]:"ENVMAP_MODE_REFRACTION"};function SS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":MS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ES={[Ng]:"ENVMAP_BLENDING_MULTIPLY",[Og]:"ENVMAP_BLENDING_MIX",[Fg]:"ENVMAP_BLENDING_ADD"};function TS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ES[n.combine]||"ENVMAP_BLENDING_NONE"}function wS(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=yS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=SS(t),u=TS(t),f=pS(t),p=fS(a),d=r.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(So).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(So).join(`
`),g.length>0&&(g+=`
`)):(b=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),g=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?qe.tonemapping_pars_fragment:"",t.toneMapping!==pn?uS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,cS("linearToOutputTexel",t.outputColorSpace),dS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),s=op(s),s=y0(s,t),s=M0(s,t),o=op(o),o=y0(o,t),o=M0(o,t),s=S0(s),o=S0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+b+s,_=m+g+o,x=v0(r,r.VERTEX_SHADER,v),M=v0(r,r.FRAGMENT_SHADER,_);function S(C){if(n.debug.checkShaderErrors){let q=r.getProgramInfoLog(d)||"",F=r.getShaderInfoLog(x)||"",z=r.getShaderInfoLog(M)||"",H=q.trim(),J=F.trim(),Y=z.trim(),O=!0,j=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,d,x,M);else{let oe=x0(r,x,"vertex"),he=x0(r,M,"fragment");ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+oe+`
`+he)}else H!==""?Pe("WebGLProgram: Program Info Log:",H):J!==""&&Y!==""||(j=!1);j&&(C.diagnostics={runnable:O,programLog:H,vertexShader:{log:J,prefix:b},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(x),r.deleteShader(M),R=new $a(r,d),I=mS(r,d)}let R,I;r.attachShader(d,x),r.attachShader(d,M),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return R===void 0&&S(this),R},this.getAttributes=function(){return I===void 0&&S(this),I};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(d,37297)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sS++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=M,this}var AS=0,lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cp(e),t.set(e,i)),i}},cp=class{constructor(e){this.id=AS++,this.code=e,this.usedTimes=0}};function RS(n){return n===Br||n===Lc||n===Ic}function CS(n,e,t,i,r,a){let s=new Ta,o=new lp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,b,g,m,v,_){let x=m.fog,M=v.geometry,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,R=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,I=e.get(d.envMap||S,R),D=f[d.type],C=i.precision;d.precision!==null&&(C=i.getMaxPrecision(d.precision),C!==d.precision&&Pe("WebGLProgram.getParameters:",d.precision,"not supported, using",C,"instead."));let q=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,F=q!==void 0?q.length:0,z,H,J,Y,O=0;if(M.morphAttributes.position!==void 0&&(O=1),M.morphAttributes.normal!==void 0&&(O=2),M.morphAttributes.color!==void 0&&(O=3),D){let Lt=gn[D];z=Lt.vertexShader,H=Lt.fragmentShader}else{z=d.vertexShader,H=d.fragmentShader;let Lt=o.getVertexShaderStage(d),ni=o.getFragmentShaderStage(d);o.update(d,Lt,ni),J=Lt.id,Y=ni.id}let j=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),he=v.isInstancedMesh===!0,me=v.isBatchedMesh===!0,te=!!d.map,le=!!d.matcap,ce=!!I,ue=ce&&I.isPMREMTexture===!0,_e=!!d.aoMap,de=!!d.lightMap,Se=!!d.bumpMap&&d.wireframe===!1,Ce=!!d.normalMap,$=!!d.displacementMap,W=!!d.emissiveMap,Z=!!d.metalnessMap,P=!!d.roughnessMap,K=d.anisotropy>0,T=d.clearcoat>0,E=d.diffuseRoughness>0,L=d.dispersion>0,k=d.retroreflectivity>0,U=d.iridescence>0,X=d.sheen>0,Q=d.transmission>0,N=K&&!!d.anisotropyMap,ne=T&&!!d.clearcoatMap,pe=T&&!!d.clearcoatNormalMap,fe=T&&!!d.clearcoatRoughnessMap,se=E&&!!d.diffuseRoughnessMap,Oe=U&&!!d.iridescenceMap,ge=U&&!!d.iridescenceThicknessMap,ye=X&&!!d.sheenColorMap,Qe=X&&!!d.sheenRoughnessMap,$e=!!d.specularMap,ve=!!d.specularColorMap,Ne=!!d.specularIntensityMap,He=Q&&!!d.transmissionMap,_t=Q&&!!d.thicknessMap,ft=!!d.gradientMap,St=!!d.alphaMap,Et=d.alphaTest>0,we=!!d.alphaHash,et=!!d.extensions,Ze=pn;d.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(Ze=n.toneMapping));let ii=ue?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,jt={shaderID:D,shaderType:d.type,shaderName:d.name,vertexShader:z,fragmentShader:H,defines:d.defines,customVertexShaderID:J,customFragmentShaderID:Y,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:C,batching:me,batchingColor:me&&v._colorsTexture!==null,instancing:he,instancingColor:he&&v.instanceColor!==null,instancingMorph:he&&v.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:te,matcap:le,envMap:ce,envMapMode:ce&&I.mapping,envMapPMREM:ue,envMapMaxLod:ue?ii.length-1:null,envMapSize:ue?ii[0].width:null,aoMap:_e,lightMap:de,bumpMap:Se,normalMap:Ce,displacementMap:$,emissiveMap:W,normalMapObjectSpace:Ce&&d.normalMapType===jg,normalMapTangentSpace:Ce&&d.normalMapType===Fd,packedNormalMap:Ce&&d.normalMapType===Fd&&RS(d.normalMap.format),metalnessMap:Z,roughnessMap:P,anisotropy:K,anisotropyMap:N,clearcoat:T,clearcoatMap:ne,clearcoatNormalMap:pe,clearcoatRoughnessMap:fe,diffuseRoughness:E,diffuseRoughnessMap:se,dispersion:L,retroreflection:k,iridescence:U,iridescenceMap:Oe,iridescenceThicknessMap:ge,sheen:X,sheenColorMap:ye,sheenRoughnessMap:Qe,specularMap:$e,specularColorMap:ve,specularIntensityMap:Ne,transmission:Q,transmissionMap:He,thicknessMap:_t,gradientMap:ft,opaque:d.transparent===!1&&d.blending===vo&&d.alphaToCoverage===!1,alphaMap:St,alphaTest:Et,alphaHash:we,combine:d.combine,mapUv:te&&p(d.map.channel),aoMapUv:_e&&p(d.aoMap.channel),lightMapUv:de&&p(d.lightMap.channel),bumpMapUv:Se&&p(d.bumpMap.channel),normalMapUv:Ce&&p(d.normalMap.channel),displacementMapUv:$&&p(d.displacementMap.channel),emissiveMapUv:W&&p(d.emissiveMap.channel),metalnessMapUv:Z&&p(d.metalnessMap.channel),roughnessMapUv:P&&p(d.roughnessMap.channel),anisotropyMapUv:N&&p(d.anisotropyMap.channel),clearcoatMapUv:ne&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:Oe&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&p(d.sheenRoughnessMap.channel),specularMapUv:$e&&p(d.specularMap.channel),specularColorMapUv:ve&&p(d.specularColorMap.channel),specularIntensityMapUv:Ne&&p(d.specularIntensityMap.channel),transmissionMapUv:He&&p(d.transmissionMap.channel),thicknessMapUv:_t&&p(d.thicknessMap.channel),alphaMapUv:St&&p(d.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Ce||K),vertexNormals:!!M.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!M.attributes.uv&&(te||St),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||M.attributes.normal===void 0&&Ce===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:O,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:_.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:te&&d.map.isVideoTexture===!0&&Xe.getTransfer(d.map.colorSpace)===gt,decodeVideoTextureEmissive:W&&d.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(d.emissiveMap.colorSpace)===gt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===oi,flipSided:d.side===Xt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:et&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&d.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt},getProgramCacheKey:function(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)b.push(g),b.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(b,d),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(b,d),b.push(n.outputColorSpace)),b.push(d.customProgramCacheKey),b.join()},getUniforms:function(d){let b=f[d.type],g;if(b){let m=gn[b];g=s0.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,b){let g=h.get(b);return g!==void 0?++g.usedTimes:(g=new wS(n,b,d,r),c.push(g),h.set(b,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function PS(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function LS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function T0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function w0(){let n=[],e=0,t=[],i=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,h,u,f){let p=n[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:f},n[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=a(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=u,p.group=f),e++,p}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(o,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=s(o,l,c,h,u,f);c.transmission>0?i.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(o,l,c,h,u,f){let p=s(o,l,c,h,u,f);c.transmission>0?i.unshift(p):c.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=n.length;o<l;o++){let c=n[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||LS),i.length>1&&i.sort(l||T0),r.length>1&&r.sort(l||T0)}}}function IS(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new w0,n.set(e,[r])):t>=i.length?(r=new w0,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function DS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Re};break;case"SpotLight":t={position:new w,direction:new w,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new w,halfWidth:new w,halfHeight:new w}}return n[e.id]=t,t}}}function NS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return n[e.id]=t,t}}}var OS=0;function FS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function US(n){let e=new DS,t=NS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new w);let r=new w,a=new Ie,s=new Ie;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let u=0,f=0,p=0,d=0,b=0,g=0,m=0,v=0,_=0,x=0,M=0,S=0,R=0,I=0;o.sort(FS);for(let C=0,q=o.length;C<q;C++){let F=o[C],z=F.color,H=F.intensity,J=F.distance,Y=null;if(F.shadow&&F.shadow.map&&(Y=F.shadow.map.texture.format===Br?F.shadow.map.texture:F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)l+=z.r*H,c+=z.g*H,h+=z.b*H;else if(F.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(F.sh.coefficients[O],H);I++}else if(F.isSunLight){let O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,oe=t.get(F);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[f]=oe,i.sunShadowMap[f]=Y;let he=j.getViewportCount();for(let me=0;me<he;me++)i.sunShadowMatrix[p+me]=j.getMatrix(me),i.sunShadowCascade[p+me]=j._cascadeData[me];p+=he,f++}i.sun[u]=O,u++}else if(F.isDirectionalLight){let O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,oe=t.get(F);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,i.directionalShadow[d]=oe,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=F.shadow.matrix,_++}i.directional[d]=O,d++}else if(F.isSpotLight){let O=e.get(F);O.position.setFromMatrixPosition(F.matrixWorld),O.color.copy(z).multiplyScalar(H),O.distance=J,O.coneCos=Math.cos(F.angle),O.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),O.decay=F.decay,i.spot[g]=O;let j=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,j.updateMatrices(F),F.castShadow&&R++),i.spotLightMatrix[g]=j.matrix,F.castShadow){let oe=t.get(F);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,i.spotShadow[g]=oe,i.spotShadowMap[g]=Y,M++}g++}else if(F.isRectAreaLight){let O=e.get(F);O.color.copy(z).multiplyScalar(H),O.halfWidth.set(.5*F.width,0,0),O.halfHeight.set(0,.5*F.height,0),i.rectArea[m]=O,m++}else if(F.isPointLight){let O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),O.distance=F.distance,O.decay=F.decay,F.castShadow){let j=F.shadow,oe=t.get(F);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,oe.shadowCameraNear=j.camera.near,oe.shadowCameraFar=j.camera.far,i.pointShadow[b]=oe,i.pointShadowMap[b]=Y,i.pointShadowMatrix[b]=F.shadow.matrix,x++}i.point[b]=O,b++}else if(F.isHemisphereLight){let O=e.get(F);O.skyColor.copy(F.color).multiplyScalar(H),O.groundColor.copy(F.groundColor).multiplyScalar(H),i.hemi[v]=O,v++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let D=i.hash;D.sunLength===u&&D.directionalLength===d&&D.pointLength===b&&D.spotLength===g&&D.rectAreaLength===m&&D.hemiLength===v&&D.numSunShadows===f&&D.numDirectionalShadows===_&&D.numPointShadows===x&&D.numSpotShadows===M&&D.numSpotMaps===S&&D.numLightProbes===I||(i.sun.length=u,i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=b,i.hemi.length=v,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,D.sunLength=u,D.directionalLength=d,D.pointLength=b,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=v,D.numSunShadows=f,D.numDirectionalShadows=_,D.numPointShadows=x,D.numSpotShadows=M,D.numSpotMaps=S,D.numLightProbes=I,i.version=OS++)},setupView:function(o,l){let c=0,h=0,u=0,f=0,p=0,d=0,b=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isSunLight){let _=i.sun[c];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(b),c++}else if(v.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(b),h++}else if(v.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(b),f++}else if(v.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),s.identity(),a.copy(v.matrixWorld),a.premultiply(b),s.extractRotation(a),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),p++}else if(v.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),u++}else if(v.isHemisphereLight){let _=i.hemi[d];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(b),d++}}},state:i}}function A0(n){let e=new US(n),t=[],i=[],r=[],a={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,i.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){i.push(s)}}}function zS(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new A0(n),e.set(t,[a])):i>=r.length?(a=new A0(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}var BS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kS=`uniform sampler2D shadow_pass;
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
}`,GS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],VS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],R0=new Ie,Mo=new w,np=new w;function HS(n,e,t){let i=new zn,r=new ae,a=new ae,s=new dt,o=new uc,l=new dc,c={},h=t.maxTextureSize,u={[hr]:Xt,[Xt]:hr,[oi]:oi},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:BS,fragmentShader:kS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new rt;d.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Nt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let m=this.type;function v(S,R){let I=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ti(r.x,r.y,{format:Br,type:fn}):S.mapPass.width===S.map.width&&S.mapPass.height===S.map.height||S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,I,f,b,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,I,p,b,null)}function _(S,R,I,D){let C=null,q=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(q!==void 0)C=q;else if(C=I.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=C.uuid,z=R.uuid,H=c[F];H===void 0&&(H={},c[F]=H);let J=H[z];J===void 0&&(J=C.clone(),H[z]=J,R.addEventListener("dispose",M)),C=J}return C.visible=R.visible,C.wireframe=R.wireframe,C.side=D===Ha?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:u[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(n.properties.get(C).light=I),C}function x(S,R,I,D,C,q){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&q===Ha)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let z=e.update(S),H=S.material;if(Array.isArray(H)){let J=z.groups;for(let Y=0,O=J.length;Y<O;Y++){let j=J[Y],oe=H[j.materialIndex];if(oe&&oe.visible){let he=_(S,oe,D,q);S.onBeforeShadow(n,S,R,I,z,he,j),n.renderBufferDirect(I,null,z,he,S,j),S.onAfterShadow(n,S,R,I,z,he,j)}}}else if(H.visible){let J=_(S,H,D,q);S.onBeforeShadow(n,S,R,I,z,J,null),n.renderBufferDirect(I,null,z,J,S,null),S.onAfterShadow(n,S,R,I,z,J,null)}}let F=S.children;for(let z=0,H=F.length;z<H;z++)x(F[z],R,I,D,C,q)}function M(S){S.target.removeEventListener("dispose",M);for(let R in c){let I=c[R],D=S.target.uuid;D in I&&(I[D].dispose(),delete I[D])}}this.render=function(S,R,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===pg&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Or),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=m!==this.type;z&&R.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(J=>J.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,J=S.length;H<J;H++){let Y=S[H],O=Y.shadow;if(O===void 0){Pe("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let j=O.getFrameExtents();r.multiply(j),a.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/j.x),r.x=a.x*j.x,O.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/j.y),r.y=a.y*j.y,O.mapSize.y=a.y));let oe=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=oe,O.map===null||z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ha){if(Y.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ti(r.x,r.y,{format:Br,type:fn,minFilter:li,magFilter:li,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new Bn(r.x,r.y,Hn),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=Ka,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ki,O.map.depthTexture.magFilter=Ki}else Y.isPointLight?(O.map=new Eo(r.x),O.map.depthTexture=new $s(r.x,ur)):(O.map=new Ti(r.x,r.y),O.map.depthTexture=new Bn(r.x,r.y,ur)),O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=Ka,this.type===bo?(O.map.depthTexture.compareFunction=oe?Bd:zd,O.map.depthTexture.minFilter=li,O.map.depthTexture.magFilter=li):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ki,O.map.depthTexture.magFilter=Ki);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget===!0||O.map.width===r.x&&O.map.height===r.y||O.map.setSize(r.x,r.y);let he=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Y.isPointLight!==!0&&O.updateMatrices(Y,I);let me=4294967294&O.camera.layers.mask?O.camera.layers:I.layers;for(let te=0;te<he;te++){let le=O.getCamera(te);if(Y.isPointLight){let ce=O.camera,ue=O.matrix,_e=Y.distance||ce.far;_e!==ce.far&&(ce.far=_e,ce.updateProjectionMatrix()),Mo.setFromMatrixPosition(Y.matrixWorld),ce.position.copy(Mo),np.copy(ce.position),np.add(GS[te]),ce.up.copy(VS[te]),ce.lookAt(np),ce.updateMatrixWorld(),ue.makeTranslation(-Mo.x,-Mo.y,-Mo.z),R0.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),O._frustum.setFromProjectionMatrix(R0,ce.coordinateSystem,ce.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,te),n.clear();else{te===0&&(n.setRenderTarget(O.map),n.clear());let ce=O.getViewport(te);s.set(a.x*ce.x,a.y*ce.y,a.x*ce.z,a.y*ce.w),F.viewport(s)}i=O.getFrustum(te),x(R,I,le,Y,me,this.type)}O.isPointLightShadow!==!0&&this.type===Ha&&v(O,I),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,C,q)}}function jS(n,e){let t=new function(){let P=!1,K=new dt,T=null,E=new dt(0,0,0,0);return{setMask:function(L){T===L||P||(n.colorMask(L,L,L,L),T=L)},setLocked:function(L){P=L},setClear:function(L,k,U,X,Q){Q===!0&&(L*=X,k*=X,U*=X),K.set(L,k,U,X),E.equals(K)===!1&&(n.clearColor(L,k,U,X),E.copy(K))},reset:function(){P=!1,T=null,E.set(-1,0,0,0)}}},i=new function(){let P=!1,K=!1,T=null,E=null,L=null;return{setReversed:function(k){if(K!==k){let U=e.get("EXT_clip_control");k?U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT):U.clipControlEXT(U.LOWER_LEFT_EXT,U.NEGATIVE_ONE_TO_ONE_EXT),K=k;let X=L;L=null,this.setClear(X)}},getReversed:function(){return K},setTest:function(k){k?ue(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(k){T===k||P||(n.depthMask(k),T=k)},setFunc:function(k){if(K&&(k=Qg[k]),E!==k){switch(k){case zu:n.depthFunc(n.NEVER);break;case Bu:n.depthFunc(n.ALWAYS);break;case ku:n.depthFunc(n.LESS);break;case Mc:n.depthFunc(n.LEQUAL);break;case Gu:n.depthFunc(n.EQUAL);break;case Vu:n.depthFunc(n.GEQUAL);break;case Hu:n.depthFunc(n.GREATER);break;case ju:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}E=k}},setLocked:function(k){P=k},setClear:function(k){L!==k&&(L=k,K&&(k=1-k),n.clearDepth(k))},reset:function(){P=!1,T=null,E=null,L=null,K=!1}}},r=new function(){let P=!1,K=null,T=null,E=null,L=null,k=null,U=null,X=null,Q=null;return{setTest:function(N){P||(N?ue(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(N){K===N||P||(n.stencilMask(N),K=N)},setFunc:function(N,ne,pe){T===N&&E===ne&&L===pe||(n.stencilFunc(N,ne,pe),T=N,E=ne,L=pe)},setOp:function(N,ne,pe){k===N&&U===ne&&X===pe||(n.stencilOp(N,ne,pe),k=N,U=ne,X=pe)},setLocked:function(N){P=N},setClear:function(N){Q!==N&&(n.clearStencil(N),Q=N)},reset:function(){P=!1,K=null,T=null,E=null,L=null,k=null,U=null,X=null,Q=null}}},a={},s=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,b=null,g=null,m=null,v=null,_=null,x=null,M=new Re(0,0,0),S=0,R=!1,I=null,D=null,C=null,q=null,F=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=J>=2);let O=null,j={},oe=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),me=new dt().fromArray(oe),te=new dt().fromArray(he);function le(P,K,T,E){let L=new Uint8Array(4),k=n.createTexture();n.bindTexture(P,k),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let U=0;U<T;U++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,E,0,n.RGBA,n.UNSIGNED_BYTE,L):n.texImage2D(K+U,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,L);return k}let ce={};function ue(P){o[P]!==!0&&(n.enable(P),o[P]=!0)}function _e(P){o[P]!==!1&&(n.disable(P),o[P]=!1)}ce[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ue(n.DEPTH_TEST),i.setFunc(Mc),$(!1),W(Ou),ue(n.CULL_FACE),Ce(Or);let de={[ja]:n.FUNC_ADD,[mg]:n.FUNC_SUBTRACT,[gg]:n.FUNC_REVERSE_SUBTRACT};de[bg]=n.MIN,de[vg]=n.MAX;let Se={[_g]:n.ZERO,[xg]:n.ONE,[yg]:n.SRC_COLOR,[Sg]:n.SRC_ALPHA,[Cg]:n.SRC_ALPHA_SATURATE,[Ag]:n.DST_COLOR,[Tg]:n.DST_ALPHA,[Mg]:n.ONE_MINUS_SRC_COLOR,[Eg]:n.ONE_MINUS_SRC_ALPHA,[Rg]:n.ONE_MINUS_DST_COLOR,[wg]:n.ONE_MINUS_DST_ALPHA,[Pg]:n.CONSTANT_COLOR,[Lg]:n.ONE_MINUS_CONSTANT_COLOR,[Ig]:n.CONSTANT_ALPHA,[Dg]:n.ONE_MINUS_CONSTANT_ALPHA};function Ce(P,K,T,E,L,k,U,X,Q,N){if(P!==Or){if(p===!1&&(ue(n.BLEND),p=!0),P===fg)L=L||K,k=k||T,U=U||E,K===b&&L===v||(n.blendEquationSeparate(de[K],de[L]),b=K,v=L),T===g&&E===m&&k===_&&U===x||(n.blendFuncSeparate(Se[T],Se[E],Se[k],Se[U]),g=T,m=E,_=k,x=U),X.equals(M)!==!1&&Q===S||(n.blendColor(X.r,X.g,X.b,Q),M.copy(X),S=Q),d=P,R=!1;else if(P!==d||N!==R){if(b===ja&&v===ja||(n.blendEquation(n.FUNC_ADD),b=ja,v=ja),N)switch(P){case vo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fr:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",P)}else switch(P){case vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P)}g=null,m=null,_=null,x=null,M.set(0,0,0),S=0,d=P,R=N}}else p===!0&&(_e(n.BLEND),p=!1)}function $(P){I!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),I=P)}function W(P){P!==ug?(ue(n.CULL_FACE),P!==D&&(P===Ou?n.cullFace(n.BACK):P===dg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),D=P}function Z(P,K,T){P?(ue(n.POLYGON_OFFSET_FILL),q===K&&F===T||(q=K,F=T,i.getReversed()&&(K=-K,T=-T),n.polygonOffset(K,T))):_e(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ue,disable:_e,bindFramebuffer:function(P,K){return c[P]!==K&&(n.bindFramebuffer(P,K),c[P]=K,P===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=K),P===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=K),!0)},drawBuffers:function(P,K){let T=u,E=!1;if(P){T=h.get(K),T===void 0&&(T=[],h.set(K,T));let L=P.textures;if(T.length!==L.length||T[0]!==n.COLOR_ATTACHMENT0){for(let k=0,U=L.length;k<U;k++)T[k]=n.COLOR_ATTACHMENT0+k;T.length=L.length,E=!0}}else T[0]!==n.BACK&&(T[0]=n.BACK,E=!0);E&&n.drawBuffers(T)},useProgram:function(P){return f!==P&&(n.useProgram(P),f=P,!0)},setBlending:Ce,setMaterial:function(P,K){P.side===oi?_e(n.CULL_FACE):ue(n.CULL_FACE);let T=P.side===Xt;K&&(T=!T),$(T),P.blending===vo&&P.transparent===!1?Ce(Or):Ce(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),i.setFunc(P.depthFunc),i.setTest(P.depthTest),i.setMask(P.depthWrite),t.setMask(P.colorWrite);let E=P.stencilWrite;r.setTest(E),E&&(r.setMask(P.stencilWriteMask),r.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),r.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Z(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:$,setCullFace:W,setLineWidth:function(P){P!==C&&(H&&n.lineWidth(P),C=P)},setPolygonOffset:Z,setScissorTest:function(P){P?ue(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)},activeTexture:function(P){P===void 0&&(P=n.TEXTURE0+z-1),O!==P&&(n.activeTexture(P),O=P)},bindTexture:function(P,K,T){T===void 0&&(T=O===null?n.TEXTURE0+z-1:O);let E=j[T];E===void 0&&(E={type:void 0,texture:void 0},j[T]=E),E.type===P&&E.texture===K||(O!==T&&(n.activeTexture(T),O=T),n.bindTexture(P,K||ce[P]),E.type=P,E.texture=K)},unbindTexture:function(){let P=j[O];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}},pixelStorei:function(P,K){l[P]!==K&&(n.pixelStorei(P,K),l[P]=K)},getParameter:function(P){return l[P]!==void 0?l[P]:n.getParameter(P)},updateUBOMapping:function(P,K){let T=s.get(K);T===void 0&&(T=new WeakMap,s.set(K,T));let E=T.get(P);E===void 0&&(E=n.getUniformBlockIndex(K,P.name),n.uniformBlockBinding(K,E,E),T.set(P,E))},uniformBlockBinding:function(P,K,T){let E=s.get(K).get(P);a[E]!==T&&(n.bindBufferBase(n.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}},scissor:function(P){me.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),me.copy(P))},viewport:function(P){te.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),te.copy(P))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),o={},l={},O=null,j={},c={},a={},h=new WeakMap,u=[],f=null,p=!1,d=null,b=null,g=null,m=null,v=null,_=null,x=null,M=new Re(0,0,0),S=0,R=!1,I=null,D=null,C=null,q=null,F=null,me.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function WS(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,b=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):Ma("canvas")}function v(T,E,L){let k=1,U=K(T);if((U.width>L||U.height>L)&&(k=L/Math.max(U.width,U.height)),k<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(k*U.width),Q=Math.floor(k*U.height);f===void 0&&(f=m(X,Q));let N=E?m(X,Q):f;return N.width=X,N.height=Q,N.getContext("2d").drawImage(T,0,0,X,Q),Pe("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+X+"x"+Q+")."),N}return"data"in T&&Pe("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),T}return T}function _(T){return T.generateMipmaps}function x(T){n.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,E,L,k,U,X=!1){if(T!==null){if(n[T]!==void 0)return n[T];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q;k&&(Q=e.get("EXT_texture_norm16"),Q||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=E;if(E===n.RED&&(L===n.FLOAT&&(N=n.R32F),L===n.HALF_FLOAT&&(N=n.R16F),L===n.UNSIGNED_BYTE&&(N=n.R8),L===n.UNSIGNED_SHORT&&Q&&(N=Q.R16_EXT),L===n.SHORT&&Q&&(N=Q.R16_SNORM_EXT)),E===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(N=n.R8UI),L===n.UNSIGNED_SHORT&&(N=n.R16UI),L===n.UNSIGNED_INT&&(N=n.R32UI),L===n.BYTE&&(N=n.R8I),L===n.SHORT&&(N=n.R16I),L===n.INT&&(N=n.R32I)),E===n.RG&&(L===n.FLOAT&&(N=n.RG32F),L===n.HALF_FLOAT&&(N=n.RG16F),L===n.UNSIGNED_BYTE&&(N=n.RG8),L===n.UNSIGNED_SHORT&&Q&&(N=Q.RG16_EXT),L===n.SHORT&&Q&&(N=Q.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(N=n.RG8UI),L===n.UNSIGNED_SHORT&&(N=n.RG16UI),L===n.UNSIGNED_INT&&(N=n.RG32UI),L===n.BYTE&&(N=n.RG8I),L===n.SHORT&&(N=n.RG16I),L===n.INT&&(N=n.RG32I)),E===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(N=n.RGB8UI),L===n.UNSIGNED_SHORT&&(N=n.RGB16UI),L===n.UNSIGNED_INT&&(N=n.RGB32UI),L===n.BYTE&&(N=n.RGB8I),L===n.SHORT&&(N=n.RGB16I),L===n.INT&&(N=n.RGB32I)),E===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),L===n.UNSIGNED_INT&&(N=n.RGBA32UI),L===n.BYTE&&(N=n.RGBA8I),L===n.SHORT&&(N=n.RGBA16I),L===n.INT&&(N=n.RGBA32I)),E===n.RGB&&(L===n.UNSIGNED_SHORT&&Q&&(N=Q.RGB16_EXT),L===n.SHORT&&Q&&(N=Q.RGB16_SNORM_EXT),L===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(N=n.R11F_G11F_B10F)),E===n.RGBA){let ne=X?Ud:Xe.getTransfer(U);L===n.FLOAT&&(N=n.RGBA32F),L===n.HALF_FLOAT&&(N=n.RGBA16F),L===n.UNSIGNED_BYTE&&(N=ne===gt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT&&Q&&(N=Q.RGBA16_EXT),L===n.SHORT&&Q&&(N=Q.RGBA16_SNORM_EXT),L===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return N!==n.R16F&&N!==n.R32F&&N!==n.RG16F&&N!==n.RG32F&&N!==n.RGBA16F&&N!==n.RGBA32F||e.get("EXT_color_buffer_float"),N}function R(T,E){let L;return T?E===null||E===ur||E===zr?L=n.DEPTH24_STENCIL8:E===Hn?L=n.DEPTH32F_STENCIL8:E===xo&&(L=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ur||E===zr?L=n.DEPTH_COMPONENT24:E===Hn?L=n.DEPTH_COMPONENT32F:E===xo&&(L=n.DEPTH_COMPONENT16),L}function I(T,E){return _(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ki&&T.minFilter!==li?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function D(T){let E=new WeakRef(T);i.get(T).__ref=E,d.add(E),b.register(T,E,E)}function C(T){let E=i.get(T).__ref;E!==void 0&&(d.delete(E),b.unregister(E))}function q(T){z(T.target)}function F(T){H(T.target)}function z(T){T.removeEventListener("dispose",q),C(T),(function(E){let L=i.get(E);if(L.__webglInit===void 0)return;let k=E.source,U=p.get(k);if(U){let X=U[L.__cacheKey];X.usedTimes--,X.usedTimes===0&&J(E),Object.keys(U).length===0&&p.delete(k)}i.remove(E)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function H(T){T.removeEventListener("dispose",F),C(T),(function(E){let L=i.get(E);L.__depthDisposeCallback&&L.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&z(k),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(L.__webglFramebuffer[X]))for(let Q=0;Q<L.__webglFramebuffer[X].length;Q++)n.deleteFramebuffer(L.__webglFramebuffer[X][Q]);else n.deleteFramebuffer(L.__webglFramebuffer[X]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[X])}else{if(Array.isArray(L.__webglFramebuffer))for(let X=0;X<L.__webglFramebuffer.length;X++)n.deleteFramebuffer(L.__webglFramebuffer[X]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let X=0;X<L.__webglColorRenderbuffer.length;X++)L.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[X]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let U=E.textures;for(let X=0,Q=U.length;X<Q;X++){let N=i.get(U[X]);N.__webglTexture&&(n.deleteTexture(N.__webglTexture),s.memory.textures--),i.remove(U[X])}i.remove(E)})(T)}function J(T){let E=i.get(T);n.deleteTexture(E.__webglTexture);let L=T.source;delete p.get(L)[E.__cacheKey],s.memory.textures--}let Y=0;function O(T,E){let L=i.get(T);if(T.isVideoTexture&&(function(k){let U=s.render.frame;h.get(k)!==U&&(h.set(k,U),k.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&L.__version!==T.version){let k=T.image;if(k===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void ue(L,T,E);Pe("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+E)}function j(T,E){let L=i.get(T);T.version>0&&L.__version!==T.version?(function(k,U,X){if(U.image.length!==6)return;let Q=le(k,U),N=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+X);let ne=i.get(N);if(N.version!==ne.__version||Q===!0){t.activeTexture(n.TEXTURE0+X);let pe=Xe.getPrimaries(Xe.workingColorSpace),fe=U.colorSpace===kr?null:Xe.getPrimaries(U.colorSpace),se=U.colorSpace===kr||pe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Oe=U.isCompressedTexture||U.image[0].isCompressedTexture,ge=U.image[0]&&U.image[0].isDataTexture,ye=[];for(let we=0;we<6;we++)ye[we]=Oe||ge?ge?U.image[we].image:U.image[we]:v(U.image[we],!0,r.maxCubemapSize),ye[we]=P(U,ye[we]);let Qe=ye[0],$e=a.convert(U.format,U.colorSpace),ve=a.convert(U.type),Ne=S(U.internalFormat,$e,ve,U.normalized,U.colorSpace),He=U.isVideoTexture!==!0,_t=ne.__version===void 0||Q===!0,ft=N.dataReady,St,Et=I(U,Qe);if(te(n.TEXTURE_CUBE_MAP,U),U.isDepthTexture){if(Ne=R(U.format===dr,U.type),_t)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ne,Qe.width,Qe.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,Qe.width,Qe.height,0,$e,ve,null)}else if(Oe){He&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Ne,Qe.width,Qe.height);for(let we=0;we<6;we++){St=ye[we].mipmaps;for(let et=0;et<St.length;et++){let Ze=St[et];U.format!==jn?$e!==null?He?ft&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,0,0,Ze.width,Ze.height,$e,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,Ne,Ze.width,Ze.height,0,Ze.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ft&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,0,0,Ze.width,Ze.height,$e,ve,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,et,Ne,Ze.width,Ze.height,0,$e,ve,Ze.data)}}}else{if(St=U.mipmaps,He&&_t){St.length>0&&Et++;let we=K(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Ne,we.width,we.height)}for(let we=0;we<6;we++)if(ge){He?ft&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ye[we].width,ye[we].height,$e,ve,ye[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,ye[we].width,ye[we].height,0,$e,ve,ye[we].data);for(let et=0;et<St.length;et++){let Ze=St[et].image[we].image;He?ft&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,0,0,Ze.width,Ze.height,$e,ve,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,Ne,Ze.width,Ze.height,0,$e,ve,Ze.data)}}else{He?ft&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,$e,ve,ye[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,$e,ve,ye[we]);for(let et=0;et<St.length;et++){let Ze=St[et];He?ft&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,0,0,$e,ve,Ze.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,et+1,Ne,$e,ve,Ze.image[we])}}}_(U)&&U.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),ne.__version=N.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version})(L,T,E):t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+E)}let oe={[qa]:n.REPEAT,[Xa]:n.CLAMP_TO_EDGE,[Tc]:n.MIRRORED_REPEAT},he={[Ki]:n.NEAREST,[wc]:n.NEAREST_MIPMAP_NEAREST,[Ur]:n.NEAREST_MIPMAP_LINEAR,[li]:n.LINEAR,[Ya]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},me={[Wg]:n.NEVER,[kd]:n.ALWAYS,[qg]:n.LESS,[zd]:n.LEQUAL,[Xg]:n.EQUAL,[Bd]:n.GEQUAL,[Yg]:n.GREATER,[Kg]:n.NOTEQUAL};function te(T,E){if(E.type!==Hn||e.has("OES_texture_float_linear")!==!1||E.magFilter!==li&&E.magFilter!==Ya&&E.magFilter!==Ur&&E.magFilter!==Ji&&E.minFilter!==li&&E.minFilter!==Ya&&E.minFilter!==Ur&&E.minFilter!==Ji||Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,oe[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,oe[E.wrapT]),T!==n.TEXTURE_3D&&T!==n.TEXTURE_2D_ARRAY||n.texParameteri(T,n.TEXTURE_WRAP_R,oe[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,he[E.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,he[E.minFilter]),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ki||E.minFilter!==Ur&&E.minFilter!==Ji||E.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function le(T,E){let L=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",q),D(E));let k=E.source,U=p.get(k);U===void 0&&(U={},p.set(k,U));let X=(function(Q){let N=[];return N.push(Q.wrapS),N.push(Q.wrapT),N.push(Q.wrapR||0),N.push(Q.magFilter),N.push(Q.minFilter),N.push(Q.anisotropy),N.push(Q.internalFormat),N.push(Q.format),N.push(Q.type),N.push(Q.generateMipmaps),N.push(Q.mipmapsAutoUpdate),N.push(Q.premultiplyAlpha),N.push(Q.flipY),N.push(Q.unpackAlignment),N.push(Q.colorSpace),N.join()})(E);if(X!==T.__cacheKey){U[X]===void 0&&(U[X]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,L=!0),U[X].usedTimes++;let Q=U[T.__cacheKey];Q!==void 0&&(U[T.__cacheKey].usedTimes--,Q.usedTimes===0&&J(E)),T.__cacheKey=X,T.__webglTexture=U[X].texture}return L}function ce(T,E,L){return Math.floor(Math.floor(T/L)/E)}function ue(T,E,L){let k=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(k=n.TEXTURE_3D);let U=le(T,E),X=E.source;t.bindTexture(k,T.__webglTexture,n.TEXTURE0+L);let Q=i.get(X);if(X.version!==Q.__version||U===!0){if(t.activeTexture(n.TEXTURE0+L),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let ve=Xe.getPrimaries(Xe.workingColorSpace),Ne=E.colorSpace===kr?null:Xe.getPrimaries(E.colorSpace),He=E.colorSpace===kr||ve===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let N=v(E.image,!1,r.maxTextureSize);N=P(E,N);let ne=a.convert(E.format,E.colorSpace),pe=a.convert(E.type),fe,se=S(E.internalFormat,ne,pe,E.normalized,E.colorSpace,E.isVideoTexture);te(k,E);let Oe=E.mipmaps,ge=E.isVideoTexture!==!0,ye=Q.__version===void 0||U===!0,Qe=X.dataReady,$e=I(E,N);if(E.isDepthTexture)se=R(E.format===dr,E.type),ye&&(ge?t.texStorage2D(n.TEXTURE_2D,1,se,N.width,N.height):t.texImage2D(n.TEXTURE_2D,0,se,N.width,N.height,0,ne,pe,null));else if(E.isDataTexture)if(Oe.length>0){ge&&ye&&t.texStorage2D(n.TEXTURE_2D,$e,se,Oe[0].width,Oe[0].height);for(let ve=0,Ne=Oe.length;ve<Ne;ve++)fe=Oe[ve],ge?Qe&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,fe.width,fe.height,ne,pe,fe.data):t.texImage2D(n.TEXTURE_2D,ve,se,fe.width,fe.height,0,ne,pe,fe.data);E.generateMipmaps=!1}else ge?(ye&&t.texStorage2D(n.TEXTURE_2D,$e,se,N.width,N.height),Qe&&(function(ve,Ne,He,_t){let ft=ve.updateRanges;if(ft.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne.width,Ne.height,He,_t,Ne.data);else{ft.sort((Ze,ii)=>Ze.start-ii.start);let St=0;for(let Ze=1;Ze<ft.length;Ze++){let ii=ft[St],jt=ft[Ze],Lt=ii.start+ii.count,ni=ce(jt.start,Ne.width,4),En=ce(ii.start,Ne.width,4);jt.start<=Lt+1&&ni===En&&ce(jt.start+jt.count-1,Ne.width,4)===ni?ii.count=Math.max(ii.count,jt.start+jt.count-ii.start):(++St,ft[St]=jt)}ft.length=St+1;let Et=t.getParameter(n.UNPACK_ROW_LENGTH),we=t.getParameter(n.UNPACK_SKIP_PIXELS),et=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,Ne.width);for(let Ze=0,ii=ft.length;Ze<ii;Ze++){let jt=ft[Ze],Lt=Math.floor(jt.start/4),ni=Math.ceil(jt.count/4),En=Lt%Ne.width,G=Math.floor(Lt/Ne.width),il=ni;t.pixelStorei(n.UNPACK_SKIP_PIXELS,En),t.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,En,G,il,1,He,_t,Ne.data)}ve.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Et),t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,et)}})(E,N,ne,pe)):t.texImage2D(n.TEXTURE_2D,0,se,N.width,N.height,0,ne,pe,N.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,se,Oe[0].width,Oe[0].height,N.depth);for(let ve=0,Ne=Oe.length;ve<Ne;ve++)if(fe=Oe[ve],E.format!==jn)if(ne!==null)if(ge){if(Qe)if(E.layerUpdates.size>0){let He=Jd(fe.width,fe.height,E.format,E.type);for(let _t of E.layerUpdates){let ft=fe.data.subarray(_t*He/fe.data.BYTES_PER_ELEMENT,(_t+1)*He/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,_t,fe.width,fe.height,1,ne,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,fe.width,fe.height,N.depth,ne,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,se,fe.width,fe.height,N.depth,0,fe.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,fe.width,fe.height,N.depth,ne,pe,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,se,fe.width,fe.height,N.depth,0,ne,pe,fe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&ye&&t.texStorage2D(n.TEXTURE_2D,$e,se,Oe[0].width,Oe[0].height);for(let ve=0,Ne=Oe.length;ve<Ne;ve++)fe=Oe[ve],E.format!==jn?ne!==null?ge?Qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,fe.width,fe.height,ne,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,se,fe.width,fe.height,0,fe.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Qe&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,fe.width,fe.height,ne,pe,fe.data):t.texImage2D(n.TEXTURE_2D,ve,se,fe.width,fe.height,0,ne,pe,fe.data)}else if(E.isDataArrayTexture)if(ge){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,se,N.width,N.height,N.depth),Qe)if(E.layerUpdates.size>0){let ve=Jd(N.width,N.height,E.format,E.type);for(let Ne of E.layerUpdates){let He=N.data.subarray(Ne*ve/N.data.BYTES_PER_ELEMENT,(Ne+1)*ve/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,N.width,N.height,1,ne,pe,He)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,ne,pe,N.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,N.width,N.height,N.depth,0,ne,pe,N.data);else if(E.isData3DTexture)ge?(ye&&t.texStorage3D(n.TEXTURE_3D,$e,se,N.width,N.height,N.depth),Qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,ne,pe,N.data)):t.texImage3D(n.TEXTURE_3D,0,se,N.width,N.height,N.depth,0,ne,pe,N.data);else if(E.isFramebufferTexture){if(ye)if(ge)t.texStorage2D(n.TEXTURE_2D,$e,se,N.width,N.height);else{let ve=N.width,Ne=N.height;for(let He=0;He<$e;He++)t.texImage2D(n.TEXTURE_2D,He,se,ve,Ne,0,ne,pe,null),ve>>=1,Ne>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let ve=n.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),N.parentNode!==ve)return ve.appendChild(N),u.add(E),ve.onpaint=Ne=>{let He=Ne.changedElements;for(let _t of u)He.includes(_t.image)&&(_t.needsUpdate=!0)},void ve.requestPaint();if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,N);else{let He=n.RGBA,_t=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,_t,ft,N)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(ge&&ye){let ve=K(Oe[0]);t.texStorage2D(n.TEXTURE_2D,$e,se,ve.width,ve.height)}for(let ve=0,Ne=Oe.length;ve<Ne;ve++)fe=Oe[ve],ge?Qe&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ne,pe,fe):t.texImage2D(n.TEXTURE_2D,ve,se,ne,pe,fe);E.generateMipmaps=!1}else if(ge){if(ye){let ve=K(N);t.texStorage2D(n.TEXTURE_2D,$e,se,ve.width,ve.height)}Qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,pe,N)}else t.texImage2D(n.TEXTURE_2D,0,se,ne,pe,N);_(E)&&E.mipmapsAutoUpdate===!0&&x(k),Q.__version=X.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function _e(T,E,L,k,U,X){let Q=a.convert(L.format,L.colorSpace),N=a.convert(L.type),ne=S(L.internalFormat,Q,N,L.normalized,L.colorSpace),pe=i.get(E),fe=i.get(L);if(fe.__renderTarget=E,!pe.__hasExternalTextures){let se=Math.max(1,E.width>>X),Oe=Math.max(1,E.height>>X);U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?t.texImage3D(U,X,ne,se,Oe,E.depth,0,Q,N,null):t.texImage2D(U,X,ne,se,Oe,0,Q,N,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Z(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,U,fe.__webglTexture,0,W(E)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,U,fe.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(T,E,L){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer){let k=E.depthTexture,U=k&&k.isDepthTexture?k.type:null,X=R(E.stencilBuffer,U),Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Z(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W(E),X,E.width,E.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,W(E),X,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,X,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,T)}else{let k=E.textures;for(let U=0;U<k.length;U++){let X=k[U],Q=a.convert(X.format,X.colorSpace),N=a.convert(X.type),ne=S(X.internalFormat,Q,N,X.normalized,X.colorSpace);Z(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W(E),ne,E.width,E.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,W(E),ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(T,E,L){let k=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=i.get(E.depthTexture);U.__renderTarget=E;let X=k?E.depthTexture.image[0]:E.depthTexture.image;U.__webglTexture&&X.width===E.width&&X.height===E.height||(X.width=E.width,X.height=E.height,E.depthTexture.needsUpdate=!0),k?j(E.depthTexture,0):O(E.depthTexture,0);let Q=U.__webglTexture,N=W(E),ne=k?n.TEXTURE_CUBE_MAP_POSITIVE_X+L:n.TEXTURE_2D,pe=E.depthTexture.format===dr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ka)Z(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ne,Q,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ne,Q,0);else{if(E.depthTexture.format!==dr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");Z(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ne,Q,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ne,Q,0)}}function Ce(T){let E=i.get(T),L=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let k=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),k){let U=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,k.removeEventListener("dispose",U)};k.addEventListener("dispose",U),E.__depthDisposeCallback=U}E.__boundDepthTexture=k}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(L)for(let k=0;k<6;k++)Se(E.__webglFramebuffer[k],T,k);else T.texture.mipmaps.length>0?Se(E.__webglFramebuffer[0],T,0):Se(E.__webglFramebuffer,T,0);else if(L){E.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[k]),E.__webglDepthbuffer[k]===void 0)E.__webglDepthbuffer[k]=n.createRenderbuffer(),de(E.__webglDepthbuffer[k],T,!1);else{let U=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,X)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),de(E.__webglDepthbuffer,T,!1);else{let k=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,U)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let $=[];function W(T){return Math.min(r.maxSamples,T.samples)}function Z(T){let E=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function P(T,E){let L=T.colorSpace,k=T.format,U=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||L!==_i&&L!==kr&&(Xe.getTransfer(L)===gt?k===jn&&U===$i||Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",L)),E}function K(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=Y;return T>=r.maxTextures&&Pe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,T},this.resetTextureUnits=function(){Y=0},this.getTextureUnits=function(){return Y},this.setTextureUnits=function(T){Y=T},this.setTexture2D=O,this.setTexture2DArray=function(T,E){let L=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version?ue(L,T,E):(T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+E))},this.setTexture3D=function(T,E){let L=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version?ue(L,T,E):t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+E)},this.setTextureCube=j,this.rebindTextures=function(T,E,L){let k=i.get(T);E!==void 0&&_e(k.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Ce(T)},this.setupRenderTarget=function(T){let E=T.texture,L=i.get(T),k=i.get(E);T.addEventListener("dispose",F),D(T);let U=T.textures,X=T.isWebGLCubeRenderTarget===!0,Q=U.length>1;if(Q||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=E.version,s.memory.textures++),X){L.__webglFramebuffer=[];for(let N=0;N<6;N++)if(E.mipmaps.length>0){L.__webglFramebuffer[N]=[];for(let ne=0;ne<E.mipmaps.length;ne++)L.__webglFramebuffer[N][ne]=n.createFramebuffer()}else L.__webglFramebuffer[N]=n.createFramebuffer()}else{if(E.mipmaps.length>0){L.__webglFramebuffer=[];for(let N=0;N<E.mipmaps.length;N++)L.__webglFramebuffer[N]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(Q)for(let N=0,ne=U.length;N<ne;N++){let pe=i.get(U[N]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&Z(T)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let N=0;N<U.length;N++){let ne=U[N];L.__webglColorRenderbuffer[N]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[N]);let pe=a.convert(ne.format,ne.colorSpace),fe=a.convert(ne.type),se=S(ne.internalFormat,pe,fe,ne.normalized,ne.colorSpace,T.isXRRenderTarget===!0),Oe=W(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,se,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,L.__webglColorRenderbuffer[N])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),de(L.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),te(n.TEXTURE_CUBE_MAP,E);for(let N=0;N<6;N++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)_e(L.__webglFramebuffer[N][ne],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,ne);else _e(L.__webglFramebuffer[N],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);_(E)?x(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Q){for(let N=0,ne=U.length;N<ne;N++){let pe=U[N],fe=i.get(pe),se=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,fe.__webglTexture),te(se,pe),_e(L.__webglFramebuffer,T,pe,n.COLOR_ATTACHMENT0+N,se,0),_(pe)&&x(se)}t.unbindTexture()}else{let N=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,k.__webglTexture),te(N,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)_e(L.__webglFramebuffer[ne],T,E,n.COLOR_ATTACHMENT0,N,ne);else _e(L.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,N,0);_(E)?x(N):E.mipmaps.length>0&&n.texParameteri(N,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ce(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let L=0,k=E.length;L<k;L++){let U=E[L];if(_(U)&&U.mipmapsAutoUpdate===!0){let X=M(T),Q=i.get(U).__webglTexture;t.bindTexture(X,Q),x(X),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(Z(T)===!1){let E=T.textures,L=T.width,k=T.height,U=n.COLOR_BUFFER_BIT,X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=i.get(T),N=E.length>1;if(N)for(let ne=0;ne<E.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let ne=0;ne<E.length;ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),N){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ne]);let pe=i.get(E[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,L,k,0,0,L,k,U,n.NEAREST),l===!0&&($.length=0,$.push(n.COLOR_ATTACHMENT0+ne),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&$.push(X),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),N)for(let ne=0;ne<E.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ne]);let pe=i.get(E[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let E=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Z,this.dispose=function(){for(let T of d){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):z(E))}d.clear(),u.clear()}}function qS(n,e){return{convert:function(t,i=kr){let r,a=Xe.getTransfer(i);if(t===$i)return n.UNSIGNED_BYTE;if(t===Qu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===ed)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Bg)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===kg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Ug)return n.BYTE;if(t===zg)return n.SHORT;if(t===xo)return n.UNSIGNED_SHORT;if(t===Zu)return n.INT;if(t===ur)return n.UNSIGNED_INT;if(t===Hn)return n.FLOAT;if(t===fn)return n.HALF_FLOAT;if(t===Gg)return n.ALPHA;if(t===Vg)return n.RGB;if(t===jn)return n.RGBA;if(t===Ka)return n.DEPTH_COMPONENT;if(t===dr)return n.DEPTH_STENCIL;if(t===Hg)return n.RED;if(t===td)return n.RED_INTEGER;if(t===Br)return n.RG;if(t===id)return n.RG_INTEGER;if(t===nd)return n.RGBA_INTEGER;if(t===Ac||t===Rc||t===Cc||t===Pc)if(a===gt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Ac)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Ac)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Rc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Pc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===rd||t===ad||t===sd||t===od){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===rd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ad)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===sd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===od)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ld||t===cd||t===hd||t===ud||t===dd||t===Lc||t===pd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===ld||t===cd)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===hd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===ud)return r.COMPRESSED_R11_EAC;if(t===dd)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Lc)return r.COMPRESSED_RG11_EAC;if(t===pd)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===fd||t===md||t===gd||t===bd||t===vd||t===_d||t===xd||t===yd||t===Md||t===Sd||t===Ed||t===Td||t===wd||t===Ad){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===fd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===md)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===gd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===bd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===vd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===_d)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===xd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===yd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Md)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Sd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ed)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Td)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===wd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ad)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Rd||t===Cd||t===Pd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Rd)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Cd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Pd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ld||t===Id||t===Ic||t===Dd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ld)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Id)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Dd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===zr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var XS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YS=`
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

}`,hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:XS,fragmentShader:YS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Na(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},up=class extends Yi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,b=typeof XRWebGLBinding<"u",g=new hp,m={},v=t.getContextAttributes(),_=null,x=null,M=[],S=[],R=new ae,I=null,D=null,C=new It;C.viewport=new dt;let q=new It;q.viewport=new dt;let F=[C,q],z=new xc,H=null,J=null;function Y(te){let le=S.indexOf(te.inputSource);if(le===-1)return;let ce=M[le];ce!==void 0&&(ce.update(te.inputSource,te.frame,c||s),ce.dispatchEvent({type:te.type,data:te.inputSource}))}function O(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",j);for(let te=0;te<M.length;te++){let le=S[te];le!==null&&(S[te]=null,M[te].disconnect(le))}H=null,J=null,g.reset();for(let te in m)delete m[te];if(e.setRenderTarget(_),p=null,f=null,u=null,r=null,x=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(R.width,R.height,!1),D!==null){let te=D.camera;te.fov=D.fov,te.zoom=D.zoom,te.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}function j(te){for(let le=0;le<te.removed.length;le++){let ce=te.removed[le],ue=S.indexOf(ce);ue>=0&&(S[ue]=null,M[ue].disconnect(ce))}for(let le=0;le<te.added.length;le++){let ce=te.added[le],ue=S.indexOf(ce);if(ue===-1){for(let de=0;de<M.length;de++){if(de>=S.length){S.push(ce),ue=de;break}if(S[de]===null){S[de]=ce,ue=de;break}}if(ue===-1)break}let _e=M[ue];_e&&_e.connect(ce)}}function oe(te,le){le===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(le.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let le=M[te];return le===void 0&&(le=new wa,M[te]=le),le.getTargetRaySpace()},this.getControllerGrip=function(te){let le=M[te];return le===void 0&&(le=new wa,M[te]=le),le.getGripSpace()},this.getHand=function(te){let le=M[te];return le===void 0&&(le=new wa,M[te]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(te){a=te,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",O),r.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(R),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ce=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?dr:Ka,ce=v.stencil?zr:ur);let _e={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(_e),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Ti(f.textureWidth,f.textureHeight,{format:jn,type:$i,depthTexture:new Bn(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ti(p.framebufferWidth,p.framebufferHeight,{format:jn,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(te){if(r===null)return;let le=te.near,ce=te.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),z.near=q.near=C.near=le,z.far=q.far=C.far=ce,H===z.near&&J===z.far||(r.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,J=z.far),z.layers.mask=6|te.layers.mask,C.layers.mask=-5&z.layers.mask,q.layers.mask=-3&z.layers.mask;let ue=te.parent,_e=z.cameras;oe(z,ue);for(let de=0;de<_e.length;de++)oe(_e[de],ue);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&te.isPerspectiveCamera&&(D={camera:te,fov:te.fov,zoom:te.zoom}),(function(de,Se,Ce){Ce===null?de.matrix.copy(Se.matrixWorld):(de.matrix.copy(Ce.matrixWorld),de.matrix.invert(),de.matrix.multiply(Se.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Se.projectionMatrix),de.projectionMatrixInverse.copy(Se.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=2*wr*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)})(te,z,ue)},this.getCamera=function(){return z},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(te){return m[te]};let he=null,me=new C0;me.setAnimationLoop(function(te,le){if(h=le.getViewerPose(c||s),d=le,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ue=!1;ce.length!==z.cameras.length&&(z.cameras.length=0,ue=!0);for(let de=0;de<ce.length;de++){let Se=ce[de],Ce=null;if(p!==null)Ce=p.getViewport(Se);else{let W=u.getViewSubImage(f,Se);Ce=W.viewport,de===0&&(e.setRenderTargetTextures(x,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(x))}let $=F[de];$===void 0&&($=new It,$.layers.enable(de),$.viewport=new dt,F[de]=$),$.matrix.fromArray(Se.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Se.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),de===0&&(z.matrix.copy($.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ue===!0&&z.cameras.push($)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let de=u.getDepthInformation(ce[0]);de&&de.isValid&&de.texture&&g.init(de,r.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let de=0;de<ce.length;de++){let Se=ce[de].camera;if(Se){let Ce=m[Se];Ce||(Ce=new Zs,m[Se]=Ce);let $=u.getCameraImage(Se);Ce.sourceTexture=$}}}}for(let ce=0;ce<M.length;ce++){let ue=S[ce],_e=M[ce];ue!==null&&_e!==void 0&&_e.update(ue,le,c||s)}he&&he(te,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),d=null}),this.setAnimationLoop=function(te){he=te},this.dispose=function(){}}},KS=new Ie,U0=new Be;function JS(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Xt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Xt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(KS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(U0),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Yd(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?i(r,a):a.isMeshLambertMaterial?(i(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function $S(n,e,t,i){let r={},a={};function s(u,f,p,d){if((function(b,g,m,v){let _=b.value,x=g+"_"+m;if(Array.isArray(_)){v[x]===void 0&&(v[x]=[]);let M=v[x],S=!1;for(let R=0;R<_.length;R++)l(_[R],M,R)===!0&&(S=!0);return S}return l(_,v,x)})(u,f,p,d)===!0){let b=u.__offset,g=u.value;if(Array.isArray(g)){let m=0;for(let v=0;v<g.length;v++){let _=g[v],x=c(_,!0);o(_,u.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,u.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,u.__data)}}function o(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.deleteBuffer(r[f.id]),delete r[f.id],delete a[f.id]}return{bind:function(u,f){let p=f.program;i.uniformBlockBinding(u,p,r[u.id])},update:function(u,f){let p=r[u.id];p===void 0&&((function(g){let m=g.uniforms,v=0,_=16;for(let M=0,S=m.length;M<S;M++){let R=Array.isArray(m[M])?m[M]:[m[M]];for(let I=0,D=R.length;I<D;I++){let C=R[I],q=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(m[M])||Array.isArray(C.value),z=v;for(let J=0,Y=q.length;J<Y;J++){let O=c(q[J],F),j=v%_,oe=j%O.boundary,he=j+oe;v+=oe,he!==0&&_-he<O.storage&&(v+=_-he),J===0&&(z=v),v+=O.storage}let H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((v-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let x=v%_;x>0&&(v+=_-x),g.__size=v,g.__cache={}})(u),p=(function(g){let m=n.createBuffer(),v=g.__size,_=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,m),n.bufferData(n.UNIFORM_BUFFER,v,_),n.bindBuffer(n.UNIFORM_BUFFER,null),m})(u),r[u.id]=p,u.addEventListener("dispose",h));let d=f.program;i.updateUBOMapping(u,d);let b=e.render.frame;a[u.id]!==b&&((function(g){let m=r[g.id],v=g.uniforms,_=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let x=0,M=v.length;x<M;x++){let S=v[x];if(Array.isArray(S))for(let R=0,I=S.length;R<I;R++)s(S[R],x,R,_);else s(S,x,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=b)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);r={},a={}}}}U0.set(-1,0,0,0,1,0,0,0,1);var ZS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function QS(){return mn===null&&(mn=new Ca(ZS,16,16,Br,fn),mn.name="DFG_LUT",mn.minFilter=li,mn.magFilter=li,mn.wrapS=Xa,mn.wrapT=Xa,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var zc=class{constructor(e={}){let{canvas:t=Jg(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=$i}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let b=p,g=new Set([nd,id,td]),m=new Set([$i,ur,xo,zr,Qu,ed]),v=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,S=null,R=[],I=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,q=!1,F=null,z=null,H=null,J=null;this._outputColorSpace=Ai;let Y=0,O=0,j=null,oe=-1,he=null,me=new dt,te=new dt,le=null,ce=new Re(0),ue=0,_e=t.width,de=t.height,Se=1,Ce=null,$=null,W=new dt(0,0,_e,de),Z=new dt(0,0,_e,de),P=!1,K=new zn,T=new qs,E=!1,L=!1,k=new Ie,U=new w,X=new dt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function ne(){return j===null?Se:1}let pe,fe,se,Oe,ge,ye,Qe,$e,ve,Ne,He,_t,ft,St,Et,we,et,Ze,ii,jt,Lt,ni,En,G=i;function il(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Nh,!1),t.addEventListener("webglcontextrestored",Oh,!1),t.addEventListener("webglcontextcreationerror",Fh,!1),G===null){let V="webgl2";if(G=il(V,A),G===null)throw il(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dh()}catch(A){throw t.removeEventListener("webglcontextlost",Nh,!1),t.removeEventListener("webglcontextrestored",Oh,!1),t.removeEventListener("webglcontextcreationerror",Fh,!1),ze("WebGLRenderer: "+A.message),A}function Dh(){pe=new uM(G),pe.init(),Lt=new qS(G,pe),fe=new nM(G,pe,e,Lt),se=new jS(G,pe),fe.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),z=G.createFramebuffer(),H=G.createFramebuffer(),J=G.createFramebuffer(),Oe=new fM(G),ge=new PS,ye=new WS(G,pe,se,ge,fe,Lt,Oe),Qe=new hM(C),$e=new _x(G),ni=new tM(G,$e),ve=new dM(G,$e,Oe,ni),Ne=new gM(G,ve,$e,ni,Oe),Ze=new mM(G,fe,ye),Et=new rM(ge),He=new CS(C,Qe,pe,fe,ni,Et),_t=new JS(C,ge),ft=new IS,St=new zS(pe),et=new eM(C,Qe,se,Ne,d,l),we=new HS(C,Ne,fe),En=new $S(G,Oe,fe,se),ii=new iM(G,pe,Oe),jt=new pM(G,pe,Oe),Oe.programs=He.programs,C.capabilities=fe,C.extensions=pe,C.properties=ge,C.renderLists=ft,C.shadowMap=we,C.state=se,C.info=Oe}b!==$i&&(D=new vM(b,t.width,t.height,o,r,a));let Ft=new up(C,G);function Nh(A){A.preventDefault(),Us("WebGLRenderer: Context Lost."),q=!0}function Oh(){Us("WebGLRenderer: Context Restored."),q=!1;let A=Oe.autoReset,V=we.enabled,ee=we.autoUpdate,re=we.needsUpdate,ie=we.type;Dh(),Oe.autoReset=A,we.enabled=V,we.autoUpdate=ee,we.needsUpdate=re,we.type=ie}function Fh(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Of(A){let V=A.target;V.removeEventListener("dispose",Of),(function(ee){(function(re){let ie=ge.get(re).programs;ie!==void 0&&(ie.forEach(function(be){He.releaseProgram(be)}),re.isShaderMaterial&&He.releaseShaderCache(re))})(ee),ge.remove(ee)})(V)}function Ff(A,V,ee,re){F!==null&&A.isNodeMaterial&&F.setObject(re,A),E===!0&&Et.setState(A,ee,!1),A.transparent===!0&&A.side===oi&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,ps(A,V,re),A.side=hr,A.needsUpdate=!0,ps(A,V,re),A.side=oi):ps(A,V,re)}this.xr=Ft,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(A){A!==void 0&&(Se=A,this.setSize(_e,de,!1))},this.getSize=function(A){return A.set(_e,de)},this.setSize=function(A,V,ee=!0){Ft.isPresenting?Pe("WebGLRenderer: Can't change size while VR device is presenting."):(_e=A,de=V,t.width=Math.floor(A*Se),t.height=Math.floor(V*Se),ee===!0&&(t.style.width=A+"px",t.style.height=V+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,V))},this.getDrawingBufferSize=function(A){return A.set(_e*Se,de*Se).floor()},this.setDrawingBufferSize=function(A,V,ee){_e=A,de=V,Se=ee,t.width=Math.floor(A*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(b!==$i){if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])}else ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy(W)},this.setViewport=function(A,V,ee,re){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,V,ee,re),se.viewport(me.copy(W).multiplyScalar(ne()).round())},this.getScissor=function(A){return A.copy(Z)},this.setScissor=function(A,V,ee,re){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,V,ee,re),se.scissor(te.copy(Z).multiplyScalar(ne()).round())},this.getScissorTest=function(){return P},this.setScissorTest=function(A){se.setScissorTest(P=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){$=A},this.getClearColor=function(A){return A.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,ee=!0){let re=0;if(A){let ie=!1;if(j!==null){let be=j.texture.format;ie=g.has(be)}if(ie){let be=j.texture.type,Me=m.has(be),Ee=et.getClearColor(),Te=et.getClearAlpha(),Fe=Ee.r,nt=Ee.g,ot=Ee.b;Me?(v[0]=Fe,v[1]=nt,v[2]=ot,v[3]=Te,G.clearBufferuiv(G.COLOR,0,v)):(_[0]=Fe,_[1]=nt,_[2]=ot,_[3]=Te,G.clearBufferiv(G.COLOR,0,_))}else re|=G.COLOR_BUFFER_BIT}V&&(re|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(re|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&G.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Nh,!1),t.removeEventListener("webglcontextrestored",Oh,!1),t.removeEventListener("webglcontextcreationerror",Fh,!1),et.dispose(),ft.dispose(),St.dispose(),ye.dispose(),ge.dispose(),Qe.dispose(),Ne.dispose(),ve.dispose(),ni.dispose(),En.dispose(),He.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Uf),Ft.removeEventListener("sessionend",zf),_r.stop()},this.renderBufferDirect=function(A,V,ee,re,ie,be){V===null&&(V=Q);let Me=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ee=(function(it,xt,$t,Ge,Ve){xt.isScene!==!0&&(xt=Q),ye.resetTextureUnits();let Gi=xt.fog,Bh=Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial||Ge.isMeshPhongMaterial?xt.environment:null,fs=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xe.workingColorSpace,ms=Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial&&!Ge.envMap||Ge.isMeshPhongMaterial&&!Ge.envMap,nn=Qe.get(Ge.envMap||Bh,ms),Zr=Ge.vertexColors===!0&&!!$t.attributes.color&&$t.attributes.color.itemSize===4,Tn=!!$t.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),kh=!!$t.morphAttributes.position,Qr=!!$t.morphAttributes.normal,zv=!!$t.morphAttributes.color,Gh=pn;Ge.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(Gh=C.toneMapping));let qf=$t.morphAttributes.position||$t.morphAttributes.normal||$t.morphAttributes.color,Bv=qf!==void 0?qf.length:0,We=ge.get(Ge),wn=S.state.lights;if(E===!0&&(L===!0||it!==he)){let bt=it===he&&Ge.id===oe;Et.setState(Ge,it,bt)}let Vi=!1,Vh=!1;Ge.version===We.__version?We.needsLights&&We.lightsStateVersion!==wn.state.version||Ve.isBatchedMesh&&We.batching===!1?Vi=!0:Ve.isBatchedMesh||We.batching!==!0?Ve.isBatchedMesh&&We.batchingColor===!0&&Ve._colorsTexture===null||Ve.isBatchedMesh&&We.batchingColor===!1&&Ve._colorsTexture!==null||Ve.isInstancedMesh&&We.instancing===!1?Vi=!0:Ve.isInstancedMesh||We.instancing!==!0?Ve.isSkinnedMesh&&We.skinning===!1?Vi=!0:Ve.isSkinnedMesh||We.skinning!==!0?Ve.isInstancedMesh&&We.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&We.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&We.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&We.instancingMorph===!1&&Ve.morphTexture!==null||We.envMap!==nn||Ge.fog===!0&&We.fog!==Gi?Vi=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===Et.numPlanes&&We.numIntersection===Et.numIntersection?We.vertexAlphas!==Zr||We.vertexTangents!==Tn||We.morphTargets!==kh||We.morphNormals!==Qr||We.morphColors!==zv||We.morphTargetsCount!==Bv||We.numLightProbeGrids!==Vf(S.state.lightProbeGridArray)?Vi=!0:We.outputColorSpace===fs&&We.toneMapping===Gh||(Vh=!0):Vi=!0:Vi=!0:Vi=!0:Vi=!0:(Vi=!0,We.__version=Ge.version);let $n=We.currentProgram;Vi!==!0&&Vh!==!0||($n=Vh===!0?(function(bt,Di,Hi,bs,Yf){let xr=ge.get(bt),Kf=xr.currentProgram.id+","+bs+","+Yf,vs=xr.programVariants.get(Kf);return vs===void 0?(vs=ps(bt,Di,Hi),xr.programVariants.set(Kf,vs)):(xr.currentProgram=vs,xr.uniformsList=null,xr.outputColorSpace=bs,xr.toneMapping=Yf),vs})(Ge,xt,Ve,fs,Gh):ps(Ge,xt,Ve),F&&Ge.isNodeMaterial&&F.onUpdateProgram(Ge,$n,We));let Xf=!1,gs=!1,Hh=!1,yt=$n.getUniforms(),Li=We.uniforms;if(se.useProgram($n.program)&&(Xf=!0,gs=!0,Hh=!0),Ge.id!==oe&&(oe=Ge.id,gs=!0),Xf||he!==it){se.buffers.depth.getReversed()&&it.reversedDepth!==!0&&(it._reversedDepth=!0,it.updateProjectionMatrix()),yt.setValue(G,"projectionMatrix",it.projectionMatrix),yt.setValue(G,"viewMatrix",it.matrixWorldInverse);let bt=yt.map.cameraPosition;bt!==void 0&&bt.setValue(G,U.setFromMatrixPosition(it.matrixWorld)),fe.logarithmicDepthBuffer&&yt.setValue(G,"logDepthBufFC",2/(Math.log(it.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&yt.setValue(G,"isOrthographic",it.isOrthographicCamera===!0),he!==it&&(he=it,gs=!0,Hh=!0)}if(We.needsLights&&(wn.state.sunShadowMap.length>0&&yt.setValue(G,"sunShadowMap",wn.state.sunShadowMap,ye),wn.state.directionalShadowMap.length>0&&yt.setValue(G,"directionalShadowMap",wn.state.directionalShadowMap,ye),wn.state.spotShadowMap.length>0&&yt.setValue(G,"spotShadowMap",wn.state.spotShadowMap,ye),wn.state.pointShadowMap.length>0&&yt.setValue(G,"pointShadowMap",wn.state.pointShadowMap,ye)),Ve.isSkinnedMesh){yt.setOptional(G,Ve,"bindMatrix"),yt.setOptional(G,Ve,"bindMatrixInverse");let bt=Ve.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),yt.setValue(G,"boneTexture",bt.boneTexture,ye))}Ve.isBatchedMesh&&(yt.setOptional(G,Ve,"batchingTexture"),yt.setValue(G,"batchingTexture",Ve._matricesTexture,ye),yt.setOptional(G,Ve,"batchingIdTexture"),yt.setValue(G,"batchingIdTexture",Ve._indirectTexture,ye),yt.setOptional(G,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&yt.setValue(G,"batchingColorTexture",Ve._colorsTexture,ye));let jh=$t.morphAttributes;if(jh.position===void 0&&jh.normal===void 0&&jh.color===void 0||Ze.update(Ve,$t,$n),(gs||We.receiveShadow!==Ve.receiveShadow)&&(We.receiveShadow=Ve.receiveShadow,yt.setValue(G,"receiveShadow",Ve.receiveShadow)),(Ge.isMeshStandardMaterial||Ge.isMeshLambertMaterial||Ge.isMeshPhongMaterial)&&Ge.envMap===null&&xt.environment!==null&&(Li.envMapIntensity.value=xt.environmentIntensity),Li.dfgLUT!==void 0&&(Li.dfgLUT.value=QS()),gs){if(yt.setValue(G,"toneMappingExposure",C.toneMappingExposure),We.needsLights&&(yi=Hh,(Ii=Li).ambientLightColor.needsUpdate=yi,Ii.lightProbe.needsUpdate=yi,Ii.sunLights.needsUpdate=yi,Ii.sunLightShadows.needsUpdate=yi,Ii.directionalLights.needsUpdate=yi,Ii.directionalLightShadows.needsUpdate=yi,Ii.pointLights.needsUpdate=yi,Ii.pointLightShadows.needsUpdate=yi,Ii.spotLights.needsUpdate=yi,Ii.spotLightShadows.needsUpdate=yi,Ii.rectAreaLights.needsUpdate=yi,Ii.hemisphereLights.needsUpdate=yi),Gi&&Ge.fog===!0&&_t.refreshFogUniforms(Li,Gi),_t.refreshMaterialUniforms(Li,Ge,Se,de,S.state.transmissionRenderTarget[it.id]),We.needsLights&&We.numLightProbeGrids>0){let bt=x,Di=0;for(let Hi of S.state.lightProbeGridArray)Hi.texture!==null&&(bt.textures[Di]=Hi.texture,bt.min[Di]=Hi.boundingBox.min,bt.max[Di]=Hi.boundingBox.max,bt.resolution[Di]=Hi.resolution,Di++);for(let Hi in bt)bt[Hi].length=Di;Li.probesSH.value=bt.textures,Li.probesMin.value=bt.min,Li.probesMax.value=bt.max,Li.probesResolution.value=bt.resolution}$a.upload(G,Hf(We),Li,ye)}var Ii,yi;if(Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&($a.upload(G,Hf(We),Li,ye),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&yt.setValue(G,"center",Ve.center),yt.setValue(G,"modelViewMatrix",Ve.modelViewMatrix),yt.setValue(G,"normalMatrix",Ve.normalMatrix),yt.setValue(G,"modelMatrix",Ve.matrixWorld),Ge.uniformsGroups!==void 0){let bt=Ge.uniformsGroups;for(let Di=0,Hi=bt.length;Di<Hi;Di++){let bs=bt[Di];En.update(bs,$n),En.bind(bs,$n)}}return $n})(A,V,ee,re,ie);se.setMaterial(re,Me);let Te=ee.index,Fe=1;if(re.wireframe===!0){if(Te=ve.getWireframeAttribute(ee),Te===void 0)return;Fe=2}let nt=ee.drawRange,ot=ee.attributes.position,Ae=nt.start*Fe,tt=(nt.start+nt.count)*Fe;be!==null&&(Ae=Math.max(Ae,be.start*Fe),tt=Math.min(tt,(be.start+be.count)*Fe)),Te!==null?(Ae=Math.max(Ae,0),tt=Math.min(tt,Te.count)):ot!=null&&(Ae=Math.max(Ae,0),tt=Math.min(tt,ot.count));let Wt=tt-Ae;if(Wt<0||Wt===1/0)return;let Tt;ni.setup(ie,re,Ee,ee,Te);let wt=ii;if(Te!==null&&(Tt=$e.get(Te),wt=jt,wt.setIndex(Tt)),ie.isMesh)re.wireframe===!0?(se.setLineWidth(re.wireframeLinewidth*ne()),wt.setMode(G.LINES)):wt.setMode(G.TRIANGLES);else if(ie.isLine){let it=re.linewidth;it===void 0&&(it=1),se.setLineWidth(it*ne()),ie.isLineSegments?wt.setMode(G.LINES):ie.isLineLoop?wt.setMode(G.LINE_LOOP):wt.setMode(G.LINE_STRIP)}else ie.isPoints?wt.setMode(G.POINTS):ie.isSprite&&wt.setMode(G.TRIANGLES);if(ie.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))wt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let it=ie._multiDrawStarts,xt=ie._multiDrawCounts,$t=ie._multiDrawCount,Ge=Te?$e.get(Te).bytesPerElement:1,Ve=ge.get(re).currentProgram.getUniforms();for(let Gi=0;Gi<$t;Gi++)Ve.setValue(G,"_gl_DrawID",Gi),wt.render(it[Gi]/Ge,xt[Gi])}else if(ie.isInstancedMesh)wt.renderInstances(Ae,Wt,ie.count);else if(ee.isInstancedBufferGeometry){let it=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,xt=Math.min(ee.instanceCount,it);wt.renderInstances(Ae,Wt,xt)}else wt.render(Ae,Wt)},this.compile=function(A,V,ee=null){ee===null&&(ee=A),F!==null&&F.renderStart(A,V,ee),S=St.get(ee),S.init(V),I.push(S),ee.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(S.pushLight(ie),ie.castShadow&&S.pushShadow(ie))}),A!==ee&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(S.pushLight(ie),ie.castShadow&&S.pushShadow(ie))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),L=this.localClippingEnabled,E=Et.init(this.clippingPlanes,L),E===!0&&Et.setGlobalState(this.clippingPlanes,V),F!==null&&we.render(S.state.shadowsArray,ee,V);let re=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let be=ie.material;if(be)if(Array.isArray(be))for(let Me=0;Me<be.length;Me++){let Ee=be[Me];Ff(Ee,ee,V,ie),re.add(Ee)}else Ff(be,ee,V,ie),re.add(be)}),S=I.pop(),F!==null&&F.renderEnd(),re},this.compileAsync=function(A,V,ee=null){let re=this.compile(A,V,ee);return new Promise(ie=>{function be(){re.forEach(function(Me){let Ee=ge.get(Me).currentProgram;(Ee===void 0||Ee.isReady())&&re.delete(Me)}),re.size!==0?setTimeout(be,10):ie(A)}pe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Uh=null;function Uf(){_r.stop()}function zf(){_r.start()}let _r=new C0;function zh(A,V,ee,re){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let be=V.isArrayCamera?T:K;if(!A.frustumCulled||A.intersectsFrustum(be)){re&&X.setFromMatrixPosition(A.matrixWorld).applyMatrix4(k);let Me=Ne.update(A),Ee=A.material;Ee.visible&&M.push(A,Me,Ee,ee,X.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let be=V.isArrayCamera?T:K;if(!A.frustumCulled||A.intersectsFrustum(be)){let Me=Ne.update(A),Ee=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),X.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),X.copy(Me.boundingSphere.center)),X.applyMatrix4(A.matrixWorld).applyMatrix4(k)),Array.isArray(Ee)){let Te=Me.groups;for(let Fe=0,nt=Te.length;Fe<nt;Fe++){let ot=Te[Fe],Ae=Ee[ot.materialIndex];Ae&&Ae.visible&&M.push(A,Me,Ae,ee,X.z,ot,V)}}else Ee.visible&&M.push(A,Me,Ee,ee,X.z,null,V)}}}let ie=A.children;for(let be=0,Me=ie.length;be<Me;be++)zh(ie[be],V,ee,re)}function Bf(A,V,ee,re){let{opaque:ie,transmissive:be,transparent:Me}=A;S.setupLightsView(ee),E===!0&&Et.setGlobalState(C.clippingPlanes,ee),re&&se.viewport(me.copy(re)),ie.length>0&&nl(ie,V,ee),be.length>0&&nl(be,V,ee),Me.length>0&&nl(Me,V,ee),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function kf(A,V,ee,re){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[re.id]===void 0){let ot=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[re.id]=new Ti(1,1,{generateMipmaps:!0,type:ot?fn:$i,minFilter:Ji,samples:Math.max(4,fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ie=S.state.transmissionRenderTarget[re.id],be=re.viewport||me;ie.setSize(be.z*C.transmissionResolutionScale,be.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Te=C.getActiveMipmapLevel();C.setRenderTarget(ie),C.getClearColor(ce),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),N&&et.render(ee);let Fe=C.toneMapping;C.toneMapping=pn;let nt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),S.setupLightsView(re),E===!0&&Et.setGlobalState(C.clippingPlanes,re),nl(A,ee,re),ye.updateMultisampleRenderTarget(ie),ye.updateRenderTargetMipmap(ie),pe.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Ae=0,tt=V.length;Ae<tt;Ae++){let Wt=V[Ae],{object:Tt,geometry:wt,material:it,group:xt}=Wt;if(it.side===oi&&Tt.layers.test(re.layers)){let $t=it.side;it.side=Xt,it.needsUpdate=!0,Gf(Tt,ee,re,wt,it,xt),it.side=$t,it.needsUpdate=!0,ot=!0}}ot===!0&&(ye.updateMultisampleRenderTarget(ie),ye.updateRenderTargetMipmap(ie))}C.setRenderTarget(Me,Ee,Te),C.setClearColor(ce,ue),nt!==void 0&&(re.viewport=nt),C.toneMapping=Fe}function nl(A,V,ee){let re=V.isScene===!0?V.overrideMaterial:null;for(let ie=0,be=A.length;ie<be;ie++){let Me=A[ie],{object:Ee,geometry:Te,group:Fe}=Me,nt=Me.material;nt.allowOverride===!0&&re!==null&&(nt=re),Ee.layers.test(ee.layers)&&Gf(Ee,V,ee,Te,nt,Fe)}}function Gf(A,V,ee,re,ie,be){F!==null&&ie.isNodeMaterial&&F.setObject(A,ie),A.onBeforeRender(C,V,ee,re,ie,be),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(C,V,ee,re,A,be),ie.transparent===!0&&ie.side===oi&&ie.forceSinglePass===!1?(ie.side=Xt,ie.needsUpdate=!0,C.renderBufferDirect(ee,V,re,ie,A,be),ie.side=hr,ie.needsUpdate=!0,C.renderBufferDirect(ee,V,re,ie,A,be),ie.side=oi):C.renderBufferDirect(ee,V,re,ie,A,be),A.onAfterRender(C,V,ee,re,ie,be)}function Vf(A){let V=0;for(let ee of A)ee.texture!==null&&V++;return V}function ps(A,V,ee){V.isScene!==!0&&(V=Q);let re=ge.get(A),ie=S.state.lights,be=S.state.shadowsArray,Me=ie.state.version,Ee=He.getParameters(A,ie.state,be,V,ee,S.state.lightProbeGridArray),Te=He.getProgramCacheKey(Ee),Fe=re.programs;re.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,re.fog=V.fog;let nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;re.envMap=Qe.get(A.envMap||re.environment,nt),re.envMapRotation=re.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",Of),Fe=new Map,re.programs=Fe,re.programVariants=new Map);let ot=Fe.get(Te);if(ot!==void 0){if(re.currentProgram===ot&&re.lightsStateVersion===Me)return jf(A,Ee),ot}else Ee.uniforms=He.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,ee,Ee),A.onBeforeCompile(Ee,C),ot=He.acquireProgram(Ee,Te),Fe.set(Te,ot),re.uniforms=Ee.uniforms;let Ae=re.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ae.clippingPlanes=Et.uniform),jf(A,Ee),re.needsLights=(function(tt){return tt.isMeshLambertMaterial||tt.isMeshToonMaterial||tt.isMeshPhongMaterial||tt.isMeshStandardMaterial||tt.isShadowMaterial||tt.isShaderMaterial&&tt.lights===!0})(A),re.lightsStateVersion=Me,re.needsLights&&(Ae.ambientLightColor.value=ie.state.ambient,Ae.lightProbe.value=ie.state.probe,Ae.sunLights.value=ie.state.sun,Ae.sunLightShadows.value=ie.state.sunShadow,Ae.directionalLights.value=ie.state.directional,Ae.directionalLightShadows.value=ie.state.directionalShadow,Ae.spotLights.value=ie.state.spot,Ae.spotLightShadows.value=ie.state.spotShadow,Ae.rectAreaLights.value=ie.state.rectArea,Ae.ltc_1.value=ie.state.rectAreaLTC1,Ae.ltc_2.value=ie.state.rectAreaLTC2,Ae.pointLights.value=ie.state.point,Ae.pointLightShadows.value=ie.state.pointShadow,Ae.hemisphereLights.value=ie.state.hemi,Ae.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ae.sunShadowCascade.value=ie.state.sunShadowCascade,Ae.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ae.spotLightMatrix.value=ie.state.spotLightMatrix,Ae.spotLightMap.value=ie.state.spotLightMap,Ae.pointShadowMatrix.value=ie.state.pointShadowMatrix),re.numLightProbeGrids=Vf(S.state.lightProbeGridArray),re.currentProgram=ot,re.uniformsList=null,ot}function Hf(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=$a.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function jf(A,V){let ee=ge.get(A);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function Wf(A){let V=ge.get(A);return V.__readFormat===A.format&&V.__readType===A.type||(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=fe.textureFormatReadable(A.format),V.__typeReadable=fe.textureTypeReadable(A.type)),V}_r.setAnimationLoop(function(A){Uh&&Uh(A)}),typeof self<"u"&&_r.setContext(self),this.setAnimationLoop=function(A){Uh=A,Ft.setAnimationLoop(A),A===null?_r.stop():_r.start()},Ft.addEventListener("sessionstart",Uf),Ft.addEventListener("sessionend",zf),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0)return void ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(q===!0)return;F!==null&&F.renderStart(A,V);let ee=Ft.enabled===!0&&Ft.isPresenting===!0,re=D!==null&&(j===null||ee)&&D.begin(C,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ft.enabled!==!0||Ft.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(V),V=Ft.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,V,j),S=St.get(A,I.length),S.init(V),S.state.textureUnits=ye.getTextureUnits(),I.push(S),k.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?T.setFromArrayCamera(V):K.setFromProjectionMatrix(k,Vd,V.reversedDepth),L=this.localClippingEnabled,E=Et.init(this.clippingPlanes,L),M=ft.get(A,R.length),M.init(),R.push(M),this.info.render.frame++,Ft.enabled===!0&&Ft.isPresenting===!0){let be=C.xr.getDepthSensingMesh();be!==null&&zh(be,V,-1/0,C.sortObjects)}zh(A,V,0,C.sortObjects),M.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&M.sort(Ce,$),N=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,N&&et.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),E===!0&&Et.beginShadows();let ie=S.state.shadowsArray;if(we.render(ie,A,V),E===!0&&Et.endShadows(),(re&&D.hasRenderPass())===!1){let be=M.opaque,Me=M.transmissive;if(S.setupLights(),V.isArrayCamera){let Ee=V.cameras;if(Me.length>0)for(let Te=0,Fe=Ee.length;Te<Fe;Te++)kf(be,Me,A,Ee[Te]);N&&et.render(A);for(let Te=0,Fe=Ee.length;Te<Fe;Te++){let nt=Ee[Te];Bf(M,A,nt,nt.viewport)}}else Me.length>0&&kf(be,Me,A,V),N&&et.render(A),Bf(M,A,V)}j!==null&&O===0&&(ye.updateMultisampleRenderTarget(j),ye.updateRenderTargetMipmap(j)),re&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,V),ni.resetDefaultState(),oe=-1,he=null,I.pop(),I.length>0?(S=I[I.length-1],ye.setTextureUnits(S.state.textureUnits),E===!0&&Et.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,R.pop(),M=R.length>0?R[R.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,V,ee){let re=ge.get(A);re.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ge.get(A.texture).__webglTexture=V,ge.get(A.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ee,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let ee=ge.get(A);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,ee=0){j=A,Y=V,O=ee;let re=null,ie=!1,be=!1;if(A){let Me=ge.get(A);if(Me.__useDefaultFramebuffer!==void 0)return se.bindFramebuffer(G.FRAMEBUFFER,Me.__webglFramebuffer),me.copy(A.viewport),te.copy(A.scissor),le=A.scissorTest,se.viewport(me),se.scissor(te),se.setScissorTest(le),void(oe=-1);if(Me.__webglFramebuffer===void 0)ye.setupRenderTarget(A);else if(Me.__hasExternalTextures)ye.rebindTextures(A,ge.get(A.texture).__webglTexture,ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Fe=A.depthTexture;if(Me.__boundDepthTexture!==Fe){if(Fe!==null&&ge.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(A)}}let Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(be=!0);let Te=ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(re=Array.isArray(Te[V])?Te[V][ee]:Te[V],ie=!0):re=A.samples>0&&ye.useMultisampledRTT(A)===!1?ge.get(A).__webglMultisampledFramebuffer:Array.isArray(Te)?Te[ee]:Te,me.copy(A.viewport),te.copy(A.scissor),le=A.scissorTest}else me.copy(W).multiplyScalar(Se).floor(),te.copy(Z).multiplyScalar(Se).floor(),le=P;if(ee!==0&&(re=z),se.bindFramebuffer(G.FRAMEBUFFER,re)&&se.drawBuffers(A,re),se.viewport(me),se.scissor(te),se.setScissorTest(le),ie){let Me=ge.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Me.__webglTexture,ee)}else if(be){let Me=V;for(let Ee=0;Ee<A.textures.length;Ee++){let Te=ge.get(A.textures[Ee]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ee,Te.__webglTexture,ee,Me)}}else if(A!==null&&ee!==0){let Me=ge.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Me.__webglTexture,ee)}oe=-1},this.readRenderTargetPixels=function(A,V,ee,re,ie,be,Me,Ee=0){if(!A||!A.isWebGLRenderTarget)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me],Array.isArray(Te)&&(Te=Te[0])),Te){se.bindFramebuffer(G.FRAMEBUFFER,Te);try{let Fe=A.textures[Ee],nt=Fe.format,ot=Fe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let Ae=Wf(Fe);if(Ae.__formatReadable===!1)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=A.width-re&&ee>=0&&ee<=A.height-ie&&G.readPixels(V,ee,re,ie,Lt.convert(nt),Lt.convert(ot),be)}finally{let Fe=j!==null?ge.get(j).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,V,ee,re,ie,be,Me,Ee=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me],Array.isArray(Te)&&(Te=Te[0])),Te){if(V>=0&&V<=A.width-re&&ee>=0&&ee<=A.height-ie){se.bindFramebuffer(G.FRAMEBUFFER,Te);let Fe=A.textures[Ee],nt=Fe.format,ot=Fe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let Ae=Wf(Fe);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,tt),G.bufferData(G.PIXEL_PACK_BUFFER,be.byteLength,G.STREAM_READ),G.readPixels(V,ee,re,ie,Lt.convert(nt),Lt.convert(ot),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Wt=j!==null?ge.get(j).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,Wt);let Tt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zg(G,Tt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,tt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,be),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(tt),G.deleteSync(Tt),be}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,ee=0){let re=Math.pow(2,-ee),ie=Math.floor(A.image.width*re),be=Math.floor(A.image.height*re),Me=V!==null?V.x:0,Ee=V!==null?V.y:0;ye.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,ee,0,0,Me,Ee,ie,be),se.unbindTexture()},this.copyTextureToTexture=function(A,V,ee=null,re=null,ie=0,be=0){let Me,Ee,Te,Fe,nt,ot,Ae,tt,Wt,Tt=A.isCompressedTexture?A.mipmaps[be]:A.image;if(ee!==null)Me=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,Te=ee.isBox3?ee.max.z-ee.min.z:1,Fe=ee.min.x,nt=ee.min.y,ot=ee.isBox3?ee.min.z:0;else{let nn=Math.pow(2,-ie);Me=Math.floor(Tt.width*nn),Ee=Math.floor(Tt.height*nn),Te=A.isDataArrayTexture?Tt.depth:A.isData3DTexture?Math.floor(Tt.depth*nn):1,Fe=0,nt=0,ot=0}re!==null?(Ae=re.x,tt=re.y,Wt=re.z):(Ae=0,tt=0,Wt=0);let wt=Lt.convert(V.format),it=Lt.convert(V.type),xt;V.isData3DTexture?(ye.setTexture3D(V,0),xt=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ye.setTexture2DArray(V,0),xt=G.TEXTURE_2D_ARRAY):(ye.setTexture2D(V,0),xt=G.TEXTURE_2D),se.activeTexture(G.TEXTURE0),se.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),se.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),se.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let $t=se.getParameter(G.UNPACK_ROW_LENGTH),Ge=se.getParameter(G.UNPACK_IMAGE_HEIGHT),Ve=se.getParameter(G.UNPACK_SKIP_PIXELS),Gi=se.getParameter(G.UNPACK_SKIP_ROWS),Bh=se.getParameter(G.UNPACK_SKIP_IMAGES);se.pixelStorei(G.UNPACK_ROW_LENGTH,Tt.width),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Tt.height),se.pixelStorei(G.UNPACK_SKIP_PIXELS,Fe),se.pixelStorei(G.UNPACK_SKIP_ROWS,nt),se.pixelStorei(G.UNPACK_SKIP_IMAGES,ot);let fs=A.isDataArrayTexture||A.isData3DTexture,ms=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let nn=ge.get(A),Zr=ge.get(V),Tn=ge.get(nn.__renderTarget),kh=ge.get(Zr.__renderTarget);se.bindFramebuffer(G.READ_FRAMEBUFFER,Tn.__webglFramebuffer),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,kh.__webglFramebuffer);for(let Qr=0;Qr<Te;Qr++)fs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ge.get(A).__webglTexture,ie,ot+Qr),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ge.get(V).__webglTexture,be,Wt+Qr)),G.blitFramebuffer(Fe,nt,Fe+Me,nt+Ee,Ae,tt,Ae+Me,tt+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||ge.has(A)){let nn=ge.get(A),Zr=ge.get(V);se.bindFramebuffer(G.READ_FRAMEBUFFER,H),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,J);for(let Tn=0;Tn<Te;Tn++)fs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,nn.__webglTexture,ie,ot+Tn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,nn.__webglTexture,ie),ms?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Zr.__webglTexture,be,Wt+Tn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Zr.__webglTexture,be),ie!==0?G.blitFramebuffer(Fe,nt,Fe+Me,nt+Ee,Ae,tt,Ae+Me,tt+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):ms?G.copyTexSubImage3D(xt,be,Ae,tt,Wt+Tn,Fe,nt,Me,Ee):G.copyTexSubImage2D(xt,be,Ae,tt,Fe,nt,Me,Ee);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ms?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(xt,be,Ae,tt,Wt,Me,Ee,Te,wt,it,Tt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(xt,be,Ae,tt,Wt,Me,Ee,Te,wt,Tt.data):G.texSubImage3D(xt,be,Ae,tt,Wt,Me,Ee,Te,wt,it,Tt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,be,Ae,tt,Me,Ee,wt,it,Tt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,be,Ae,tt,Tt.width,Tt.height,wt,Tt.data):G.texSubImage2D(G.TEXTURE_2D,be,Ae,tt,Me,Ee,wt,it,Tt);se.pixelStorei(G.UNPACK_ROW_LENGTH,$t),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ge),se.pixelStorei(G.UNPACK_SKIP_PIXELS,Ve),se.pixelStorei(G.UNPACK_SKIP_ROWS,Gi),se.pixelStorei(G.UNPACK_SKIP_IMAGES,Bh),be===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(xt),se.unbindTexture()},this.initRenderTarget=function(A){ge.get(A).__webglFramebuffer===void 0&&ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ye.setTextureCube(A,0):A.isData3DTexture?ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ye.setTexture2DArray(A,0):ye.setTexture2D(A,0),se.unbindTexture()},this.resetState=function(){Y=0,O=0,j=null,se.reset(),ni.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};function dp(n,e){if(e===Od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ja||e===yo){let t=n.getIndex();if(t===null){let a=[],s=n.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ja)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function z0(n){let e=new Map,t=new Map,i=n.clone();return B0(n,i,function(r,a){e.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function B0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)B0(n.children[i],e.children[i],t)}var Gc=class extends un{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _p(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new Vc(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vc(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dp(t)})}load(e,t,i,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Vn.extractUrlBase(e);s=Vn.resolveURL(c,this.path)}else s=Vn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Ua(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===j0){try{s[Ye.KHR_BINARY_GLTF]=new Np(e)}catch(u){r&&r(u);return}a=JSON.parse(s[Ye.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Gp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],f=a.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:s[u]=new bp;break;case Ye.KHR_DRACO_MESH_COMPRESSION:s[u]=new Op(a,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:s[u]=new Fp;break;case Ye.KHR_MESH_QUANTIZATION:s[u]=new Up;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,a){i.parse(e,t,r,a)})}};function eE(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Ct(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gp=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_i);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new fo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new po(h),c.distance=u;break;case"spot":c=new uo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),bn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},bp=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return si}extendParams(e,t,i){let r=[];e.color=new Re(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],_i),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",a.baseColorTexture,Ai))}return Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Mp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],_i)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Ai)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Tp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],_i),Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ap=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let a=i.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],_i),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Ai)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Pp=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Lp=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}},Ip=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}},Vc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(p),h,u,f,r.mode,r.filter),p})})}else return null}},Dp=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Oi.TRIANGLES&&c.mode!==Oi.TRIANGLE_STRIP&&c.mode!==Oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=i.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let d of u){let b=new Ie,g=new w,m=new Dt,v=new w(1,1,1),_=new Ws(d.geometry,d.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,b.compose(g,m,v));let x=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];_.instanceColor=new Un(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let R=_.geometry;x=new rt,x.name=R.name;for(let I in R.attributes)x.setAttribute(I,R.attributes[I]);for(let I in R.morphAttributes)x.morphAttributes[I]=R.morphAttributes[I];R.index!==null&&x.setIndex(R.index),x.morphTargetsRelative=R.morphTargetsRelative;for(let I of R.groups)x.addGroup(I.start,I.count,I.materialIndex);R.boundingBox!==null&&(x.boundingBox=R.boundingBox.clone()),R.boundingSphere!==null&&(x.boundingSphere=R.boundingSphere.clone()),x.drawRange.start=R.drawRange.start,x.drawRange.count=R.drawRange.count,x.userData=Object.assign({},R.userData),_.geometry=x}let S=l[M];x.setAttribute(M,new Un(S.array,S.itemSize,S.normalized))}Mt.prototype.copy.call(_,d),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},j0="glTF",Ao=12,k0={JSON:1313821514,BIN:5130562},Np=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ao),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==j0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ao,a=new DataView(e,Ao),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===k0.JSON){let c=new Uint8Array(e,Ao+s,o);this.content=i.decode(c)}else if(l===k0.BIN){let c=Ao+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Op=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=Bp[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=Bp[h]||h.toLowerCase();if(s[h]!==void 0){let f=i.accessors[e.attributes[h]],p=Qa[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(p){for(let d in p.attributes){let b=p.attributes[d],g=l[d];g!==void 0&&(b.normalized=g)}u(p)},o,c,_i,f)})})}},Fp=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Up=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Hc=class extends cn{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=i[a+s];return t}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(i-t)/h,f=u*u,p=f*u,d=e*c,b=d-c,g=-2*p+3*f,m=p-f,v=1-g,_=m-f+u;for(let x=0;x!==o;x++){let M=s[b+x+o],S=s[b+x+l]*h,R=s[d+x+o],I=s[d+x]*h;a[x]=v*M+_*S+g*R+m*I}return a}},tE=new Dt,zp=class extends Hc{interpolate_(e,t,i,r){let a=super.interpolate_(e,t,i,r);return tE.fromArray(a).normalize().toArray(a),a}},Oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},G0={9728:Ki,9729:li,9984:wc,9985:Ya,9986:Ur,9987:Ji},V0={33071:Xa,33648:Tc,10497:qa},pp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iE={CUBICSPLINE:void 0,LINEAR:Dc,STEP:Nd},fp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nE(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Dr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hr})),n.DefaultMaterial}function Vr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function bn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rE(n,e,t){let i=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(n);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;s.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(a){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),a&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function aE(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sE(n){let e,t=n.extensions&&n.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mp(t.attributes):e=n.indices+":"+mp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+mp(n.targets[i]);return e}function mp(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function kp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oE(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lE=new Ie,Gp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&s<98?(this.textureLoader=new ho(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ua(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:i,userData:{}};return Vr(a,o,r),bn(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return i.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){i.load(Vn.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=pp[r.type],o=Qa[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new pt(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=pp[r.type],c=Qa[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,b,g;if(p&&p!==u){let m=Math.floor(f/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(v);_||(b=new c(o,m*p,r.count*p/h),_=new Ar(b,p/h),t.cache.add(v,_)),g=new ar(_,l,f%p/h,d)}else o===null?b=new c(r.count*l):b=new c(o,f,r.count*l),g=new pt(b,l,d);if(r.sparse!==void 0){let m=pp.SCALAR,v=Qa[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new v(s[1],_,r.sparse.count*m),S=new c(s[2],x,r.sparse.count*l);o!==null&&(g=new pt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,I=M.length;R<I;R++){let D=M[R];if(g.setX(D,S[R*l]),l>=2&&g.setY(D,S[R*l+1]),l>=3&&g.setZ(D,S[R*l+2]),l>=4&&g.setW(D,S[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,i=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=i.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(a.samplers||{})[s.sampler]||{};return h.magFilter=G0[f.magFilter]||li,h.minFilter=G0[f.minFilter]||Ji,h.wrapS=V0[f.wrapS]||qa,h.wrapT=V0[f.wrapT]||qa,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ki&&h.minFilter!==li,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)h=i.getDependency("bufferView",s.bufferView).then(function(f){return new Promise(function(p,d){t.parse(f,p,d)})});else{if(s.bufferView!==void 0)l=i.getDependency("bufferView",s.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:s.mimeType});return l=o.createObjectURL(p),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(p,d){let b=p;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Bt(g);m.needsUpdate=!0,p(m)}),t.load(Vn.resolveURL(f,a.path),b,void 0,d)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),bn(f,s),f.userData.mimeType=s.mimeType||oE(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){let a=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),a.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Pa,pi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new sr,pi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||a||s){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Dr}loadMaterial(e){let t=this,i=this.json,r=this.extensions,a=i.materials[e],s,o={},l=a.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let u=r[Ye.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],_i),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ai)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=oi);let h=a.alphaMode||fp.OPAQUE;if(h===fp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===fp.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==si&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ae(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==si&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==si){let u=a.emissiveFactor;o.emissive=new Re().setRGB(u[0],u[1],u[2],_i)}return a.emissiveTexture!==void 0&&s!==si&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Ai)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),bn(u,a),t.associations.set(u,{materials:e}),a.extensions&&Vr(r,u,a),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function a(o){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return H0(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=sE(c),u=r[h];if(u)s.push(u.promise);else{let f;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=H0(new rt,c,t),c.mode===Oi.TRIANGLE_STRIP?f=f.then(p=>dp(p,yo)):c.mode===Oi.TRIANGLE_FAN&&(f=f.then(p=>dp(p,Ja))),r[h]={primitive:c,promise:f},s.push(f)}}return Promise.all(s)}loadMesh(e){let t=this,i=this.json,r=this.extensions,a=i.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?nE(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,d=h.length;p<d;p++){let b=h[p],g=s[p],m,v=c[p];if(g.mode===Oi.TRIANGLES||g.mode===Oi.TRIANGLE_STRIP||g.mode===Oi.TRIANGLE_FAN||g.mode===void 0){let _=a.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&x?new Hs(b,v):new Nt(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Oi.LINES)m=new Cr(b,v);else if(g.mode===Oi.LINE_STRIP)m=new Rr(b,v);else if(g.mode===Oi.LINE_LOOP)m=new Xs(b,v);else if(g.mode===Oi.POINTS)m=new Ys(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&aE(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),bn(m,a),g.extensions&&Vr(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let p=0,d=u.length;p<d;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return a.extensions&&Vr(r,u[0],a),u[0];let f=new Xi;a.extensions&&Vr(r,f,a),t.associations.set(f,{meshes:e});for(let p=0,d=u.length;p<d;p++)f.add(u[p]);return f})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new It(mi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Nr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let f=new Ie;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new js(o,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let p=r.channels[u],d=r.samplers[p.sampler],b=p.target,g=b.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,v=r.parameters!==void 0?r.parameters[d.output]:d.output;b.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(d),h.push(b))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],d=u[2],b=u[3],g=u[4],m=[];for(let _=0,x=f.length;_<x;_++){let M=f[_],S=p[_],R=d[_],I=b[_],D=g[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let C=i._createAnimationTracks(M,S,R,I,D);if(C)for(let q=0;q<C.length;q++)m.push(C[q])}let v=new Fa(a,void 0,m);return bn(v,r),v})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){let s=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],a=i._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)s.push(i.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,lE)});for(let p=0,d=u.length;p<d;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,d=u[0];h.pivot=new w().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],d.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Ra:c.length>1?h=new Xi:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),bn(h,a),a.extensions&&Vr(i,h,a),a.matrix!==void 0){let u=new Ie;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,a=new Xi;i.name&&(a.name=r.createUniqueName(i.name)),bn(a,i),i.extensions&&Vr(t,a,i);let s=i.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?a.add(z0(f)):a.add(f)}let c=h=>{let u=new Map;for(let[f,p]of r.associations)(f instanceof pi||f instanceof Bt)&&u.set(f,p);return h.traverse(f=>{let p=r.associations.get(f);p!=null&&u.set(f,p)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,i,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}pr[a.path]===pr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(pr[a.path]){case pr.weights:h=kn;break;case pr.rotation:h=hn;break;case pr.translation:case pr.scale:h=Gn;break;default:i.itemSize===1?h=kn:h=Gn;break}let u=r.interpolation!==void 0?iE[r.interpolation]:Dc,f=this._getArrayFromAccessor(i);for(let p=0,d=l.length;p<d;p++){let b=new h(l[p]+"."+pr[a.path],t.array,f,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),s.push(b)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=kp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof hn?zp:Hc;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cE(n,e,t){let i=e.attributes,r=new vt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let h=kp(Qa[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new w,l=new w;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,d=f.max;if(p!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),f.normalized){let b=kp(Qa[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let s=new Zt;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=s}function H0(n,e,t){let i=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){n.setAttribute(o,l)})}for(let s in i){let o=Bp[s]||s.toLowerCase();o in n.attributes||r.push(a(i[s],o))}if(e.indices!==void 0&&!n.index){let s=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(s)}return Xe.workingColorSpace!==_i&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),bn(n,e),cE(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?rE(n,e.targets,t):n})}var W0={type:"change"},Hp={type:"start"},X0={type:"end"},jc=new ln,q0=new Ei,hE=Math.cos(70*mi.DEG2RAD),Vt=new w,xi=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vp=1e-6,Wc=class extends go{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lr.ROTATE,MIDDLE:lr.DOLLY,RIGHT:lr.PAN},this.touches={ONE:cr.ROTATE,TWO:cr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Dt,this._lastTargetPosition=new w,this._quat=new Dt().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Va,this._sphericalDelta=new Va,this._scale=1,this._panOffset=new w,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new w,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dE.bind(this),this._onPointerDown=uE.bind(this),this._onPointerUp=pE.bind(this),this._onContextMenu=xE.bind(this),this._onMouseWheel=gE.bind(this),this._onKeyDown=bE.bind(this),this._onTouchStart=vE.bind(this),this._onTouchMove=_E.bind(this),this._onMouseDown=fE.bind(this),this._onMouseMove=mE.bind(this),this._interceptControlDown=yE.bind(this),this._interceptControlUp=ME.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(W0),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=xi:i>Math.PI&&(i-=xi),r<-Math.PI?r+=xi:r>Math.PI&&(r-=xi),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Vt.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(jc.origin.copy(this.object.position),jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jc.direction))<hE?this.object.lookAt(this.target):(q0.setFromNormalAndCoplanarPoint(this.object.up,this.target),jc.intersectPlane(q0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Vp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vp||this._lastTargetPosition.distanceToSquared(this.target)>Vp?(this.dispatchEvent(W0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?xi/60*this.autoRotateSpeed*e:xi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Vt.copy(r).sub(this.target);let a=Vt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xi*this._rotateDelta.x/t.clientHeight),this._rotateUp(xi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(xi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-xi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(xi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-xi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xi*this._rotateDelta.x/t.clientHeight),this._rotateUp(xi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function uE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function dE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function pE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(X0),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=lt.DOLLY;break;case lr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}break;case lr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Hp)}function mE(n){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gE(n){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(n.preventDefault(),this.dispatchEvent(Hp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(X0))}function bE(n){this.enabled!==!1&&this._handleKeyDown(n)}function vE(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case cr.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(n),this.state=lt.TOUCH_ROTATE;break;case cr.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(n),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case cr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=lt.TOUCH_DOLLY_PAN;break;case cr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Hp)}function _E(n){switch(this._trackPointer(n),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=lt.NONE}}function xE(n){this.enabled!==!1&&n.preventDefault()}function yE(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ME(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var SE=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],EE=["#vistas",".barra","#pasos","#b-sonido"],TE=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],Y0=["#pasos"];function K0({camara:n,controles:e,lienzo:t,mallas:i,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:h=!1,cambio:u=()=>{}}){let f={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function p(){let $=t.getBoundingClientRect();if(!$.width||!$.height)return null;let W=E=>{let L=document.querySelector(E);if(!L||L.hidden||L.closest("[hidden]"))return null;let k=L.getBoundingClientRect(),U=$.left+$.width*.3,X=$.right-$.width*.3;return k.width&&k.height&&k.right>U&&k.left<X&&k.bottom>$.top&&k.top<$.bottom?k:null},Z=$.top+$.height*.5,P=E=>(E.top+E.bottom)/2,K=E=>{let L=0,k=$.height;for(let U of EE){let X=Y0.includes(U);if(X&&!E)continue;let Q=W(U);Q&&(X?P(Q)<Z:Q.top-$.top<$.height*.5)&&(L=Math.max(L,Q.bottom-$.top+6))}for(let U of TE){let X=Y0.includes(U);if(X&&!E)continue;let Q=W(U);Q&&(X?P(Q)>=Z:Q.bottom-$.top>$.height*.5)&&(k=Math.min(k,Q.top-$.top-6))}return{a:L,b:k}},T=K(!0);return T.b-T.a<$.height*.3&&(T=K(!1)),T.b-T.a<$.height*.3?{a:0,b:$.height}:T}function d(){let $=t.clientWidth,W=t.clientHeight;if(!(!$||!W)){if(f.a<=.5&&Math.abs(f.b-W)<=.5)n.clearViewOffset(),n.aspect=$/W,f.puesto=!1;else{let Z=Math.max(1,f.b-f.a);n.aspect=$/Z,n.setViewOffset($,Z,0,-f.a,$,W),f.puesto=!0}f.aspecto=n.aspect,n.updateProjectionMatrix(),u()}}function b($){if($-f.t>160){f.t=$;let K=p();K&&(f.b||(f.a=K.a,f.b=K.b),f.ta=K.a,f.tb=K.b)}let W=(K,T)=>Math.abs(K-T)<.5,Z=W(f.a,f.ta)?f.ta:f.a+(f.ta-f.a)*.22,P=W(f.b,f.tb)?f.tb:f.b+(f.tb-f.b)*.22;(Z!==f.a||P!==f.b||Math.abs(n.aspect-f.aspecto)>1e-6)&&(f.a=Z,f.b=P,d())}function g(){f.a=0,f.b=0,f.t=-1e9,f.puesto&&(n.clearViewOffset(),f.puesto=!1)}let m=new dn,v=new w,_=new w,x=new vt,M={rescates:0,dobles:0},S=!1,R=0,I=0,D=-1e9,C=new w(1e9,0,0);function q(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function F($,W,Z){_.subVectors(W,$);let P=_.length();return m.set($,_.divideScalar(P)),m.near=0,m.far=P,m.intersectObjects(Z,!1).length}function z($=i(),W=n.position){if(!$.length)return!1;for(let Z of SE)if(v.copy(W).addScaledVector(Z,4),F(v,W,$)<=F(W,v,$))return!1;return!0}function H($=i()){return $.length?(n.getWorldDirection(_),m.set(n.position,_),m.near=0,m.far=c,m.intersectObjects($,!1).length>0):!1}function J(){let $=i(),W=new vt,Z=new w,P=new dn,K={dentro:null,pegada:null};for(let T of $){if(W.setFromObject(T),W.isEmpty())continue;let E=W.max.x-W.min.x>.03&&W.max.z-W.min.z>.03;W.getCenter(Z),P.set(Z.clone().setY(W.max.y+.05),new w(0,-1,0));let L=P.intersectObject(T,!1)[0];P.set(Z.clone().setY(W.min.y-.05),new w(0,1,0));let k=P.intersectObject(T,!1)[0];if(L){if(!K.pegada&&E&&(K.pegada={p:[L.point.x+5e-4,L.point.y+.012,L.point.z],t:[L.point.x,L.point.y-.2,L.point.z]}),!K.dentro&&k&&L.point.y-k.point.y>.004){let U=L.point.clone().lerp(k.point,.5);z($,U)&&(K.dentro={p:U.toArray(),t:[U.x+.1,U.y-.08,U.z+.08]})}if(K.dentro&&K.pegada)break}}return K}let Y=($,W)=>!!o({clientX:$,clientY:W}),O=()=>n.position.distanceTo(e.target);function j($){if(h&&b($),e.enablePan&&$-D>2e3){D=$,x.makeEmpty();for(let Z of i())x.expandByObject(Z)}if(e.enablePan&&!x.isEmpty()&&e.target.clamp(x.min,x.max),S||!s()||$-R<220||(R=$,C.distanceToSquared(n.position)<1e-10&&!I))return;C.copy(n.position);let W=i();z(W)||H(W)?++I>=2&&(I=0,M.rescates++,a()):I=0}e.addEventListener("start",()=>{S=!0}),e.addEventListener("end",()=>{S=!1,C.set(1e9,0,0)});let oe=new Set,he=null,me=null;t.addEventListener("pointerdown",$=>{oe.add($.pointerId),he=oe.size===1?{x:$.clientX,y:$.clientY,t:performance.now(),id:$.pointerId}:null,oe.size>1&&(me=null)});let te=$=>{oe.delete($.pointerId),he?.id===$.pointerId&&(he=null)};t.addEventListener("pointercancel",te),t.addEventListener("pointerup",$=>{let W=he;te($);let Z=performance.now();if(!W||W.id!==$.pointerId||Z-W.t>300||Math.hypot($.clientX-W.x,$.clientY-W.y)>10){me=null;return}if(me&&Z-me.t<380&&Math.hypot($.clientX-me.x,$.clientY-me.y)<36){me=null,o($)&&setTimeout(()=>{s()!==!1&&(M.dobles++,a())},0);return}me=o($)?{x:$.clientX,y:$.clientY,t:Z}:null});let le=new It,ce=new w,ue=new vt;function _e($=[]){let W=t.getBoundingClientRect(),Z=p()||{a:0,b:W.height};for(let P of $)for(let K of document.querySelectorAll(P)){if(K.hidden||K.closest("[hidden]"))continue;let T=K.getBoundingClientRect();!T.width||!T.height||T.bottom<=W.top||T.top>=W.bottom||((T.top+T.bottom)/2<W.top+W.height/2?Z.a=Math.max(Z.a,T.bottom-W.top+6):Z.b=Math.min(Z.b,T.top-W.top-6))}return Z.b-Z.a<W.height*.3?{a:0,b:W.height}:Z}let de=$=>{let W=[];for(let Z of $)if(Z&&(ue.setFromObject(Z),!ue.isEmpty()))for(let P=0;P<8;P++)W.push(new w(P&1?ue.max.x:ue.min.x,P&2?ue.max.y:ue.min.y,P&4?ue.max.z:ue.min.z));return W};function Se({objetos:$=i(),dir:W=null,margen:Z=.92,evitar:P=[]}={}){let K=de($);if(!K.length)return null;let T=new vt().setFromPoints(K),E=T.getCenter(new w),L=W?new w(...W).normalize():n.position.clone().sub(e.target).normalize(),k=t.clientWidth,U=t.clientHeight,X=_e(P),Q=Math.max(1,X.b-X.a);le.fov=n.fov,le.aspect=k/Q,le.near=.005,le.far=50,le.updateProjectionMatrix();let N=fe=>{let se=ye=>(le.position.copy(fe).addScaledVector(L,ye),le.lookAt(fe),le.updateMatrixWorld(),K.every(Qe=>(ce.copy(Qe).project(le),ce.z<1&&Math.abs(ce.x)<=Z&&Math.abs(ce.y)<=Z))),Oe=.02,ge=20;for(let ye=0;ye<36;ye++){let Qe=(Oe+ge)/2;se(Qe)?ge=Qe:Oe=Qe}return se(ge),ge},ne=E.clone(),pe=N(ne);for(let fe=0;fe<4;fe++){let se=1/0,Oe=-1/0,ge=1/0,ye=-1/0;for(let _t of K)ce.copy(_t).project(le),se=Math.min(se,ce.x),Oe=Math.max(Oe,ce.x),ge=Math.min(ge,ce.y),ye=Math.max(ye,ce.y);let Qe=(se+Oe)/2,$e=(ge+ye)/2;if(Math.abs(Qe)<.01&&Math.abs($e)<.01)break;let ve=2*Math.tan(mi.degToRad(le.fov)/2)*pe,Ne=new w().setFromMatrixColumn(le.matrixWorld,0),He=new w().setFromMatrixColumn(le.matrixWorld,1);ne.addScaledVector(Ne,Qe*ve*le.aspect/2).addScaledVector(He,$e*ve/2),pe=N(ne)}if(!h&&(X.a>.5||X.b<U-.5)){let fe=Q/U;pe=pe/fe;let se=new w().setFromMatrixColumn(le.matrixWorld,1),Oe=2*Math.tan(mi.degToRad(n.fov)/2)*pe;ne.addScaledVector(se,((X.a+X.b)/2-U/2)/U*Oe)}return pe*1.02>e.maxDistance&&(e.maxDistance=pe*1.05),{p:ne.clone().addScaledVector(L,pe),t:ne,d:pe}}function Ce({objetos:$=i(),evitar:W=[],holgura:Z=2}={}){let P=t.getBoundingClientRect(),K=_e(W),T=[];n.updateMatrixWorld();for(let E of $)if(E)for(let L of de([E])){ce.copy(L).project(n);let k=(ce.x+1)/2*P.width,U=(1-ce.y)/2*P.height;if(ce.z>1||k<-Z||k>P.width+Z||U<K.a-Z||U>K.b+Z){T.push(E.name||"(sin nombre)");break}}return T}return q(),Object.assign(M,{limites:q,revisar:j,sinMarco:g,dentro:z,pegada:H,posesDePrueba:J,libreEn:Y,distancia:O,marco:()=>({a:f.a,b:f.b}),medirMarco:p,verTodo:Se,cortadas:Ce})}function jp(n){let e=n.object,t=e.position.clone(),i=n.target.clone(),r=n.enableDamping;n.enableDamping=!1,n.update(),e.position.copy(t),n.target.copy(i),n.update(),e.lookAt(i),n.enableDamping=r}var Wn=new It;function Wp(n,e,t,i=.9){let r=new vt;for(let f of e)f&&r.expandByObject(f);if(r.isEmpty())return null;let a=r.getCenter(new w),s=new w(...t).normalize(),o=[];for(let f=0;f<8;f++)o.push(new w(f&1?r.max.x:r.min.x,f&2?r.max.y:r.min.y,f&4?r.max.z:r.min.z));Wn.fov=n.fov,Wn.aspect=n.aspect,Wn.near=.005,Wn.far=20,Wn.updateProjectionMatrix();let l=new w,c=f=>(Wn.position.copy(a).addScaledVector(s,f),Wn.lookAt(a),Wn.updateMatrixWorld(),o.every(p=>(l.copy(p).project(Wn),l.z<1&&Math.abs(l.x)<=i&&Math.abs(l.y)<=i))),h=.02,u=5;for(let f=0;f<32;f++){let p=(h+u)/2;c(p)?u=p:h=p}return{p:a.clone().addScaledVector(s,u),t:a,d:u}}function J0(n){let e=new Set,t=!1;n.addEventListener("pointerdown",r=>{t||(r.isPrimary&&e.clear(),e.add(r.pointerId))},!0);let i=r=>e.delete(r.pointerId);return addEventListener("pointerup",i,!0),addEventListener("pointercancel",i,!0),{reenviando:()=>t,otros:r=>[...e].some(a=>a!==r.pointerId),pasarAOrbita({id:r,x:a,y:s},o="touch"){t=!0;try{n.dispatchEvent(new PointerEvent("pointerdown",{pointerId:r,pointerType:o,isPrimary:!0,clientX:a,clientY:s,button:0,buttons:1,bubbles:!0,cancelable:!0}))}catch{}finally{t=!1}}}}function $0(n,e){return Object.fromEntries(e.map(t=>[t,n[t]]))}var qp=40,vP=new dn,_P=new ae,Ro=new w,xP=new vt,yP=new Zt;function Z0(n,e,t){let i=Ro.copy(t).applyMatrix4(n.matrixWorldInverse).z;if(i>=0)return 0;let r=e.getBoundingClientRect().height;return n.isPerspectiveCamera?r*(n.zoom||1)/(2*Math.tan(mi.degToRad(n.fov)/2)*-i):r*n.zoom/(n.top-n.bottom)}function Q0(n,e,t){let i=e.getBoundingClientRect();return Ro.copy(t).project(n),Ro.z>1?null:{x:i.left+(Ro.x+1)/2*i.width,y:i.top+(1-Ro.y)/2*i.height}}function eb(n,e=null){if(!n.length)return null;let t=i=>e!=null&&(Array.isArray(e)?e.includes(i.id):i.id===e)?0:1;return[...n].sort((i,r)=>{if(t(i)!==t(r))return t(i)-t(r);if(!!i.directo!=!!r.directo)return i.directo?-1:1;if(i.directo){let a=i.tamPx||0,s=r.tamPx||0;return Math.abs(a-s)>.15*Math.max(a,s)?a-s:(i.dist??0)-(r.dist??0)}return(i.distPx??0)-(r.distPx??0)})[0]}var qc=["ligera","media","alta"],Xc={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},wE=1e3/24,AE=1e3/12,RE=45,CE=250,PE=3e3;function LE(n){try{let e=n?.getExtension("WEBGL_debug_renderer_info");return String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n?.getParameter(n.RENDERER)||"")}catch{return""}}var IE=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,DE=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function NE(){try{let n=document.createElement("canvas");n.width=n.height=1;let e=n.getContext("webgl2")||n.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function OE({gl:n,nav:e=globalThis.navigator||{}}={}){let t=LE(n),i=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return IE.test(t)?(s="ligera",o=`dibujo por software (${t})`):i&&i<=2?(s="ligera",o=`memoria de ${i} GB`):DE.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(i&&i<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":i&&i<=4?`memoria de ${i} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:i??null,nucleos:r}}function tb({renderer:n,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let i=new URLSearchParams(t).get("calidad"),r=qc.includes(i)?i:null,a=OE({gl:n?.getContext?.()||NE()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return Xc[s.nivel]},dpr(d=globalThis.devicePixelRatio||1){return Math.min(d,Xc[s.nivel].dpr)},dprCampo(d=globalThis.devicePixelRatio||1){return Math.min(d,Xc[s.nivel].dprCampo)},poner:u,bajar:f,cuadro:p,cps:0},o=0,l=[],c=0;function h(d=!1){let b=Xc[s.nivel];if(Zf({holgura:b.holgura,cuadros:b.cuadros}),!d)try{e?.(b,s)}catch(g){console.warn("calidad:",g)}}function u(d,b=""){return!qc.includes(d)||d===s.nivel?!1:(s.nivel=d,s.historia.push({nivel:d,razon:b,t:Math.round(performance.now())}),h(),!0)}function f(d="cuadros lentos"){let b=qc.indexOf(s.nivel);return b>0?u(qc[b-1],d):!1}function p(d=performance.now()){let b=d-o;if(o=d,!(b>0)||b>CE||(l.push(b),l.length<RE))return;let g=[...l].sort((v,_)=>v-_),m=g[g.length>>1];s.cps=Math.round(1e3/m),l=[],!(s.forzada||d-c<PE)&&(m>AE&&s.nivel!=="ligera"?(c=d,u("ligera",`${s.cps} cuadros por segundo`)):m>wE&&(c=d,f(`${s.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=s,s}function ib(n,e){let t=0;return n?.traverse?.(i=>{for(let r of[].concat(i.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let h=e/Math.max(l,c),u=document.createElement("canvas");u.width=Math.max(1,Math.round(l*h)),u.height=Math.max(1,Math.round(c*h)),u.getContext("2d").drawImage(o,0,0,u.width,u.height),s.image=u,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Xp(n,e){let t=0;return n?.traverse?.(i=>{if(i.userData?.cvContornoJunto){i.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!i.userData?.cvContorno)return;let r=i.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=i.scale.clone();i.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);i.visible!==o&&(i.visible=o),o||t++}),t}function nb(n,e,t){var r,a;if(!n||!e)return;if(!n.userData.cvDetalles||n.userData.cvDetallesN!==n.children.length){let s=[];n.traverse(o=>{(o.userData?.cv_detalle||/_detalle/.test(o.name))&&s.push(o)}),n.userData.cvDetalles=s,n.userData.cvDetallesN=n.children.length}let i=e.position;for(let s of n.userData.cvDetalles)(r=s.userData).cvVisible??(r.cvVisible=s.visible),s.visible=s.userData.cvVisible&&(t===1/0||s.getWorldPosition((a=s.userData).cvPos||(a.cvPos=s.position.clone())).distanceTo(i)<t)}var rb=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(n),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var x=m.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<m.length;++_)v[M++]=v[_]<60?i[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,M)}function l(m,v,_,x,M,S,R){var I=m.exports.sbrk,D=x+3&-4,C=I(D*M),q=I(S.length),F=new Uint8Array(m.exports.memory.buffer);F.set(S,q);var z=v(C,x,M,q,S.length);if(z==0&&R&&R(C,D,M),_.set(F.subarray(C,C+x*M)),I(C-I(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function d(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),M=u.length;M<m;++M)u[M]=p(x);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function b(m,v,_,x,M){for(var S=u[0],R=1;R<u.length;++R)u[R].pending<S.pending&&(S=u[R]);return new Promise(function(I,D){var C=new Uint8Array(_),q=++f;S.pending+=m,S.requests[q]={resolve:I,reject:D},S.object.postMessage({id:q,count:m,size:v,source:C,mode:x,filter:M},[C.buffer])})}function g(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,v,_,x,M){l(a,a.exports.meshopt_decodeVertexBuffer,m,v,_,x,a.exports[c[M]])},decodeIndexBuffer:function(m,v,_,x){l(a,a.exports.meshopt_decodeIndexBuffer,m,v,_,x)},decodeIndexSequence:function(m,v,_,x){l(a,a.exports.meshopt_decodeIndexSequence,m,v,_,x)},decodeGltfBuffer:function(m,v,_,x,M,S){l(a,a.exports[h[M]],m,v,_,x,a.exports[c[S]])},decodeGltfBufferAsync:function(m,v,_,x,M){return u.length>0?b(m,v,_,h[x],c[M]):s.then(function(){var S=new Uint8Array(m*v);return l(a,a.exports[h[x]],S,m,v,_,a.exports[c[M]]),S})}}})();var ab=20,FE=n=>n<=1800,$p=(n,e)=>FE(e)&&n.planos&&n.celulas?.length?n.planos.filter(t=>t.capa>0):[],sb=(n,e)=>$p(n,e).length>0,UE=24,zE=window.requestIdleCallback?n=>requestIdleCallback(n,{timeout:400}):n=>setTimeout(n,60),Po=7,Co=[0,1.9,3.8,7.6,15.2,30.4,60.8],BE=[...Co.slice(1),121.6],Kc=rm();function Yt(n,e=n){return tm(n,e)}function Yp(n,e,t){let i=n.getContext("2d");if(i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="copy",i.globalAlpha=1,i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",Kc){i.filter=`blur(${t.toFixed(2)}px)`,i.drawImage(e,0,0,n.width,n.height),i.filter="none";return}let r=Math.max(1,t*1.4),a=Yt(Math.max(2,Math.round(e.width/r)),Math.max(2,Math.round(e.height/r)));a.getContext("2d").drawImage(e,0,0,a.width,a.height),i.drawImage(a,0,0,n.width,n.height)}function Yc(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function ob(n,e,t,i,r,a,s,o){let l=i*.42,c=e/(2*t),h=Math.floor((-r-c)/l)-1,u=Math.floor((-r+c)/l)+1,f=Math.floor((-a-c)/l)-1,p=Math.floor((-a+c)/l)+1;for(let d=h;d<=u;d++)for(let b=f;b<=p;b++){let g=(d+Yc(d,b,s))*l,m=(b+Yc(b,d,s+1))*l,v=l*(.55+.6*Yc(d,b,s+2));o(e/2-(g+r)*t,e/2-(m+a)*t,v*t,Yc(d,b,s+3))}}var lb=new Map;function cb(n){let e=lb.get(n);if(e)return e;e=Yt(n);let t=e.getContext("2d"),i=t.createImageData(n,n),r=i.data,a=12345;for(let s=0;s<r.length;s+=4){a=Math.imul(a,1664525)+1013904223>>>0;let o=a/4294967296;a=Math.imul(a,1664525)+1013904223>>>0;let l=(o+a/4294967296)/2,c=Math.round(128+(l-.5)*120);r[s]=r[s+1]=r[s+2]=c,r[s+3]=255}return t.putImageData(i,0,0),lb.set(n,e),e}function Kp(n,e=[],t=!0){e[0]=n;let i=n.width,r=n.height;for(let a=1;a<Po;a++){i=Math.max(2,Math.ceil(i/2)),r=Math.max(2,Math.ceil(r/2));let s=e[a];(!s||s.width!==i||s.height!==r)&&(s=e[a]=Yt(i,r));let o=s.getContext("2d");o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="copy",o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",Kc&&t&&(o.filter="blur(0.7px)"),o.drawImage(e[a-1],0,0,i,r),Kc&&t&&(o.filter="none")}return e}function kE(n,e,t,i,r,a,s,o=1,l=Co){let c=0;for(;c+1<Po&&l[c+1]<=t;)c++;let h=c+1<Po?Math.max(0,(t-l[c])/(l[c+1]-l[c])):0,u=f=>n.drawImage(f,i,r,a,s);n.globalAlpha=o,u(e[c]),h>.02&&(n.globalAlpha=o*h,u(e[c+1])),n.globalAlpha=1}var hb=new Map;function pb(n,e,t,i,r,a,s,o){if(i<.02||!t){n.drawImage(e,r,a,s,o);return}if(i>.98){n.drawImage(t,r,a,s,o);return}let l=`${e.width}x${e.height}`,c=hb.get(l);c||hb.set(l,c=Yt(e.width,e.height));let h=c.getContext("2d");h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="copy",h.globalAlpha=1-i,h.drawImage(e,0,0),h.globalCompositeOperation="lighter",h.globalAlpha=i,h.imageSmoothingEnabled=!0,h.drawImage(t,0,0,c.width,c.height),h.globalCompositeOperation="source-over",h.globalAlpha=1,n.drawImage(c,r,a,s,o)}function GE(n,e,t,i,r,a,s,o){let l=0;for(;l+1<Po&&o[l+1]<=t;)l++;let c=l+1<Po?Math.max(0,Math.min(1,(t-o[l])/(o[l+1]-o[l]))):0;pb(n,e[l],e[l+1],c,i,r,a,s)}function Jp(n,e,t){for(t<.999&&(n.globalCompositeOperation="source-over",n.fillStyle=`rgba(0,0,0,${(1-t).toFixed(4)})`,n.fillRect(0,0,e,e));t>1.001;){let i=Math.min(t,2);n.globalCompositeOperation="lighter",n.globalAlpha=i-1,n.drawImage(n.canvas,0,0),n.globalAlpha=1,t/=i}}var ub=n=>{let e=Math.round(Math.min(1,Math.abs(n))*255);return`rgb(${e},${e},${e})`};function db(n,e,t){t>.002?(n.globalCompositeOperation="lighter",n.fillStyle=ub(t),n.fillRect(0,0,e,e)):t<-.002&&(n.globalCompositeOperation="difference",n.fillStyle="#fff",n.fillRect(0,0,e,e),n.globalCompositeOperation="lighter",n.fillStyle=ub(t),n.fillRect(0,0,e,e),n.globalCompositeOperation="difference",n.fillStyle="#fff",n.fillRect(0,0,e,e))}function VE(n,e,t,i){n.globalAlpha=1,Jp(n,e,t),i>=1?(db(n,e,-.5*(i-1)/i),Jp(n,e,i)):(Jp(n,e,i),db(n,e,.5*(1-i))),n.globalCompositeOperation="source-over"}var Jc=class{constructor(e){this.c=e,this.gv=Wh(e),this.g=this.gv,this.sal=null,this.D=0,this.baldosas=new Map,this.F=null,this.claveF=null,this.nivelesF=[],this.piramideLista=!1,this.vinetas=new Map,this.tmp=[],this.dibujadas=0,this.texturas=ea,this.fotos=ia,this.vPlanos=na,this.planos=new Map,this.Fp=[null,null,null],this.FpM=[null,null,null],this.nivelesP=[null,[],[]],this.capaHecha=[null,{},{}],this.capas=[]}tamano(e){if(e===this.D)return;this.D=e,this.c.width=this.c.height=e;for(let i of[...this.baldosas.values(),...this.planos.values(),...this.vinetas.values(),...this.tmp,this.F,...this.nivelesF,...this.Fp,...this.FpM,...this.nivelesP.flat(),...this.bordes||[],this.polvoC,this._mancha,this.sal])im(i);this._mancha=null,this.blando&&(this.sal=Yt(e),this.g=Wh(this.sal)),this.max=e>760?14:UE,this.P=Math.ceil(e/10),this.baldosas.clear(),this.vinetas.clear(),this.tmp=[],this.planos.clear(),this.F=Yt(e+2*this.P),this.claveF=null,this.nivelesF=[];let t=Math.ceil((e+2*this.P)/2);this.Fp=[null,Yt(e+2*this.P),Yt(e+2*this.P)],this.FpM=[null,Yt(t),Yt(t)],this.nivelesP=[null,[],[]],this.capaHecha=[null,{},{}],this.bordes=null,this.polvoC=null}asegurar(){if(this.blando)return;this.blando=!0;let e=this.D;this.D=0,e&&this.tamano(e),this.claveF=null}lienzoTmp(e,t){let i=this.tmp[e];return(!i||i.width!==t)&&(i=this.tmp[e]=Yt(t)),i}baldosa(e,t,i,r,a="dibujo"){let s=`${e.id}|${t}|${i}|${r}|${a}`,o=this.baldosas.get(s);if(o)return this.baldosas.delete(s),this.baldosas.set(s,o),o;if(this.baldosas.size>=this.max){let l=this.baldosas.keys().next().value;o=this.baldosas.get(l),this.baldosas.delete(l)}else o=Yt(this.D);return a==="foto"?pm(o.getContext("2d"),this.D,e,t,i*t,r*t):a==="realista"?this.hornearRealista(o,e,t,i*t,r*t):xs(o.getContext("2d"),this.D,e,t,i*t,r*t,{fondoPlano:!0,plano:sb(e,t)?0:null}),this.dibujadas++,this.baldosas.set(s,o),o}hornearRealista(e,t,i,r,a){let s=this.D,o=Math.ceil(s*.05),l=s+2*o,c=s/i,h=s/600,u=this.lienzoTmp(0,l),f=this.lienzoTmp(1,l),p=this.lienzoTmp(2,Math.ceil(l/2)),d=this.lienzoTmp(3,l);xs(u.getContext("2d"),l,t,i*l/s,r,a,{fondoPlano:!0,estilo:"realista",plano:sb(t,i)?0:null}),Yp(f,u,.7*h),Yp(p,u,1.4*h);let b=d.getContext("2d");b.setTransform(1,0,0,1,0,0),b.globalCompositeOperation="copy",b.fillStyle="rgba(0,0,0,0)",b.fillRect(0,0,l,l),b.globalCompositeOperation="source-over",ob(b,l,c,i,r,a,11,(_,x,M,S)=>{if(S<.45)return;let R=b.createRadialGradient(_,x,0,_,x,M);R.addColorStop(0,`rgba(0,0,0,${(.35+.5*S).toFixed(2)})`),R.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=R,b.fillRect(_-M,x-M,2*M,2*M)});let g=p.getContext("2d");g.globalCompositeOperation="destination-in",g.drawImage(d,0,0,p.width,p.height),g.globalCompositeOperation="source-over";let m=f.getContext("2d");m.globalCompositeOperation="source-over",m.drawImage(p,0,0,l,l),m.globalCompositeOperation="multiply",ob(m,l,c,i,r,a,23,(_,x,M,S)=>{let R=m.createRadialGradient(_,x,0,_,x,M),I=.04+.08*S;R.addColorStop(0,`rgba(205, 190, 165, ${I.toFixed(3)})`),R.addColorStop(1,"rgba(205, 190, 165, 0)"),m.fillStyle=R,m.fillRect(_-M,x-M,2*M,2*M)}),m.globalCompositeOperation="source-over";let v=e.getContext("2d");v.setTransform(1,0,0,1,0,0),v.globalCompositeOperation="copy",v.globalAlpha=1,v.drawImage(f,-o,-o),v.globalCompositeOperation="soft-light",v.globalAlpha=.32,v.drawImage(cb(s),0,0),v.globalCompositeOperation="source-over",v.globalAlpha=1}baldosaPlano(e,t,i,r,a,s="realista"){let o=`${e.id}|${t}|${i}|${r}|p${a}|${s}`,l=this.planos.get(o);if(l)return this.planos.delete(o),this.planos.set(o,l),l;if(this.planos.size>=ab){let h=this.planos.keys().next().value;l=this.planos.get(h),this.planos.delete(h)}else l=Yt(this.D);let c=this.D;if(s==="realista"){let h=this.lienzoTmp(4,c);xs(h.getContext("2d"),c,e,t,i*t,r*t,{estilo:s,plano:a}),Yp(l,h,.7*c/600);let u=l.getContext("2d");u.globalCompositeOperation="source-atop",u.globalAlpha=.07,u.drawImage(cb(c),0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1}else xs(l.getContext("2d"),c,e,t,i*t,r*t,{estilo:s,plano:a});return this.dibujadasP=(this.dibujadasP||0)+1,this.planos.set(o,l),l}capa(e,t){let i=this.capaHecha[e],r=t?"full":"mitad";if(i[r])return t?this.Fp[e]:this.FpM[e];i[r]=!0;let{m:a,fov:s,bx:o,by:l,i0:c,i1:h,j0:u,j1:f,r:p}=this.cv,d=this.D,b=t?1:.5,g=t?this.Fp[e]:this.FpM[e],m=g.getContext("2d");m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="copy",m.fillStyle="rgba(0,0,0,0)",m.fillRect(0,0,g.width,g.height),m.globalCompositeOperation="source-over";let v=(_,x)=>{m.globalAlpha=x;for(let M=c;M<=h;M++)for(let S=u;S<=f;S++)m.drawImage(this.baldosaPlano(a,s,M,S,e,_),(o+M*d)*b,(l+S*d)*b,d*b,d*b)};return p<1&&v("dibujo",p>0?1-p:1),p>0&&v("realista",p),m.globalAlpha=1,g}componer(e,t,i,r,a=0,s=!1){let o=this.D,l=this.P,c=o+2*l,h=o/t,u=Math.round(-i*h+l),f=Math.round(-r*h+l),p=Math.round(a*100)/100;if(this.texturas!==ea){this.texturas=ea;for(let S of[...this.baldosas.keys()])S.endsWith("|realista")&&this.baldosas.delete(S);for(let S of[...this.planos.keys()])S.endsWith("|realista")&&this.planos.delete(S);this.claveF=null}if(this.vPlanos!==na&&(this.vPlanos=na,this.baldosas.clear(),this.planos.clear(),this.claveF=null),this.fotos!==ia){this.fotos=ia;for(let S of[...this.baldosas.keys()])S.endsWith("|foto")&&this.baldosas.delete(S);this.claveF=null}let d=`${e.id}|${t}|${u}|${f}|${s?"foto":p}`;if(d===this.claveF)return;this.claveF=d,this.piramideLista=!1,this.capaHecha=[null,{},{}],this.bordesListos=!1,this.tMov=performance.now();let b=this.F.getContext("2d");b.setTransform(1,0,0,1,0,0);let g=Math.floor(-u/o),m=Math.floor((c-1-u)/o),v=Math.floor(-f/o),_=Math.floor((c-1-f)/o),x=o/2;this.vista={m:e,fov:t,i0:g,i1:m,j0:v,j1:_,estilo:s?"foto":p===0?"dibujo":p===1?"realista":null,a0:Math.floor((-u-x)/o),a1:Math.floor((c-1-u+x)/o),b0:Math.floor((-f-x)/o),b1:Math.floor((c-1-f+x)/o)},this.precargar();let M=(S,R)=>{b.globalAlpha=R;for(let I=g;I<=m;I++)for(let D=v;D<=_;D++)b.drawImage(this.baldosa(e,t,I,D,S),u+I*o,f+D*o);b.globalAlpha=1};if(s){this.capas=[],M("foto",1);return}p<1&&M("dibujo",1),p>0&&M("realista",p),this.capas=$p(e,t),this.cv={m:e,fov:t,bx:u,by:f,i0:g,i1:m,j0:v,j1:_,r:p}}precargar(){this.esperando||(this.esperando=!0,zE(()=>{this.esperando=!1;let e=performance.now()-(this.tMov||0);if(e<400){this.esperando=!0,setTimeout(()=>{this.esperando=!1,this.precargar()},420-e);return}let t=this.vista;if(!t||!t.estilo||(t.a1-t.a0+1)*(t.b1-t.b0+1)>this.max-2)return;for(let s=t.a0;s<=t.a1;s++)for(let o=t.b0;o<=t.b1;o++){if(this.baldosas.has(`${t.m.id}|${t.fov}|${s}|${o}|${t.estilo}`))continue;let l=this.dibujadas;this.baldosa(t.m,t.fov,s,o,t.estilo),this.precargadas=(this.precargadas||0)+(this.dibujadas-l);for(let c=t.i0;c<=t.i1;c++)for(let h=t.j0;h<=t.j1;h++)this.baldosa(t.m,t.fov,c,h,t.estilo);this.precargar();return}let i=$p(t.m,t.fov).map(s=>s.capa);if(t.estilo!=="foto"&&i.length&&(t.a1-t.a0+1)*(t.b1-t.b0+1)*i.length<=ab){for(let s=t.a0;s<=t.a1;s++)for(let o=t.b0;o<=t.b1;o++)for(let l of i)if(!this.planos.has(`${t.m.id}|${t.fov}|${s}|${o}|p${l}|${t.estilo}`)){this.baldosaPlano(t.m,t.fov,s,o,l,t.estilo);for(let c=t.i0;c<=t.i1;c++)for(let h=t.j0;h<=t.j1;h++)for(let u of i)this.baldosaPlano(t.m,t.fov,c,h,u,t.estilo);this.precargar();return}}if(t.estilo==="foto")return;let r=t.estilo==="dibujo"?"realista":"dibujo",a=(t.i1-t.i0+1)*(t.j1-t.j0+1);if(r==="realista"&&!cm(t.m.id)){om&&t.m.id!=="vacia"&&ta(t.m.id);return}if(!((t.a1-t.a0+1)*(t.b1-t.b0+1)+a>this.max-2))for(let s=t.i0;s<=t.i1;s++)for(let o=t.j0;o<=t.j1;o++){if(this.baldosas.has(`${t.m.id}|${t.fov}|${s}|${o}|${r}`))continue;let l=this.dibujadas;this.baldosa(t.m,t.fov,s,o,r),this.precargadas=(this.precargadas||0)+(this.dibujadas-l),this.precargar();return}}))}pendientes(){let e=this.vista;if(!e||!e.estilo)return 0;let t=(e.a1-e.a0+1)*(e.b1-e.b0+1),i=(e.i1-e.i0+1)*(e.j1-e.j0+1);if(t>this.max-2)return 0;let r=(o,l,c)=>!this.baldosas.has(`${e.m.id}|${e.fov}|${o}|${l}|${c}`),a=0;for(let o=e.a0;o<=e.a1;o++)for(let l=e.b0;l<=e.b1;l++)a+=r(o,l,e.estilo);let s=e.estilo==="dibujo"?"realista":"dibujo";if(e.estilo!=="foto"&&t+i<=this.max-2)for(let o=e.i0;o<=e.i1;o++)for(let l=e.j0;l<=e.j1;l++)a+=r(o,l,s);return a}halos(e,t,i){let r=Math.abs(t),a=Math.min(1,r/1.2)*Math.max(0,Math.min(1,(7-r)/5))*i;if(a<.03)return;let s=this.D,o=this.P,l=s+2*o;if(!this.bordesListos){this.piramideLista||(Kp(this.F,this.nivelesF),this.piramideLista=!0),this.bordes||(this.bordes=[Yt(l),Yt(l)]);let[u,f]=this.bordes,p=u.getContext("2d"),d=f.getContext("2d");p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="copy",p.globalAlpha=1,p.imageSmoothingEnabled=!0,p.drawImage(this.nivelesF[3],0,0,l,l),p.globalCompositeOperation="difference",p.drawImage(this.F,0,0),p.globalCompositeOperation="lighter",p.drawImage(u,0,0),p.drawImage(u,0,0),p.globalCompositeOperation="source-over",d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="copy",d.fillStyle="#fff",d.fillRect(0,0,l,l),d.globalCompositeOperation="difference",d.drawImage(u,0,0),d.globalCompositeOperation="source-over",this.bordesListos=!0}let[c,h]=this.bordes;e.globalCompositeOperation=t>0?"lighter":"multiply",e.globalAlpha=Math.min(1,a*(t>0?.55:1)),e.drawImage(t>0?c:h,-o-s*.004,-o-s*.004,l+s*.008,l+s*.008),e.globalAlpha=1,e.globalCompositeOperation="source-over"}polvo(){if(this.polvoC?.width===this.D)return this.polvoC;let e=this.D,t=this.polvoC=Yt(e),i=t.getContext("2d"),r=9001,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<13;s++){let o=e*(.12+.76*a()),l=e*(.12+.76*a()),c=e*(.006+.022*a()**2);if(a()<.45)i.strokeStyle=`rgba(70, 60, 45, ${(.1+.08*a()).toFixed(3)})`,i.lineWidth=c*.35,i.beginPath(),i.arc(o,l,c*1.6,0,Math.PI*2),i.stroke();else{let h=i.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,`rgba(60, 50, 35, ${(.28+.2*a()).toFixed(3)})`),h.addColorStop(1,"rgba(60, 50, 35, 0)"),i.fillStyle=h,i.fillRect(o-c,l-c,2*c,2*c)}}return t}manchaDedo(){if(this._mancha?.width===this.D)return this._mancha;let e=this.D,t=this._mancha=Yt(e),i=t.getContext("2d"),r=e*.58,a=e*.42,s=e*.36,o=i.createRadialGradient(r,a,0,r,a,s);o.addColorStop(0,"rgba(238, 232, 214, .62)"),o.addColorStop(.6,"rgba(238, 232, 214, .38)"),o.addColorStop(1,"rgba(238, 232, 214, 0)"),i.fillStyle=o,i.fillRect(0,0,e,e),Kc&&(i.filter=`blur(${(e/160).toFixed(1)}px)`),i.strokeStyle="rgba(255, 252, 240, .35)",i.lineWidth=e/90;for(let l=0;l<7;l++)i.beginPath(),i.ellipse(r,a+l*e*.012,s*(.25+l*.08),s*(.18+l*.06),-.4,.3,2.6),i.stroke();return i.filter="none",t}vineta(e,t=!1){let i=e.id+(t?"|r":""),r=this.vinetas.get(i);if(r)return r;let a=this.D,s=e.fondo[0],o=e.fondo[1],l=(f,p)=>parseInt(f.slice(1+2*p,3+2*p),16),c=[0,1,2].map(f=>Math.round(255*l(o,f)/l(s,f)));r=Yt(a);let h=r.getContext("2d"),u=h.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);return u.addColorStop(0,"#fff"),t?(u.addColorStop(.6,"#fdf9f2"),u.addColorStop(1,"#e4d4b8")):u.addColorStop(1,`rgb(${c.join(",")})`),h.fillStyle=u,h.fillRect(0,0,a,a),this.vinetas.set(i,r),r}pintar(e){let t=this.D,i=this.P,r=t+2*i,a=this.g,s=e.real||0;this.tMov=performance.now(),this.componer(e.m,e.fov,e.dx,e.dy,s,!!e.foto);let o=this.capas.length>0&&e.foco!==void 0,l=h=>o?Math.min(Math.abs(e.foco+h)*(e.dof??1),30)*t/300:e.sigma*t/300,c=l(0);if(c>.4&&!this.piramideLista&&(Kp(this.F,this.nivelesF),this.piramideLista=!0),a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",c<=.4?a.drawImage(this.F,-i,-i):kE(a,this.nivelesF,c,-i,-i,r,r),o)for(let h of this.capas){let u=h.capa,f=l(h.z);if(f<=Co[1]/2){a.drawImage(this.capa(u,!0),-i,-i);continue}let p=this.capa(u,!1);if(f<Co[1]){pb(a,this.capa(u,!0),p,f/Co[1]*2-1,-i,-i,r,r);continue}this.capaHecha[u].piramide||(Kp(p,this.nivelesP[u],!1),this.capaHecha[u].piramide=!0),GE(a,this.nivelesP[u],f,-i,-i,r,r,BE)}if(s>0&&e.foco!==void 0&&this.halos(a,e.foco,s),a.globalCompositeOperation="multiply",e.foto?a.drawImage(this.vineta(e.m,!0),0,0):(s<1&&(a.globalAlpha=1-s,a.drawImage(this.vineta(e.m),0,0)),s>0&&(a.globalAlpha=s,a.drawImage(this.vineta(e.m,!0),0,0))),a.globalAlpha=1,a.globalCompositeOperation="source-over",e.lavado>.002&&(a.fillStyle=`rgba(246, 236, 207, ${e.lavado.toFixed(3)})`,a.fillRect(0,0,t,t)),e.polvo&&s>0&&(a.globalAlpha=s,a.drawImage(this.polvo(),0,0),a.globalAlpha=1),e.mancha&&a.drawImage(this.manchaDedo(),0,0),VE(a,t,e.b,e.c),this.sal){let h=this.gv;h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over",h.globalAlpha=1,h.drawImage(this.sal,0,0)}return rl(e.m,e.fov,e.dx,e.dy)}};var gb=`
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
}`,bb=`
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
}`,vb=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,_b=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`,HE=`
attribute vec3 aColor; attribute float aGrosor; attribute float aRadio;
uniform float uMinRadio;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * aGrosor;
  gl_Position = aRadio < uMinRadio ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,jE=`
varying vec3 vColor;
void main() { gl_FragColor = vec4(vColor, 1.0);
  #include <colorspace_fragment>
}`,WE=`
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
}`,qE=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,XE={value:0},es={value:new w},Hr={value:0},Zp=new Map,xb=new Re("#fff3c4"),Qp=new Re("#c9c2ae"),Zc={led:null};function YE(n){let e=new Re("#"+n),t={};return e.getHSL(t,Ai),new Re().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,Ai)}var $c=!1;var KE={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function yb(n){let e=n.userData||{},t=e.cv_tipo||"toon",i=e.cv_hex||"888888";if(Zp.has(n.name))return Zp.get(n.name);let r;if(t==="flama"||t==="luz")r=new Qt({vertexShader:WE,fragmentShader:qE,transparent:!0,depthWrite:!1,blending:Fr,side:oi,uniforms:{uColor:{value:new Re("#"+i)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:XE,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new si({color:"#"+i}),t==="led"&&(Zc.led=r,r.color.copy(Qp));else{let a=i==="2B2D33",s=i==="FFF4D6";r=new Qt({vertexShader:gb,fragmentShader:bb,uniforms:{uColor:{value:new Re("#"+i)},uSol:es,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Hr,...$c?{uPapel:{value:t==="toon"?KE[i]??.2:0}}:{}},...$c?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:oi})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=i,Zp.set(n.name,r),r}function Lo(n,e,t=null){let i=new Nt(n.geometry,t||new Qt({vertexShader:vb,fragmentShader:_b,side:Xt,uniforms:{uGrosor:{value:e},uColor:{value:YE(n.material.userData.hex)}}}));return i.raycast=()=>{},t||(i.userData.cvContorno=!0),n.add(i),i}var JE=new Set(["toon","metal","coral"]),fb=new Map;function mb(n){let e=fb.get(n);return e||(e=new si({visible:!1,side:n.side}),e.name=n.name,e.userData=n.userData,fb.set(n,e)),e}function Mb(n,{cuerpoDe:e=()=>null,sinJuntar:t=()=>!1}={}){n.updateMatrixWorld(!0);let i=new Map;n.traverse(d=>{if(!d.isMesh||d.isSkinnedMesh||d.userData.cvContorno||d.userData.cvJunta||d.morphTargetInfluences?.length)return;let b=d.geometry,g=d.material,m=g?.userData?.tipo;if(!b?.attributes?.position||!b.attributes.normal||Array.isArray(g))return;let v=JE.has(m)&&g.isShaderMaterial&&g.uniforms.uOpacidad?.value===1&&!g.transparent?"toon":m==="plano"&&g.isMeshBasicMaterial&&!g.map&&!g.transparent?"plano":null;if(!v||t(d))return;let _=e(d)||n;for(let M=d;M&&M!==_;M=M.parent)if(!M.visible||M.userData?.cv_detalle||/_detalle/.test(M.name))return;let x=i.get(_);x||i.set(_,x={toon:[],plano:[]}),x[v].push(d)});let r=new Ie,a=new Ie,s=new Be,o=new w,l=new w,c=(d,b)=>{let g=0,m=0;for(let D of b){let C=D.geometry;g+=C.attributes.position.count,m+=C.index?C.index.count:C.attributes.position.count}let v=new Float32Array(g*3),_=new Float32Array(g*3),x=g>65535?new Uint32Array(m):new Uint16Array(m),M=[];r.copy(d.matrixWorld).invert();let S=0,R=0;for(let D of b){let C=D.geometry,q=C.attributes.position,F=C.attributes.normal,z=q.count,H=C.index,J=H?H.count:z;a.multiplyMatrices(r,D.matrixWorld),s.getNormalMatrix(a);let Y=a.determinant()<0;for(let O=0;O<z;O++)o.fromBufferAttribute(q,O).applyMatrix4(a),v[(S+O)*3]=o.x,v[(S+O)*3+1]=o.y,v[(S+O)*3+2]=o.z,o.fromBufferAttribute(F,O).applyMatrix3(s).normalize(),_[(S+O)*3]=o.x,_[(S+O)*3+1]=o.y,_[(S+O)*3+2]=o.z;for(let O=0;O+2<J;O+=3){let j=H?H.getX(O):O,oe=H?H.getX(O+1):O+1,he=H?H.getX(O+2):O+2;x[R+O]=S+j,x[R+O+1]=S+(Y?he:oe),x[R+O+2]=S+(Y?oe:he)}M.push({o:D,a:S,n:z}),S+=z,R+=J}let I=new rt;return I.setAttribute("position",new pt(v,3)),I.setAttribute("normal",new pt(_,3)),I.setIndex(new pt(x,1)),I.computeBoundingSphere(),I.computeBoundingBox(),{geo:I,tramos:M,nv:g}},h=(d,b,g,m)=>{let v=new Nt(b,g);return v.name=m,v.userData.cvJunta=!0,v.raycast=()=>{},d.add(v),v},u=0,f=0,p=performance.now();for(let[d,b]of i){let g=b.toon.map(v=>[v,v.children.find(_=>_.userData.cvContorno)]).filter(([,v])=>v),m=b.toon.length>1&&g.length===b.toon.length?c(d,b.toon):null;if(g.length>1){let v=m||c(d,g.map(([C])=>C)),{tramos:_,nv:x}=v,M=v.geo;m&&(M=new rt,M.setAttribute("position",m.geo.attributes.position),M.setAttribute("normal",m.geo.attributes.normal),M.setIndex(m.geo.index),M.boundingSphere=m.geo.boundingSphere.clone(),M.boundingBox=m.geo.boundingBox.clone());let S=new Float32Array(x*3),R=new Float32Array(x),I=new Float32Array(x);_.forEach(({o:C,a:q,n:F},z)=>{let H=g[z][1],J=H.material.uniforms.uColor.value,Y=H.material.uniforms.uGrosor.value;C.geometry.boundingSphere||C.geometry.computeBoundingSphere(),C.getWorldScale(l);let O=C.geometry.boundingSphere.radius*Math.max(l.x,l.y,l.z);for(let j=q;j<q+F;j++)S[j*3]=J.r,S[j*3+1]=J.g,S[j*3+2]=J.b,R[j]=Y,I[j]=O;C.remove(H),H.material.dispose()}),M.setAttribute("aColor",new pt(S,3)),M.setAttribute("aGrosor",new pt(R,1)),M.setAttribute("aRadio",new pt(I,1));let D=h(d,M,new Qt({vertexShader:HE,fragmentShader:jE,side:Xt,uniforms:{uMinRadio:{value:0}}}),"cv_junta_contorno");D.userData.cvContornoJunto=!0,u+=g.length,f+=1}if(b.toon.length>1){let{geo:v,tramos:_,nv:x}=m||c(d,b.toon),M=new Float32Array(x*3),S=new Uint8Array(x*4),R=new Uint8Array(x*4),I=D=>Math.max(0,Math.min(255,Math.round(D*255)));for(let{o:D,a:C,n:q}of _){let F=D.material.uniforms,z=F.uColor.value,H=F.uSombra.value,J=[I(H.x),I(H.y),I(H.z),F.uMetal.value>.5?255:0],Y=[I(F.uLuz.value/2),I(F.uGris.value),I(F.uPapel?.value??0),0];for(let O=C;O<C+q;O++)M[O*3]=z.r,M[O*3+1]=z.g,M[O*3+2]=z.b,S.set(J,O*4),R.set(Y,O*4)}v.setAttribute("aColor",new pt(M,3)),v.setAttribute("aSombra",new pt(S,4,!0)),v.setAttribute("aPar",new pt(R,4,!0)),h(d,v,new Qt({vertexShader:gb,fragmentShader:bb,side:oi,defines:{JUNTO:1,...$c?{GRANO:1}:{}},uniforms:{uSol:es,uOpacidad:{value:1},uAtenuar:Hr,uElegida:{value:0},...$c?{uPapel:{value:1}}:{}}}),"cv_junta");for(let D of b.toon)D.material=mb(D.material);u+=b.toon.length,f+=1}if(b.plano.length>1){let{geo:v,tramos:_,nv:x}=c(d,b.plano),M=new Float32Array(x*3);for(let{o:S,a:R,n:I}of _){let D=S.material.color;for(let C=R;C<R+I;C++)M[C*3]=D.r,M[C*3+1]=D.g,M[C*3+2]=D.b}v.setAttribute("color",new pt(M,3)),h(d,v,new si({vertexColors:!0,side:b.plano[0].material.side}),"cv_junta_plano");for(let S of b.plano)S.material=mb(S.material);u+=b.plano.length,f+=1}}for(let d=n;d;d=d.parent)d.userData&&delete d.userData.cvDetalles;return{antes:u,despues:f,ms:Math.round(performance.now()-p)}}function Qc(n="#a8323e"){return new Qt({vertexShader:vb,fragmentShader:_b,side:Xt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Re(n)}}})}function Sb(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,240,190,.55)"),t.addColorStop(1,"rgba(255,240,190,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new Js(n);return i.colorSpace=Ai,i}var eh=n=>{let e=Math.ceil(n/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function Eb(n,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),i=null;try{i=JSON.parse(localStorage.getItem(n))}catch{}(!i||typeof i!="object"||!i.errores)&&(i=t());let r=()=>{try{localStorage.setItem(n,JSON.stringify(i))}catch{}};return{datos:()=>i,pasos(a){i.pasos+=a,r()},error(a){i.errores[a]=(i.errores[a]||0)+1,r()},pregunta(a){i.preguntas.total++,a&&i.preguntas.bien++,r()},examen(a,s){i.examenes.push({bien:a,de:s}),r()},reto(a){i.retos.push(a),r()},anotar(a,s){(i[a]||(i[a]=[])).push(s),r()},guardar:r,reiniciar(){i=t(),r()}}}function Tb(n,e,t){let i=Math.max(0,Math.round((Date.now()-n.inicio)/6e4)),r=n.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=n.examenes[n.examenes.length-1];return[["Tiempo de la sesión",i<1?"menos de 1 min":`${i} min`],["Pasos de Guíame completados",String(n.pasos)],...e.map(([o,l])=>[l,String(n.errores[o]||0)]),["Preguntas contestadas bien",`${n.preguntas.bien} de ${n.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${n.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":eh(a)]]}function wb(n,e){n.replaceChildren(...e.map(([t,i])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=i,r.append(a,s),r}))}function $E(n){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(n).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function th(n,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let i=document.createElement("p");i.className="kit-respuesta-nota",i.setAttribute("role","alert"),i.hidden=!0;let r=u=>{i.textContent=u||"",i.hidden=!u},a=u=>{let f=e(u);return typeof f=="string"?r(f):f!==!1&&(r(""),t.reset()),f};if(n.opciones?.length){let u=document.createElement("div");u.className="kit-respuesta-ops",u.setAttribute("role","group"),u.setAttribute("aria-label",n.etiqueta);for(let f of n.opciones){let p=document.createElement("button");p.type="button",p.className="boton",p.textContent=String(f),p.dataset.valor=String(f),p.addEventListener("click",()=>a(f)),u.append(p)}return t.append(u,i),t.addEventListener("submit",f=>f.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=n.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",n.unidad?`${n.etiqueta} en ${n.unidad}`:n.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=n.unidad||"",s.append(o,l,c);let h=document.createElement("button");return h.type="submit",h.className="boton principal",h.textContent=n.boton||"Responder",t.append(s,h,i),t.addEventListener("submit",u=>{u.preventDefault();let f=$E(l.value);if(!Number.isFinite(f)){r(`Escribe el número${n.unidad?` en ${n.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(f)}),t}var Qi=n=>document.getElementById(n);function Fi(n,e,t=!1){let i=document.createElement("button");return i.type="button",i.className="boton"+(t?" principal":""),i.textContent=n,i.addEventListener("click",e),i}function Ab({preguntas:n,reto:e,retos:t,sesion:i,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:h=null}){let u={i:0,aciertos:0},f={activo:!1,t0:0,reloj:0,i:0},p=t?.length?t:e?[e]:[],d=()=>p[f.i],b=new Proxy({},{get:(z,H)=>d()?.[H]});function g(z=!0,H="preguntas"){Qi("prueba").hidden=!z,z&&(H==="preguntas"&&(u.i=0,u.aciertos=0,m()),Qi("prueba-cerrar").focus())}function m(){let[z,H,J,Y]=n[u.i],O=Qi("prueba-cuerpo"),j=document.createElement("p");j.className="prueba-num",j.textContent=`Pregunta ${u.i+1} de ${n.length}`;let oe=document.createElement("p");oe.className="prueba-pregunta",oe.textContent=z,oe.id="prueba-q";let he=document.createElement("div");he.className="prueba-ops",he.setAttribute("role","group"),he.setAttribute("aria-labelledby","prueba-q");let me=document.createElement("p");me.className="prueba-explica",me.hidden=!0;let te=document.createElement("div");te.className="prueba-botones";let le=H.map((ce,ue)=>ue);if(c)for(let ce=le.length-1;ce>0;ce--){let ue=Math.floor(Math.random()*(ce+1));[le[ce],le[ue]]=[le[ue],le[ce]]}le.forEach(ce=>{let ue=H[ce],_e=document.createElement("button");_e.type="button",_e.className="prueba-op",_e.textContent=ue,_e.dataset.k=String(ce),_e.addEventListener("click",()=>{let de=ce===J;de&&u.aciertos++,i?.pregunta(de),he.querySelectorAll("button").forEach(Ce=>{Ce.disabled=!0,+Ce.dataset.k===J&&(Ce.dataset.estado="bien")}),de||(_e.dataset.estado="mal"),me.textContent=(de?"¡Correcto! ":`No: es «${H[J]}». `)+Y,me.hidden=!1;let Se=u.i===n.length-1;te.replaceChildren(Fi(Se?"Ver resultado":"Siguiente",()=>{Se?v():(u.i++,m())},!0)),te.querySelector("button").focus()}),he.appendChild(_e)}),te.append(Fi("Saltar al reto",_)),u.i===0&&r&&te.append(Fi("Resumen de la sesión",()=>{g(!1),r(!0)})),O.replaceChildren(j,oe,he,me,te)}function v(){i?.examen(u.aciertos,n.length);let z=document.createElement("p");z.className="prueba-resultado",z.textContent=`${u.aciertos} de ${n.length} bien`;let H=document.createElement("p");H.className="prueba-explica",H.textContent=u.aciertos===n.length?a:s;let J=document.createElement("div");J.className="prueba-botones",J.append(Fi("Reto práctico",_,!0),Fi("Repetir preguntas",()=>g(!0))),Qi("prueba-cuerpo").replaceChildren(z,H,J)}function _(){let z=document.createElement("p");z.className="prueba-pregunta",z.textContent=b.titulo;let H=document.createElement("p");H.className="prueba-explica",H.textContent=b.texto;let J=document.createElement("div");J.className="prueba-botones",J.append(Fi(b.boton,C,!0));let Y=[z,H,J];if(p.length>1){let O=document.createElement("p");O.className="prueba-num",O.textContent=`Reto ${f.i+1} de ${p.length}`,Y.unshift(O),J.append(Fi("Otro reto",()=>{D(f.i+1),_()}))}Qi("prueba-cuerpo").replaceChildren(...Y)}let x=null,M=null,S=document.documentElement;function R(){M?.disconnect(),M=null,x?.remove(),x=null,S.style.removeProperty("--reto-alto")}function I(){R();let z=d(),H=z?.pide;if(!h||!H)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let J=document.createElement("p");J.className="paso-texto",J.textContent=z.datos?.texto||z.texto;let Y=document.createElement("div");Y.className="kit-reto-respuesta",Y.append(th({etiqueta:H.etiqueta,unidad:H.unidad,opciones:H.opciones,boton:H.boton||"Listo"},j=>h.alResponder(H.variable,j,z))),x.append(J,Y),(h.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let O=()=>{x&&S.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};O(),typeof ResizeObserver=="function"&&(M=new ResizeObserver(O),M.observe(x))}function D(z){return!f.activo&&p.length&&(f.i=(z%p.length+p.length)%p.length),d()}function C(){g(!1),l&&d().arranque&&l({...d().arranque}),d().empezar?.(d()),Object.assign(f,{activo:!0,t0:performance.now()}),Qi("reto-reloj").hidden=!1,clearInterval(f.reloj),f.reloj=setInterval(()=>{let z=b.limite-(performance.now()-f.t0);Qi("reto-reloj").textContent=`Reto · ${eh(Math.max(0,z))}`,Qi("reto-reloj").classList.toggle("poco",z<2e4),z<=0&&F(!1,b.fueraDeTiempo,"tiempo")},250),I(),d().alEmpezar?.(d())}function q(z,{final:H=!1}={}){if(!f.activo)return null;let J=(d().condiciones||[]).find(Y=>Y.f&&!Y.f(z));return J?H?(F(!1,`Faltó: ${J.texto.charAt(0).toLowerCase()}${J.texto.slice(1)}.`,"condicion"),!1):null:(F(!0),!0)}function F(z,H="",J=z?"logrado":"tiempo"){if(!f.activo)return;let Y=performance.now()-f.t0;f.activo=!1,clearInterval(f.reloj),Qi("reto-reloj").hidden=!0,R();let O=d();i?.reto({ok:z,ms:Math.round(Y),motivo:J,...O.id?{reto:O.id}:{}});let j=document.createElement("p");j.className="prueba-resultado",j.textContent=z?`¡Lo lograste en ${eh(Y)}!`:"Esta vez no";let oe=document.createElement("p");oe.className="prueba-explica",oe.textContent=z?typeof O.bien=="function"?O.bien(Y):O.bien:H;let he=document.createElement("div");he.className="prueba-botones",z&&p.length>1?he.append(Fi("Siguiente reto",()=>{D(f.i+1),_()},!0),Fi("Repetir reto",C)):he.append(Fi("Repetir reto",C,!0)),he.append(Fi("Cerrar",()=>g(!1))),i&&r&&he.append(Fi("Resumen de la sesión",()=>{g(!1),r(!0)})),Qi("prueba-cuerpo").replaceChildren(j,oe,he),Qi("prueba").hidden=!1,he.querySelector("button").focus(),z&&o(30)}return{abrir:g,mostrarReto:_,empezarReto:C,terminarReto:F,revisar:q,irReto:D,actual:d,retos:p,reto:f,estado:u,campo:()=>x}}var Ui=n=>document.getElementById(n),tf=()=>innerWidth<600,fr=n=>!!n&&!n.hidden&&n.getClientRects().length>0,Io={guia:0,conocer:0,avisos:0},ih=()=>{let n=Ui("pasos");return fr(n)&&!n.classList.contains("minimizada")},nh=()=>fr(Ui("conocer-banda"))||Ui("b-conocer")?.getAttribute("aria-pressed")==="true";function Rb(){let n=Ui("pasos");!tf()||!ih()||!Ui("pasos-pastilla")||(n.classList.add("minimizada"),Io.guia++)}function ZE(){if(!tf()||!nh())return;let n=Ui("b-conocer");n?.getAttribute("aria-pressed")==="true"?(n.click(),Io.conocer++):fr(Ui("ficha"))&&(Ui("ficha").hidden=!0,Io.conocer++)}var QE="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function ef(n){if(!tf()||!fr(n)||n.closest(".portada, dialog, .cajon"))return;let e=n.offsetParent;if(!e)return;n.style.top="";let t=e.getBoundingClientRect(),i=n.getBoundingClientRect(),r=[...e.querySelectorAll(QE)].filter(o=>!n.contains(o)&&!o.closest(".aviso")&&fr(o)&&!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0&&o.right>i.left&&o.left<i.right),a=o=>r.some(l=>l.bottom>o-4&&l.top<o+i.height+4);if(!a(i.top))return;let s=t.bottom-i.height-8;for(let o=8;o<=t.height;o+=8)for(let l of[i.top+o,i.top-o])if(!(l<t.top+4||l>s||a(l))){n.style.top=`${Math.round(l-t.top)}px`,Io.avisos++;return}}var Cb=!1;function eT(){if(Cb||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;Cb=!0,window.__paneles=Io;let n=()=>{let e=Ui("pasos"),t=Ui("conocer-banda"),i=Ui("ficha"),r={guia:ih(),conocer:nh(),ficha:fr(i)},a=()=>{let l={guia:ih(),conocer:nh(),ficha:fr(i)};l.guia&&!r.guia?ZE():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&Rb(),r={guia:ih(),conocer:nh(),ficha:fr(i)}},s=new MutationObserver(a);for(let l of[e,t,i,Ui("b-conocer")])l&&s.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let o=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>ef(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),ef(l))};document.querySelectorAll(".aviso").forEach(o),new MutationObserver(l=>{for(let c of l)for(let h of c.addedNodes)h.nodeType===1&&(h.matches?.(".aviso")&&o(h),h.querySelectorAll?.(".aviso").forEach(o))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(ef)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n,{once:!0}):n()}eT();var tT=(n,e,t)=>n.x0<e.x1+t&&n.x1>e.x0-t&&n.y0<e.y1+t&&n.y1>e.y0-t;function Pb(n,{zona:e,primero:t=[],sep:i=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},o=d=>t.includes(d.id),l=[...n].sort((d,b)=>o(b)-o(d)||d.x-b.x||d.y-b.y),c=d=>[d.y+i,d.y-i-d.h,d.y+i+d.h+2,d.y-i-2*d.h-2].map(b=>({x:d.x-d.w/2,y:b})),h=d=>(a||c)(d).map((b,g)=>{let m=Math.min(Math.max(b.x,s.x0),Math.max(s.x0,s.x1-d.w));return{x:m,y:b.y,lugar:g,x0:m,y0:b.y,x1:m+d.w,y1:b.y+d.h}}),u=[],f={},p=!1;for(let d of l){let b=h(d),g=b.filter(v=>v.y0>=s.y0&&v.y1<=s.y1),m=(g.length?g:b).find(v=>u.every(_=>!tT(v,_,r)));if(m)u.push(m),f[d.id]={x:m.x,y:m.y,lugar:m.lugar};else if(o(d)){let v=g[0]||b[0];u.push(v),f[d.id]={x:v.x,y:v.y,lugar:v.lugar},p=!0}else f[d.id]=null,p=!0}if(p)for(let d of n)o(d)||(f[d.id]=null);return f}var Lb=!1;function iT({cada:n=120}={}){if(Lb||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;Lb=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,i=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-i<n)return;i=s;let o=document.getElementById("rotulos");if(!o||o.hidden||!o.getClientRects().length)return;let l=o.getBoundingClientRect(),c=[],h=new Map,u=0;for(let d of o.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let b=d.getBoundingClientRect();if(!b.width||!b.height)continue;let g=d.__kx||0,m=d.__ky||0,v="r"+u++;c.push({id:v,x:b.left-g+b.width/2,y:b.top-m,w:b.width,h:b.height}),h.set(v,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let f=[];for(let d of c)h.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&f.push(d.id);if(t&&s-t.t<4e3){let d=null,b=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<b&&(b=m,d=g.id)}d&&!f.includes(d)&&f.push(d)}let p=Pb(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:f,margen:2,lugares:d=>[0,1,2,3].map(b=>({x:d.x-d.w/2,y:d.y+b*(d.h+3)}))});for(let d of c){let b=h.get(d.id),g=p[d.id];if(b.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(d.x-d.w/2)),v=Math.round(g.y-d.y);(m||v)&&r.corridos++,(m!==(b.__kx||0)||v!==(b.__ky||0))&&(b.__kx=m,b.__ky=v,b.style.translate=m||v?`${m}px ${v}px`:"")}}requestAnimationFrame(a)}iT();var mr=n=>document.getElementById(n),Do=(n,e)=>typeof n?.texto=="function"?n.texto(e):n?.texto??"";function Ib({pasos:n,sesion:e,listo:t,alListo:i,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(p){l.activa=p,l.paso=0,l.marcados=0,l.usado={};let d=mr("paso-acciones");d&&(d.dataset.paso=""),p&&o&&o({...s||{}})}function h(p){if(!l.activa)return;for(;l.paso<n.length&&n[l.paso].hecho(p);)l.paso++;let d=Math.min(l.paso+1,n.length),b=l.paso>=n.length;mr("paso-num").textContent=b?"¡Listo!":`Paso ${d} de ${n.length}`,b&&i?.(),mr("paso-texto").textContent=b?t:Do(n[l.paso],p);let g=b?null:n[l.paso],m=g?.acciones,v=mr("paso-acciones");if(v.dataset.paso!==String(b?-1:l.paso)){v.dataset.paso=String(b?-1:l.paso);let _=(m||[]).map(([x,M])=>{let S=document.createElement("button");return S.type="button",S.className="boton",S.textContent=x,S.addEventListener("click",M),S});g?.pide&&a&&_.push(th(g.pide,x=>a(g.pide.variable,x,g))),v.replaceChildren(..._),v.hidden=!_.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),mr("pasos-barra-txt").textContent=`${d}/${n.length}`,mr("pasos-relleno").style.width=`${Math.min(l.paso,n.length)/n.length*100}%`,mr("pasos-pastilla").textContent=b?"¡Listo!":`Paso ${d} · ${n[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((_,x)=>{_.dataset.estado=x<l.paso?"hecho":x===l.paso?"actual":"",_.setAttribute("aria-label",`${x+1}. ${n[x].titulo}${x<l.paso?" (hecho)":""}`)})}function u(p){let d=n[l.paso];return d?{paso:d,n:l.paso+1,de:n.length,texto:Do(d,p),control:typeof d.control=="function"?d.control(p):d.control,sentido:d.sentido?.(p)??0,cadaCuadro:!!d.cadaCuadro}:null}function f(p=mr("pasos-lista")){p.replaceChildren(...n.map((d,b)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(b),g}))}return{G:l,reiniciar:c,evaluar:h,actual:u,llenarLista:f,pasos:n}}var vn=n=>document.getElementById(n),Db=(n,e,t)=>Math.min(t,Math.max(e,n));function Nb(n){vn("ficha-titulo").textContent=n[0],vn("ficha-sirve").textContent=n[1],vn("ficha-uso").textContent=n[2],vn("ficha-error").textContent=n[3],vn("ficha").hidden=!1}function Ob({partes:n,parteDe:e,parteEn:t,camara:i,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:h=.0015}){let u=Qc(),f=new sr({color:u.uniforms.uColor.value}),p=null,d={nombre:null,t:0,i:0,f:.4};function b(x){if(p?.nombre===x)return;g();let M=n[x];if(!M)return;let S=[];M.traverse(C=>{C.isMesh&&C.material.userData?.tipo&&e(C)===x&&S.push(C)});let R=[],I=new Map;for(let C of S){if(C.material.userData.tipo==="vidrio"){let q=new Cr(new La(C.geometry,30),f);q.renderOrder=3,C.add(q),R.push(q)}else{let q=Lo(C,h,u);q.renderOrder=3,R.push(q)}if(C.material.isShaderMaterial){if(!I.has(C.material)){let q=C.material.clone();q.uniforms.uSol=es,q.uniforms.uAtenuar={value:0},I.set(C.material,q)}C.userData.materialOriginal=C.material,C.material=I.get(C.material)}}let D=[];M.traverse(C=>{C.userData?.cvJunta&&C.material.uniforms?.uElegida&&e(C)===x&&(C.material.uniforms.uElegida.value=1,D.push(C))}),p={nombre:x,base:S,extras:R,juntas:D},vn("etiqueta").textContent=o(x),c()}function g(){if(p){for(let x of p.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of p.juntas)x.material.uniforms.uElegida.value=0;for(let x of p.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);p=null,vn("etiqueta").hidden=!0,vn("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,M){let S=1/0,R=1/0,I=-1/0,D=-1/0;for(let C=0;C<8;C++){let q=new w(C&1?x.max.x:x.min.x,C&2?x.max.y:x.min.y,C&4?x.max.z:x.min.z).project(i),F=(q.x+1)/2*M.width,z=(1-q.y)/2*M.height;S=Math.min(S,F),I=Math.max(I,F),R=Math.min(R,z),D=Math.max(D,z)}return{x0:S,y0:R,x1:I,y1:D}}function v(){let x=new vt;for(let M of p.base)x.expandByObject(M);return x}function _(){let x=vn("etiqueta"),M=vn("etiqueta-linea");if(!p||!l()){x.hidden=!0,M.toggleAttribute("hidden",!0);return}let S=v(),R=S.getCenter(new w).project(i),{r:I,arriba:D,abajo:C}=s(),q=a.getBoundingClientRect(),F=(R.x+1)/2*I.width,z=(1-R.y)/2*I.height;if(R.z>1||F<0||F>I.width||z<0||z>I.height){x.hidden=!0,M.toggleAttribute("hidden",!0);return}x.hidden=!1,M.toggleAttribute("hidden",!1);let H=x.offsetWidth,J=x.offsetHeight,Y=8,O=26,j=m(S,I),oe=($,W)=>$+d.f*(W-$),he=[{lx:j.x1+O+H/2,ly:z,aire:I.width-Y-(j.x1+O+H),dx:oe(F,j.x1),dy:z},{lx:j.x0-O-H/2,ly:z,aire:j.x0-O-H-Y,dx:oe(F,j.x0),dy:z},{lx:F,ly:j.y0-O-J/2,aire:j.y0-O-J-D,dx:F,dy:oe(z,j.y0)},{lx:F,ly:j.y1+O+J/2,aire:C-(j.y1+O+J),dx:F,dy:oe(z,j.y1)}],me=$=>[Db($.lx,H/2+Y,I.width-H/2-Y),Db($.ly,D+J/2,Math.max(D+J/2,C-J/2))],te=performance.now();if(d.nombre!==p.nombre||te-d.t>250){let $=U=>{let[X,Q]=me(U);return[-.4,0,.4].every(N=>!t({clientX:I.left+X+N*H,clientY:I.top+Q}))},W=(U,X)=>X.aire>U.aire?X:U,Z=he.map((U,X)=>({q:U,i:X})).filter(U=>U.q.aire>=0),P=Z.filter(U=>$(U.q)),K=U=>U.find(X=>X.i<2)||(U.length?U.reduce((X,Q)=>W(X.q,Q.q)===Q.q?Q:X):null),T=K(P)||K(Z);d.i=T?T.i:he.indexOf(W(W(he[0],he[1]),W(he[2],he[3])));let E=he[d.i],L=d.i===0?j.x1:d.i===1?j.x0:F,k=d.i<2?z:d.i===2?j.y0:j.y1;d.f=[.4,.6,.2,0,.8].find(U=>t({clientX:I.left+F+U*(L-F),clientY:I.top+z+U*(k-z)})===p.nombre)??.4,d.nombre=p.nombre,d.t=te,he[d.i]={...E,dx:F+d.f*(L-F),dy:z+d.f*(k-z)}}let le=he[d.i],[ce,ue]=me(le);x.dataset.lado=String(he.indexOf(le));let _e=I.left-q.left,de=I.top-q.top;x.style.left=`${_e+ce}px`,x.style.top=`${de+ue}px`;let Se=M.querySelector("line"),Ce=M.querySelector("circle");Se.setAttribute("x1",ce),Se.setAttribute("y1",ue),Se.setAttribute("x2",le.dx),Se.setAttribute("y2",le.dy),Ce.setAttribute("cx",le.dx),Ce.setAttribute("cy",le.dy)}return{seleccionar:b,quitar:g,colocar:_,caja:v,rectPantalla:m,material:u,actual:()=>p}}var nT=(n,e,t)=>Math.min(t,Math.max(e,n));function Fb(n,e,t){let i=(o,l,c)=>{let h=o*Math.PI/180,u=p=>(50+p*Math.sin(h)).toFixed(2),f=p=>(50-p*Math.cos(h)).toFixed(2);return`<line x1="${u(l)}" y1="${f(l)}" x2="${u(c)}" y2="${f(c)}"/>`},r="",a="";if(e.continua)for(let o=0;o<24;o++)r+=i(o*15,42.5,o%6?45.5:48);else for(let o=0;o<=10;o++)r+=i(-135+27*o,42.5,o%5?45.5:48.5);for(let o=0;o<20;o++)a+=i(o*18,31,35.5);let s=document.createElement("div");return s.className="perilla",s.dataset.control=e.id,s.tabIndex=0,s.setAttribute("role","slider"),s.setAttribute("aria-label",e.aria),s.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="aro" cx="50" cy="50" r="48"/><g class="marca">${r}</g>
      <g class="giro"><circle class="cuerpo" cx="50" cy="50" r="38"/><g class="moleteado">${a}</g><line class="indice" x1="50" y1="16" x2="50" y2="28"/></g>
      <circle class="centro" cx="50" cy="50" r="7"/></svg><span class="perilla-nombre">${e.nombre}</span><span class="perilla-valor"></span>`,n.appendChild(s),rT(s,e.id,t),s}function rT(n,e,t){let i=null,r=()=>{i=null,n.classList.remove("activa")};n.addEventListener("pointerdown",a=>{if(i||!t.activo())return;a.preventDefault();let s=n.querySelector("svg").getBoundingClientRect(),o=s.left+s.width/2,l=s.top+s.height/2,c=performance.now();i={id:a.pointerId,cx:o,cy:l,x0:a.clientX,y0:a.clientY,uy:a.clientY,a:Math.atan2(a.clientY-l,a.clientX-o),t:c,tu:c,v:0,circulo:!1,movio:!1},t.empezar?.(e,"mano"),n.classList.add("activa");try{n.setPointerCapture(a.pointerId)}catch{}}),n.addEventListener("pointermove",a=>{if(!i||a.pointerId!==i.id||!t.activo())return;let s=performance.now(),o=Math.max(1,s-i.tu),l=Math.atan2(a.clientY-i.cy,a.clientX-i.cx);if(!i.movio&&Math.hypot(a.clientX-i.x0,a.clientY-i.y0)>6){i.movio=!0;let c=i.x0-i.cx,h=i.y0-i.cy,u=Math.hypot(c,h),f=a.clientX-i.x0,p=a.clientY-i.y0;i.circulo=u>20&&Math.abs(-h*f+c*p)>1.2*Math.abs(c*f+h*p)}if(i.movio){let c;if(i.circulo){let h=l-i.a;h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),c=h*45}else c=i.uy-a.clientY;t.mover(e,c),i.v=i.v*.6+c/o*.4}i.a=l,i.uy=a.clientY,i.tu=s}),n.addEventListener("pointerup",a=>{if(!i||a.pointerId!==i.id)return;let s=i;if(r(),!s.movio){t.tocar&&performance.now()-s.t<700&&t.tocar(e);return}performance.now()-s.tu<80&&Math.abs(s.v)>.05&&t.soltar?.(e,s.v)}),n.addEventListener("pointercancel",a=>{i&&a.pointerId===i.id&&r()}),n.addEventListener("lostpointercapture",a=>{i&&a.pointerId===i.id&&setTimeout(()=>{i&&i.id===a.pointerId&&r()},0)}),n.addEventListener("wheel",a=>{t.activo()&&(a.preventDefault(),t.empezar?.(e,"rueda"),t.mover(e,nT(-a.deltaY*(a.deltaMode===1?8:.25),-40,40)))},{passive:!1}),n.addEventListener("keydown",a=>{let s={ArrowUp:6,ArrowRight:6,ArrowDown:-6,ArrowLeft:-6}[a.key];s?(a.preventDefault(),t.empezar?.(e,"tecla"),t.mover(e,s)):t.tocar&&(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t.tocar(e))})}function Ub(n,e,t,i){n.querySelector(".giro").setAttribute("transform",`rotate(${e.toFixed(1)} 50 50)`),n.querySelector(".perilla-valor").textContent=t,n.setAttribute("aria-valuetext",i)}var Le=null,xn=null,Oo=null,kb=null,No=null,zi=!1,Gb=!1,Vb="codice-volumen",qr=(()=>{try{let n=parseFloat(localStorage.getItem(Vb));return n>=0&&n<=1?n:.6}catch{return .6}})();var Hb=n=>n*n*1.1;function aT(n){qr=Math.min(1,Math.max(0,n));try{localStorage.setItem(Vb,String(qr))}catch{}Oo&&Oo.gain.setTargetAtTime(Hb(qr),Le.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(qr*100)&&(e.value=Math.round(qr*100))}function jb(){if(!Le){let n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;Le=new n,xn=Le.createGain(),xn.gain.value=0;let e=Le.createBiquadFilter(),t=Le.createBiquadFilter(),i=Le.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,i.threshold.value=-20,i.knee.value=10,i.ratio.value=8,i.attack.value=.002,i.release.value=.2,Oo=Le.createGain(),Oo.gain.value=Hb(qr),xn.connect(e).connect(t).connect(i).connect(Oo).connect(Le.destination);let r=Le.sampleRate,a=Le.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;kb=a}zi=!zi,zi&&(Le.resume?.(),hT()),xn.gain.setTargetAtTime(zi?1:0,Le.currentTime,.015),Kb();for(let n of Object.keys(sf))Xb(n);return zi}var sT=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),oT=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],Fo={},sf={},rh={},lT=.2;function cT(n){let e=n.getChannelData(0),t=Math.max(1,Math.round(n.sampleRate*.03)),i=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];i=Math.max(i,Math.sqrt(a/t))}return i>1e-4?Math.min(4,lT/i):1}var nf=!1;function Wb(n){return fetch(new URL(n+".mp3",sT)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,i)=>Le.decodeAudioData(e,t,i))).then(e=>{Fo[n]=e,rh[n]=cT(e),(window.__sonidosReales||(window.__sonidosReales=[])).push(n);for(let t of Object.keys(sf))Xb(t)}).catch(()=>{})}function hT(){if(!(nf||!Le)){nf=!0;for(let n of new Set([...oT,...Object.values(of).map(e=>e.archivo)]))Wb(n)}}var of={};function qb(n,e){for(let[t,i]of Object.entries(e))of[`${n}/${t}`]={gan:.7,cada:70,varia:.06,...i},nf&&Le&&!Fo[i.archivo]&&Wb(i.archivo)}function Bi(n,e=1){let t=of[n];if(!t||!gi(n,t.cada))return;ui(n);let i=Math.min(1,Math.max(0,e));_n(t.archivo,{gan:t.gan*(.45+.55*i),tono:1-t.varia/2+Math.random()*t.varia})||t.respaldo&&ah[t.respaldo]&&(rf[t.respaldo]=-1e9,ah[t.respaldo](i))}function _n(n,{gan:e=1,tono:t=1,desde:i=0,dur:r=0,cuando:a=0}={}){let s=Fo[n];if(!s)return!1;if(gr>=Yb)return!0;e*=rh[n]||1;let o=Le.currentTime+a,l=Le.createBufferSource(),c=Le.createGain();return l.buffer=s,l.playbackRate.value=t,gr++,l.onended=()=>{gr--},r?(c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(e,o+.04),c.gain.setValueAtTime(e,o+r-.08),c.gain.linearRampToValueAtTime(1e-4,o+r)):c.gain.value=e,l.connect(c).connect(xn),r?l.start(o,i,r+.02):l.start(o,i),!0}function Xb(n){let e=sf[n];if(!e||!Le)return;let t=zi&&e.on&&Fo[n];if(t&&!e.nodo){let i=Le.createBufferSource(),r=Le.createGain(),a=Fo[n];i.buffer=a,i.loop=!0,i.loopStart=.15,i.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Le.currentTime),r.gain.setTargetAtTime(e.vol*.6*(rh[n]||1),Le.currentTime,.12),i.connect(r).connect(xn),i.start(0,.15),e.nodo={f:i,g:r},ui("bucle:"+n)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(rh[n]||1),Le.currentTime,.12);else if(!t&&e.nodo){let{f:i,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Le.currentTime,.08),i.stop(Le.currentTime+.5)}}function ui(n){(window.__sonidos||(window.__sonidos=[])).push(n)}var Yb=8,rf={},gr=0;function uT(n,e){let t=performance.now();return t-(rf[n]??-1e9)<e?!1:(rf[n]=t,!0)}function hi(n,{f:e=2e3,q:t=3,dur:i=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Le.createBufferSource(),o=Le.createBiquadFilter(),l=Le.createGain();s.buffer=kb,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,n),l.gain.exponentialRampToValueAtTime(1e-4,n+i),s.connect(o).connect(l).connect(xn),gr++,s.onended=()=>{gr--},s.start(n,Math.random()*.5,i+.02)}function jr(n,{f:e=800,dur:t=.06,gan:i=.2,forma:r="sine"}={}){let a=Le.createOscillator(),s=Le.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(i,n),s.gain.exponentialRampToValueAtTime(1e-4,n+t),a.connect(s).connect(xn),gr++,a.onended=()=>{gr--},a.start(n),a.stop(n+t+.02)}var gi=(n,e=90)=>zi&&Le&&Le.state!=="closed"&&gr<Yb&&uT(n,e),ah={revolver(){if(!gi("revolver",150)||(ui("revolver"),_n("clic",{gan:.8,tono:.8})))return;let n=Le.currentTime;hi(n,{f:2600,q:5,dur:.025,gan:.55}),jr(n,{f:950,dur:.045,gan:.18,forma:"triangle"}),hi(n+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(n=.5){if(!gi("trinquete",45)||(ui("trinquete"),_n("perilla",{gan:.2+.25*Math.min(1,n),tono:.92+Math.random()*.16})))return;let e=Le.currentTime;hi(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,n)})},interruptor(){if(!gi("interruptor",90)||(ui("interruptor"),_n("interruptor",{gan:.8})))return;let n=Le.currentTime;hi(n,{f:1800,q:2,dur:.02,gan:.5}),jr(n,{f:180,dur:.05,gan:.25}),hi(n+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!gi("pinza",120)||(ui("pinza"),_n("clic",{gan:.6,tono:1.15})))return;let n=Le.currentTime;hi(n,{f:3e3,q:4,dur:.02,gan:.5}),jr(n,{f:1250,dur:.07,gan:.12,forma:"triangle"}),hi(n+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!gi("vidrio",200)||(ui("vidrio"),_n("vidrio",{gan:.6})))return;let n=Le.currentTime;hi(n,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,i]of[[2390,.06,.35],[3710,.035,.25]])jr(n+.003,{f:e,dur:i,gan:t});hi(n+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!gi("crujido",500))return;ui("crujido");let n=Le.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;hi(n+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}jr(n,{f:2400,dur:.18,gan:.03})},pesa(){if(!gi("pesa",90)||(ui("pesa"),_n("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let n=Le.currentTime;hi(n,{f:1500,q:4,dur:.018,gan:.45}),jr(n,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(n=.6){if(!gi("tope",120))return;ui("tope");let e=Le.currentTime;hi(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,n),tipo:"lowpass"}),jr(e,{f:140,dur:.07,gan:.2*Math.min(1,n)})},gota(n=.5){if(!gi("gota",70))return;ui("gota");let e=Le.currentTime,t=Le.createOscillator(),i=Le.createGain(),r=900+900*n;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.18,e+.005),i.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(i).connect(xn),t.start(e),t.stop(e+.09)},verter(n=.5){if(!gi("verter",100)||(ui("verter"),_n("agua",{gan:.25+.35*Math.min(1,n),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Le.currentTime,t=Math.min(1,n);hi(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!gi("hervor",250))return;ui("hervor");let n=Le.currentTime;for(let e=0;e<3;e++)hi(n+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(gi("servir",1200)&&(ui("servir"),!_n("agua",{gan:.6,desde:.25,dur:1.4})))for(let n=0;n<6;n++)hi(Le.currentTime+n*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!gi("vertido",400))return;ui("vertido");let n=Le.currentTime;hi(n,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function Uo(n){Gb=n,Kb()}function Kb(){if(!Le)return;let n=zi&&Gb;if(n&&!No){let e=Le.createOscillator(),t=Le.createOscillator(),i=Le.createBiquadFilter(),r=Le.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,i.type="lowpass",i.frequency.value=420,r.gain.setValueAtTime(0,Le.currentTime),r.gain.linearRampToValueAtTime(.012,Le.currentTime+.3),e.connect(i),t.connect(i),i.connect(r).connect(xn),e.start(),t.start(),No={o:e,o2:t,g:r},ui("zumbido")}else if(!n&&No){let e=No,t=Le.currentTime;No=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function yn(n=10){(window.__vibraciones||(window.__vibraciones=[])).push(n);try{navigator.vibrate?.(n)}catch{}}var ts=!1,zb=0;function Wr(n){ts=n,clearTimeout(zb),n&&(zb=setTimeout(()=>Wr(!1),6e3)),af()}function af(){let n=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!n||!e)return;let t=zi&&ts&&!n.hidden;if(e.hidden=!t,!t)return;let i=n.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(i.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,i.right-r)))}px`}function Bb(){let n=document.getElementById("b-sonido");if(!n||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),i=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",i.type="range",i.id="volumen",i.min="0",i.max="100",i.step="5",i.value=String(Math.round(qr*100)),i.setAttribute("aria-label","Volumen del sonido"),i.addEventListener("input",()=>{aT(+i.value/100),Wr(!0)}),i.addEventListener("change",()=>{gi("prueba-volumen",250)&&_n("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>n.click()),e.append(t,i,r),n.after(e),n.addEventListener("click",a=>{if(zi&&!ts){a.stopImmediatePropagation(),a.preventDefault(),Wr(!0);return}if(zi&&ts){Wr(!1);return}setTimeout(()=>Wr(zi),0)},!0),addEventListener("pointerdown",a=>{ts&&!e.contains(a.target)&&!n.contains(a.target)&&Wr(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&ts&&Wr(!1)}),new MutationObserver(af).observe(n,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",af)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Bb):Bb());var dT=Jf({"./laminillas/cebolla.js":()=>import("./parte-ZOE7M7A7.js"),"./laminillas/charco.js":()=>import("./parte-KDHCKVRK.js"),"./laminillas/diatomeas.js":()=>import("./parte-CA6M72WR.js"),"./laminillas/hoja.js":()=>import("./parte-OLJXO4XL.js"),"./laminillas/maguey.js":()=>import("./parte-JS4XBBNW.js"),"./laminillas/mejilla.js":()=>import("./parte-5UE4WDIX.js"),"./laminillas/raiz.js":()=>import("./parte-TL6YLDHO.js"),"./laminillas/sangre.js":()=>import("./parte-Y3IKOWDF.js"),"./laminillas/yogur.js":()=>import("./parte-RBSCDJJX.js")});$f("microscopio");var pT=n=>import("./parte-3ETGZ2VW.js").then(e=>e.bienvenida(n)).catch(e=>_s(e,"bienvenida")),fT="microscopio-detalle.glb",hv=fetch(fT).then(n=>n.ok?n.arrayBuffer():Promise.reject(new Error(n.status)));hv.catch(()=>{});qb("microscopio",{macro:{archivo:"tornillo-macro",gan:.5,cada:45,respaldo:"trinquete"},micro:{archivo:"tornillo-micro",gan:.35,cada:40,respaldo:"trinquete"},revolver:{archivo:"revolver",gan:.8,cada:150,respaldo:"revolver"},carro:{archivo:"carro",gan:.4,cada:60,respaldo:"trinquete"},pinza:{archivo:"pinza-resorte",gan:.6,cada:120,respaldo:"pinza"},interruptor:{archivo:"interruptor-balancin",gan:.8,cada:90,varia:0,respaldo:"interruptor"},luz:{archivo:"perilla-luz",gan:.4,cada:60,respaldo:"trinquete"},diafragma:{archivo:"palanca-diafragma",gan:.4,cada:70,respaldo:"trinquete"},laminilla:{archivo:"vidrio",gan:.6,cada:200,varia:0,respaldo:"vidrio"}});var B=n=>document.getElementById(n),ki=(n,e,t)=>Math.min(Math.max(n,e),t),uv=n=>n<.5?2*n*n:1-(-2*n+2)**2/2,Ko={micro_ocular:["Ocular (10×)","Amplía 10 veces la imagen que forma el objetivo.","Acerca un ojo sin tocar la lente y deja el otro abierto.","Tocar la lente con el dedo: la imagen queda con una mancha borrosa."],micro_tubo:["Tubo","Lleva la imagen del objetivo hasta el ocular.","No se mueve: solo sostiene el ocular en su lugar.","Cargar el microscopio por el tubo: se puede desajustar."],micro_revolver:["Revólver","Cambia el objetivo que queda sobre la muestra.","Gíralo de lado hasta que haga clic en el objetivo que quieres.","Dejarlo a medias: ningún objetivo queda alineado y no se ve nada."],micro_objetivo_4x:["Objetivo 4×","Es el aumento más bajo: 10 × 4 = 40× en total.","Empieza siempre con él para encontrar la muestra.","Empezar directo en 40×: el campo es tan chico que no encuentras nada."],micro_objetivo_10x:["Objetivo 10×","Aumento medio: 10 × 10 = 100× en total.","Cámbiate a él cuando ya enfocaste con el 4×; afina solo con el micrométrico.","Volver a usar el macrométrico: pierdes el enfoque que ya tenías."],micro_objetivo_40x:["Objetivo 40×","Aumento alto: 10 × 40 = 400× en total; se ven los núcleos.","Enfoca solo con el micrométrico: queda a menos de 1 mm de la laminilla.","Usar el macrométrico: el objetivo choca y rompe la laminilla."],micro_objetivo_100x:["Objetivo 100×","Aumento máximo: 10 × 100 = 1000× en total.","Lleva una gota de aceite de inmersión sobre la laminilla (nivel prepa).","Usarlo sin aceite: la imagen se ve borrosa y oscura."],micro_platina:["Platina","Sostiene la laminilla sobre el orificio por donde pasa la luz.","Súbela o bájala con los tornillos de enfoque.","Subirla mirando por el ocular: el objetivo puede chocar con la laminilla."],micro_pinza:["Pinza","Sujeta la laminilla para que no se mueva.","Ábrela, apoya la laminilla contra la mordaza y suéltala con cuidado.","Soltarla de golpe: la laminilla se puede romper."],micro_laminilla:["Laminilla","Vidrio delgado donde va la muestra.","Ponla con la muestra centrada sobre el orificio de la platina.","Confundir una burbuja con una célula: la burbuja es redonda, de borde negro grueso y centro claro."],micro_carro:["Carro","Mueve la laminilla con precisión para recorrer la muestra.","Usa sus dos perillas: una para cada dirección.","Olvidar que la imagen se mueve al revés y buscar hacia el otro lado."],micro_carro_perilla_x:["Perilla del carro (X)","Mueve la laminilla a la izquierda y a la derecha.","Arrástrala de lado; la imagen se mueve al lado contrario.","Girarla rápido con aumento alto: la muestra se sale del campo."],micro_carro_perilla_y:["Perilla del carro (Y)","Mueve la laminilla hacia adelante y hacia atrás.","Arrástrala de lado; la imagen se mueve al revés.","Moverla sin mirar: pierdes la zona que estabas viendo."],micro_condensador:["Condensador","Concentra la luz sobre la muestra.","Déjalo arriba, casi pegado a la platina.","Bajarlo mucho: la imagen se ve oscura y sin detalle."],micro_diafragma_palanca:["Diafragma","Regula cuánta luz pasa y el contraste.","Mueve la palanca hasta que se vean bien los bordes de las células.","Dejarlo muy abierto (imagen lavada) o muy cerrado (imagen oscura)."],micro_tornillo_macro:["Tornillo macrométrico","Enfoque grueso: sube y baja la platina varios milímetros.","Úsalo con 4× y 10×; sube la platina mirando de lado.","Usarlo con 40× (el objetivo choca con la laminilla) o forzarlo al llegar al tope."],micro_tornillo_micro:["Tornillo micrométrico","Enfoque fino: mueve la platina muy poco.","Gíralo despacio mientras miras por el ocular.","Buscar el enfoque con él desde muy lejos: tardas muchísimo."],micro_cremallera:["Cremallera y piñón","Convierten el giro de los tornillos en la subida y bajada de la platina: el piñón (rueda dentada del eje) empuja la cremallera (barra dentada).","Gira el macro o el micro: el piñón gira y la cremallera sube o baja con la platina.","Forzar el tornillo al llegar al tope: se barren los dientes y la platina ya no sube pareja."],micro_guia_platina:["Guía de la platina","Riel en cola de milano del brazo: la platina se desliza por él sin ladearse.","No se toca: la platina sube y baja por ella al girar los tornillos.","Forzar la platina con la mano o apretar el tornillo en el tope: la guía se atora o se desajusta."],micro_luz_led:["Fuente de luz LED","Ilumina la muestra desde abajo.","Se prende con el interruptor y se regula con la perilla de intensidad.","Mirar directo a la luz al máximo: deslumbra."],micro_interruptor:["Interruptor","Prende y apaga la luz.","Tócalo; empieza siempre con la intensidad baja.","Prender con la intensidad al máximo: al mirar todo se ve blanco."],micro_perilla_luz:["Perilla de intensidad","Regula qué tan fuerte es la luz.","Arrástrala hacia arriba para subirla, poco a poco.","Dejarla al máximo: la imagen se lava y cansa la vista."],micro_brazo:["Brazo","Une la base con la cabeza; por aquí se carga.","Carga con una mano en el brazo y la otra bajo la base.","Cargarlo de un solo lado: se ladea y se puede caer."],micro_base:["Base","Sostiene todo el microscopio y guarda la fuente de luz.","Ponlo sobre una mesa firme, lejos de la orilla.","Dejarlo en la orilla de la mesa: se puede caer."]},Pi=[{clave:"4x",aum:4,fov:4500,max:.004,tol:9e-4},{clave:"10x",aum:10,fov:1800,max:.003,tol:18e-5},{clave:"40x",aum:40,fov:450,max:6e-4,tol:4e-5},{clave:"100x",aum:100,fov:180,max:2e-4,tol:2e-5,aceite:!0}],mT=.12,hh=-.02,Jb=3e-4,ph=.025,fh=.015,y={luz:!1,intensidad:.3,diafragma:.5,rev:0,revVis:0,revVel:0,platina:-.01,micro:0,carroX:0,carroY:0,modo:"normal",arrastrandoRev:!1,muestra:"cebolla",macroCrudo:-.01,conocer:!1,polvo:!0,laminilla:!0,mancha:!1},dv={luz:!1,intensidad:.3,diafragma:.5,rev:0,revVis:0,revVel:0,revT:0,revInicio:0,platina:-.01,micro:0,carroX:0,carroY:0,arrastrandoRev:!1,macroCrudo:-.01,revClic:!0,laminilla:!0,mancha:!1,pinza:0,pinzaVuelve:!1,lam:0,pendiente:null},Pt=()=>(Math.round(y.rev)%4+4)%4,is={macro:{nodo:"micro_tornillo_macro",zonas:[[.026,0,0,.029],[-.026,0,0,.029]]},micro:{nodo:"micro_tornillo_micro",zonas:[[.043,0,0,.021],[-.043,0,0,.021]]},revolver:{nodo:"micro_revolver",zonas:[[0,.012,0,.045]]},carroY:{nodo:"micro_carro_perilla_y",zonas:[[0,0,0,.021,.0095]]},carroX:{nodo:"micro_carro_perilla_x",zonas:[[0,-5e-4,0,.028,.0095]]},diafragma:{nodo:"micro_diafragma_palanca",zonas:[[.017,0,.027,.017]]},intensidad:{nodo:"micro_perilla_luz",zonas:[[.007,0,0,.022]]},interruptor:{nodo:"micro_interruptor",zonas:[[.004,0,0,.021]]},pinza:{nodo:"micro_pinza",zonas:[[-.0045,0,.014,.008]]},laminilla:{nodo:"micro_laminilla",zonas:[[.031,7e-4,0,.009],[-.031,7e-4,0,.009]]}},pv=.9,fv=.062,gT=.016,$b=()=>y.pinza>.5||y.lam>0||!y.laminilla;function mv(n){let e=n==="pinza"?y.pinza:y.lam,t=.05,i=Math.min(e,1-t),r=Qb(n,i).project(Je),a=Qb(n,i+t).project(Je),s=ut.domElement.getBoundingClientRect();return{vx:(a.x-r.x)/2*s.width/t,vy:-(a.y-r.y)/2*s.height/t}}function Zb(n,e,t){let{vx:i,vy:r}=mv(n),a=i*i+r*r;return a<1?0:(e*i+t*r)/a}function Qb(n,e){let t=n==="pinza"?ct.micro_pinza:ct.micro_laminilla;if(n==="pinza"){let i=t.userData.q0.clone().multiply(df.setFromAxisAngle(uf,e*pv));return t.parent.localToWorld(new w(-.0085,0,.022).applyQuaternion(i).add(t.position))}return t.parent.localToWorld(t.userData.p0.clone().setZ(t.userData.p0.z+e*fv))}var ev=0,bT=new Set(["macro","micro","carroX","carroY","diafragma","intensidad"]);function xf(n,e,t,i=!0){if(st.activa&&(st.usado[n]=!0),n==="macro"){let r=hh,a=Pi[Pt()].max-y.micro,s=y.macroCrudo-t*4e-5;i&&RT(s>a?s-a:s<r?r-s:0),y.macroCrudo=ki(s,r,a);let o=kT[Pt()];CT(o&&Math.abs(y.macroCrudo+y.micro)<o?0-y.micro:y.macroCrudo)}else n==="micro"?PT(y.micro-t*2e-6):n==="revolver"?(y.rev+=e/110,y.revVis=y.rev,y.revVel=0):n==="carroX"?(y.carroX=ki(y.carroX+e*1e-4,-ph,ph),ff()):n==="carroY"?(y.carroY=ki(y.carroY+e*1e-4,-fh,fh),ff()):n==="diafragma"?y.diafragma=ki(y.diafragma+e/160,0,1):n==="intensidad"?y.intensidad=ki(y.intensidad-t/160,0,1):n==="pinza"?(y.pinzaVuelve=!1,y.pinza=ki(y.pinza+Zb("pinza",e,t),0,1)):n==="laminilla"&&(y.pinza<.5?performance.now()-ev>3e3&&(ev=performance.now(),Ci("Primero abre la pinza: arrástrala hasta su tope.")):(y.lam=ki(y.lam+Zb("laminilla",e,t),0,1),y.lam>.02&&y.laminilla&&(y.laminilla=!1)));ke()}var qn=tb({alCambiar:n=>{if(ut.setPixelRatio(gv()),Xn.children.length){Xp(Xn,n.contornoMin),Yo();for(let e of Kn)e.clave=null;ke()}}}),ut=new zc({antialias:qn.p.antialias,alpha:!0});ut.setPixelRatio(qn.dpr());ut.setClearColor(0,0);function gv(){return y.modo==="ocular"?Math.min(globalThis.devicePixelRatio||1,3):qn.dpr()}var Xn=new Bs,Je=new It(30,1,.005,10),vT=new w(-.5,.78,.55).normalize(),at,yf={completa:{t:[0,.13,0],d:[1,.95,1],tam:.2},tornillos:{t:[.03,.085,-.05],d:[1,.3,.55],tam:.14},revolver:{t:[0,.155,.005],d:[.35,.3,1],tam:.1},platina:{t:[.015,.115,0],d:[.5,1.1,1],tam:.12},luz:{t:[.045,.06,0],d:[1,.45,.6],tam:.15}},sh={t:[.043,.062,-.008],d:[1,.25,.3],caja:[.155,.165]},zt=null,Jo="completa",as=!1,bv=0,mh=null;function vv(n){let e=mi.degToRad(Je.fov),t=2*Math.atan(Math.tan(e/2)*Je.aspect);return n/Math.sin(Math.min(e,t)/2)*(Je.aspect<1?.72:1.04)}function _T(n,e){let t=Math.tan(mi.degToRad(Je.fov)/2);return Math.max(e/2/t,n/2/(t*Je.aspect))*1.05}function Go(n){let e=yf[n],t=new w(...e.t);return{p:t.clone().addScaledVector(new w(...e.d).normalize(),vv(e.tam)),t}}var xT=["revolver","macro","micro","diafragma","intensidad","interruptor","pinza"];function yT(){let n=ct.micro_revolver&&Wp(Je,xT.map(t=>ct[is[t].nodo]),sh.d,.92);if(n)return n;let e=new w(...sh.t);return{p:e.clone().addScaledVector(new w(...sh.d).normalize(),_T(...sh.caja)),t:e}}var MT={tornillos:{piezas:["macro","micro","diafragma"],d:[1,.3,.35],margen:.72},revolver:{piezas:["revolver"],d:[1,.45,.55],margen:.6},luz:{piezas:["intensidad","interruptor"],d:[1,.5,.6],margen:.6},diafragma:{piezas:["diafragma","macro"],d:[1,.15,.25],margen:.66},carro:{piezas:["carroX","carroY"],d:[1,.35,.3],margen:.55},platina:{piezas:["pinza","laminilla"],d:[.6,1,.8],margen:.66}},hf={macro:"tornillos",micro:"tornillos",revolver:"revolver",intensidad:"luz",interruptor:"luz",diafragma:"diafragma",carroX:"carro",carroY:"carro",pinza:"platina",laminilla:"platina"};function ST(n){let e=MT[hf[n]],t=e&&e.piezas.map(i=>ct[is[i].nodo]).filter(Boolean);return t?.length&&Wp(Je,t,e.d,e.margen)||null}var gh=null;function Eh(n=!1,e=0){let t=yT(),i=!n&&st.activa&&ti?.control?ST(ti.control):null,r=i||t,a=u=>u.p.distanceTo(u.t),s=u=>Math.atan2(u.p.x-u.t.x,u.p.z-u.t.z),o=u=>Math.acos(mi.clamp((u.p.y-u.t.y)/a(u),-1,1));gh||(gh={minDistance:at.minDistance,maxDistance:at.maxDistance,maxPolarAngle:at.maxPolarAngle});let l=s(t),c=s(r),h=o(r);if(Object.assign(at,{enabled:!0,minDistance:Math.min(a(t)*.4,a(r)*.9),maxDistance:a(t)*1.2,minPolarAngle:Math.min(.3,h-.1),maxPolarAngle:Math.max(1.55,h+.1),minAzimuthAngle:Math.min(l-1.2,c-.3),maxAzimuthAngle:Math.max(l+1.2,c+.3)}),e){$o(r,e);return}jp(at),Th(r),Ri=!0}function ET(){gh&&(Object.assign(at,gh,{minPolarAngle:0,minAzimuthAngle:-1/0,maxAzimuthAngle:1/0}),mh?.limites())}function _v(){let n=ct.micro_ocular.getWorldPosition(new w),e=new w(0,.7071,.7071);return{p:n.clone().addScaledVector(e,.06),t:n.clone().addScaledVector(e,-.02)}}function Th(n){Je.position.copy(n.p),at&&(at.target.copy(n.t),at.update()),Je.lookAt(n.t)}function Jn(n,e=!1){Yo(),as=!1,Jo=n,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===n))),$o(Go(n),e?0:850)}function $o(n,e,t){if(zt?.alTerminar){let i=zt.alTerminar;zt=null,i()}if(!e){Th(n),zt=null,t?.();return}zt={t0:performance.now(),dur:e,p0:Je.position.clone(),p1:n.p,q0:(at?.target||n.t).clone(),q1:n.t,alTerminar:t}}var ct={},Yr=[],wh=[],ns={},TT={micro_base:.0011,micro_brazo:.0011,micro_platina:.001,micro_tubo:9e-4,micro_tornillo_macro:9e-4},rs=new Vs(new Aa({map:Sb(),color:16773568,transparent:!0,depthWrite:!1,blending:Fr}));rs.scale.set(.07,.07,1);var xv={micro_pinon:"micro_cremallera"};function Ah(n){for(;n;){let e=xv[n.name]||n.name;if(Ko[e])return e;n=n.parent}return null}function wT(n){n.traverse(r=>{(Ko[r.name]||xv[r.name])&&(ct[r.name]=r)});let e=[];n.traverse(r=>{r.isMesh&&e.push(r)});let t=Object.fromEntries(Object.entries(is).map(([r,a])=>[a.nodo,r]));for(let r of Object.keys(is))ns[r]={material:Qc(),mallas:[]};for(let r of e){let a=Ah(r);r.material=yb(r.material),wh.push(r);let s=r.material.userData.tipo;if(a&&a!=="micro_laminilla"&&(s==="toon"||s==="metal"||s==="coral")){Lo(r,TT[a]||8e-4);let o=t[a];if(o){let l=Lo(r,.0018,ns[o].material);l.visible=!1,l.renderOrder=2,ns[o].mallas.push(l)}}}let i=new si({visible:!1});for(let[r,a]of Object.entries(is))for(let[s,o,l,c,h]of a.zonas){let u=new Nt(h?new Lr(c,c,h,16):new Oa(c,12,8),i);u.position.set(s,o,l),u.userData.control=r,u.userData.radio=c,ct[a.nodo].add(u),Yr.push(u)}if(ct.revolver0=ct.micro_revolver.quaternion.clone(),new URLSearchParams(location.search).get("juntar")!=="0"){let r=Mb(n,{cuerpoDe:a=>{for(;a;a=a.parent)if(ct[a.name]===a)return a;return null}});window.__juntas=r}ct.micro_luz_led.add(rs),rs.position.set(0,.006,0),bh()}var uf=new w(0,1,0),df=new Dt;function AT(){let n=y.revVis-Math.floor(y.revVis);if(n<.001||n>1-.001)return 1/0;let e=Pi[(Math.floor(y.revVis)%4+4)%4].max,t=Pi[(Math.ceil(y.revVis)%4+4)%4].max,i=Math.min(e,t);return n<.1?e+(i-e)*(n/.1):n>.9?i+(t-i)*((n-.9)/.1):i}function bh(){var t,i;if(!ct.micro_platina)return;ct.micro_platina.position.y=mT+Math.min(y.platina+y.micro,AT()),ct.micro_tornillo_macro.rotation.x=y.platina/.01*Math.PI*2,ct.micro_tornillo_micro.rotation.x=y.micro/2e-4*Math.PI*2,ct.micro_pinon&&(ct.micro_pinon.rotation.x=(y.platina+y.micro)/.01*Math.PI*2),ct.micro_revolver.quaternion.copy(ct.revolver0).multiply(df.setFromAxisAngle(uf,-y.revVis*Math.PI/2)),ct.micro_carro.position.set(y.carroX,0,-y.carroY);let n=ct.micro_laminilla,e=ct.micro_pinza;(t=n.userData).p0||(t.p0=n.position.clone()),(i=e.userData).q0||(i.q0=e.quaternion.clone()),n.position.z=n.userData.p0.z+y.lam*fv,e.quaternion.copy(e.userData.q0).multiply(df.setFromAxisAngle(uf,y.pinza*pv)),ct.micro_carro_perilla_x.rotation.y=y.carroX/.004*Math.PI*2,ct.micro_carro_perilla_y.rotation.y=y.carroY/.004*Math.PI*2,ct.micro_diafragma_palanca.rotation.y=(y.diafragma-.5)*1.1,ct.micro_perilla_luz.rotation.x=-y.intensidad*Math.PI*1.6,ct.micro_interruptor.rotation.y=y.luz?-.28:0,Zc.led&&Zc.led.color.copy(Qp).lerp(xb,y.luz?.35+.65*y.intensidad:0),rs.visible=y.luz,rs.material.opacity=.25+.75*y.intensidad,rs.scale.setScalar(.045+.04*y.intensidad)}var yv,Mv=4e3;function Ci(n,e=Mv){ss(),y.modo==="ocular"?(B("o-pista-nota").textContent=n,B("o-pista-nota").hidden=!1):st.activa?B("paso-nota").textContent=n:(B("aviso-texto").textContent=n,B("aviso").hidden=!1),yv=setTimeout(ss,e)}function ss(){clearTimeout(yv),B("aviso").hidden=!0,B("o-aviso").hidden=!0,B("paso-nota").textContent="",B("o-pista-nota").hidden=!0,B("o-pista-nota").textContent=""}var tv=0,iv=0,oh=0;function RT(n){if(n<=0){oh=0;return}oh+=n,oh>8e-4&&performance.now()-iv>2500&&(iv=performance.now(),oh=0,us.error("tope"))}function CT(n){let e=Pi[Pt()].max-y.micro,t=y.platina;y.platina=ki(n,hh,e);let i=n>=e-1e-9?e:n<=hh+1e-9?hh:null;i!==null&&Math.abs(t-i)>1e-9&&(yn(10),i===e&&Pt()>=2&&(cs.activo&&(cs.roto=!0),window.__sesion?.error("choque"),Ci(`¡Alto! Con el ${Pi[Pt()].aum}× usa solo el micrométrico: el objetivo tocó la laminilla.`),performance.now()-tv>1200&&(tv=performance.now(),ah.crujido()))),ke()}function PT(n){let e=-Jb,t=Math.min(Jb,Pi[Pt()].max-y.platina),i=y.micro;y.micro=ki(n,e,t);let r=n>=t-1e-12?t:n<=e+1e-12?e:null;r!==null&&Math.abs(i-r)>1e-12&&yn(10),ke()}function Mf(){y.revClic=!0,Bi("microscopio/revolver"),yn(10)}function Jr(){y.rev=Math.round(y.rev),y.revClic=!1,br()||Mf();let n=Pi[Pt()];y.platina+y.micro>n.max&&(y.platina=n.max-y.micro,Ci(`¡Cuidado! Con el ${n.aum}× la platina tuvo que bajar para no chocar.`)),n.aceite&&Ci("El 100× necesita aceite de inmersión (nivel prepa)."),ke()}function br(){return Math.abs(y.revVis-y.rev)>.001||Math.abs(y.revVel)>.001}function Sv(){y.revClic===!1&&Mf(),y.revVis=y.rev,y.revVel=0,y.revT=0,y.revInicio=0,ke()}function Sf(){br()||y.arrastrandoRev||(y.rev+=Pt()===2?2:1,Jr())}function Yn(n=!y.luz){n!==y.luz&&Bi("microscopio/interruptor"),y.luz=n,Uo(n),ke()}function Ef(n){if(y.modo!=="normal")return;let e=Ko[n];e&&(Nb(e),B("pista").hidden=!0,DT(n))}function Vo(n=!y.conocer){y.conocer=n,B("b-conocer").setAttribute("aria-pressed",String(n)),B("conocer-banda").hidden=!n,B("pista").hidden=n||st.activa,n||(Rh(!1),B("ficha").hidden=!0,Zo()),Ke&&Ih()}var Xr=Object.keys(Ko),Ev={micro_revolver:[.35,.3,1],micro_objetivo_4x:[.35,.2,1],micro_objetivo_10x:[.35,.2,1],micro_objetivo_40x:[1,.2,0],micro_objetivo_100x:[-.3,.2,1],micro_platina:[.5,1.1,1],micro_pinza:[.5,1.1,1],micro_laminilla:[.5,1.2,1],micro_carro:[.6,.9,1],micro_carro_perilla_x:[1,.3,.6],micro_carro_perilla_y:[1,.3,.6],micro_condensador:[1,.1,.7],micro_diafragma_palanca:[1,.12,.7],micro_tornillo_macro:[1,.3,.55],micro_tornillo_micro:[1,.3,.55],micro_cremallera:[.45,.2,1],micro_guia_platina:[.45,.2,1],micro_luz_led:[1,.3,.8],micro_interruptor:[1,.45,.6],micro_perilla_luz:[1,.45,.6],micro_brazo:[1,.45,-.25]};function LT(){let n=ut.domElement.getBoundingClientRect(),e=0;for(let r of[B("vistas"),document.querySelector(".barra"),B("mini"),B("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.left<n.right-1&&a.bottom<n.top+n.height*.6&&(e=Math.max(e,a.bottom-n.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),i=t.left>n.left+n.width/2||t.height===0?n.height:Math.min(n.height,t.top-n.top-8);return{r:n,arriba:e>n.height*.6?0:e,abajo:Math.max(i,e+60)}}var tn=Ob({partes:ct,parteDe:Ah,parteEn:qo,camara:Je,lienzo:ut.domElement,escena:B("escena"),zonaLibre:LT,titulo:n=>Ko[n][0],activo:()=>y.modo==="normal",cambio:()=>ke()}),IT=tn.material,DT=tn.seleccionar,Zo=tn.quitar,NT=tn.colocar,pf=tn.caja,OT=tn.rectPantalla,Jt={activo:!1,i:0};function FT(n){let e=pf(),t=e.getCenter(new w),i=e.getSize(new w).length(),r=new w(...Ev[n]||[1,.95,1]).normalize(),a=Math.max(vv(Math.max(i*.55,.06))*1.4,.24),s=t.clone();return{p:s.clone().addScaledVector(r,a),t:s}}function os(n){Jt.i=ki(n,0,Xr.length-1);let e=Xr[Jt.i];Ef(e),B("rec-num").textContent=`${Jt.i+1} de ${Xr.length}`,B("rec-ant").disabled=Jt.i===0,B("rec-sig").disabled=Jt.i===Xr.length-1,as=!1,$o(FT(e),900)}function UT(n=0){y.modo==="normal"&&(y.conocer||Vo(!0),Jt.activo=!0,B("conocer-banda").hidden=!0,B("recorrido").hidden=!1,B("escena").classList.add("enfoque"),B("ficha-cerrar").setAttribute("aria-label","Salir del recorrido"),os(n))}function Rh(n=!0){Jt.activo&&(Jt.activo=!1,B("recorrido").hidden=!0,B("escena").classList.remove("enfoque"),B("ficha-cerrar").setAttribute("aria-label","Cerrar ficha"),B("conocer-banda").hidden=!y.conocer,B("ficha").hidden=!0,Zo(),n&&Jn("completa"))}function zT(){let n=Pi[Pt()];B("estado").textContent=`Objetivo ${n.aum}× · ${y.luz?"luz prendida":"luz apagada"}`;for(let e of["b-luz","o-luz"])B(e).textContent=y.luz?"Apagar luz":"Prender luz",B(e).setAttribute("aria-pressed",String(y.luz));B("ocular-info").textContent=`Objetivo ${n.aum}× · aumento total ${n.aum*10}×`,B("o-revolver").textContent=`Girar revólver (ahora ${n.aum}×)`,B("b-laminilla").textContent=y.laminilla?`Laminilla: ${At[y.muestra].corto}`:"Sin laminilla",B("o-laminilla-txt").textContent=y.laminilla?At[y.muestra].corto:"Ninguna",B("o-lam-mano").textContent=y.laminilla?"Quitar la laminilla":"Poner la laminilla";for(let e of["b-laminilla","o-laminilla"])B(e).setAttribute("aria-label",`Cambiar laminilla (ahora: ${At[y.muestra].nombre})`);hw(),Tw(),Lh()}var zo=!0,Ri=!0,nv=0,BT=new URLSearchParams(location.search).get("render3d")==="siempre";function ke(){zo=!0}var kT=[6e-4,2e-4,0,0];function ff(){let n=Zn(y.muestra),e=Math.cos(n.giro),t=Math.sin(n.giro),i=-y.carroX*1e6,r=-y.carroY*1e6,a=i*e+r*t,s=-i*t+r*e,o=n.limite||{rx:qh.rx*.7,ry:qh.ry*.7},l=Math.hypot(a/o.rx,s/o.ry);l>1&&(a/=l,s/=l,y.carroX=-(a*e-s*t)*1e-6,y.carroY=-(a*t+s*e)*1e-6)}function Ch(){let n=Zn(y.muestra),e=0,t=0;if(n.id==="mejilla"){let i=n.celulas.reduce((r,a)=>Math.hypot(a.wx,a.wy)<Math.hypot(r.wx,r.wy)?a:r);e=i.wx,t=i.wy}y.carroX=e?-e*1e-6:0,y.carroY=t?-t*1e-6:0,Kt=null,ke()}var lh={},Tf={},mf=null;function vr(n,e=!0){return At[n]?(e&&(mf=n),lh[n]||(lh[n]=Promise.all([dT(`./laminillas/${n}.js`),Xh(n)]).then(([t])=>(Tf[n]=t.default,um(n,t.default.planos||[]),ke(),t.default)).catch(t=>(delete lh[n],_s(t,"datos de la laminilla"),null)))):Promise.resolve(null)}function gf(n){At[n]&&(vr(n),y.arrastrandoRev&&(y.arrastrandoRev=!1,Jr()),br()&&Sv(),y.muestra=n,y.laminilla=!0,y.lam=0,y.pinza=0,y.pinzaVuelve=!1,y.pendiente=null,Bi("microscopio/laminilla"),Zn(n),Ch(),document.querySelectorAll("#cajon [data-muestra]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.muestra===n))),Sn(De.v),ke())}function $r(n=!0){B("cajon").hidden=!n,n&&(el().then(Rv),Xh()),n&&B("cajon").querySelector("[aria-pressed=true]")?.focus()}function GT(){let n=B("cajon-lista");n.innerHTML="";for(let[e,t]of Object.entries(At)){let i=document.createElement("div"),r=document.createElement("button");if(i.className="laminilla-tarjeta",r.type="button",r.className="laminilla",r.dataset.muestra=e,r.setAttribute("aria-pressed",String(e===y.muestra)),r.innerHTML=`<span class="laminilla-nombre"></span><span class="laminilla-tincion"></span>
      <dl class="laminilla-ve"><div><dt>4×</dt><dd></dd></div><div><dt>10×</dt><dd></dd></div><div><dt>40×</dt><dd></dd></div></dl>`,r.querySelector(".laminilla-nombre").textContent=t.nombre,r.querySelector(".laminilla-tincion").textContent=t.tincion,r.querySelectorAll("dd").forEach((s,o)=>s.textContent=t.ve[o]),t.tejidos){let s=document.createElement("ul");s.className="laminilla-tejidos",s.setAttribute("aria-label",t.tejidosEtiqueta||"Tejidos que se ven");for(let[o,l]of t.tejidos){let c=document.createElement("li"),h=document.createElement("b");h.textContent=o,c.append(h,` ${l}`),s.appendChild(c)}r.appendChild(s)}if(t.credito){let s=document.createElement("span");s.className="laminilla-credito",s.textContent=`Foto: «${t.credito.titulo}», ${t.credito.autor} · ${t.credito.licencia}`,r.appendChild(s)}if(t.fichaFotos){let s=document.createElement("span");s.className="laminilla-credito",s.dataset.creditos=e,r.appendChild(s)}r.addEventListener("click",()=>KT(e));let a=document.createElement("details");a.className="laminilla-guia",a.dataset.guia=e,a.innerHTML='<summary>Guía de la laminilla</summary><div class="guia-tarjetas" aria-live="polite"></div>',a.addEventListener("toggle",()=>{a.open&&vr(e,!1).then(s=>HT(a,s))}),i.append(r,a),n.appendChild(i)}}var VT=[["que","Qué es"],["buscar","Qué buscar"],["truco","Truco"],["error","Error común"]];function HT(n,e){let t=n.querySelector(".guia-tarjetas");if(t.dataset.lista)return;if(!e?.guia){t.textContent="No se pudo cargar la guía.";return}t.dataset.lista="1",t.textContent="";for(let[o,l]of VT){let c=document.createElement("section"),h=document.createElement("h3"),u=document.createElement("p");c.className=`guia-tarjeta g-${o}`,h.textContent=l,u.textContent=e.guia[o],c.append(h,u),t.appendChild(c)}let i=e.guia.reto,r=document.createElement("section");r.className="guia-tarjeta g-reto",r.innerHTML='<h3>Mini reto</h3><p class="reto-pregunta"></p><div class="reto-opciones" role="group"></div><p class="reto-porque" hidden></p>',r.querySelector(".reto-pregunta").textContent=i.pregunta;let a=r.querySelector(".reto-opciones"),s=r.querySelector(".reto-porque");i.opciones.forEach((o,l)=>{let c=document.createElement("button");c.type="button",c.className="reto-op",c.textContent=o,c.addEventListener("click",()=>{a.querySelectorAll("button").forEach((h,u)=>{h.disabled=!0,h.dataset.res=u===i.correcta?"bien":u===l?"mal":""}),s.textContent=(l===i.correcta?"¡Bien! ":"Era otra: ")+i.porque,s.hidden=!1}),a.appendChild(c)}),t.appendChild(r)}var Kn=[{lienzo:B("mini-campo"),velo:B("mini-velo")},{lienzo:B("campo"),velo:B("velo")}];function vh(){let n=Pi[Pt()],e=y.arrastrandoRev?Math.min(1,Math.abs(y.revVis-Math.round(y.revVis))*7):0,t=y.platina+y.micro,i=Math.abs(t),r=y.luz?(.25+1.3*y.intensidad)*(.35+.9*y.diafragma):0,a=.6+.9*(1-y.diafragma),s=.55+.9*y.diafragma,o=Math.min(i/n.tol*s,30)+(n.aceite?5:0);return{o:n,desalineado:e,foco:t,d:i,b:r,c:a,blur:o,dof:s}}function jT(n=1){let e=vh();if(bi.id)return{control:null,texto:`Cambiando la laminilla: ${At[bi.id].nombre.toLowerCase()}…`};if(!y.laminilla&&y.modo==="ocular")return{control:null,texto:"No hay laminilla en la platina."};if(!y.laminilla)return y.pinza<.5?{control:"pinza",sentido:1,texto:"No hay laminilla en la platina: abre con el dedo la pinza (el brazo curvo sobre la platina) hasta su tope."}:{control:"laminilla",sentido:-1,texto:"Ahora desliza la laminilla por una orilla hasta el centro de la platina."};if(y.pendiente&&y.pendiente!==y.muestra)return y.pinza<.5?{control:"pinza",sentido:1,texto:"Cambia la laminilla: abre con el dedo la pinza (el brazo curvo sobre la platina) hasta su tope."}:{control:"laminilla",sentido:1,texto:"Ahora saca la laminilla tomándola por una orilla."};if(!y.luz)return{control:"interruptor",sentido:0,texto:"Está oscuro: abajo, toca el interruptor rojo de la base para prender la luz."};if(e.desalineado>.3)return{control:null,texto:"El revólver no está en posición: gira con el dedo el disco de los objetivos hasta que encaje."};if(e.b<.3)return{control:"intensidad",sentido:1,texto:"Muy oscuro: gira la perilla de la luz, en la base junto al interruptor, para subirla."};if(e.b>1.55)return{control:"diafragma",sentido:-1,texto:"Demasiada luz, todo blanco: mueve la palanquita del diafragma, bajo la platina, para cerrarlo un poco."};if(e.o.aceite)return{control:null,texto:"El 100× necesita aceite de inmersión (nivel prepa)."};if(e.d>e.o.tol*8&&Pt()<2)return{control:"macro",sentido:e.foco<0?1:-1,texto:e.foco<0?"Borroso: gira el tornillo grande, a un lado del brazo, para subir la platina.":"Borroso: gira el tornillo grande, a un lado del brazo, para bajar la platina."};if(e.blur>.6)return{control:"micro",sentido:e.foco<0?1:-1,texto:"Casi: afina despacio con el tornillo chico, al centro del grande."};if(y.mancha)return{control:null,texto:"Hay una mancha borrosa: es grasa del dedo en la lente. Límpiala con papel para lentes."};if(n===0)return{control:null,texto:"Solo se ve vidrio: arrastra la imagen para mover la laminilla."};if(y.diafragma>.85)return{control:"diafragma",sentido:-1,texto:"Se ve lavado: mueve la palanquita del diafragma, bajo la platina, para cerrarlo un poco y ver los bordes."};let t=At[y.muestra];return{control:null,texto:`¡Enfocado! ${t.nombre}: ${t.ve[Math.min(Pt(),2)]}`}}var _h=[{titulo:"Prende la luz",texto:"Toca el interruptor rojo, en la base, a la derecha: se prende la luz. Déjala baja.",control:"interruptor",sentido:()=>0,hecho:()=>y.luz},{titulo:"Objetivo 4×",texto:"Gira con el dedo el revólver (el disco que carga los objetivos) hasta que el más corto, el 4×, quede sobre la laminilla y encaje.",control:"revolver",sentido:()=>1,hecho:n=>Pt()===0&&n.desalineado<.05},{titulo:"Sube la platina",texto:"Gira el tornillo grande, abajo a un lado del brazo: la platina sube. Mira de lado y detente cuando el objetivo quede cerca de la laminilla.",control:"macro",sentido:n=>n.foco<0?1:-1,hecho:n=>Pt()===0&&n.d<Pi[0].tol*8},{titulo:"Enfoca",texto:()=>y.modo==="ocular"?"Gira despacio el tornillo chico (el micrométrico, al centro del grande) hasta que las células se vean nítidas.":"Toca el ocular (arriba del tubo) para mirar por él y gira despacio el tornillo chico (el micrométrico, al centro del grande) hasta que las células se vean nítidas.",control:"micro",sentido:n=>n.foco<0?1:-1,hecho:n=>st.usado.micro&&n.blur<.6},{titulo:"Diafragma",texto:"Mueve la palanquita del diafragma, debajo de la platina, hasta que se vean bien los bordes de las células.",control:"diafragma",sentido:()=>y.diafragma>.5?-1:1,hecho:n=>st.usado.diafragma&&n.b>.45&&n.b<1.45&&y.diafragma>.2&&y.diafragma<.8},{titulo:"Objetivo 10×",texto:"Gira con el dedo el revólver al objetivo que sigue, el 10×. Son 100 aumentos: objetivo 10× por ocular 10×.",control:"revolver",sentido:()=>1,hecho:n=>Pt()===1&&n.desalineado<.05},{titulo:"Enfoca a 10×",corto:"Afina",texto:"Gira despacio solo el tornillo chico (el micrométrico) hasta que las células se vean nítidas. Con el grande, a 10× chocarías con la laminilla.",control:"micro",sentido:n=>n.foco<0?1:-1,hecho:n=>Pt()===1&&n.desalineado<.05&&n.blur<.6},{titulo:"Baja la platina",corto:"Bajar",texto:"Terminaste de observar: gira el tornillo grande (el macrométrico) hasta que la platina quede hasta abajo.",control:"macro",sentido:()=>-1,hecho:()=>y.platina<=-.008},{titulo:"Regresa a 4×",corto:"4×",texto:"Gira el revólver hasta el objetivo más corto (4×): así el siguiente empieza bien y nada choca.",control:"revolver",sentido:()=>1,hecho:n=>Pt()===0&&n.desalineado<.05},{titulo:"Quita la laminilla",corto:"Quitar",texto:"Abre la pinza (el brazo curvo que detiene la laminilla) hasta su tope y saca la laminilla tomándola por una orilla.",control:()=>y.pinza<.5&&y.laminilla?"pinza":"laminilla",sentido:()=>1,hecho:()=>!y.laminilla},{titulo:"Limpia el ocular",corto:"Limpiar",texto:"Limpia la lente del ocular con papel para lentes (nunca con el dedo ni con la ropa).",control:null,acciones:[["Papel para lentes",()=>JT()],["Con el dedo",()=>$T()]],hecho:()=>!y.polvo&&!y.mancha},{titulo:"Baja la luz",corto:"Luz baja",texto:"Gira la perilla de la luz, junto al interruptor, hasta el mínimo antes de apagar.",control:"intensidad",sentido:()=>-1,hecho:()=>y.intensidad<=.12},{titulo:"Apaga",corto:"Apagar",texto:"Apaga el microscopio: toca el interruptor rojo de la base.",control:"interruptor",sentido:()=>0,hecho:()=>!y.luz}];function bf(){!y.laminilla&&y.lam===1||(y.laminilla=!1,y.lam=1,y.pinza=0,y.pinzaVuelve=!1,wf(),Bi("microscopio/laminilla"),yn(10),ke())}function vf(){y.laminilla||(y.lam=0,y.pinza=0,y.pinzaVuelve=!1,Af(),ke())}function wf(){y.pendiente&&y.pendiente!==y.muestra&&(y.muestra=y.pendiente,Zn(y.muestra),Tv(),Sn(De.v)),y.pendiente=null}function Af(){y.laminilla=!0,y.lam=0,Bi("microscopio/laminilla"),yn(10),Ch(),ls.ocular&&!bi.id&&(ls.ocular=!1,setTimeout(()=>{y.modo==="normal"&&y.laminilla&&hs()},450))}var bi={id:null,t0:0,fase:0,habia:!0,siguiente:null},WT=[300,700,1150,1450],ls={ocular:!1};function xh(n){if(bi.id){bi.fase<2?bi.id=n:bi.siguiente=n;return}Object.assign(bi,{id:n,t0:performance.now(),fase:0,habia:y.laminilla||y.lam<1,siguiente:null}),y.pinzaVuelve=!1,y.pendiente=null,ke()}function qT(n){let e=bi,t=n-e.t0,[i,r,a,s]=WT,o=(l,c)=>{let h=Math.min(1,Math.max(0,(t-l)/(c-l)));return h*h*(3-2*h)};if(y.pinza=t<a?o(0,i):1-o(a,s),y.lam=t<r?e.habia?o(i,r):1:1-o(r,a),e.fase===0&&t>=i&&(e.fase=1,e.habia&&(y.laminilla=!1,Bi("microscopio/laminilla")),ke()),e.fase===1&&t>=r&&(e.fase=2,y.muestra=e.id,Zn(e.id),Tv(),Sn(De.v)),e.fase===2&&t>=a&&(e.fase=3,Af(),ke()),t>=s){y.pinza=0,y.lam=0,e.id=null,Bi("microscopio/pinza"),yn(12);let l=e.siguiente;e.siguiente=null,l&&l!==y.muestra&&xh(l),ke()}bh()}function XT(){y.lam>=.5?(y.lam=1,y.laminilla=!1,wf(),Bi("microscopio/laminilla")):Af(),ke()}function YT(){y.pinza>.85?(y.pinza=1,yn(8)):y.pinza>0&&(y.pinzaVuelve=!0),ke()}function KT(n){if($r(!1),vr(n,!1),bi.id){xh(n);return}if(!(n===y.muestra&&y.laminilla)){if(y.modo==="ocular"&&!st.activa){xh(n);return}!y.laminilla&&y.lam===1?(y.pendiente=n,wf(),Ci(`Pon la laminilla de ${At[n].corto.toLowerCase()}: abre la pinza y deslízala por una orilla hasta el centro.`)):(y.pendiente=n,Ci(`Para cambiarla: abre la pinza y saca la laminilla por una orilla; luego pon la de ${At[n].corto.toLowerCase()}.`)),y.modo==="ocular"?(ls.ocular=!0,tl().then(()=>Ci("Cambia la laminilla: abre la pinza y sácala por una orilla; luego pon la nueva. Después regresas al ocular."))):Jn("platina"),ke()}}function Tv(){document.querySelectorAll("#cajon [data-muestra]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.muestra===y.muestra)))}function JT(){let n=y.polvo||y.mancha;y.polvo=!1,y.mancha=!1,Ci(n?"Lente limpia: el papel para lentes quita el polvo y la grasa sin rayar.":"La lente ya estaba limpia."),ke()}function $T(){y.mancha=!0,window.__sesion?.error("mancha"),Ci("¡Ups! El dedo deja grasa en la lente: todo se ve con una mancha borrosa. Límpiala con papel para lentes."),ke()}var Rf=Ib({pasos:_h,sesion:{pasos:n=>window.__sesion?.pasos(n)},listo:"Usaste el microscopio como en el laboratorio y lo dejaste limpio y apagado.",alListo:()=>{st.tListo||(st.tListo=setTimeout(nw,Mv))},alCambiarPaso:n=>{Ht.paso!==n&&(Ht.paso=n,Ht.choques=0,Ho("arriba",!1))}}),st=Rf.G,ZT=n=>Rf.evaluar(n);function QT(n){let e=_h[st.paso];if(!e)return{control:null,texto:"¡Listo! Usaste el microscopio como en el laboratorio."};let t=y.modo==="ocular";return{control:typeof e.control=="function"?e.control(n):e.control,sentido:e.sentido?.(n)??0,texto:t?`Paso ${st.paso+1} de ${_h.length} · ${Do(e,n)}`:Do(e,n)}}var Ht={paso:-1,choques:0,lado:"arriba",min:!1,auto:!1},ew=()=>innerWidth<600;function Ho(n,e){let t=B("pasos");Ht.lado=n,Ht.auto=e,n==="abajo"?t.dataset.lado="abajo":delete t.dataset.lado,t.classList.toggle("minimizada",Ht.min||e)}function wv(n){Ht.min=n,Ht.auto=!1,Ht.choques=0,n?B("pasos").classList.add("minimizada"):Ho("arriba",!1),B(n?"pasos-pastilla":"pasos-min").focus({preventScroll:!0}),ke()}function tw(){let n=B("flecha-n");if(!n.hidden)return n.getBoundingClientRect();let e=ti.control&&window.__demo?.pantallaControl(ti.control);return e?{left:e.x-30,right:e.x+30,top:e.y-30,bottom:e.y+30}:null}function iw(){let n=B("pasos");if(!st.activa||n.hidden||y.modo!=="normal"||!ew()||Ht.min||zt)return;let e=tw();if(!e)return;let t=n.getBoundingClientRect(),i=6,r=e.right>t.left-i&&e.left<t.right+i&&e.bottom>t.top-i&&e.top<t.bottom+i;Ht.choques=r?Ht.choques+1:0,!(Ht.choques<2)&&(Ht.choques=0,!Ht.auto&&(Ht.lado==="arriba"?Ho("abajo",!1):Ho("arriba",!0),ke()))}function nw(){st.tListo=null,!(!st.activa||st.paso<_h.length)&&(st.activa=!1,B("pasos").hidden=!0,B("b-guia").setAttribute("aria-pressed","false"),B("pista").hidden=!1,ke())}function Ph(n=!0){clearTimeout(st.tListo),st.tListo=null,ss(),Rf.reiniciar(n),n&&!y.laminilla&&(y.laminilla=!0,y.lam=0,y.pinza=0,y.pendiente=null,Bi("microscopio/laminilla")),B("pasos").hidden=!n,B("pasos").classList.remove("desplegada"),B("pasos-barra").setAttribute("aria-expanded","false"),Ht.paso=-1,Ht.min=!1,Ho("arriba",!1),B("b-guia").setAttribute("aria-pressed",String(n)),n&&(B("ficha").hidden=!0,B("pista").hidden=!0),ke()}var rw="microscopio-sesion-v1",us=Eb(rw,["choque","mancha","tope"]);window.__sesion=us;var aw=[["choque","Choques del objetivo con la laminilla"],["mancha","Manchas en la lente (dedo)"],["huella","Huellas en la muestra (laminilla por el centro)"],["tope","Forzar el tornillo en el tope"]];function Qo(n=!0){B("resumen").hidden=!n,n&&(wb(B("resumen-lista"),Tb(us.datos(),aw,Av.length)),B("resumen-ok").focus())}B("resumen-ok").addEventListener("click",()=>Qo(!1));B("resumen-cerrar").addEventListener("click",()=>Qo(!1));B("resumen-nueva").addEventListener("click",()=>{us.reiniciar(),Qo(!0)});var Av=[["¿Con qué objetivo se empieza siempre a observar?",["40×","4×","100×","10×"],1,"Con el 4× el campo es grande y es fácil encontrar la muestra; luego se sube de aumento."],["Con el objetivo de 40×, ¿qué tornillo usas para enfocar?",["El macrométrico, rápido","Los dos al mismo tiempo","Solo el micrométrico","Ninguno: ya queda enfocado"],2,"Con 40× el objetivo queda a menos de 1 mm de la laminilla: el macro la rompería. Solo el micro, despacio."],["¿Para qué sirve el diafragma?",["Para subir la platina","Para regular la luz y el contraste","Para cambiar el aumento","Para mover la laminilla"],1,"Abierto da más luz (imagen lavada); cerrado da más contraste y más profundidad de foco, pero menos luz."],["Si mueves la laminilla hacia la derecha, ¿hacia dónde se mueve la imagen en el ocular?",["Hacia la izquierda","Hacia la derecha","Hacia arriba","No se mueve"],0,"El microscopio invierte la imagen: todo se mueve al revés."],["¿Qué convierte el giro de los tornillos de enfoque en la subida de la platina?",["El revólver","El condensador","La pinza","La cremallera y el piñón"],3,"El piñón del eje de los tornillos empuja la cremallera de la platina, que sube por su guía."]],jo=Ab({preguntas:Av,sesion:us,abrirResumen:Qo,vibrar:yn,perfecto:"¡Perfecto! Ahora demuéstralo con el microscopio.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico.",reto:{titulo:"Reto: enfoca la mejilla a 40× sin romper la laminilla en menos de 2 minutos.",texto:"El microscopio empieza apagado, con el 4× y la platina abajo. Prende la luz, enfoca con 4×, sube a 10× y luego a 40×; con 40× usa solo el micrométrico.",boton:"Empezar reto (2 min)",limite:12e4,fueraDeTiempo:"Se acabó el tiempo (2 min). Recuerda: 4× para encontrar, 10× y luego 40× solo con el micrométrico.",bien:"Mejilla enfocada a 40× (400× en total) sin tocar la laminilla: núcleo azul y membrana delgada.",empezar(){st.activa&&Ph(!1),y.modo==="ocular"&&tl(!0),Object.assign(y,dv),Uo(!1),gf("mejilla"),cs.roto=!1},alEmpezar(){Ci("¡Reto! Enfoca la mejilla a 40× en menos de 2 minutos."),ke()}}}),cs=jo.reto,Cf=jo.abrir,sw=jo.empezarReto;function ow(n,e){if(cs.activo){if(cs.roto){jo.terminarReto(!1,"Se rompió la laminilla: con el 40× subiste la platina hasta tocar el objetivo. Usa solo el micrométrico.","rota");return}y.muestra==="mejilla"&&y.laminilla!==!1&&y.luz&&Pt()===2&&n.desalineado<.05&&n.b>.3&&n.blur<.6&&e>0&&jo.terminarReto(!0)}}B("b-prueba").addEventListener("click",()=>Cf(!0));B("prueba-cerrar").addEventListener("click",()=>Cf(!1));var De={v:0,foto:!1,boton:B("o-estilo"),anim:0,arrastre:null,movio:!1},Pf=()=>!!At[y.muestra]?.foto,Kr=()=>!!At[y.muestra]?.soloFoto||Pf()&&De.foto,lw={id:"vacia",soloFoto:!0,vacia:!0,fondo:["#fbf6e8","#efe6cf"],fondoR:"#fcf6e8",celulas:[],giro:0,foto:{w:1,h:1,um:1}};document.addEventListener("foto-lista",()=>ke());function Sn(n,e=!1){!e&&De.anim&&(cancelAnimationFrame(De.anim),De.anim=0),De.v=Math.max(0,Math.min(1,Math.round(n*100)/100));let t=De.v>=.5,i=De.v===0?"Dibujo":De.v===1?"Realista":`${Math.round(De.v*100)} % realista`,r=!!At[y.muestra]?.soloFoto,a=Kr(),s=Pf()&&!r;B("o-estilo-txt").textContent=a?"Foto":t?"Realista":"Dibujo",De.boton.setAttribute("aria-pressed",String(t||a)),De.boton.setAttribute("aria-disabled",String(r)),De.boton.setAttribute("aria-label",r?"Imagen: foto real (esta laminilla solo tiene foto)":s?`Imagen: ${a?"foto real":i}. Toca para pasar de dibujo a realista y a la foto real`:`Imagen: ${i}. Toca para cambiar entre dibujo y realista; arrástralo de lado para mezclar`),De.boton.classList.toggle("es-foto",a),De.boton.style.setProperty("--mezcla",De.v),De.v>0&&At[y.muestra]&&(el(),ta(y.muestra),De.v>=.5&&dm(y.muestra)),Lh(),ke()}function cw(n){let e=De.v,t=performance.now();cancelAnimationFrame(De.anim);let i=r=>{let a=Math.min(1,(r-t)/350);Sn(e+(n-e)*(1-(1-a)**2),!0),De.anim=a<1?requestAnimationFrame(i):0};De.anim=requestAnimationFrame(i)}De.boton.addEventListener("pointerdown",n=>{De.arrastre={x:n.clientX,v:De.v,id:n.pointerId},De.movio=!1});De.boton.addEventListener("pointermove",n=>{let e=De.arrastre;if(!(!e||n.pointerId!==e.id)){if(!De.movio&&Math.abs(n.clientX-e.x)>6){De.movio=!0;try{De.boton.setPointerCapture(n.pointerId)}catch{}}De.movio&&(De.foto=!1,Sn(e.v+(n.clientX-e.x)/140))}});for(let n of["pointerup","pointercancel"])De.boton.addEventListener(n,()=>{De.arrastre=null});De.boton.addEventListener("click",()=>{if(De.movio){De.movio=!1;return}if(Pf()&&!At[y.muestra].soloFoto){if(De.foto){De.foto=!1,Sn(0);return}if(De.v>=.5){De.foto=!0,Sn(1);return}}cw(De.v>=.5?0:1)});De.boton.addEventListener("keydown",n=>{let e={ArrowRight:.1,ArrowUp:.1,ArrowLeft:-.1,ArrowDown:-.1}[n.key];e&&(n.preventDefault(),De.foto=!1,Sn(De.v+e))});function Wo(n){if(!(n&&y.modo!=="ocular")&&!!y.ojo!==n){y.ojo=n,B("ocular").classList.toggle("ojo",n),n&&(B("alternativos").open=!1,B("ojo-salir").focus({preventScroll:!0}));for(let e of Kn)e.clave=null;Ri=!0,ke()}}function hw(){let n=(y.platina+y.micro)*1e3;for(let[t,i]of[["ojo-macro","macro"],["ojo-micro","micro"]]){let r=B(t);r.setAttribute("aria-valuenow",String(Math.round(Math.max(-100,Math.min(100,n*10))))),r.setAttribute("aria-valuetext",`Platina a ${n.toFixed(i==="macro"?1:2)} mm del foco`),r.style.backgroundPositionX=`${((i==="macro"?y.platina/.01:y.micro/2e-4)*240).toFixed(1)}px`}let e=B("ojo-luz");e.setAttribute("aria-valuenow",String(y.luz?Math.round(y.intensidad*100):0)),e.setAttribute("aria-valuetext",y.luz?`Luz prendida al ${Math.round(y.intensidad*100)} %`:"Luz apagada"),e.dataset.prendida=String(y.luz),e.style.setProperty("--luz",y.luz?y.intensidad:0)}function uw(){for(let n of document.querySelectorAll(".ojo-tira")){let e=n.dataset.control,t=null;n.addEventListener("pointerdown",r=>{if(!t){r.preventDefault(),t={id:r.pointerId,x0:r.clientX,x:r.clientX,t:performance.now(),movio:!1},Kt=null,e==="macro"&&(y.macroCrudo=y.platina);try{n.setPointerCapture(r.pointerId)}catch{}}}),n.addEventListener("pointermove",r=>{!t||r.pointerId!==t.id||(!t.movio&&Math.abs(r.clientX-t.x0)>5&&(t.movio=!0),t.movio&&_f(e,(r.clientX-t.x)*(e==="micro"?.7:1)),t.x=r.clientX)});let i=r=>{if(!t||r.pointerId!==t.id)return;let a=t;t=null,!a.movio&&e==="intensidad"&&performance.now()-a.t<700&&Yn()};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("keydown",r=>{let a={ArrowUp:6,ArrowRight:6,ArrowDown:-6,ArrowLeft:-6}[r.key];a?(r.preventDefault(),e==="macro"&&(y.macroCrudo=y.platina),_f(e,a)):e==="intensidad"&&(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),Yn())})}B("ojo-salir").addEventListener("click",()=>Wo(!1)),addEventListener("keydown",n=>{n.key==="Escape"&&y.ojo&&B("cajon").hidden&&!Ot.abierta&&Wo(!1)})}var Ot={lista:{},abierta:!1};function el(){return sm().then(n=>(Ot.creditos!==n&&(Ot.lista=n.fotos||{},Ot.creditos=n,Cv(),delete B("o-texturas").dataset.muestra,Lh(),Rv()),n))}function Rv(){document.querySelectorAll("[data-creditos]").forEach(n=>{let e=Object.entries(Ot.lista).filter(([t])=>t.startsWith(n.dataset.creditos+"-")).map(([,t])=>`«${t.titulo}», ${t.autor} · ${t.licencia}`);n.textContent=e.length?`${e.length>1?"Fotos reales":"Foto real"}: ${e.join("; ")}`:""})}document.addEventListener("texturas-listas",()=>ke());function Lf(){let n=`${y.muestra}-${Pi[Pt()].clave}`;return Object.keys(Ot.lista).filter(e=>e===n||e.startsWith(n+"-")).map(e=>Ot.lista[e])}function If(){let n=Lf();return n[(Ot.i||0)%(n.length||1)]}function en(n,e){let t=document.createElement("a");return t.href=e,t.target="_blank",t.rel="noopener",t.textContent=n,t}function Cv(){let n=If(),e=B("o-verfoto");e.hidden!==!n&&(e.hidden=!n),At[y.muestra]?.fichaFotos&&Lh(),n&&Ot.abierta&&Ot.actual!==n&&Df(n),!n&&Ot.abierta&&ds(!1)}var rv=null;function dw(){return rv||(rv=import("./parte-Q7TUSPX3.js").then(({visorMosaico:n})=>n(B("foto-lienzo"),{menos:B("foto-menos"),mas:B("foto-mas"),nivel:B("foto-nivel")})))}function Df(n){let e=At[y.muestra],t=B("foto-img"),i=B("foto-lienzo"),r=`Foto por microscopio de ${e.nombre.toLowerCase()} (${n.tincion})`;Ot.actual=n,t.hidden=!!n.mosaico,i.hidden=B("foto-zoom").hidden=!n.mosaico,n.mosaico?(t.removeAttribute("src"),i.setAttribute("aria-label",`${r}. Arrastra para recorrerla; con dos dedos, doble toque o el botón + se acerca.`),dw().then(s=>{Ot.actual===n&&s.abrir("fotos/"+n.mosaico)})):t.src="fotos/"+n.archivo,t.alt=r,B("foto-pie").textContent=`${e.nombre} · ${n.aumento_pantalla||n.aumento_original} · ${n.tincion}`,B("foto-nota").hidden=!n.nota_pantalla,B("foto-nota").textContent=n.nota_pantalla||"",B("foto-credito").replaceChildren(`Foto: «${n.titulo}», ${n.autor} · `,en(n.licencia,n.licencia_url)," · ",en("Wikimedia Commons",n.enlace),n.cambios?`. Cambios: ${n.cambios}.`:"");let a=Lf().length;B("foto-otra").hidden=a<2,B("foto-otra").textContent=`Otra foto (${(Ot.i||0)%(a||1)+1}/${a})`,Pv(B("foto-texturas"),!0)}function Pv(n,e){let t=At[y.muestra].credito;if(t){n.hidden=!1,n.replaceChildren(e?"Foto real explorable: «":"Foto: ",...e?[en(t.titulo,t.enlace),`», ${t.autor}, `]:[en(t.autorCorto||t.autor,t.enlace)," ("],en(t.licencia,t.licencia_url),e?`. Cambios: ${t.cambios}.`:")");return}if(!e&&At[y.muestra].fichaFotos){let a=Lf(),s=a.length?["Foto real: "]:[];a.forEach((o,l)=>{l&&s.push(" · "),s.push(en(o.autor_corto||o.autor,o.enlace)," (",en(o.licencia,o.licencia_url),")")}),n.replaceChildren(...s);return}let i=hm(Ot.creditos||{},y.muestra);if(n.hidden=e&&!i.length,!i.length){n.replaceChildren();return}let r=[e?"Texturas del modo Realista, recortadas de fotos reales y repetidas dentro de las células dibujadas: ":"Texturas: "];i.forEach((a,s)=>{s&&r.push(e?"; ":" · "),e?r.push(`${a.partes.join(", ")}, de «`,en(a.titulo,a.enlace),`», ${a.autor}, `,en(a.licencia,a.licencia_url)):r.push(en(a.autor_corto||a.autor,a.enlace)," (",en(a.licencia,a.licencia_url),")")}),e&&r.push(". Cambios: recorte, solo el detalle en gris, orillas fundidas; se giran, escalan y mezclan con el color de cada célula."),n.replaceChildren(...r)}function Lh(){let n=B("o-texturas"),e=At[y.muestra]?.fichaFotos,t=e?`${y.muestra}|${Pi[Pt()].clave}`:y.muestra;n.dataset.muestra!==t&&(Pv(n,!1),n.dataset.muestra=t),n.classList.toggle("visible",(De.v>0||Kr()||!!At[y.muestra]?.credito||!!e&&n.childNodes.length>0)&&!n.hidden)}function ds(n=!0){let e=If();n&&!e||(n&&!Ot.abierta&&(Ot.i=0),Ot.abierta=n,n&&Df(e),B("foto-tarjeta").hidden=!n,n?B("foto-cerrar").focus():B("o-verfoto").hidden||B("o-verfoto").focus())}B("o-verfoto").addEventListener("click",()=>ds(!0));B("foto-cerrar").addEventListener("click",()=>ds(!1));B("foto-otra").addEventListener("click",()=>{Ot.i=(Ot.i||0)+1,Df(If())});B("foto-tarjeta").addEventListener("click",n=>{n.target===B("foto-tarjeta")&&ds(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&Ot.abierta&&ds(!1)});var ei={on:!1,mod:null,clave:null};B("o-senalar").addEventListener("click",async()=>{ei.on=!ei.on,B("o-senalar").setAttribute("aria-pressed",String(ei.on)),ei.on&&!ei.mod&&(ei.mod=await import("./parte-F3TAPAS6.js")),vr(y.muestra),ei.clave=null,ke()});function pw(n){let e=n.getBoundingClientRect(),t=[];for(let s of[".ojo-franja","#ojo-salir","#o-aviso","#pasos"]){let o=document.querySelector(s);if(!o||o.hidden||!o.offsetParent)continue;let l=o.getBoundingClientRect();l.width&&l.right>e.left&&l.left<e.right&&l.bottom>e.top&&l.top<e.bottom&&t.push({x:l.left-e.left,y:l.top-e.top,w:l.width,h:l.height})}let i=innerWidth,r=innerHeight,a=e.width;return e.left<0&&t.push({x:-1,y:-1,w:-e.left+1,h:a+2}),e.right>i&&t.push({x:i-e.left,y:-1,w:e.right-i+1,h:a+2}),e.top<0&&t.push({x:-1,y:-1,w:a+2,h:-e.top+1}),e.bottom>r&&t.push({x:-1,y:r-e.top,w:a+2,h:e.bottom-r+1}),t}function fw(n){let e=B("senales"),t=ei.on&&!!ei.mod&&y.modo==="ocular";if(e.hidden===t&&(e.hidden=!t),!t){ei.clave=null;return}let i=e.clientWidth,r=Tf[y.muestra],a=y.carroX*1e6,s=y.carroY*1e6,o=Kr()?"foto":De.v>=.5?"realista":"dibujo",l=y.laminilla?y.luz?r?null:"Cargando…":"Prende la luz para ver las señales":"No hay laminilla",c={plano:null,items:[]};bi.id||br()||n.desalineado>0?l="":l===null&&(c=ei.mod.senalesVisibles({m:Zn(y.muestra),datos:r,aum:n.o.aum,fov:n.o.fov,dx:a,dy:s,D:i,estilo:o,focoT:n.o.aceite?void 0:n.foco/n.o.tol,dof:n.dof,capas:n.o.fov<=1800&&o!=="foto"}),c.plano?c.items.length||(l=`En foco: ${c.plano.nombre.toLowerCase()} · aquí no hay nada que señalar en ${n.o.aum}×`):l=n.o.aum>=40?"Enfoca con el micrométrico para ver las señales":"Enfoca para ver las señales");let h=pw(e),u=JSON.stringify([i,l,c.plano?.id,c.items.map(f=>[f.nombre,Math.round(f.x),Math.round(f.y)]),h.map(f=>[Math.round(f.x),Math.round(f.y),Math.round(f.w)])]);u!==ei.clave&&(ei.clave=u,ei.n=ei.mod.dibujarSenales(e,{items:l?[]:c.items,plano:c.plano,aviso:l,obstaculos:h}),e.setAttribute("aria-label","Señales: "+(l||[...e.querySelectorAll(".senal")].map(f=>f.textContent).join(", "))))}var ti={control:null};function mw(){let n=vh(),e=0,t=qn.dprCampo(),i=y.luz&&n.desalineado<1;for(let[s,o]of Kn.entries()){if(o.velo.style.opacity=String(y.luz?n.desalineado:1),s===1&&y.modo==="normal")continue;let l=o.lienzo.getBoundingClientRect().width;if(!l)continue;o.campo||(o.campo=new Jc(o.lienzo)),s===1&&y.ojo&&o.campo.D||o.campo.tamano(Math.max(48,Math.min(900,Math.round(l*t*(s===0?.5:1)))));let c=Math.max(.1,Math.exp(-n.d/(n.o.tol*14))),h=Zn(y.muestra),u=y.carroX*1e6,f=y.carroY*1e6,p=[o.campo.D,y.muestra,Pt(),u.toFixed(1),f.toFixed(1),c.toFixed(3),n.blur.toFixed(2),n.b.toFixed(3),n.c.toFixed(3),De.v,ea,ia,na,Kr(),y.polvo,n.foco.toExponential(3),n.dof.toFixed(3),y.laminilla,y.mancha].join("|");if(br()){o.clave=null,o.campo.tMov=performance.now(),e=o.vistas??e;continue}i&&o.clave!==p?(o.vistas=o.campo.pintar({m:y.laminilla?h:lw,fov:n.o.fov,dx:u,dy:f,sigma:n.blur,lavado:1-c,b:n.b,c:n.c,real:De.v,foto:Kr()||!y.laminilla,mancha:y.mancha,polvo:y.polvo,foco:n.o.aceite?void 0:n.foco/n.o.tol,dof:n.dof}),o.clave=p,o.vigia||(o.vigia=nm({nombre:s===0?"el ocular chico del microscopio":"el campo del microscopio",lienzo:()=>o.lienzo,debeVerse:()=>{let d=vh();return y.luz&&d.desalineado<.05&&!br()&&d.b>=.5&&o.clave!==null&&o.lienzo.getBoundingClientRect().width>0&&(s===0||y.modo!=="normal")},detalle:()=>`${y.laminilla?y.muestra:"sin laminilla"} ${Pt()}, ${Kr()?"foto":`estilo ${De.v}`}, lado ${o.campo.D}${Qf.activo?", seguro":""}`,alFallar:()=>{em();for(let d of Kn)d.campo?.asegurar(),d.clave=null;setTimeout(ke,60)}})),o.vigia()):i||(o.vistas=y.laminilla?rl(h,n.o.fov,u,f):0,o.clave=null),e=o.vistas}mf&&mf!==y.muestra&&vr(y.muestra),fw(n),Cv(),ow(n,e),ZT(n),ti=st.activa&&!ls.ocular?QT(n):jT(e),gw(),B("o-pista-guia").textContent=ti.texto;let r=y.modo==="ocular"&&!y.laminilla&&!bi.id;B("o-poner-lam").hidden===r&&(B("o-poner-lam").hidden=!r,B("ocular-pista").classList.toggle("con-boton",r)),ch.base??(ch.base=B("pista").textContent),B("pista").textContent=(!y.laminilla||y.pendiente)&&!st.activa?ti.texto:ch.base,B("mini").setAttribute("aria-label","Ocular en vivo: "+ti.texto+" Toca para verlo grande.");for(let[s,o]of Object.entries(ns)){let l=(y.modo==="ocular"||y.modo==="normal"&&(st.activa||!y.laminilla||y.pendiente))&&s===ti.control;for(let c of o.mallas)c.visible=l}let a=y.modo==="ocular"?Sw[ti.control]:null;for(let[s,o]of Object.entries(Xo))o.classList.toggle("guiado",s===a)}var lf={pinza:"platina",laminilla:"platina"},av="";function gw(){let n=st.activa&&ti.control||"",e=n?`${y.modo}:${st.paso}:${hf[n]||n}`:"";e!==av&&(Ke&&y.modo==="ocular"||(av=e,n&&y.modo==="normal"&&lf[n]&&lf[n]!==Jo?Jn(lf[n]):n&&y.modo==="ocular"&&hf[n]&&Eh(!1,700)))}var ch={base:null},bw=new Set(["macro","micro","intensidad"]);function vw(){let n=ti,e=y.modo==="ocular"?B("flecha"):B("flecha-n"),t=y.modo==="ocular"?B("flecha-n"):B("flecha");if(t.hidden=!0,!(y.modo==="ocular"||y.modo==="normal"&&(st.activa||!y.laminilla||y.pendiente))||!n.control||!Yr.length||B("alternativos")?.open){e.hidden=!0;return}let a=(Yr.find(h=>h.userData.control===n.control&&h.getWorldPosition(new w).x>=0)||Yr.find(h=>h.userData.control===n.control)).getWorldPosition(new w).project(Je),s=ut.domElement.getBoundingClientRect(),o=e.parentElement.getBoundingClientRect(),l=s.left-o.left+(a.x+1)/2*s.width,c=s.top-o.top+(1-a.y)/2*s.height;if(a.z>1||l<0||c<0||l>o.width||c>o.height){e.hidden=!0;return}e.hidden=!1,e.style.left=`${l}px`,e.style.top=`${c}px`,e.dataset.tipo=n.sentido===0?"toque":bw.has(n.control)?n.sentido>0?"arriba":"abajo":n.sentido>0?"derecha":"izquierda"}var yh=new dn,sv=new ae,Ke=null,Kt=null,uh=null,Mh=()=>y.modo==="normal"||y.modo==="ocular",_w=["platina","macroCrudo","micro","rev","revVis","revVel","carroX","carroY","diafragma","intensidad","pinza","pinzaVuelve","lam","laminilla"];function xw(n){let e=Ke;Ke=null,Kt=null,e.antes&&performance.now()-e.t<400&&Object.assign(y,e.antes),y.arrastrandoRev&&(y.arrastrandoRev=!1,Jr());try{n.releasePointerCapture(e.id)}catch{}at.enabled=Mh(),window.__registro?.push({control:e.control,dosDedos:!0}),ke(),uh.pasarAOrbita({id:e.id,x:e.ux,y:e.uy},e.tipo)}function Lv(n){let e=ut.domElement.getBoundingClientRect();sv.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Xn.updateMatrixWorld(),Je.updateMatrixWorld(),yh.setFromCamera(sv,Je)}var ov=Object.fromEntries(Object.entries(is).map(([n,e])=>[e.nodo,n]));function Nf(n){Lv(n);let e=yh.intersectObjects(wh,!1)[0],t=e&&Ah(e.object);if(t==="micro_laminilla"&&$b()){let l=ct.micro_laminilla.worldToLocal(e.point.clone()).x;return Math.abs(l)<gT?"huella":"laminilla"}let i=ut.domElement,r=[],a=new w,s=t&&t!=="micro_laminilla"&&ov[t]?ov[t]:t&&t.startsWith("micro_objetivo")?"revolver":null;s&&r.push({id:s,directo:!0,tamPx:0,dist:e.distance});let o=new Set(yh.intersectObjects(Yr,!1).map(l=>l.object));for(let l of Yr){let c=l.userData.control;if(c===s||c==="laminilla"&&!$b())continue;let h=Q0(Je,i,l.getWorldPosition(a));if(!h)continue;let u=Math.hypot(n.clientX-h.x,n.clientY-h.y);(o.has(l)||!s&&l.userData.radio*Z0(Je,i,a)<qp/2&&u<=qp/2)&&r.push({id:c,directo:!1,distPx:u})}return eb(r,st.activa?ti.control:null)?.id??null}function qo(n){Lv(n);let e=yh.intersectObjects(wh,!1)[0];return e?Ah(e.object):null}function yw(){let n=ut.domElement;uh=J0(n),n.addEventListener("pointerdown",t=>{if(uh.reenviando()||y.modo==="viaje"||performance.now()-bv<500)return;if(Ke?.control){xw(n);return}if(Ke||uh.otros(t))return;let i=y.conocer&&y.modo==="normal"?null:Nf(t);if(Ke={id:t.pointerId,x:t.clientX,y:t.clientY,ux:t.clientX,uy:t.clientY,t:performance.now(),tu:performance.now(),vx:0,vy:0,control:i,movio:!1,antes:i?$0(y,_w):null,tipo:t.pointerType},i==="macro"&&(y.macroCrudo=y.platina),i==="huella"&&(Ci("Tómala por las orillas para no dejar huellas en la muestra."),window.__sesion?.error("huella")),Kt=null,i&&(at.enabled=!1),i){zt=null;try{n.setPointerCapture(t.pointerId)}catch{}i==="revolver"&&(y.arrastrandoRev=!0)}},{capture:!0}),n.addEventListener("pointermove",t=>{if(!Ke||t.pointerId!==Ke.id)return;let i=performance.now(),r=Math.max(1,i-Ke.tu),a=t.clientX-Ke.ux,s=t.clientY-Ke.uy;Math.hypot(t.clientX-Ke.x,t.clientY-Ke.y)>8&&(Ke.movio=!0),Ke.control&&Ke.movio&&(xf(Ke.control,a,s),Ke.vx=Ke.vx*.6+a/r*.4,Ke.vy=Ke.vy*.6+s/r*.4),Ke.ux=t.clientX,Ke.uy=t.clientY,Ke.tu=i});let e=t=>{if(!Ke||t.pointerId!==Ke.id)return;let i=Ke;if(Ke=null,at.enabled=Mh(),i.control==="revolver"&&(y.arrastrandoRev=!1,i.movio&&Jr()),i.control==="pinza"&&(i.movio?YT():y.pinza>0&&(y.pinzaVuelve=!0,ke())),i.control==="laminilla"&&i.movio&&y.pinza>=.5&&XT(),window.__registro?.push({control:i.control,ms:Math.round(performance.now()-i.t),desde_ultimo:Math.round(performance.now()-i.tu),v:+Math.hypot(i.vx,i.vy).toFixed(3),movio:i.movio}),i.movio){i.control&&bT.has(i.control)&&performance.now()-i.tu<80&&Math.hypot(i.vx,i.vy)>.05&&(Kt={control:i.control,vx:i.vx*.6,vy:i.vy*.6});return}if(!(performance.now()-i.t>700)){if(y.conocer&&y.modo==="normal"){let r=qo(t);Jt.activo?r&&os(Xr.indexOf(r)):r?Ef(r):(B("ficha").hidden=!0,Zo());return}i.control==="interruptor"?Yn():i.control==="revolver"?Sf():!i.control&&y.modo==="normal"&&qo(t)==="micro_ocular"&&hs()}};n.addEventListener("pointerup",e),n.addEventListener("lostpointercapture",t=>{Ke&&t.pointerId===Ke.id&&setTimeout(()=>{Ke&&Ke.id===t.pointerId&&Ih()},0)}),n.addEventListener("pointercancel",t=>{!Ke||t.pointerId!==Ke.id||(Ke=null,at.enabled=Mh(),y.arrastrandoRev&&(y.arrastrandoRev=!1,Jr()))})}var Mw=[{id:"macro",nombre:"Macro",aria:"Tornillo macrométrico (enfoque grueso)",continua:!0},{id:"micro",nombre:"Micro",aria:"Tornillo micrométrico (enfoque fino)",continua:!0},{id:"intensidad",nombre:"Luz",aria:"Luz: toca para prender o apagar; gira para cambiar la intensidad",continua:!1},{id:"diafragma",nombre:"Diafragma",aria:"Diafragma: gira a la derecha para abrir",continua:!1}],Sw={macro:"macro",micro:"micro",intensidad:"intensidad",interruptor:"intensidad",diafragma:"diafragma"},Xo={},Iv=(n,e)=>n==="diafragma"?{vx:e,vy:0}:{vx:0,vy:-e};function _f(n,e){let t=Iv(n,e);xf(n,t.vx,t.vy)}function Ew(){for(let n of Mw)Xo[n.id]=Fb(B("consola"),n,{activo:()=>y.modo==="ocular",mover:_f,empezar(e,t){t==="mano"&&(Kt=null),e==="macro"&&(y.macroCrudo=y.platina)},tocar(e){e==="intensidad"&&Yn()},soltar(e,t){Kt={control:e,...Iv(e,t*.6)}}})}function Tw(){let n={macro:y.platina/.01*360,micro:y.micro/2e-4*360,intensidad:-135+270*y.intensidad,diafragma:-135+270*y.diafragma},e={macro:"grueso",micro:"fino",intensidad:y.luz?`${Math.round(y.intensidad*100)} %`:"apagada",diafragma:`${Math.round(y.diafragma*100)} % abierto`},t={macro:`Platina a ${((y.platina+y.micro)*1e3).toFixed(1)} mm del foco`,micro:`Platina a ${((y.platina+y.micro)*1e3).toFixed(2)} mm del foco`,intensidad:y.luz?`Luz prendida al ${Math.round(y.intensidad*100)} %`:"Luz apagada",diafragma:`Diafragma ${Math.round(y.diafragma*100)} % abierto`};for(let[i,r]of Object.entries(Xo))Ub(r,n[i],e[i],t[i]);Xo.intensidad.dataset.prendida=String(y.luz)}function ww(){let n=B("campo"),e=null,t=null,i=null,r=null;n.addEventListener("pointerdown",s=>{if(!e){e=[s.clientX,s.clientY],t=s.pointerId,i={x:s.clientX,y:s.clientY,t:s.timeStamp,cx:y.carroX,cy:y.carroY};try{n.setPointerCapture(s.pointerId)}catch{}}}),n.addEventListener("pointermove",s=>{if(!e||s.pointerId!==t)return;let o=Pi[Pt()].fov/n.getBoundingClientRect().width;y.carroX=ki(y.carroX-(s.clientX-e[0])*o*1e-6,-ph,ph),y.carroY=ki(y.carroY-(s.clientY-e[1])*o*1e-6,-fh,fh),ff(),e=[s.clientX,s.clientY],ke()});let a=s=>{s.pointerId===t&&(e=null,t=null)};n.addEventListener("pointerup",s=>{if(s.pointerId!==t)return;let o=s.timeStamp;i&&o-i.t<300&&Math.hypot(s.clientX-i.x,s.clientY-i.y)<10?r&&o-r.t<380&&Math.hypot(s.clientX-r.x,s.clientY-r.y)<40?(y.carroX=r.cx,y.carroY=r.cy,r=null,Wo(!y.ojo)):r={...i,t:o}:r=null,a(s)}),n.addEventListener("pointercancel",a)}var lv=B("cortina");function Sh(n,e){return new Promise(t=>{let i=performance.now(),r=a=>{let s=Math.min(1,(a-i)/n);e(uv(s)),s<1?requestAnimationFrame(r):t()};requestAnimationFrame(r)})}function ko(n){lv.style.setProperty("--r",`${(1-n)*150}%`),lv.hidden=n<=0}function Dv(n){ut.domElement.parentElement!==n&&n.appendChild(ut.domElement),ut.setPixelRatio(gv()),Yo()}function Ih(){Ke=null,Kt=null,y.arrastrandoRev&&(y.arrastrandoRev=!1,Jr()),at&&(at.enabled=Mh())}async function hs(n=!1){if(ss(),y.modo!=="normal"||!ct.micro_ocular)return;if(el(),ls.ocular=!1,Ih(),Rh(!1),Zo(),at.enabled=!1,B("ficha").hidden=!0,!n){y.modo="viaje",at.enabled=!1;let t=new Promise(i=>$o(_v(),1e3,i));await Sh(1e3,i=>ko(Math.max(0,(i-.45)/.55))),await t}y.modo="ocular",at.enabled=!1,Ch(),B("escena").hidden=!0,B("ocular").hidden=!1,Dv(B("lienzo-o")),Eh(),ke();let e=document.querySelector(".campo");if(n){ko(0),e.style.clipPath="";return}e.style.clipPath="circle(0% at 50% 50%)",ko(0),await Sh(550,t=>e.style.clipPath=`circle(${(t*50).toFixed(2)}% at 50% 50%)`),e.style.clipPath=""}async function tl(){if(ss(),y.modo!=="ocular")return;Wo(!1),Ih(),y.modo="viaje";let n=document.querySelector(".campo");await Sh(400,t=>n.style.clipPath=`circle(${((1-t)*50).toFixed(2)}% at 50% 50%)`),ko(1),B("ocular").hidden=!0,B("escena").hidden=!1,n.style.clipPath="",Dv(B("lienzo")),ET(),Th(_v()),ke();let e=new Promise(t=>$o(Go(Jo),1e3,t));await Sh(600,t=>ko(1-t)),await e,y.modo="normal",at.enabled=!0}var cv=!1;function Yo(){let n=ut.domElement.parentElement||B("lienzo"),e=n.clientWidth,t=n.clientHeight;if(!e||!t)return;ut.setSize(e,t),Ri=!0;let i=Nv();ht.a=ht.ta=i?i.a:0,ht.b=ht.tb=i?i.b:t,ht.t=performance.now(),Ov()}var ht={a:0,b:0,ta:0,tb:0,t:0};function Nv(){let n=ut.domElement.getBoundingClientRect();if(!n.height||!n.width||y.ojo)return null;let e=s=>{if(!s||s.hidden||s.closest("[hidden]"))return null;let o=s.getBoundingClientRect(),l=n.left+n.width*.3,c=n.right-n.width*.3;return o.width&&o.height&&o.right>l&&o.left<c&&o.bottom>n.top&&o.top<n.bottom?o:null},t=0,i=n.height,r=y.modo==="ocular"?[]:[B("vistas"),document.querySelector(".barra"),B("mini"),B("b-sonido"),B("pasos")],a=y.modo==="ocular"?[document.querySelector(".o-barra")]:[document.querySelector(".acciones"),B("pista"),document.querySelector(".zona-conocer"),B("reto-reloj"),B("pasos")];for(let s of r){let o=e(s);o&&o.top-n.top<n.height*.5&&(t=Math.max(t,o.bottom-n.top+6))}for(let s of a){let o=e(s);o&&o.bottom-n.top>n.height*.5&&(i=Math.min(i,o.top-n.top-6))}return i-t<n.height*.3?{a:0,b:n.height}:{a:t,b:i}}function Ov(){let n=ut.domElement.clientWidth,e=ut.domElement.clientHeight;if(!(!n||!e)){if(ht.a<=.5&&Math.abs(ht.b-e)<=.5)Je.clearViewOffset(),Je.aspect=n/e;else{let t=Math.max(1,ht.b-ht.a);Je.aspect=n/t,Je.setViewOffset(n,t,0,-ht.a,n,e)}Je.updateProjectionMatrix()}}function Aw(n,e){if(n-ht.t>150){ht.t=n,iw();let s=Nv();s&&(ht.ta=s.a,ht.tb=s.b)}let t=Math.min(1,e/140),i=(s,o)=>Math.abs(s-o)<.5,r=i(ht.a,ht.ta)?ht.ta:ht.a+(ht.ta-ht.a)*t,a=i(ht.b,ht.tb)?ht.tb:ht.b+(ht.tb-ht.b)*t;(r!==ht.a||a!==ht.b)&&(ht.a=r,ht.b=a,Ov(),Ri=!0)}var dh=null;function Rw(){let n={macro:Math.floor(y.platina/.01*24),micro:Math.floor(y.micro/2e-4*24),carro:Math.floor(y.carroX/.0015)+Math.floor(y.carroY/.0015),luz:Math.floor(y.intensidad*12+1e-6),diafragma:Math.floor(y.diafragma*12+1e-6)};if(dh)for(let e of Object.keys(n)){let t=Math.abs(n[e]-dh[e]);t&&Bi("microscopio/"+e,Math.min(1,t/3))}dh=n}function Cw(){Object.assign(y,dv),Uo(!1),dh=null,Kt=null,Ke=null,y.modo==="normal"&&Jn("completa",!0),ke()}function Fv(){if(cv)return;cv=!0,bv=performance.now(),B("b-sonido").hidden=!1,B("portada").hidden=!0,B("escena").hidden=!1,B("lienzo").appendChild(ut.domElement),Yo();let n=new ResizeObserver(()=>{Yo(),y.modo==="ocular"?Eh():y.modo==="normal"&&!as&&!zt&&Th(Go(Jo)),ke()});n.observe(B("lienzo")),n.observe(B("lienzo-o")),at=new Wc(Je,ut.domElement),Object.assign(at,{enableDamping:!0,enablePan:!1,minDistance:.12,maxDistance:1.6,maxPolarAngle:1.5,rotateSpeed:.8}),at.addEventListener("start",()=>{as=!0}),mh=K0({camara:Je,controles:at,lienzo:ut.domElement,mallas:()=>wh,volver:()=>Jn("completa"),lejos:()=>Math.max(...Object.keys(yf).map(a=>{let s=Go(a);return s.p.distanceTo(s.t)})),activo:()=>y.modo==="normal"&&!zt&&!Ke&&!y.ojo,libre:a=>!Nf(a)&&!(y.conocer&&qo(a))}),Jn("completa",!0),yw(),ww(),uw();let e=a=>{B("cargando").textContent="No se pudo cargar el microscopio.",_s(a||"no cargó el modelo","modelo 3D")};hv.then(a=>new Gc().setMeshoptDecoder(rb).parse(a,"",s=>{ib(s.scene,qn.p.texturas),Xn.add(s.scene),wT(s.scene),Xp(Xn,qn.p.contornoMin),Cw(),B("cargando").hidden=!0,ke(),document.dispatchEvent(new Event("microscopio-listo")),pT({clave:"microscopio-bienvenida-v1",pieza:"un tornillo, el revólver o la laminilla"}),setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>{lm(),el(),ta(y.muestra),vr(y.muestra)}),1500)},e)).catch(e);let t=performance.now(),i=ut.domElement;i.addEventListener("webglcontextlost",a=>{a.preventDefault(),Bo=!0,cf(new Error("contexto WebGL perdido")),setTimeout(()=>{if(Bo)try{ut.forceContextRestore()}catch(s){cf(s)}},1200)}),i.addEventListener("webglcontextrestored",()=>{Bo=!1;for(let a of Kn)a.clave=null;ke()}),ut.setAnimationLoop(a=>{if(!Bo)try{r(a)}catch(s){cf(s),zo=!0}});function r(a){let s=Math.min(50,a-t);if(t=a,zt){let c=Math.min(1,(a-zt.t0)/zt.dur),h=uv(c);Je.position.lerpVectors(zt.p0,zt.p1,h);let u=new w().lerpVectors(zt.q0,zt.q1,h);if(at.target.copy(u),Je.lookAt(u),c>=1){let f=zt.alTerminar;zt=null,at&&jp(at),f?.()}}else y.modo==="normal"?(at.update(),mh?.revisar(a)):y.modo==="ocular"&&at.update()&&(Ri=!0);if(Kt){xf(Kt.control,Kt.vx*s,Kt.vy*s,!1);let c=Math.exp(-s/90);Kt.vx*=c,Kt.vy*=c,Math.hypot(Kt.vx,Kt.vy)<.01&&(Kt=null)}if(!y.arrastrandoRev&&br()){y.revT=(y.revT||0)+s;for(let c=0;c<8&&y.revT>=16.7;c++,y.revT-=16.7)y.revVel=(y.revVel+(y.rev-y.revVis)*.11)*.74,y.revVis+=y.revVel;y.revClic===!1&&Math.abs(y.revVis-y.rev)<.04&&Mf(),y.revInicio||(y.revInicio=a),(Math.abs(y.revVis-y.rev)<1e-4&&Math.abs(y.revVel)<1e-4||a-y.revInicio>1400)&&Sv(),zo=!0}else y.revInicio=0;let o=br()||y.arrastrandoRev;B("o-revolver").disabled!==o&&(B("o-revolver").disabled=o),zo&&(zo=!1,Ri=!0,Rw(),bh(),zT(),mw()),bi.id&&(qT(a),Ri=!0),y.pinzaVuelve&&(y.pinza=Math.max(0,y.pinza-s/160),y.pinza===0&&(y.pinzaVuelve=!1,Bi("microscopio/pinza"),yn(12)),bh(),Ri=!0),zt&&(Ri=!0),y.modo==="ocular"&&ti.control&&ns[ti.control]&&a-nv>66&&(nv=a,ns[ti.control].material.uniforms.uGrosor.value=.0016+.0012*(.5+.5*Math.sin(a/220)),Ri=!0),tn.actual()&&(IT.uniforms.uGrosor.value=.0012+8e-4*(.5+.5*Math.sin(a/260)));let l=tn.actual()&&y.modo==="normal"?1:0;Hr.value!==l&&(Ri=!0,Hr.value+=Math.sign(l-Hr.value)*Math.min(Math.abs(l-Hr.value),s/250)),y.ojo||Aw(a,s),NT(),vw(),(y.modo!=="ocular"||Ri||BT)&&!y.ojo&&(Ri=!1,es.value.copy(vT).transformDirection(Je.matrixWorldInverse),qn.p.lejos!==1/0&&nb(Xn,Je,qn.p.lejos),ut.render(Xn,Je),qn.cuadro(a),Uv(a))}}var Bo=!1,Uv=am({nombre:"la vista 3D del microscopio",lienzo:()=>ut.domElement,debeVerse:()=>B("cargando").hidden&&!Bo});function cf(n){if(String(n&&n.message||n)==="contexto WebGL perdido"){(window.__errores||(window.__errores=[])).push("contexto WebGL perdido");return}_s(n,"microscopio")}B("empezar").addEventListener("click",Fv);addEventListener("pageshow",n=>{n.persisted&&location.reload()});Ew();B("b-conocer").addEventListener("click",()=>Vo());B("b-usar").addEventListener("click",()=>Vo(!1));B("ficha-cerrar").addEventListener("click",()=>{Jt.activo?Rh():(B("ficha").hidden=!0,Zo())});B("b-recorrido").addEventListener("click",()=>UT(0));B("rec-ant").addEventListener("click",()=>os(Jt.i-1));B("rec-sig").addEventListener("click",()=>os(Jt.i+1));addEventListener("keydown",n=>{!Jt.activo||y.modo!=="normal"||!B("cajon").hidden||(n.key==="ArrowRight"?(n.preventDefault(),os(Jt.i+1)):n.key==="ArrowLeft"?(n.preventDefault(),os(Jt.i-1)):n.key==="Escape"&&(n.preventDefault(),Rh()))});for(let n of["b-luz","o-luz"])B(n).addEventListener("click",()=>Yn());B("o-revolver").addEventListener("click",Sf);B("o-lam-mano").addEventListener("click",()=>y.laminilla?bf():vf());B("o-poner-lam").addEventListener("click",()=>{if(!(y.modo!=="ocular"||y.laminilla||bi.id)){if(st.activa){ls.ocular=!0,tl().then(()=>Ci("Pon la laminilla: abre la pinza y deslízala por una orilla hasta el centro. Después regresas al ocular."));return}xh(y.pendiente||y.muestra)}});B("b-ocular").addEventListener("click",()=>hs());B("b-guia").addEventListener("click",()=>Ph(!st.activa));B("pasos-barra").addEventListener("click",()=>{let n=!B("pasos").classList.contains("desplegada");B("pasos").classList.toggle("desplegada",n),B("pasos-barra").setAttribute("aria-expanded",String(n)),ke()});B("pasos-min").addEventListener("click",()=>wv(!0));B("pasos-pastilla").addEventListener("click",()=>wv(!1));GT();for(let n of["o-centrar","cajon-centrar"])B(n).addEventListener("click",()=>{Ch(),n==="cajon-centrar"&&$r(!1)});for(let n of["b-laminilla","o-laminilla"])B(n).addEventListener("click",()=>$r(!0));B("cajon-cerrar").addEventListener("click",()=>$r(!1));addEventListener("keydown",n=>{n.key==="Escape"&&!B("cajon").hidden&&$r(!1)});B("pasos-cerrar").addEventListener("click",()=>Ph(!1));B("aviso-cerrar").addEventListener("click",ss);B("mini").addEventListener("click",()=>hs());B("o-volver").addEventListener("click",()=>tl());B("o-vertodo").addEventListener("click",()=>{y.modo==="ocular"&&Eh(!0)});document.querySelectorAll("#vistas button").forEach(n=>n.addEventListener("click",()=>Jn(n.dataset.vista)));B("b-sonido").addEventListener("click",()=>{let n=jb();B("b-sonido").dataset.activo=String(n),B("b-sonido").setAttribute("aria-label",n?"Silenciar":"Activar sonido"),Uo(y.luz)});var Mn=new URLSearchParams(location.search).get("captura");if(Mn){window.__registro=[],window.__demo={sonda3d:()=>(ut.render(Xn,Je),Uv(performance.now(),!0).ultima),campoDebe:(e=1)=>!!Kn[e].vigia?.debe(),muestras:()=>At,E:y,cambio:ke,ponerEstilo:Sn,estilo:()=>De.v,vistaEstilo:()=>Kr()?"foto":De.v>=.5?"realista":"dibujo",abrirFoto:ds,ponerOjo:Wo,ojo:()=>!!y.ojo,baldosas:()=>Kn.map(e=>(e.campo?.dibujadas??0)-(e.campo?.precargadas??0)),precargadas:()=>Kn.map(e=>e.campo?.precargadas??0),pendientes:()=>Kn.reduce((e,t)=>e+(t.campo?.pendientes()??0),0),pantallaControl(e,t=0){let i=Yr.filter(s=>s.userData.control===e)[t];if(!i)return null;Xn.updateMatrixWorld(),Je.updateMatrixWorld();let r=i.getWorldPosition(new w).project(Je),a=ut.domElement.getBoundingClientRect();return{x:a.left+(r.x+1)/2*a.width,y:a.top+(1-r.y)/2*a.height}},controlEn:(e,t)=>Nf({clientX:e,clientY:t}),camara:()=>Je.position.toArray().map(e=>+e.toFixed(4)),cam:()=>Je.position.toArray().map(e=>+e.toFixed(5)),camaraKit:()=>mh,ponerCam(e,t){Je.position.set(...e),t&&at.target.set(...t),at.update(),as=!0,ke()},objetivo:()=>at.target.toArray(),viajando:()=>!!zt,vista:()=>Jo,guia:()=>ti.control,paso:()=>st.paso,abrirGuia:Ph,modo:()=>y.modo,irA:Jn,abrirOcular:hs,cerrarOcular:tl,ponerMuestra:gf,abrirCajon:$r,modoConocer:Vo,abrirPrueba:Cf,empezarReto:sw,reto:()=>({...cs}),abrirResumen:Qo,aviso:Ci,vectorMano:mv,cambiando:()=>!!bi.id,cargarLaminilla:vr,laminilla:(e=y.muestra)=>Tf[e]||null,senales:()=>({on:ei.on,n:ei.n??0,textos:[...B("senales").querySelectorAll(".senal")].map(e=>e.textContent),plano:B("senales").querySelector(".senales-plano")?.textContent||null}),estadoFoco:()=>{let e=vh();return{focoT:e.foco/e.o.tol,tol:e.o.tol,dof:e.dof}},irPaso(e){st.paso=e,st.marcados=e,ke()},tarjeta:()=>({...Ht,mini:B("pasos").classList.contains("minimizada")}),cambioRapido:()=>{bf(),vf()},quitarLaminilla:bf,ponerLaminilla:vf,sesion:()=>JSON.parse(JSON.stringify(us.datos())),perilla(e){let t=Xo[e].querySelector("svg").getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2,r:t.width/2}},orbitado:()=>as,DIR_PARTE:Ev,recorrido:()=>({activo:Jt.activo,i:Jt.i,parte:Xr[Jt.i],total:Xr.length}),seleccion:()=>tn.actual()?.nombre||null,rectSeleccion(){if(!tn.actual())return null;Je.updateMatrixWorld();let e=ut.domElement.getBoundingClientRect(),t=OT(pf(),e);return{x0:t.x0+e.left,x1:t.x1+e.left,y0:t.y0+e.top,y1:t.y1+e.top}},centroSeleccion(){if(!tn.actual())return null;Je.updateMatrixWorld();let e=pf().getCenter(new w).project(Je),t=ut.domElement.getBoundingClientRect();return{x:t.left+(e.x+1)/2*t.width,y:t.top+(1-e.y)/2*t.height}},parteEn:(e,t)=>qo({clientX:e,clientY:t}),poseCompleta:()=>Go("completa").p.toArray().map(e=>+e.toFixed(4))};let n=new URLSearchParams(location.search);document.addEventListener("microscopio-listo",async()=>{n.get("m")&&gf(n.get("m")),n.get("planos")!=="no"&&await vr(y.muestra),await el(),await ta(y.muestra),n.get("estilo")==="realista"&&Sn(1),n.get("cajon")&&$r(!0),Mn==="ficha"&&(Yn(!0),Vo(!0),Ef("micro_revolver")),Mn.startsWith("ocular")&&(Yn(!0),y.intensidad=.5,n.get("k")!==null?(y.rev=+n.get("k"),Jr()):Sf(),y.revVis=y.rev,y.platina=Mn==="ocular"?0:Mn==="ocular-borroso"?-6e-4:-.01,Mn==="ocular-apagado"&&(y.luz=!1),hs(!0)),Mn==="enfocado"&&(Yn(!0),y.intensidad=.5,y.platina=0,ke()),yf[Mn]&&(Yn(!0),y.intensidad=.5,y.platina=0,Jn(Mn,!0),ke())}),Mn!=="frio"&&Fv()}
