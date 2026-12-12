import{a as zm}from"./parte-25OKPY7N.js";import{A as Jn,B as Qo,C as Qm,D as bs,a as Bm,b as km,c as zh,d as Gm,e as Vm,f as Hm,g as jm,h as Wm,i as $r,j as qm,k as Zr,l as Xm,m as Ym,n as Km,o as Jm,p as Bh,q as Qr,r as Et,u as ea,v as $m,y as Zm,z as kh}from"./parte-YXE35WBA.js";import{a as vs,c as Um}from"./parte-FGFWPUYC.js";import{a as Fm}from"./parte-23IWHAMO.js";var or={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zf=0,Ru=1,Qf=2;var fo=1,eg=2,ka=3,cr=0,Xt=1,ai=2,Dr=0,go=1,Nr=2,Cu=3,Pu=4,tg=5;var Ga=100,ig=101,ng=102,rg=103,ag=104,sg=200,og=201,lg=202,cg=203,hg=204,ug=205,dg=206,pg=207,mg=208,fg=209,gg=210,vg=211,bg=212,_g=213,xg=214,Lu=0,Iu=1,Du=2,vc=3,Nu=4,Ou=5,Fu=6,Uu=7,yg=0,Mg=1,Sg=2,hn=0,zu=1,Bu=2,ku=3,Gu=4,Vu=5,Hu=6,ju=7;var vo=301,Va=302,bc=303,_c=304,Ha=1e3,ja=1001,xc=1002,Xi=1003,yc=1004;var Or=1005;var si=1006,Wa=1007;var Yi=1008;var Ki=1009,Tg=1010,Eg=1011,bo=1012,Wu=1013,hr=1014,kn=1015,un=1016,qu=1017,Xu=1018,Fr=1020,wg=35902,Ag=35899,Rg=1021,Cg=1022,Gn=1023,qa=1026,ur=1027,Pg=1028,Yu=1029,Ur=1030,Ku=1031;var Ju=1033,Mc=33776,Sc=33777,Tc=33778,Ec=33779,$u=35840,Zu=35841,Qu=35842,ed=35843,td=36196,id=37492,nd=37496,rd=37488,ad=37489,wc=37490,sd=37491,od=37808,ld=37809,cd=37810,hd=37811,ud=37812,dd=37813,pd=37814,md=37815,fd=37816,gd=37817,vd=37818,bd=37819,_d=37820,xd=37821,yd=36492,Md=36494,Sd=36495,Td=36283,Ed=36284,Ac=36285,wd=36286;var Ad=2300,Rc=2301;var Rd=0,_o=1,Xa=2;var Cd=0,Lg=1,zr="",wi="srgb",vi="srgb-linear",Pd="linear",gt="srgb";var Ig=512,Dg=513,Ng=514,Ld=515,Og=516,Fg=517,Id=518,Dd=519;var Nd="300 es",Od=2e3;function xb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function yb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ug(){let n=_a("canvas");return n.style.display="block",n}var ef={},xa=null;function Os(...n){let e="THREE."+n.shift();xa?xa("log",e,...n):console.log(e,...n)}function zg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){let e="THREE."+(n=zg(n)).shift();if(xa)xa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ue(...n){let e="THREE."+(n=zg(n)).shift();if(xa)xa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Sr(...n){let e=n.join(" ");e in ef||(ef[e]=!0,Pe(...n))}function Bg(n,e,t){return new Promise(function(i,r){setTimeout(function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}},t)})}var kg={[Lu]:0,[Du]:6,[Nu]:4,[vc]:5,[Iu]:1,[Fu]:2,[Uu]:7,[Ou]:3},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,va=Math.PI/180,Tr=180/Math.PI;function Ji(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ii[255&n]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]+"-"+ii[255&e]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[63&t|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[255&i]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function He(n,e,t){return Math.max(e,Math.min(t,n))}function Fd(n,e){return(n%e+e)%e}function Mb(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Sb(n,e,t){return n!==e?(t-n)/(e-n):0}function Is(n,e,t){return(1-t)*n+t*e}function Tb(n,e,t,i){return Is(n,e,1-Math.exp(-t*i))}function Eb(n,e=1){return e-Math.abs(Fd(n,2*e)-e)}function wb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)}function Ab(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)}function Rb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cb(n,e){return n+Math.random()*(e-n)}function Pb(n){return n*(.5-Math.random())}function Lb(n){n!==void 0&&(tf=n);let e=tf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Ib(n){return n*va}function Db(n){return n*Tr}function Nb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ob(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ud(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fb(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),u=a((e-i)/2),m=s((e-i)/2),d=a((i-e)/2),p=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*m,o*c);break;case"YZY":n.set(l*m,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*m,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zd(n,e){if(e.constructor===Float32Array)return n;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Bd(n,e){if(e.constructor===Float32Array)return n;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var dn={DEG2RAD:va,RAD2DEG:Tr,generateUUID:Ji,clamp:He,euclideanModulo:Fd,mapLinear:Mb,inverseLerp:Sb,lerp:Is,damp:Tb,pingpong:Eb,smoothstep:wb,smootherstep:Ab,randInt:Rb,randFloat:Cb,randFloatSpread:Pb,seededRandom:Lb,degToRad:Ib,radToDeg:Db,isPowerOfTwo:Nb,ceilPowerOfTwo:Ob,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:Fb,normalize:Bd,denormalize:zd},jd=class jd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jd.prototype.isVector2=!0;var re=jd,It=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],m=a[s+0],d=a[s+1],p=a[s+2],v=a[s+3];if(u!==v||l!==m||c!==d||h!==p){let g=l*m+c*d+h*p+u*v;g<0&&(m=-m,d=-d,p=-p,v=-v,g=-g);let f=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);f=Math.sin(f*b)/_,l=l*f+m*(o=Math.sin(o*b)/_),c=c*f+d*o,h=h*f+p*o,u=u*f+v*o}else{l=l*f+m*o,c=c*f+d*o,h=h*f+p*o,u=u*f+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=a[s],m=a[s+1],d=a[s+2],p=a[s+3];return e[t]=o*p+h*u+l*d-c*m,e[t+1]=l*p+h*m+c*u-o*d,e[t+2]=c*p+h*d+o*m-l*u,e[t+3]=h*p-o*u-l*m-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(a/2),m=l(i/2),d=l(r/2),p=l(a/2);switch(s){case"XYZ":this._x=m*h*u+c*d*p,this._y=c*d*u-m*h*p,this._z=c*h*p+m*d*u,this._w=c*h*u-m*d*p;break;case"YXZ":this._x=m*h*u+c*d*p,this._y=c*d*u-m*h*p,this._z=c*h*p-m*d*u,this._w=c*h*u+m*d*p;break;case"ZXY":this._x=m*h*u-c*d*p,this._y=c*d*u+m*h*p,this._z=c*h*p+m*d*u,this._w=c*h*u-m*d*p;break;case"ZYX":this._x=m*h*u-c*d*p,this._y=c*d*u+m*h*p,this._z=c*h*p-m*d*u,this._w=c*h*u+m*d*p;break;case"YZX":this._x=m*h*u+c*d*p,this._y=c*d*u+m*h*p,this._z=c*h*p-m*d*u,this._w=c*h*u-m*d*p;break;case"XZY":this._x=m*h*u-c*d*p,this._y=c*d*u-m*h*p,this._z=c*h*p+m*d*u,this._w=c*h*u+m*d*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],m=i+o+u;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(s-r)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(a-c)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(s-r)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wd=class Wd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(He(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wd.prototype.isVector3=!0;var w=Wd,Gh=new w,nf=new It,qd=class qd{constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],m=i[2],d=i[5],p=i[8],v=r[0],g=r[3],f=r[6],b=r[1],_=r[4],x=r[7],M=r[2],S=r[5],R=r[8];return a[0]=s*v+o*b+l*M,a[3]=s*g+o*_+l*S,a[6]=s*f+o*x+l*R,a[1]=c*v+h*b+u*M,a[4]=c*g+h*_+u*S,a[7]=c*f+h*x+u*R,a[2]=m*v+d*b+p*M,a[5]=m*g+d*_+p*S,a[8]=m*f+d*x+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,m=o*l-h*a,d=c*a-s*l,p=t*u+i*m+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*s)*v,e[3]=m*v,e[4]=(h*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qd.prototype.isMatrix3=!0;var ze=qd,Vh=new ze,rf=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ub(){let n={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=In(r.r),r.g=In(r.g),r.b=In(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=ba(r.r),r.g=ba(r.g),r.b=ba(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vi]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:rf,fromXYZ:af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[wi]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:rf,fromXYZ:af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),n}var Xe=Ub();function In(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function ba(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var ta,Dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ta===void 0&&(ta=_a("canvas")),ta.width=e.width,ta.height=e.height;let r=ta.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ta}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*In(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*In(t[i]/255)):t[i]=In(t[i]);return{data:t,width:e.width,height:e.height}}return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zb=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Hh(r[s].image)):a.push(Hh(r[s]))}else a=Hh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var Bb=0,jh=new w,Bt=class n extends qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=Ji(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jh).x}get height(){return this.source.getSize(jh).y}get depth(){return this.source.getSize(jh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i:Pe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=300,Bt.DEFAULT_ANISOTROPY=1;var Xd=class Xd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],m=l[1],d=l[5],p=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,M=(f+1)/2,S=(h+m)/4,R=(u+v)/4,P=(p+g)/4;return _>x&&_>M?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=S/i,a=R/i):x>M?x<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),i=S/r,a=P/r):M<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),i=R/a,r=P/a),this.set(i,r,a,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(m-h)*(m-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-v)/b,this.z=(m-h)/b,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xd.prototype.isVector4=!0;var ht=Xd,Nl=class extends qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Bt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Nl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fs=class extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gc=class gc{constructor(e,t,i,r,a,s,o,l,c,h,u,m,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,u,m,d,p,v,g)}set(e,t,i,r,a,s,o,l,c,h,u,m,d,p,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=m,f[3]=d,f[7]=p,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ia.setFromMatrixColumn(e,0).length(),a=1/ia.setFromMatrixColumn(e,1).length(),s=1/ia.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let m=s*h,d=s*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=m-v*c,t[9]=-o*l,t[2]=v-m*c,t[6]=p+d*c,t[10]=s*l}else if(e.order==="YXZ"){let m=l*h,d=l*u,p=c*h,v=c*u;t[0]=m+v*o,t[4]=p*o-d,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=d*o-p,t[6]=v+m*o,t[10]=s*l}else if(e.order==="ZXY"){let m=l*h,d=l*u,p=c*h,v=c*u;t[0]=m-v*o,t[4]=-s*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=s*h,t[9]=v-m*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let m=s*h,d=s*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=m*c+v,t[1]=l*u,t[5]=v*c+m,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let m=s*l,d=s*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-m*u,t[8]=p*u+d,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=m-v*u}else if(e.order==="XZY"){let m=s*l,d=s*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=m*u+v,t[5]=s*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=v*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kb,e,Gb)}lookAt(e,t,i){let r=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),$n.crossVectors(i,yi),$n.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),$n.crossVectors(i,yi)),$n.normalize(),el.crossVectors(yi,$n),r[0]=$n.x,r[4]=el.x,r[8]=yi.x,r[1]=$n.y,r[5]=el.y,r[9]=yi.y,r[2]=$n.z,r[6]=el.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],m=i[9],d=i[13],p=i[2],v=i[6],g=i[10],f=i[14],b=i[3],_=i[7],x=i[11],M=i[15],S=r[0],R=r[4],P=r[8],D=r[12],C=r[1],W=r[5],F=r[9],U=r[13],V=r[2],Y=r[6],X=r[10],N=r[14],H=r[3],se=r[7],ue=r[11],me=r[15];return a[0]=s*S+o*C+l*V+c*H,a[4]=s*R+o*W+l*Y+c*se,a[8]=s*P+o*F+l*X+c*ue,a[12]=s*D+o*U+l*N+c*me,a[1]=h*S+u*C+m*V+d*H,a[5]=h*R+u*W+m*Y+d*se,a[9]=h*P+u*F+m*X+d*ue,a[13]=h*D+u*U+m*N+d*me,a[2]=p*S+v*C+g*V+f*H,a[6]=p*R+v*W+g*Y+f*se,a[10]=p*P+v*F+g*X+f*ue,a[14]=p*D+v*U+g*N+f*me,a[3]=b*S+_*C+x*V+M*H,a[7]=b*R+_*W+x*Y+M*se,a[11]=b*P+_*F+x*X+M*ue,a[15]=b*D+_*U+x*N+M*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],m=e[10],d=e[14],p=e[3],v=e[7],g=e[11],f=e[15],b=l*d-c*m,_=o*d-c*u,x=o*m-l*u,M=s*d-c*h,S=s*m-l*h,R=s*u-o*h;return t*(v*b-g*_+f*x)-i*(p*b-g*M+f*S)+r*(p*_-v*M+f*R)-a*(p*x-v*S+g*R)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-i*(a*h-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],m=e[10],d=e[11],p=e[12],v=e[13],g=e[14],f=e[15],b=t*o-i*s,_=t*l-r*s,x=t*c-a*s,M=i*l-r*o,S=i*c-a*o,R=r*c-a*l,P=h*v-u*p,D=h*g-m*p,C=h*f-d*p,W=u*g-m*v,F=u*f-d*v,U=m*f-d*g,V=b*U-_*F+x*W+M*C-S*D+R*P;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/V;return e[0]=(o*U-l*F+c*W)*Y,e[1]=(r*F-i*U-a*W)*Y,e[2]=(v*R-g*S+f*M)*Y,e[3]=(m*S-u*R-d*M)*Y,e[4]=(l*C-s*U-c*D)*Y,e[5]=(t*U-r*C+a*D)*Y,e[6]=(g*x-p*R-f*_)*Y,e[7]=(h*R-m*x+d*_)*Y,e[8]=(s*F-o*C+c*P)*Y,e[9]=(i*C-t*F-a*P)*Y,e[10]=(p*S-v*x+f*b)*Y,e[11]=(u*x-h*S-d*b)*Y,e[12]=(o*D-s*W-l*P)*Y,e[13]=(t*W-i*D+r*P)*Y,e[14]=(v*_-p*M-g*b)*Y,e[15]=(h*M-u*_+m*b)*Y,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,m=a*c,d=a*h,p=a*u,v=s*h,g=s*u,f=o*u,b=l*c,_=l*h,x=l*u,M=i.x,S=i.y,R=i.z;return r[0]=(1-(v+f))*M,r[1]=(d+x)*M,r[2]=(p-_)*M,r[3]=0,r[4]=(d-x)*S,r[5]=(1-(m+f))*S,r[6]=(g+b)*S,r[7]=0,r[8]=(p+_)*R,r[9]=(g-b)*R,r[10]=(1-(m+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=ia.set(r[0],r[1],r[2]).length(),o=ia.set(r[4],r[5],r[6]).length(),l=ia.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Vi.copy(this);let c=1/s,h=1/o,u=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,t.setFromRotationMatrix(Vi),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=2e3,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(i-r),m=(t+e)/(t-e),d=(i+r)/(i-r),p,v;if(l)p=a/(s-a),v=s*a/(s-a);else if(o===2e3)p=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),v=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),m=-(t+e)/(t-e),d=-(i+r)/(i-r),p,v;if(l)p=1/(s-a),v=s/(s-a);else if(o===2e3)p=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(s-a),v=-a/(s-a)}return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};gc.prototype.isMatrix4=!0;var Le=gc,ia=new w,Vi=new Le,kb=new w(0,0,0),Gb=new w(1,1,1),$n=new w,el=new w,yi=new w,sf=new Le,of=new It,Dn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],m=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(He(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-He(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Vb=0,lf=new w,na=new It,Tn=new Le,tl=new w,_s=new w,Hb=new w,jb=new It,cf=new w(1,0,0),hf=new w(0,1,0),uf=new w(0,0,1),df={type:"added"},Wb={type:"removed"},ra={type:"childadded",child:null},Wh={type:"childremoved",child:null},xt=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new w,t=new Dn,i=new It,r=new w(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new ze}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.multiply(na),this}rotateOnWorldAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.premultiply(na),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tl.copy(e):tl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(_s,tl,this.up):Tn.lookAt(tl,_s,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),na.setFromRotationMatrix(Tn),this.quaternion.premultiply(na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),ra.child=e,this.dispatchEvent(ra),ra.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wb),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,Hb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,jb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),m=s(e.skeletons),d=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xt.DEFAULT_UP=new w(0,1,0),xt.DEFAULT_MATRIX_AUTO_UPDATE=!0,xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qb={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&m>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},il={h:0,s:0,l:0};function qh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Xe.workingColorSpace){if(e=Fd(e,1),t=He(t,0,1),i=He(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=qh(s,a,e+1/3),this.g=qh(s,a,e),this.b=qh(s,a,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function i(a){a!==void 0&&parseFloat(a)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let i=Gg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Xe.workingToColorSpace(ni.copy(this),e),65536*Math.round(He(255*ni.r,0,255))+256*Math.round(He(255*ni.g,0,255))+Math.round(He(255*ni.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(ni.copy(this),t);let i=ni.r,r=ni.g,a=ni.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e="srgb"){Xe.workingToColorSpace(ni.copy(this),e);let t=ni.r,i=ni.g,r=ni.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(il);let i=Is(Zn.h,il.h,t),r=Is(Zn.s,il.s,t),a=Is(Zn.l,il.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Ce;Ce.NAMES=Gg;var Us=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new w,En=new w,Xh=new w,wn=new w,aa=new w,sa=new w,pf=new w,Yh=new w,Kh=new w,Jh=new w,$h=new ht,Zh=new ht,Qh=new ht,nn=class n{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hi.subVectors(e,t),r.cross(Hi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Hi.subVectors(r,t),En.subVectors(i,t),Xh.subVectors(e,t);let s=Hi.dot(Hi),o=Hi.dot(En),l=Hi.dot(Xh),c=En.dot(En),h=En.dot(Xh),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let m=1/u,d=(c*l-o*h)*m,p=(s*h-o*l)*m;return a.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,wn)!==null&&wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,wn.x),l.addScaledVector(s,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return $h.setScalar(0),Zh.setScalar(0),Qh.setScalar(0),$h.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,i),Qh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector($h,a.x),s.addScaledVector(Zh,a.y),s.addScaledVector(Qh,a.z),s}static isFrontFacing(e,t,i,r){return Hi.subVectors(i,t),En.subVectors(e,t),Hi.cross(En).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),En.subVectors(this.a,this.b),.5*Hi.cross(En).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;aa.subVectors(r,i),sa.subVectors(a,i),Yh.subVectors(e,i);let l=aa.dot(Yh),c=sa.dot(Yh);if(l<=0&&c<=0)return t.copy(i);Kh.subVectors(e,r);let h=aa.dot(Kh),u=sa.dot(Kh);if(h>=0&&u<=h)return t.copy(r);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(i).addScaledVector(aa,s);Jh.subVectors(e,a);let d=aa.dot(Jh),p=sa.dot(Jh);if(p>=0&&d<=p)return t.copy(a);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(sa,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return pf.subVectors(a,r),o=(u-h)/(u-h+(d-p)),t.copy(r).addScaledVector(pf,o);let f=1/(g+v+m);return s=v*f,o=m*f,t.copy(i).addScaledVector(aa,s).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ji):ji.fromBufferAttribute(a,s),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nl.copy(i.boundingBox)),nl.applyMatrix4(e.matrixWorld),this.union(nl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),rl.subVectors(this.max,xs),oa.subVectors(e.a,xs),la.subVectors(e.b,xs),ca.subVectors(e.c,xs),Qn.subVectors(la,oa),er.subVectors(ca,la),_r.subVectors(oa,ca);let t=[0,-Qn.z,Qn.y,0,-er.z,er.y,0,-_r.z,_r.y,Qn.z,0,-Qn.x,er.z,0,-er.x,_r.z,0,-_r.x,-Qn.y,Qn.x,0,-er.y,er.x,0,-_r.y,_r.x,0];return!!eu(t,oa,la,ca,rl)&&(t=[1,0,0,0,1,0,0,0,1],!!eu(t,oa,la,ca,rl)&&(al.crossVectors(Qn,er),t=[al.x,al.y,al.z],eu(t,oa,la,ca,rl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ji).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},An=[new w,new w,new w,new w,new w,new w,new w,new w],ji=new w,nl=new Dt,oa=new w,la=new w,ca=new w,Qn=new w,er=new w,_r=new w,xs=new w,rl=new w,al=new w,xr=new w;function eu(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){xr.fromArray(n,a);let o=r.x*Math.abs(xr.x)+r.y*Math.abs(xr.y)+r.z*Math.abs(xr.z),l=e.dot(xr),c=t.dot(xr),h=i.dot(xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var aw=Xb();function Xb(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Ut=new w,sl=new re,Yb=0,pt=class extends qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}};var zs=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Bs=class extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Fe=class extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Kb=new Dt,ys=new w,tu=new w,ui=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kb.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ys,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(tu)),this.expandByPoint(ys.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jb=0,Ni=new Le,iu=new xt,ha=new w,Mi=new Dt,Ms=new Dt,qt=new w,nt=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xb(e)?Bs:zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ze().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Fe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Mi.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Mi.min,Ms.min),Mi.expandByPoint(qt),qt.addVectors(Mi.max,Ms.max),Mi.expandByPoint(qt)):(Mi.expandByPoint(Ms.min),Mi.expandByPoint(Ms.max))}Mi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)qt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(qt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(ha.fromBufferAttribute(e,c),qt.add(ha)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===i.count||(s=new pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new w,l[D]=new w;let h=new w,u=new w,m=new w,d=new re,p=new re,v=new re,g=new w,f=new w;function b(D,C,W){c[D]=c[C]=c[W]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,C),m.fromBufferAttribute(i,W),d.fromBufferAttribute(a,D),p.fromBufferAttribute(a,C),v.fromBufferAttribute(a,W),u.sub(h),m.sub(h),p.sub(d),v.sub(d);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(m,-p.y).multiplyScalar(F),f.copy(m).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),o[D].add(g),o[C].add(g),o[W].add(g),l[D].add(f),l[C].add(f),l[W].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,C=_.length;D<C;++D){let W=_[D],F=W.start;for(let U=F,V=F+W.count;U<V;U+=3)b(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new w,M=new w,S=new w,R=new w;function P(D){S.fromBufferAttribute(r,D),R.copy(S);let C=o[D];x.copy(C),x.sub(S.multiplyScalar(S.dot(C))).normalize(),M.crossVectors(R,C);let W=M.dot(l[D])<0?-1:1;s.setXYZW(D,x.x,x.y,x.z,W)}for(let D=0,C=i.count;D<C;++D)c[D]&&P(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let r=new w,a=new w,s=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let m=0,d=e.count;m<d;m+=3){let p=e.getX(m+0),v=e.getX(m+1),g=e.getX(m+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,d=t.count;m<d;m+=3)r.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),s.fromBufferAttribute(t,m+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,m=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){d=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let f=0;f<h;f++)m[p++]=c[d++]}return new pt(m,h,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let m=e(c[h],i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let m=0,d=u.length;m<d;m++)h.push(u[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function mf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ji()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var hi=new w,nr=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Os("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Os("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.data.array)}},nu=new w,$b=new w,Zb=new ze,Si=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=nu.subVectors(i,t).cross($b.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(nu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zb.getNormalMatrix(e),r=this.coplanarPoint(nu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ua,Qb=0,di=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:Pe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ta=class extends di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ss=new w,da=new w,pa=new w,ma=new re,Ts=new re,Vg=new Le,ol=new w,Es=new w,ll=new w,ff=new re,ru=new re,gf=new re,ks=class extends xt{constructor(e=new Ta){if(super(),this.isSprite=!0,this.type="Sprite",ua===void 0){ua=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Er(t,5);ua.setIndex([0,1,2,0,2,3]),ua.setAttribute("position",new nr(i,3,0,!1)),ua.setAttribute("uv",new nr(i,2,3,!1))}this.geometry=ua,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),da.setFromMatrixScale(this.matrixWorld),Vg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&da.multiplyScalar(-pa.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;cl(ol.set(-.5,-.5,0),pa,s,da,r,a),cl(Es.set(.5,-.5,0),pa,s,da,r,a),cl(ll.set(.5,.5,0),pa,s,da,r,a),ff.set(0,0),ru.set(1,0),gf.set(1,1);let o=e.ray.intersectTriangle(ol,Es,ll,!1,Ss);if(o===null&&(cl(Es.set(-.5,.5,0),pa,s,da,r,a),ru.set(0,1),o=e.ray.intersectTriangle(ol,ll,Es,!1,Ss),o===null))return;let l=e.ray.origin.distanceTo(Ss);l<e.near||l>e.far||t.push({distance:l,point:Ss.clone(),uv:nn.getInterpolation(Ss,ol,Es,ll,ff,ru,gf,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function cl(n,e,t,i,r,a){ma.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ts.x=a*ma.x-r*ma.y,Ts.y=r*ma.x+a*ma.y):Ts.copy(ma),n.copy(e),n.x+=Ts.x,n.y+=Ts.y,n.applyMatrix4(Vg)}var sw=new w,ow=new w;var Rn=new w,au=new w,hl=new w,ul=new w,sn=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){au.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),ul.copy(this.origin).sub(au);let a=.5*e.distanceTo(t),s=-this.direction.dot(hl),o=ul.dot(this.direction),l=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-s*s),u,m,d,p;if(h>0)if(u=s*l-o,m=s*o-l,p=a*h,u>=0)if(m>=-p)if(m<=p){let v=1/h;u*=v,m*=v,d=u*(u+s*m+2*o)+m*(s*u+m+2*l)+c}else m=a,u=Math.max(0,-(s*m+o)),d=-u*u+m*(m+2*l)+c;else m=-a,u=Math.max(0,-(s*m+o)),d=-u*u+m*(m+2*l)+c;else m<=-p?(u=Math.max(0,-(-s*a+o)),m=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+m*(m+2*l)+c):m<=p?(u=0,m=Math.min(Math.max(-a,-l),a),d=m*(m+2*l)+c):(u=Math.max(0,-(s*a+o)),m=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+m*(m+2*l)+c);else m=s>0?-a:a,u=Math.max(0,-(s*m+o)),d=-u*u+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(au).addScaledVector(hl,m),d}intersectSphere(e,t){if(e.radius<0)return null;Rn.subVectors(e.center,this.origin);let i=Rn.dot(this.direction),r=Rn.dot(Rn)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),h>=0?(a=(e.min.y-m.y)*h,s=(e.max.y-m.y)*h):(a=(e.max.y-m.y)*h,s=(e.min.y-m.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-m.z)*u,l=(e.max.z-m.z)*u):(o=(e.max.z-m.z)*u,l=(e.min.z-m.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-s.x,m=e.y-s.y,d=e.z-s.z,p=t.x-s.x,v=t.y-s.y,g=t.z-s.z,f=i.x-s.x,b=i.y-s.y,_=i.z-s.z,x=Math.abs(l),M=Math.abs(c),S=Math.abs(h),R,P,D,C,W,F,U,V,Y,X,N,H;if(x>=M&&x>=S?(D=l,F=u,Y=p,H=f,l>=0?(R=c,P=h,C=m,W=d,U=v,V=g,X=b,N=_):(R=h,P=c,C=d,W=m,U=g,V=v,X=_,N=b)):M>=S?(D=c,F=m,Y=v,H=b,c>=0?(R=h,P=l,C=d,W=u,U=g,V=p,X=_,N=f):(R=l,P=h,C=u,W=d,U=p,V=g,X=f,N=_)):(D=h,F=d,Y=g,H=_,h>=0?(R=l,P=c,C=u,W=m,U=p,V=v,X=f,N=b):(R=c,P=l,C=m,W=u,U=v,V=p,X=b,N=f)),D===0)return null;let se=R/D,ue=P/D,me=C-se*F,Z=W-ue*F,j=U-se*Y,ee=V-ue*Y,oe=X-se*H,de=N-ue*H,ce=oe*ee-de*j,pe=me*de-Z*oe,Te=j*Z-ee*me;if(r){if(ce<0||pe<0||Te<0)return null}else if((ce<0||pe<0||Te<0)&&(ce>0||pe>0||Te>0))return null;let be=ce+pe+Te;if(be===0)return null;let Q=1/D*(ce*F+pe*Y+Te*H);return(be>0?Q<0:Q>0)?null:this.at(Q/be,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vf=new Le,yr=new sn,dl=new ui,bf=new w,pl=new w,ml=new w,fl=new w,su=new w,gl=new w,_f=new w,vl=new w,Nt=class extends xt{constructor(e=new nt,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){gl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(su.fromBufferAttribute(u,e),s?gl.addScaledVector(su,h):gl.addScaledVector(su.sub(t),h))}t.add(gl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(a),yr.copy(e.ray).recast(e.near),dl.containsPoint(yr.origin)===!1&&(yr.intersectSphere(dl,bf)===null||yr.origin.distanceToSquared(bf)>(e.far-e.near)**2))return;vf.copy(a).invert(),yr.copy(e.ray).applyMatrix4(vf),i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,yr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,m=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,v=m.length;p<v;p++){let g=m[p],f=s[g.materialIndex];for(let b=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));b<_;b+=3)r=bl(this,f,e,i,c,h,u,o.getX(b),o.getX(b+1),o.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);p<v;p+=3)r=bl(this,s,e,i,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let p=0,v=m.length;p<v;p++){let g=m[p],f=s[g.materialIndex];for(let b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));b<_;b+=3)r=bl(this,f,e,i,c,h,u,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);p<v;p+=3)r=bl(this,s,e,i,c,h,u,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}};function e_(n,e,t,i,r,a,s,o){let l;if(l=e.side===1?i.intersectTriangle(s,a,r,!0,o):i.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;vl.copy(o),vl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:n}}function bl(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,pl),n.getVertexPosition(l,ml),n.getVertexPosition(c,fl);let h=e_(n,e,t,i,pl,ml,fl,_f);if(h){let u=new w;nn.getBarycoord(_f,pl,ml,fl,u),r&&(h.uv=nn.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.uv1=nn.getInterpolatedAttribute(a,o,l,c,u,new re)),s&&(h.normal=nn.getInterpolatedAttribute(s,o,l,c,u,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new w,materialIndex:0};nn.getNormal(pl,ml,fl,m.normal),h.face=m,h.barycoord=u}return h}var ws=new ht,xf=new ht,yf=new ht,t_=new ht,Mf=new Le,_l=new w,ou=new ui,Sf=new Le,lu=new sn,Gs=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_l),this.boundingSphere.expandByPoint(_l)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(r),e.ray.intersectsSphere(ou)!==!1&&(Sf.copy(r).invert(),lu.copy(e.ray).applyMatrix4(Sf),this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,lu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;xf.fromBufferAttribute(r.attributes.skinIndex,e),yf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ws.copy(t),t.set(0,0,0,0)):(ws.set(t.x,t.y,t.z,1),t.set(0,0,0)),ws.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=yf.getComponent(a);if(s!==0){let o=xf.getComponent(a);Mf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(t_.copy(ws).applyMatrix4(Mf),s)}}return t.isVector4&&(t.w=ws.w),t.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wa=class extends Bt{constructor(e=null,t=1,i=1,r,a,s,o,l,c=1003,h=1003,u,m){super(null,s,o,l,c,h,r,a,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=new Le,i_=new Le,Vs=class n{constructor(e=[],t=[]){this.uuid=Ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Le;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:i_;Tf.multiplyMatrices(o,t[a]),Tf.toArray(i,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new wa(t,e,e,1023,1015);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let a=e.bones[i],s=t[a];s===void 0&&(Pe("Skeleton: No bone found with UUID:",a),s=new Ea),this.bones.push(s),this.boneInverses.push(new Le().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},Nn=class extends pt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fa=new Le,Ef=new Le,xl=[],wf=new Dt,n_=new Le,As=new Nt,Rs=new ui,Hs=class extends Nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nn(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,n_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fa),wf.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fa),Rs.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(i),e.ray.intersectsSphere(Rs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,fa),Ef.multiplyMatrices(i,fa),As.matrixWorld=Ef,As.raycast(e,xl);for(let s=0,o=xl.length;s<o;s++){let l=xl[s];l.instanceId=a,l.object=this,t.push(l)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Nn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new wa(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mr=new ui,r_=new re(.5,.5),yl=new w,On=class{constructor(e=new Si,t=new Si,i=new Si,r=new Si,a=new Si,s=new Si){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],m=a[6],d=a[7],p=a[8],v=a[9],g=a[10],f=a[11],b=a[12],_=a[13],x=a[14],M=a[15];if(r[0].setComponents(c-s,d-h,f-p,M-b).normalize(),r[1].setComponents(c+s,d+h,f+p,M+b).normalize(),r[2].setComponents(c+o,d+u,f+v,M+_).normalize(),r[3].setComponents(c-o,d-u,f-v,M-_).normalize(),i)r[4].setComponents(l,m,g,x).normalize(),r[5].setComponents(c-l,d-m,f-g,M-x).normalize();else if(r[4].setComponents(c-l,d-m,f-g,M-x).normalize(),t===2e3)r[5].setComponents(c+l,d+m,f+g,M+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,m,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){Mr.center.set(0,0,0);let t=r_.distanceTo(e.center);return Mr.radius=.7071067811865476+t,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(yl.x=r.normal.x>0?e.max.x:e.min.x,yl.y=r.normal.y>0?e.max.y:e.min.y,yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new Le,js=class n{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Af.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new On),i[r].setFromProjectionMatrix(Af,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new On),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var gu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},lw=new Le,cw=new Ce(1,1,1),hw=new On,uw=new js,dw=new Dt,pw=new ui,mw=new w,fw=new w,gw=new w,vw=new w,bw=new gu,_w=new Nt;var rr=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fl=new w,Ul=new w,Rf=new Le,Cs=new sn,Ml=new ui,cu=new w,Cf=new w,wr=class extends xt{constructor(e=new nt,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Fl.fromBufferAttribute(t,r-1),Ul.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Fl.distanceTo(Ul);e.setAttribute("lineDistance",new Fe(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),Ml.radius+=a,e.ray.intersectsSphere(Ml)===!1)return;Rf.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Rf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let m=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let p=m,v=d-1;p<v;p+=c){let g=h.getX(p),f=h.getX(p+1),b=Sl(this,e,Cs,l,g,f,p);b&&t.push(b)}if(this.isLineLoop){let p=h.getX(d-1),v=h.getX(m),g=Sl(this,e,Cs,l,p,v,d-1);g&&t.push(g)}}else{let m=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let p=m,v=d-1;p<v;p+=c){let g=Sl(this,e,Cs,l,p,p+1,p);g&&t.push(g)}if(this.isLineLoop){let p=Sl(this,e,Cs,l,d-1,m,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Sl(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(Fl.fromBufferAttribute(o,r),Ul.fromBufferAttribute(o,a),t.distanceSqToSegment(Fl,Ul,cu,Cf)>i)return;cu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(cu);return l<e.near||l>e.far?void 0:{distance:l,point:Cf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Pf=new w,Lf=new w,Ar=class extends wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Pf.fromBufferAttribute(t,r),Lf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Pf.distanceTo(Lf);e.setAttribute("lineDistance",new Fe(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ws=class extends wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Aa=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},If=new Le,vu=new sn,Tl=new ui,El=new w,qs=class extends xt{constructor(e=new nt,t=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(r),Tl.radius+=a,e.ray.intersectsSphere(Tl)===!1)return;If.copy(r).invert(),vu.copy(e.ray).applyMatrix4(If);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);u<m;u++){let d=c.getX(u);El.fromBufferAttribute(h,d),Df(El,d,l,r,e,t,this)}else for(let u=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);u<m;u++)El.fromBufferAttribute(h,u),Df(El,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Df(n,e,t,i,r,a,s){let o=vu.distanceSqToPoint(n);if(o<t){let l=new w;vu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Xs=class extends Bt{constructor(e=[],t=301,i,r,a,s,o,l,c,h){super(e,t,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ys=class extends Bt{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends Bt{constructor(e,t,i=1014,r,a,s,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ks=class extends Fn{constructor(e,t=1014,i=301,r,a,s=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,a,s,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Js=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rr=class n extends nt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],m=0,d=0;function p(v,g,f,b,_,x,M,S,R,P,D){let C=x/R,W=M/P,F=x/2,U=M/2,V=S/2,Y=R+1,X=P+1,N=0,H=0,se=new w;for(let ue=0;ue<X;ue++){let me=ue*W-U;for(let Z=0;Z<Y;Z++){let j=Z*C-F;se[v]=j*b,se[g]=me*_,se[f]=V,c.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[f]=S>0?1:-1,h.push(se.x,se.y,se.z),u.push(Z/R),u.push(1-ue/P),N+=1}}for(let ue=0;ue<P;ue++)for(let me=0;me<R;me++){let Z=m+me+Y*ue,j=m+me+Y*(ue+1),ee=m+(me+1)+Y*(ue+1),oe=m+(me+1)+Y*ue;l.push(Z,j,oe),l.push(j,ee,oe),H+=6}o.addGroup(d,H,D),d+=H,m+=N}p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,r,s,2),p("x","z","y",1,-1,e,i,-t,r,s,3),p("x","y","z",1,-1,e,t,i,r,a,4),p("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},zl=class n extends nt{constructor(e=1,t=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:a},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,m=t,d=2*u+m,p=2*i+a,v=r+1,g=new w,f=new w;for(let b=0;b<=p;b++){let _=0,x=0,M=0,S=0;if(b<=i){let D=b/i,C=D*Math.PI/2;x=-h-e*Math.cos(C),M=e*Math.sin(C),S=-e*Math.cos(C),_=D*u}else if(b<=i+a){let D=(b-i)/a;x=D*t-h,M=e,S=0,_=u+D*m}else{let D=(b-i-a)/i,C=D*Math.PI/2;x=h+e*Math.sin(C),M=e*Math.cos(C),S=e*Math.sin(C),_=u+m+D*u}let R=Math.max(0,Math.min(1,_/d)),P=0;b===0?P=.5/r:b===p&&(P=-.5/r);for(let D=0;D<=r;D++){let C=D/r,W=C*Math.PI*2,F=Math.sin(W),U=Math.cos(W);f.x=-M*U,f.y=x,f.z=M*F,o.push(f.x,f.y,f.z),g.set(-M*U,S,M*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+P,R)}if(b>0){let D=(b-1)*v;for(let C=0;C<r;C++){let W=D+C,F=D+C+1,U=b*v+C,V=b*v+C+1;s.push(W,F,U),s.push(F,V,U)}}}this.setIndex(s),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bl=class n extends nt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new w,h=new re;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,m=3;u<=t;u++,m+=3){let d=i+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[m]/e+1)/2,h.y=(s[m+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cr=class n extends nt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],m=[],d=[],p=0,v=[],g=i/2,f=0;function b(_){let x=p,M=new re,S=new w,R=0,P=_===!0?e:t,D=_===!0?1:-1;for(let W=1;W<=r;W++)u.push(0,g*D,0),m.push(0,D,0),d.push(.5,.5),p++;let C=p;for(let W=0;W<=r;W++){let F=W/r*l+o,U=Math.cos(F),V=Math.sin(F);S.x=P*V,S.y=g*D,S.z=P*U,u.push(S.x,S.y,S.z),m.push(0,D,0),M.x=.5*U+.5,M.y=.5*V*D+.5,d.push(M.x,M.y),p++}for(let W=0;W<r;W++){let F=x+W,U=C+W;_===!0?h.push(U,U+1,F):h.push(U+1,U,F),R+=3}c.addGroup(f,R,_===!0?1:2),f+=R}(function(){let _=new w,x=new w,M=0,S=(t-e)/i;for(let R=0;R<=a;R++){let P=[],D=R/a,C=D*(t-e)+e;for(let W=0;W<=r;W++){let F=W/r,U=F*l+o,V=Math.sin(U),Y=Math.cos(U);x.x=C*V,x.y=-D*i+g,x.z=C*Y,u.push(x.x,x.y,x.z),_.set(V,S,Y).normalize(),m.push(_.x,_.y,_.z),d.push(F,1-D),P.push(p++)}v.push(P)}for(let R=0;R<r;R++)for(let P=0;P<a;P++){let D=v[P][R],C=v[P+1][R],W=v[P+1][R+1],F=v[P][R+1];(e>0||P!==0)&&(h.push(D,C,F),M+=3),(t>0||P!==a-1)&&(h.push(C,W,F),M+=3)}c.addGroup(f,M,0),f+=M})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(m,3)),this.setAttribute("uv",new Fe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kl=class n extends Cr{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ar=class n extends nt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(d,p,v,g){let f=g+1,b=[];for(let _=0;_<=f;_++){b[_]=[];let x=d.clone().lerp(v,_/f),M=p.clone().lerp(v,_/f),S=f-_;for(let R=0;R<=S;R++)b[_][R]=R===0&&_===f?x:x.clone().lerp(M,R/S)}for(let _=0;_<f;_++)for(let x=0;x<2*(f-_)-1;x++){let M=Math.floor(x/2);x%2==0?(l(b[_][M+1]),l(b[_+1][M]),l(b[_][M])):(l(b[_][M+1]),l(b[_+1][M+1]),l(b[_+1][M]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let v=3*d;p.x=e[v+0],p.y=e[v+1],p.z=e[v+2]}function h(d,p,v,g){g<0&&d.x===1&&(s[p]=d.x-1),v.x===0&&v.z===0&&(s[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}function m(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let p=new w,v=new w,g=new w;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],v),c(t[f+2],g),o(p,v,g,d)})(r),(function(d){let p=new w;for(let v=0;v<a.length;v+=3)p.x=a[v+0],p.y=a[v+1],p.z=a[v+2],p.normalize().multiplyScalar(d),a[v+0]=p.x,a[v+1]=p.y,a[v+2]=p.z})(i),(function(){let d=new w;for(let p=0;p<a.length;p+=3){d.x=a[p+0],d.y=a[p+1],d.z=a[p+2];let v=u(d)/2/Math.PI+.5,g=m(d)/Math.PI+.5;s.push(v,1-g)}(function(){let p=new w,v=new w,g=new w,f=new w,b=new re,_=new re,x=new re;for(let M=0,S=0;M<a.length;M+=9,S+=6){p.set(a[M+0],a[M+1],a[M+2]),v.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),b.set(s[S+0],s[S+1]),_.set(s[S+2],s[S+3]),x.set(s[S+4],s[S+5]),f.copy(p).add(v).add(g).divideScalar(3);let R=u(f);h(b,S+0,p,R),h(_,S+2,v,R),h(x,S+4,g,R)}})(),(function(){for(let p=0;p<s.length;p+=6){let v=s[p+0],g=s[p+2],f=s[p+4],b=Math.max(v,g,f),_=Math.min(v,g,f);b>.9&&_<.1&&(v<.2&&(s[p+0]+=1),g<.2&&(s[p+2]+=1),f<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(a.slice(),3)),this.setAttribute("uv",new Fe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Gl=class n extends ar{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},wl=new w,Al=new w,hu=new w,Rl=new nn,Ra=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(va*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),m=new Map,d=[];for(let p=0;p<l;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:f}=Rl;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Rl.getNormal(hu),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let b=0;b<3;b++){let _=(b+1)%3,x=u[b],M=u[_],S=Rl[h[b]],R=Rl[h[_]],P=`${x}_${M}`,D=`${M}_${x}`,C=m.get(D);C?(hu.dot(C.normal)<=a&&(d.push(S.x,S.y,S.z),d.push(R.x,R.y,R.z)),m.set(D,null)):m.has(P)||m.set(P,{index0:c[b],index1:c[_],normal:hu.clone()})}}for(let p of m.values())if(p){let{index0:v,index1:g}=p;wl.fromBufferAttribute(o,v),Al.fromBufferAttribute(o,g),d.push(wl.x,wl.y,wl.z),d.push(Al.x,Al.y,Al.z)}this.setAttribute("position",new Fe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new re:new w);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new w,r=[],a=[],s=[],o=new w,l=new Le;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(He(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,p))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(He(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ca=class extends Ei{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*h-d*u+this.aX,c=m*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vl=class extends Ca{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function kd(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let m=(s-a)/c-(o-a)/(c+h)+(o-s)/h,d=(o-s)/h-(l-s)/(h+u)+(l-o)/u;m*=h,d*=h,r(s,o,m,d)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var Nf=new w,Of=new w,uu=new kd,du=new kd,pu=new kd,Hl=class extends Ei{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new w){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(Of.subVectors(r[0],r[1]).add(r[0]),o=Of);let u=r[c%a],m=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Nf.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(m),d),g=Math.pow(m.distanceToSquared(l),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),uu.initNonuniformCatmullRom(o.x,u.x,m.x,l.x,p,v,g),du.initNonuniformCatmullRom(o.y,u.y,m.y,l.y,p,v,g),pu.initNonuniformCatmullRom(o.z,u.z,m.z,l.z,p,v,g)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(o.x,u.x,m.x,l.x,this.tension),du.initCatmullRom(o.y,u.y,m.y,l.y,this.tension),pu.initCatmullRom(o.z,u.z,m.z,l.z,this.tension));return i.set(uu.calc(h),du.calc(h),pu.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ff(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function a_(n,e){let t=1-n;return t*t*e}function s_(n,e){return 2*(1-n)*n*e}function o_(n,e){return n*n*e}function Ds(n,e,t,i){return a_(n,e)+s_(n,t)+o_(n,i)}function l_(n,e){let t=1-n;return t*t*t*e}function c_(n,e){let t=1-n;return 3*t*t*n*e}function h_(n,e){return 3*(1-n)*n*n*e}function u_(n,e){return n*n*n*e}function Ns(n,e,t,i,r){return l_(n,e)+c_(n,t)+h_(n,i)+u_(n,r)}var $s=class extends Ei{constructor(e=new re,t=new re,i=new re,r=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new re){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ns(e,r.x,a.x,s.x,o.x),Ns(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends Ei{constructor(e=new w,t=new w,i=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new w){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ns(e,r.x,a.x,s.x,o.x),Ns(e,r.y,a.y,s.y,o.y),Ns(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zs=class extends Ei{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Ei{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Ei{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ds(e,r.x,a.x,s.x),Ds(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Ei{constructor(e=new w,t=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new w){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ds(e,r.x,a.x,s.x),Ds(e,r.y,a.y,s.y),Ds(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Ff(o,l.x,c.x,h.x,u.x),Ff(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:Hl,CubicBezierCurve:$s,CubicBezierCurve3:jl,EllipseCurve:Ca,LineCurve:Zs,LineCurve3:Wl,QuadraticBezierCurve:Qs,QuadraticBezierCurve3:eo,SplineCurve:to}),Xl=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new ql[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},io=class extends Xl{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Zs(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Qs(this.currentPoint.clone(),new re(e,t),new re(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new $s(this.currentPoint.clone(),new re(e,t),new re(i,r),new re(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new to(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Ca(e,t,i,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},no=class extends io{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new io().fromJSON(r))}return this}};function d_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Hg(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(i&&(a=v_(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let m=t;m<r;m+=t){let d=n[m],p=n[m+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ro(a,s,t,o,l,c,0),s}function Hg(n,e,t,i,r){let a;if(r===R_(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Uf(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Uf(s/i|0,n[s],n[s+1],a);return a&&Pa(a,a.next)&&(so(a),a=a.next),a}function Pr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Pa(i,i.next)&&wt(i.prev,i,i.next)!==0)i=i.next;else{if(so(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ro(n,e,t,i,r,a,s){if(!n)return;!s&&a&&M_(n,i,r,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?m_(n,i,r,a):p_(n))e.push(l.i,n.i,c.i),so(n),n=c.next,o=c.next;else if((n=c)===o){s?s===1?ro(n=f_(Pr(n),e),e,t,i,r,a,2):s===2&&g_(n,e,t,i,r,a):ro(Pr(n),e,t,i,r,a,1);break}}}function p_(n){let e=n.prev,t=n,i=n.next;if(wt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(r,a,s),u=Math.min(o,l,c),m=Math.max(r,a,s),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=m&&p.y>=u&&p.y<=d&&Ps(r,o,a,l,s,c,p.x,p.y)&&wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m_(n,e,t,i){let r=n.prev,a=n,s=n.next;if(wt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,m=s.y,d=Math.min(o,l,c),p=Math.min(h,u,m),v=Math.max(o,l,c),g=Math.max(h,u,m),f=bu(d,p,e,t,i),b=bu(v,g,e,t,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=f&&x&&x.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==r&&_!==s&&Ps(o,h,l,u,c,m,_.x,_.y)&&wt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==r&&x!==s&&Ps(o,h,l,u,c,m,x.x,x.y)&&wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=f;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==r&&_!==s&&Ps(o,h,l,u,c,m,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==r&&x!==s&&Ps(o,h,l,u,c,m,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function f_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Pa(i,r)&&Wg(i,t,t.next,r)&&ao(i,r)&&ao(r,i)&&(e.push(i.i,t.i,r.i),so(t),so(t.next),t=n=r),t=t.next}while(t!==n);return Pr(t)}function g_(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&E_(s,o)){let l=qg(s,o);return s=Pr(s,s.next),l=Pr(l,l.next),ro(s,e,t,i,r,a,0),void ro(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function v_(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=Hg(n,e[a]*i,a<s-1?e[a+1]*i:n.length,i,!1);o===o.next&&(o.steiner=!0),r.push(T_(o))}r.sort(b_);for(let a=0;a<r.length;a++)t=__(r[a],t);return t}function b_(n,e){let t=n.x-e.x;return t===0&&(t=n.y-e.y,t===0)&&(t=(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function __(n,e){let t=x_(n,e);if(!t)return e;let i=qg(t,n);return Pr(i,i.next),Pr(t,t.next)}function x_(n,e){let t=e,i=n.x,r=n.y,a,s=-1/0;if(Pa(n,t))return t;do{if(Pa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&jg(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);ao(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&y_(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function y_(n,e){return wt(n.prev,n,e.prev)<0&&wt(e.next,n,n.next)<0}function M_(n,e,t,i){let r=n;do r.z===0&&(r.z=bu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,S_(r)}function S_(n){let e,t=1;do{let i,r=n;n=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(i=r,r=r.nextZ,o--):(i=s,s=s.nextZ,l--),a?a.nextZ=i:n=i,i.prevZ=a,a=i;r=s}a.nextZ=null,t*=2}while(e>1);return n}function bu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function T_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function jg(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Ps(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&jg(n,e,t,i,r,a,s,o)}function E_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!w_(n,e)&&(ao(n,e)&&ao(e,n)&&A_(n,e)&&(wt(n.prev,n,e.prev)||wt(n,e.prev,e))||Pa(n,e)&&wt(n.prev,n,n.next)>0&&wt(e.prev,e,e.next)>0)}function wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Pa(n,e){return n.x===e.x&&n.y===e.y}function Wg(n,e,t,i){let r=Pl(wt(n,e,t)),a=Pl(wt(n,e,i)),s=Pl(wt(t,i,n)),o=Pl(wt(t,i,e));return r!==a&&s!==o||!(r!==0||!Cl(n,t,e))||!(a!==0||!Cl(n,i,e))||!(s!==0||!Cl(t,n,i))||!(o!==0||!Cl(t,e,i))}function Cl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pl(n){return n>0?1:n<0?-1:0}function w_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Wg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ao(n,e){return wt(n.prev,n,n.next)<0?wt(n,e,n.next)>=0&&wt(n,n.prev,e)>=0:wt(n,e,n.prev)<0||wt(n,n.next,e)<0}function A_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function qg(n,e){let t=_u(n.i,n.x,n.y),i=_u(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Uf(n,e,t,i){let r=_u(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function so(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R_(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}var xu=class{static triangulate(e,t,i=2){return d_(e,t,i)}},rn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];zf(e),Bf(i,e);let s=e.length;t.forEach(zf);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Bf(i,t[l]);let o=xu.triangulate(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function zf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Bf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Yl=class n extends nt{constructor(e=new no([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:C_,_,x,M,S,R,P=!1;if(f){_=f.getSpacedPoints(h),P=!0,m=!1;let Q=!!f.isCatmullRomCurve3&&f.closed;x=f.computeFrenetFrames(h,Q),M=new w,S=new w,R=new w}m||(g=0,d=0,p=0,v=0);let D=o.extractPoints(c),C=D.shape,W=D.holes;if(!rn.isClockWise(C)){C=C.reverse();for(let Q=0,he=W.length;Q<he;Q++){let L=W[Q];rn.isClockWise(L)&&(W[Q]=L.reverse())}}function F(Q){let he=10000000000000001e-36,L=Q[0];for(let J=1;J<=Q.length;J++){let E=J%Q.length,T=Q[E],I=T.x-L.x,q=T.y-L.y,z=I*I+q*q,K=Math.max(Math.abs(T.x),Math.abs(T.y),Math.abs(L.x),Math.abs(L.y));z<=he*K*K?(Q.splice(E,1),J--):L=T}}F(C),W.forEach(F);let U=W.length,V=C;for(let Q=0;Q<U;Q++){let he=W[Q];C=C.concat(he)}function Y(Q,he,L){return he||Ue("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(he,L)}let X=C.length;function N(Q,he,L){let J,E,T,I=Q.x-he.x,q=Q.y-he.y,z=L.x-Q.x,K=L.y-Q.y,ie=I*I+q*q,O=I*K-q*z;if(Math.abs(O)>Number.EPSILON){let ae=Math.sqrt(ie),ge=Math.sqrt(z*z+K*K),xe=he.x-q/ae,le=he.y+I/ae,Ve=((L.x-K/ge-xe)*K-(L.y+z/ge-le)*z)/(I*K-q*z);J=xe+I*Ve-Q.x,E=le+q*Ve-Q.y;let Me=J*J+E*E;if(Me<=2)return new re(J,E);T=Math.sqrt(Me/2)}else{let ae=!1;I>Number.EPSILON?z>Number.EPSILON&&(ae=!0):I<-Number.EPSILON?z<-Number.EPSILON&&(ae=!0):Math.sign(q)===Math.sign(K)&&(ae=!0),ae?(J=-q,E=I,T=Math.sqrt(ie)):(J=I,E=q,T=Math.sqrt(ie/2))}return new re(J/T,E/T)}let H=[];for(let Q=0,he=V.length,L=he-1,J=Q+1;Q<he;Q++,L++,J++)L===he&&(L=0),J===he&&(J=0),H[Q]=N(V[Q],V[L],V[J]);let se=[],ue,me,Z=H.concat();for(let Q=0,he=U;Q<he;Q++){let L=W[Q];ue=[];for(let J=0,E=L.length,T=E-1,I=J+1;J<E;J++,T++,I++)T===E&&(T=0),I===E&&(I=0),ue[J]=N(L[J],L[T],L[I]);se.push(ue),Z=Z.concat(ue)}if(g===0)me=rn.triangulateShape(V,W);else{let Q=[],he=[];for(let L=0;L<g;L++){let J=L/g,E=d*Math.cos(J*Math.PI/2),T=p*Math.sin(J*Math.PI/2)+v;for(let I=0,q=V.length;I<q;I++){let z=Y(V[I],H[I],T);de(z.x,z.y,-E),J===0&&Q.push(z)}for(let I=0,q=U;I<q;I++){let z=W[I];ue=se[I];let K=[];for(let ie=0,O=z.length;ie<O;ie++){let ae=Y(z[ie],ue[ie],T);de(ae.x,ae.y,-E),J===0&&K.push(ae)}J===0&&he.push(K)}}me=rn.triangulateShape(Q,he)}let j=me.length,ee=p+v;for(let Q=0;Q<X;Q++){let he=m?Y(C[Q],Z[Q],ee):C[Q];P?(S.copy(x.normals[0]).multiplyScalar(he.x),M.copy(x.binormals[0]).multiplyScalar(he.y),R.copy(_[0]).add(S).add(M),de(R.x,R.y,R.z)):de(he.x,he.y,0)}for(let Q=1;Q<=h;Q++)for(let he=0;he<X;he++){let L=m?Y(C[he],Z[he],ee):C[he];P?(S.copy(x.normals[Q]).multiplyScalar(L.x),M.copy(x.binormals[Q]).multiplyScalar(L.y),R.copy(_[Q]).add(S).add(M),de(R.x,R.y,R.z)):de(L.x,L.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){let he=Q/g,L=d*Math.cos(he*Math.PI/2),J=p*Math.sin(he*Math.PI/2)+v;for(let E=0,T=V.length;E<T;E++){let I=Y(V[E],H[E],J);de(I.x,I.y,u+L)}for(let E=0,T=W.length;E<T;E++){let I=W[E];ue=se[E];for(let q=0,z=I.length;q<z;q++){let K=Y(I[q],ue[q],J);P?de(K.x,K.y+_[h-1].y,_[h-1].x+L):de(K.x,K.y,u+L)}}}function oe(Q,he){let L=Q.length;for(;--L>=0;){let J=L,E=L-1;E<0&&(E=Q.length-1);for(let T=0,I=h+2*g;T<I;T++){let q=X*T,z=X*(T+1);pe(he+J+q,he+E+q,he+E+z,he+J+z)}}}function de(Q,he,L){l.push(Q),l.push(he),l.push(L)}function ce(Q,he,L){Te(Q),Te(he),Te(L);let J=r.length/3,E=b.generateTopUV(i,r,J-3,J-2,J-1);be(E[0]),be(E[1]),be(E[2])}function pe(Q,he,L,J){Te(Q),Te(he),Te(J),Te(he),Te(L),Te(J);let E=r.length/3,T=b.generateSideWallUV(i,r,E-6,E-3,E-2,E-1);be(T[0]),be(T[1]),be(T[3]),be(T[1]),be(T[2]),be(T[3])}function Te(Q){r.push(l[3*Q+0]),r.push(l[3*Q+1]),r.push(l[3*Q+2])}function be(Q){a.push(Q.x),a.push(Q.y)}(function(){let Q=r.length/3;if(m){let he=0,L=X*he;for(let J=0;J<j;J++){let E=me[J];ce(E[2]+L,E[1]+L,E[0]+L)}he=h+2*g,L=X*he;for(let J=0;J<j;J++){let E=me[J];ce(E[0]+L,E[1]+L,E[2]+L)}}else{for(let he=0;he<j;he++){let L=me[he];ce(L[2],L[1],L[0])}for(let he=0;he<j;he++){let L=me[he];ce(L[0]+X*h,L[1]+X*h,L[2]+X*h)}}i.addGroup(Q,r.length/3-Q,0)})(),(function(){let Q=r.length/3,he=0;oe(V,he),he+=V.length;for(let L=0,J=W.length;L<J;L++){let E=W[L];oe(E,he),he+=E.length}i.addGroup(Q,r.length/3-Q,1)})()}this.setAttribute("position",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return P_(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ql[r.type]().fromJSON(r)),new n(i,e.options)}},C_={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new re(a,s),new re(o,l),new re(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],m=e[3*r],d=e[3*r+1],p=e[3*r+2],v=e[3*a],g=e[3*a+1],f=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new re(s,1-l),new re(c,1-u),new re(m,1-p),new re(v,1-f)]:[new re(o,1-l),new re(h,1-u),new re(d,1-p),new re(g,1-f)]}};function P_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kl=class n extends ar{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jl=class n extends nt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=He(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new w,m=new re,d=new w,p=new w,v=new w,g=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,d.x=1*f,d.y=-g,d.z=0*f,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,d.x=1*f,d.y=-g,d.z=0*f,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let b=0;b<=t;b++){let _=i+b*h*r,x=Math.sin(_),M=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*x,u.y=e[S].y,u.z=e[S].x*M,s.push(u.x,u.y,u.z),m.x=b/t,m.y=S/(e.length-1),o.push(m.x,m.y);let R=l[3*S+0]*x,P=l[3*S+1],D=l[3*S+0]*M;c.push(R,P,D)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let x=_+b*e.length,M=x,S=x+e.length,R=x+e.length+1,P=x+1;a.push(M,S,P),a.push(R,P,S)}this.setIndex(a),this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},$l=class n extends ar{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},La=class n extends nt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,m=t/l,d=[],p=[],v=[],g=[];for(let f=0;f<h;f++){let b=f*m-s;for(let _=0;_<c;_++){let x=_*u-a;p.push(x,-b,0),v.push(0,0,1),g.push(_/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let _=b+c*f,x=b+c*(f+1),M=b+1+c*(f+1),S=b+1+c*f;d.push(_,x,S),d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Zl=class n extends nt{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,m=(t-e)/(r=Math.max(1,r)),d=new w,p=new re;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){let f=a+g/i*s;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=m}for(let v=0;v<r;v++){let g=v*(i+1);for(let f=0;f<i;f++){let b=f+g,_=b,x=b+i+1,M=b+i+2,S=b+1;o.push(_,x,S),o.push(x,M,S)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ql=class n extends nt{constructor(e=new no([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,m=h.extractPoints(t),d=m.shape,p=m.holes;rn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,f=p.length;g<f;g++){let b=p[g];rn.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=rn.triangulateShape(d,p);for(let g=0,f=p.length;g<f;g++){let b=p[g];d=d.concat(b)}for(let g=0,f=d.length;g<f;g++){let b=d[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,f=v.length;g<f;g++){let b=v[g],_=b[0]+u,x=b[1]+u,M=b[2]+u;i.push(_,x,M),l+=3}}this.setIndex(i),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return L_(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}};function L_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Ia=class n extends nt{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new w,m=new w,d=[],p=[],v=[],g=[];for(let f=0;f<=i;f++){let b=[],_=f/i,x=s+_*o,M=e*Math.cos(x),S=Math.sqrt(e*e-M*M),R=0;f===0&&s===0?R=.5/t:f===i&&l===Math.PI&&(R=-.5/t);for(let P=0;P<=t;P++){let D=P/t,C=r+D*a;u.x=-S*Math.cos(C),u.y=M,u.z=S*Math.sin(C),p.push(u.x,u.y,u.z),m.copy(u).normalize(),v.push(m.x,m.y,m.z),g.push(D+R,1-_),b.push(c++)}h.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){let _=h[f][b+1],x=h[f][b],M=h[f+1][b],S=h[f+1][b+1];(f!==0||s>0)&&d.push(_,x,S),(f!==i-1||l<Math.PI)&&d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ec=class n extends ar{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},tc=class n extends nt{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],u=[],m=new w,d=new w,p=new w;for(let v=0;v<=i;v++){let g=s+v/i*o;for(let f=0;f<=r;f++){let b=f/r*a;d.x=(e+t*Math.cos(g))*Math.cos(b),d.y=(e+t*Math.cos(g))*Math.sin(b),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),m.x=e*Math.cos(b),m.y=e*Math.sin(b),p.subVectors(d,m).normalize(),h.push(p.x,p.y,p.z),u.push(f/r),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){let f=(r+1)*v+g-1,b=(r+1)*(v-1)+g-1,_=(r+1)*(v-1)+g,x=(r+1)*v+g;l.push(f,b,x),l.push(b,_,x)}this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ic=class n extends nt{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new w,m=new w,d=new w,p=new w,v=new w,g=new w,f=new w;for(let _=0;_<=i;++_){let x=_/i*a*Math.PI*2;b(x,a,s,e,d),b(x+.01,a,s,e,p),g.subVectors(p,d),f.addVectors(p,d),v.crossVectors(g,f),f.crossVectors(v,g),v.normalize(),f.normalize();for(let M=0;M<=r;++M){let S=M/r*Math.PI*2,R=-t*Math.cos(S),P=t*Math.sin(S);u.x=d.x+(R*f.x+P*v.x),u.y=d.y+(R*f.y+P*v.y),u.z=d.z+(R*f.z+P*v.z),l.push(u.x,u.y,u.z),m.subVectors(u,d).normalize(),c.push(m.x,m.y,m.z),h.push(_/i),h.push(M/r)}}for(let _=1;_<=i;_++)for(let x=1;x<=r;x++){let M=(r+1)*(_-1)+(x-1),S=(r+1)*_+(x-1),R=(r+1)*_+x,P=(r+1)*(_-1)+x;o.push(M,S,P),o.push(S,R,P)}function b(_,x,M,S,R){let P=Math.cos(_),D=Math.sin(_),C=M/x*_,W=Math.cos(C);R.x=S*(2+W)*.5*P,R.y=S*(2+W)*D*.5,R.z=S*Math.sin(C)*.5}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},nc=class n extends nt{constructor(e=new eo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new w,l=new w,c=new re,h=new w,u=[],m=[],d=[],p=[];function v(g){h=e.getPointAt(g/t,h);let f=s.normals[g],b=s.binormals[g];for(let _=0;_<=r;_++){let x=_/r*Math.PI*2,M=Math.sin(x),S=-Math.cos(x);l.x=S*f.x+M*b.x,l.y=S*f.y+M*b.y,l.z=S*f.z+M*b.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let f=0;f<=r;f++)c.x=g/t,c.y=f/r,d.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let f=1;f<=r;f++){let b=(r+1)*(g-1)+(f-1),_=(r+1)*g+(f-1),x=(r+1)*g+f,M=(r+1)*(g-1)+f;p.push(b,_,M),p.push(_,x,M)}})()})(),this.setIndex(p),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(m,3)),this.setAttribute("uv",new Fe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ql[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},rc=class extends nt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],m=u.start;for(let d=m,p=m+u.count;d<p;d+=3)for(let v=0;v<3;v++){let g=o.getX(d+v),f=o.getX(d+(v+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,f),kf(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),kf(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function kf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var xw=Object.freeze({__proto__:null,BoxGeometry:Rr,CapsuleGeometry:zl,CircleGeometry:Bl,ConeGeometry:kl,CylinderGeometry:Cr,DodecahedronGeometry:Gl,EdgesGeometry:Ra,ExtrudeGeometry:Yl,IcosahedronGeometry:Kl,LatheGeometry:Jl,OctahedronGeometry:$l,PlaneGeometry:La,PolyhedronGeometry:ar,RingGeometry:Zl,ShapeGeometry:Ql,SphereGeometry:Ia,TetrahedronGeometry:ec,TorusGeometry:tc,TorusKnotGeometry:ic,TubeGeometry:nc,WireframeGeometry:rc});function Br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Gf(r))r.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Gf(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function oi(n){let e={};for(let t=0;t<n.length;t++){let i=Br(n[t]);for(let r in i)e[r]=i[r]}return e}function Gf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function I_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Xg={clone:Br,merge:oi},D_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D_,this.fragmentShader=N_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=I_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(r.value);break;case"v2":this.uniforms[i].value=new re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new w().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ac=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lr=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pi=class extends Lr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sc=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(n,e){return n&&n.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n):n}function Ls(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function O_(n){let e=n.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(function(i,r){return n[i]-n[r]}),t}function Vf(n,e,t){let i=n.length,r=new n.constructor(i);for(let a=0,s=0;s!==i;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=n[o+l]}return r}function F_(n,e,t,i){let r=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[r++];if(a===void 0)return;let s=a[i];if(s!==void 0)if(Array.isArray(s))do s=a[i],s!==void 0&&(e.push(a.time),t.push(...s)),a=n[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[i],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=n[r++];while(a!==void 0);else do s=a[i],s!==void 0&&(e.push(a.time),t.push(s)),a=n[r++];while(a!==void 0)}var on=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lc=class extends on{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-i;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*i-t;break;case 2402:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),v=p*p,g=v*p,f=-m*g+2*m*v-m*p,b=(1+m)*g+(-1.5-2*m)*v+(-.5+m)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let M=0;M!==o;++M)a[M]=f*s[h+M]+b*s[c+M]+_*s[l+M]+x*s[u+M];return a}},cc=class extends on{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let m=0;m!==o;++m)a[m]=s[c+m]*u+s[l+m]*h;return a}},hc=class extends on{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uc=class extends on{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(r-t),v=1-p;for(let g=0;g!==o;++g)a[g]=s[c+g]*v+s[l+g]*p;return a}let m=2*o,d=e-1;for(let p=0;p!==o;++p){let v=s[c+p],g=s[l+p],f=d*m+2*p,b=u[f],_=u[f+1],x=e*m+2*p,M=h[x],S=h[x+1],R=z_(i,t,b,M,r);a[p]=Yg(R,v,_,S,g)}return a}};function Yg(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function U_(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function z_(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=Yg(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=U_(a,e,t,i,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var gi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ls(e.settings)&&(i.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ls(this.settings)&&(Hf(this.settings.inTangents,e),Hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ls(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&yb(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,m=h+i;for(let d=0;d!==i;++d){let p=t[h+d];if(p!==t[u+d]||p!==t[m+d]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let m=0;m!==i;++m)t[u+m]=t[h+m]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ls(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Hf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}gi.prototype.ValueTypeName="",gi.prototype.TimeBufferType=Float32Array,gi.prototype.ValueBufferType=Float32Array,gi.prototype.DefaultInterpolation=2301;var Pn=class extends gi{constructor(e,t,i){super(e,t,i)}};Pn.prototype.ValueTypeName="bool",Pn.prototype.ValueBufferType=Array,Pn.prototype.DefaultInterpolation=2300,Pn.prototype.InterpolantFactoryMethodLinear=void 0,Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};oo.prototype.ValueTypeName="color";var Un=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};Un.prototype.ValueTypeName="number";var dc=class extends on{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)It.slerpFlat(a,0,s,c-o,s,c,l);return a}},ln=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};ln.prototype.ValueTypeName="quaternion",ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends gi{constructor(e,t,i){super(e,t,i)}};Ln.prototype.ValueTypeName="string",Ln.prototype.ValueBufferType=Array,Ln.prototype.DefaultInterpolation=2300,Ln.prototype.InterpolantFactoryMethodLinear=void 0,Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends gi{constructor(e,t,i,r){super(e,t,i,r)}};zn.prototype.ValueTypeName="vector";var Da=class{constructor(e="",t=-1,i=[],r=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Ji(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let s=0,o=i.length;s!==o;++s)t.push(k_(i[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=i.length;a!==s;++a)t.push(gi.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=O_(l);l=Vf(l,1,h),c=Vf(c,1,h),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new Un(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],m=r[u];m||(r[u]=m=[]),m.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return s}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function B_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Un;case"vector":case"vector2":case"vector3":case"vector4":return zn;case"color":return oo;case"quaternion":return ln;case"bool":case"boolean":return Pn;case"string":return Ln}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function k_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=B_(n.type);if(n.times===void 0){let i=[],r=[];F_(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return t=e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation),Ls(n.settings)&&(t.settings={inTangents:ir(n.settings.inTangents,Float32Array),outTangents:ir(n.settings.outTangents,Float32Array)}),t}var an={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Wf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Wf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Wf(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pc=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kg=new pc,cn=class{constructor(e){this.manager=e!==void 0?e:Kg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cn={},yu=class extends Error{constructor(e,t){super(e),this.response=t}},Na=class extends cn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=an.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Cn[e]!==void 0)return void Cn[e].push({onLoad:t,onProgress:i,onError:r});Cn[e]=[],Cn[e].push({onLoad:t,onProgress:i,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Cn[e],u=c.body.getReader(),m=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=m?parseInt(m):0,p=d!==0,v=0,g=new ReadableStream({start(f){(function b(){u.read().then(({done:_,value:x})=>{if(_)f.close();else{v+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let S=0,R=h.length;S<R;S++){let P=h[S];P.onProgress&&P.onProgress(M)}f.enqueue(x),b()}},_=>{f.error(_)})})()}});return new Response(g)}throw new yu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(u);return c.arrayBuffer().then(d=>m.decode(d))}}}).then(c=>{an.add(`file:${e}`,c);let h=Cn[e];delete Cn[e];for(let u=0,m=h.length;u<m;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Cn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Cn[e];for(let u=0,m=h.length;u<m;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ga=new WeakMap,mc=class extends cn{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=an.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=ga.get(s);u===void 0&&(u=[],ga.set(s,u)),u.push({onLoad:t,onError:r})}return s}let o=_a("img");function l(){h(),t&&t(this);let u=ga.get(this)||[];for(let m=0;m<u.length;m++){let d=u[m];d.onLoad&&d.onLoad(this)}ga.delete(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),an.remove(`image:${e}`);let m=ga.get(this)||[];for(let d=0;d<m.length;d++){let p=m[d];p.onError&&p.onError(u)}ga.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),an.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var lo=class extends cn{constructor(e){super(e)}load(e,t,i,r){let a=new Bt,s=new mc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Oa=class extends xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var mu=new Le,qf=new w,Xf=new w,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(qf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ll=new w,Il=new It,tn=new w,Ua=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ll,Il,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Il,tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ll,Il,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Il,tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tr=new w,Yf=new re,Kf=new re,Lt=class extends Ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Tr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*va*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Tr*Math.atan(Math.tan(.5*va*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,Yf,Kf),t.subVectors(Kf,Yf)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*va*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mu=class extends Fa{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=2*Tr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},co=class extends Oa{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Su=class extends Fa{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0}},ho=class extends Oa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Su}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ir=class extends Ua{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tu=class extends Fa{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uo=class extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fu=new WeakMap,po=class extends cn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=an.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{fu.has(s)===!0?(r&&r(fu.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return an.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),fu.set(l,c),an.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});an.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yw=new Le,Mw=new Le,Sw=new Le;var za=class extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Lt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Lt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Lt(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Lt(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new Lt(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Lt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,m,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fc=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tw=new w,Ew=new It,ww=new w,Aw=new w,Rw=new w;var Cw=new w,Pw=new It,Lw=new w,Iw=new w;var G_=new RegExp("[\\[\\]\\.:\\/]","g"),Vd="[^\\[\\]\\.:\\/]",V_="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",Vd),j_=/(WCOD+)?/.source.replace("WCOD",V_),W_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),X_=new RegExp("^"+H_+j_+W_+q_+"$"),Y_=["material","materials","bones","map"],Eu=class{constructor(e,t,i){let r=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(e){let t=X_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Y_.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Pe("PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void Ue("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Eu,ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray],ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dw=new Float32Array(1);var Jf=new Le,sr=class{constructor(e,t,i=0,r=1/0){this.ray=new sn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(e,t=!0,i=[]){return wu(e,this,i,t),i.sort($f),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)wu(e[r],this,i,t);return i.sort($f),i}};function $f(n,e){return n.distance-e.distance}function wu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)wu(a[s],e,t,!0)}}var Ba=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yd=class Yd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};Yd.prototype.isMatrix2=!0;var Au=Yd,Nw=new re;var Ow=new w,Fw=new w,Uw=new w,zw=new w,Bw=new w,kw=new w,Gw=new w;var Vw=new w;var Hw=new w,jw=new Le,Ww=new Le;var qw=new w,Xw=new Ce,Yw=new Ce;var Kw=new w,Jw=new w,$w=new w;var Zw=new w,Qw=new Ua;var eA=new Dt;var tA=new w;var mo=class extends qi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Hd(n,e,t,i){let r=K_(i);switch(t){case 1021:return n*e;case 1028:case 1029:return n*e/r.components*r.byteLength;case 1030:case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K_(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function g0(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Q_(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(s,h),n.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=n.HALF_FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(n.bindBuffer(o,a),c.length===0)n.bufferSubData(o,0,l);else{c.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<c.length;u++){let m=c[h],d=c[u];d.start<=m.start+m.count+1?m.count=Math.max(m.count,d.start+d.count-m.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,m=c.length;u<m;u++){let d=c[u];n.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ENVMAP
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,$x=`uniform sampler2D dfgLUT;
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
}`,Zx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ty=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cy=`#if defined( USE_POINTS_UV )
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
#endif`,hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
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
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,by=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,My=`#ifdef USE_NORMALMAP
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
#endif`,Sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zy=`float getShadowMask() {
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
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform float backgroundBlurriness;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,o1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,S1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,w1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:ix,alphamap_pars_fragment:nx,alphatest_fragment:rx,alphatest_pars_fragment:ax,aomap_fragment:sx,aomap_pars_fragment:ox,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:hx,beginnormal_vertex:ux,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:fx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:bx,color_fragment:_x,color_pars_fragment:xx,color_pars_vertex:yx,color_vertex:Mx,common:Sx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ex,displacementmap_vertex:wx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:Px,envmap_fragment:Lx,envmap_common_pars_fragment:Ix,envmap_pars_fragment:Dx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Wx,envmap_vertex:Ox,fog_vertex:Fx,fog_pars_vertex:Ux,fog_fragment:zx,fog_pars_fragment:Bx,gradientmap_pars_fragment:kx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Hx,lights_pars_begin:jx,lights_toon_fragment:qx,lights_toon_pars_fragment:Xx,lights_phong_fragment:Yx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Jx,lights_physical_pars_fragment:$x,lights_fragment_begin:Zx,lights_fragment_maps:Qx,lights_fragment_end:ey,lightprobes_pars_fragment:ty,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:ry,logdepthbuf_vertex:ay,map_fragment:sy,map_pars_fragment:oy,map_particle_fragment:ly,map_particle_pars_fragment:cy,metalnessmap_fragment:hy,metalnessmap_pars_fragment:uy,morphinstance_vertex:dy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:fy,morphtarget_vertex:gy,normal_fragment_begin:vy,normal_fragment_maps:by,normal_pars_fragment:_y,normal_pars_vertex:xy,normal_vertex:yy,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:Sy,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ey,iridescence_pars_fragment:wy,opaque_fragment:Ay,packing:Ry,premultiplied_alpha_fragment:Cy,project_vertex:Py,dithering_fragment:Ly,dithering_pars_fragment:Iy,roughnessmap_fragment:Dy,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:Fy,shadowmap_vertex:Uy,shadowmask_pars_fragment:zy,skinbase_vertex:By,skinning_pars_vertex:ky,skinning_vertex:Gy,skinnormal_vertex:Vy,specularmap_fragment:Hy,specularmap_pars_fragment:jy,tonemapping_fragment:Wy,tonemapping_pars_fragment:qy,transmission_fragment:Xy,transmission_pars_fragment:Yy,uv_pars_fragment:Ky,uv_pars_vertex:Jy,uv_vertex:$y,worldpos_vertex:Zy,background_vert:Qy,background_frag:e1,backgroundCube_vert:t1,backgroundCube_frag:i1,cube_vert:n1,cube_frag:r1,depth_vert:a1,depth_frag:s1,distance_vert:o1,distance_frag:l1,equirect_vert:c1,equirect_frag:h1,linedashed_vert:u1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:f1,meshlambert_frag:g1,meshmatcap_vert:v1,meshmatcap_frag:b1,meshnormal_vert:_1,meshnormal_frag:x1,meshphong_vert:y1,meshphong_frag:M1,meshphysical_vert:S1,meshphysical_frag:T1,meshtoon_vert:E1,meshtoon_frag:w1,points_vert:A1,points_frag:R1,shadow_vert:C1,shadow_frag:P1,sprite_vert:L1,sprite_frag:I1},ve={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},mn={basic:{uniforms:oi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:oi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:oi([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:oi([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:oi([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:oi([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:oi([ve.points,ve.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:oi([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:oi([ve.common,ve.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:oi([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:oi([ve.sprite,ve.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:oi([ve.common,ve.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:oi([ve.lights,ve.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};mn.physical={uniforms:oi([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Pc={r:0,b:0,g:0},D1=new Le,v0=new ze;function N1(n,e,t,i,r,a){let s=new Ce(0),o,l,c=r===!0?0:1,h=null,u=0,m=null;function d(v){let g=v.isScene===!0?v.background:null;if(g&&g.isTexture){let f=v.backgroundBlurriness>0;g=e.get(g,f)}return g}function p(v,g){v.getRGB(Pc,Gd(n)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(v,g=1){s.set(v),c=g,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(s,c)},render:function(v){let g=!1,f=d(v);f===null?p(s,c):f&&f.isColor&&(p(f,1),g=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(v,g){let f=d(g);f&&f.isCubeTexture?(l===void 0&&(l=new Nt(new Rr(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Br(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(g.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(v0),l.material.toneMapped=Xe.getTransfer(f.colorSpace)!==gt,h===f&&u===f.version&&m===n.toneMapping||(l.material.needsUpdate=!0,h=f,u=f.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Nt(new La(2,2),new Zt({name:"BackgroundMaterial",uniforms:Br(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=Xe.getTransfer(f.colorSpace)!==gt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),h===f&&u===f.version&&m===n.toneMapping||(o.material.needsUpdate=!0,h=f,u=f.version,m=n.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function O1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),a=r,s=!1;function o(f){return n.bindVertexArray(f)}function l(f){return n.deleteVertexArray(f)}function c(f){let b=[],_=[],x=[];for(let M=0;M<t;M++)b[M]=0,_[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:_,attributeDivisors:x,object:f,attributes:{},index:null}}function h(){let f=a.newAttributes;for(let b=0,_=f.length;b<_;b++)f[b]=0}function u(f){m(f,0)}function m(f,b){let _=a.newAttributes,x=a.enabledAttributes,M=a.attributeDivisors;_[f]=1,x[f]===0&&(n.enableVertexAttribArray(f),x[f]=1),M[f]!==b&&(n.vertexAttribDivisor(f,b),M[f]=b)}function d(){let f=a.newAttributes,b=a.enabledAttributes;for(let _=0,x=b.length;_<x;_++)b[_]!==f[_]&&(n.disableVertexAttribArray(_),b[_]=0)}function p(f,b,_,x,M,S,R){R===!0?n.vertexAttribIPointer(f,b,_,M,S):n.vertexAttribPointer(f,b,_,x,M,S)}function v(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(f,b,_,x,M){let S=!1,R=(function(P,D,C,W){let F=W.wireframe===!0,U=i[D.id];U===void 0&&(U={},i[D.id]=U);let V=P.isInstancedMesh===!0?P.id:0,Y=U[V];Y===void 0&&(Y={},U[V]=Y);let X=Y[C.id];X===void 0&&(X={},Y[C.id]=X);let N=X[F];return N===void 0&&(N=c(n.createVertexArray()),X[F]=N),N})(f,x,_,b);a!==R&&(a=R,o(a.object)),S=(function(P,D,C,W){let F=a.attributes,U=D.attributes,V=0,Y=C.getAttributes();for(let X in Y)if(Y[X].location>=0){let N=F[X],H=U[X];if(H===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),N===void 0||N.attribute!==H||H&&N.data!==H.data)return!0;V++}return a.attributesNum!==V||a.index!==W})(f,x,_,M),S&&(function(P,D,C,W){let F={},U=D.attributes,V=0,Y=C.getAttributes();for(let X in Y)if(Y[X].location>=0){let N=U[X];N===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(N=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(N=P.instanceColor));let H={};H.attribute=N,N&&N.data&&(H.data=N.data),F[X]=H,V++}a.attributes=F,a.attributesNum=V,a.index=W})(f,x,_,M),M!==null&&e.update(M,n.ELEMENT_ARRAY_BUFFER),(S||s)&&(s=!1,(function(P,D,C,W){h();let F=W.attributes,U=C.getAttributes(),V=D.defaultAttributeValues;for(let Y in U){let X=U[Y];if(X.location>=0){let N=F[Y];if(N===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(N=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(N=P.instanceColor)),N!==void 0){let H=N.normalized,se=N.itemSize,ue=e.get(N);if(ue===void 0)continue;let me=ue.buffer,Z=ue.type,j=ue.bytesPerElement,ee=Z===n.INT||Z===n.UNSIGNED_INT||N.gpuType===Wu;if(N.isInterleavedBufferAttribute){let oe=N.data,de=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,ce=N.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)m(X.location+pe,oe.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let pe=0;pe<X.locationSize;pe++)u(X.location+pe);n.bindBuffer(n.ARRAY_BUFFER,me);for(let pe=0;pe<X.locationSize;pe++)p(X.location+pe,se/X.locationSize,Z,H,de*j,(ce+se/X.locationSize*pe)*j,ee)}else{if(N.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)m(X.location+oe,N.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let oe=0;oe<X.locationSize;oe++)u(X.location+oe);n.bindBuffer(n.ARRAY_BUFFER,me);for(let oe=0;oe<X.locationSize;oe++)p(X.location+oe,se/X.locationSize,Z,H,se*j,se/X.locationSize*oe*j,ee)}}else if(V!==void 0){let H=V[Y];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(X.location,H);break;case 3:n.vertexAttrib3fv(X.location,H);break;case 4:n.vertexAttrib4fv(X.location,H);break;default:n.vertexAttrib1fv(X.location,H)}}}}d()})(f,b,_,x),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let f in i){let b=i[f];for(let _ in b){let x=b[_];for(let M in x){let S=x[M];for(let R in S)l(S[R].object),delete S[R];delete x[M]}}delete i[f]}},releaseStatesOfGeometry:function(f){if(i[f.id]===void 0)return;let b=i[f.id];for(let _ in b){let x=b[_];for(let M in x){let S=x[M];for(let R in S)l(S[R].object),delete S[R];delete x[M]}}delete i[f.id]},releaseStatesOfObject:function(f){for(let b in i){let _=i[b],x=f.isInstancedMesh===!0?f.id:0,M=_[x];if(M!==void 0){for(let S in M){let R=M[S];for(let P in R)l(R[P].object),delete R[P];delete M[S]}delete _[x],Object.keys(_).length===0&&delete i[b]}}},releaseStatesOfProgram:function(f){for(let b in i){let _=i[b];for(let x in _){let M=_[x];if(M[f.id]===void 0)continue;let S=M[f.id];for(let R in S)l(S[R].object),delete S[R];delete M[f.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function F1(n,e,t){let i;this.setMode=function(r){i=r},this.render=function(r,a){n.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=function(r,a,s){s!==0&&(n.drawArraysInstanced(i,r,a,s),t.update(a,i,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,i,1)}}function U1(n,e,t,i){let r;function a(h){if(h==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Pe("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(h){return h===Gn||i.convert(h)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Ki&&h!==kn&&!u&&i.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:n.getParameter(n.MAX_SAMPLES),samples:n.getParameter(n.SAMPLES)}}function z1(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Si,o=new ze,l={value:null,needsUpdate:!1};function c(h,u,m,d){let p=h!==null?h.length:0,v=null;if(p!==0){if(v=l.value,d!==!0||v===null){let g=m+4*p,f=u.matrixWorldInverse;o.getNormalMatrix(f),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,_=m;b!==p;++b,_+=4)s.copy(h[b]).applyMatrix4(f,o),s.normal.toArray(v,_),v[_+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let m=h.length!==0||u||i!==0||r;return r=u,i=h.length,m},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,m){let d=h.clippingPlanes,p=h.clipIntersection,v=h.clipShadows,g=n.get(h);if(!r||d===null||d.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let f=a?0:i,b=4*f,_=g.clippingState||null;l.value=_,_=c(d,u,b,m);for(let x=0;x!==b;++x)_[x]=t[x];g.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=f}}}v0.set(-1,0,0,0,1,0,0,0,1);var Mo=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rr(5,5,5),a=new Zt({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Dr});a.uniforms.tEquirect.value=t;let s=new Nt(r,a),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=si),new za(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}};var B1=new w,k1=new Ce,Ic=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new za(1,10,null),this._boxMesh=new Nt(new Rr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=B1}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,m=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(k1));let g=new za(i,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=m,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Ud(e))}_fromTexture(e,t){e.mapping===vo||e.mapping===Va?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Jg(e,!1,!1),i=Math.log2(e)-3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vo||e.mapping===Va?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$g()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=G1(),this._integrationMaterial=V1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=H1());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}};function Jg(n,e,t){return new Mo(n,{minFilter:Yi,generateMipmaps:e,type:un,colorSpace:vi,depthBuffer:t})}function So(n,e,t){return new Zt({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Xt,blending:Dr,depthTest:!1,depthWrite:!1})}function G1(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function V1(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function H1(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function $g(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zg(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j1(n){let e=new WeakMap,t=new WeakMap,i=null;function r(o,l){return l===bc?o.mapping=vo:l===_c&&(o.mapping=Va),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===bc||h===_c,m=h===vo||h===Va;if(u||m){let d=t.get(c),p=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return i===null&&(i=new Ic(n)),d=u?i.fromEquirectangular(c,d):i.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{let v=c.image;return u&&v&&v.height>0||m&&v&&(function(g){let f=0,b=6;for(let _=0;_<b;_++)g[_]!==void 0&&f++;return f===b})(v)?(i===null&&(i=new Ic(n)),d=u?i.fromEquirectangular(c):i.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",s),d.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===bc||h===_c){if(e.has(c))return r(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let m=new Mo(u.height);return m.fromEquirectangularTexture(n,c),e.set(c,m),c.addEventListener("dispose",a),r(m.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}}}function W1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Sr("WebGLRenderer: "+i+" extension not supported."),r}}}function q1(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(h=>delete r[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete r[h.id],s.unregister(h);let u=a.get(h);u&&(e.remove(u),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,m=h.attributes.position,d=0;if(m===void 0)return;let p=u!==null?u.array.length:m.array.length/3-1,v=new(m.count>=65535?Bs:zs)(6*Math.ceil(p/3),1),g=v.array;if(u!==null){let b=u.array;d=u.version;for(let _=0,x=0;_<p;_+=3){let M=b[_+0],S=b[_+1],R=b[_+2];g[x++]=M,g[x++]=S,g[x++]=S,g[x++]=R,g[x++]=R,g[x++]=M}}else{d=m.version;for(let b=0,_=0;b<p;b+=3){let x=b+0,M=b+1,S=b+2;g[_++]=x,g[_++]=M,g[_++]=M,g[_++]=S,g[_++]=S,g[_++]=x}}v.version=d;let f=a.get(h);f&&e.remove(f),a.set(h,v)}return{get:function(h,u){return r[u.id]!==void 0||(u.addEventListener("dispose",o),r[u.id]=new WeakRef(u),s.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=a.get(h);if(u){let m=h.index;m!==null&&u.version<m.version&&c(h)}else c(h);return a.get(h)},dispose:function(){for(let h in r){let u=r[h].deref();u!==void 0&&l(u)}}}}function X1(n,e,t){let i,r,a;this.setMode=function(s){i=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){n.drawElements(i,o,r,s*a),t.update(o,i,1)},this.renderInstances=function(s,o,l){l!==0&&(n.drawElementsInstanced(i,o,r,s*a,l),t.update(o,i,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,r,s,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,i,1)}}function Y1(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:Ue("WebGLInfo: Unknown draw mode:",i)}}}}function K1(n,e,t){let i=new WeakMap,r=new ht;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(s);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let m=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],f=s.morphAttributes.color||[],b=0;m===!0&&(b=1),d===!0&&(b=2),p===!0&&(b=3);let _=s.attributes.position.count*b,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*x*4*h),S=new Fs(M,_,x,h);S.type=kn,S.needsUpdate=!0;let R=4*b;for(let P=0;P<h;P++){let D=v[P],C=g[P],W=f[P],F=_*x*4*P;for(let U=0;U<D.count;U++){let V=U*R;m===!0&&(r.fromBufferAttribute(D,U),M[F+V+0]=r.x,M[F+V+1]=r.y,M[F+V+2]=r.z,M[F+V+3]=0),d===!0&&(r.fromBufferAttribute(C,U),M[F+V+4]=r.x,M[F+V+5]=r.y,M[F+V+6]=r.z,M[F+V+7]=0),p===!0&&(r.fromBufferAttribute(W,U),M[F+V+8]=r.x,M[F+V+9]=r.y,M[F+V+10]=r.z,M[F+V+11]=W.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new re(_,x)},i.set(s,u),s.addEventListener("dispose",function P(){S.dispose(),i.delete(s),s.removeEventListener("dispose",P)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];let d=s.morphTargetsRelative?1:1-m;o.getUniforms().setValue(n,"morphTargetBaseInfluence",d),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function J1(n,e,t,i,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=e.get(o,c);if(a.get(h)!==l&&(e.update(h),a.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;a.get(u)!==l&&(u.update(),a.set(u,l))}return h},dispose:function(){a=new WeakMap}}}var $1={[zu]:"LINEAR_TONE_MAPPING",[Bu]:"REINHARD_TONE_MAPPING",[ku]:"CINEON_TONE_MAPPING",[Gu]:"ACES_FILMIC_TONE_MAPPING",[Hu]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function Z1(n,e,t,i,r,a){let s=new Ti(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nt;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Nt(h,u),d=new Ir(-1,1,1,-1,0,1),p,v=null,g=null,f=!1,b=null,_=[],x=!1;this.setSize=function(M,S){s.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let R=0;R<_.length;R++){let P=_[R];P.setSize&&P.setSize(M,S)}},this.setEffects=function(M){_=M,x=_.length>0&&_[0].isRenderPass===!0;let S=s.width,R=s.height;_.length>0&&o===null&&(o=new Ti(S,R,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(S,R,{type:un,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&_.some(D=>D.needsDepthTexture===!0);P!==(s.depthTexture!==null)&&(P===!0&&c===null&&(c=new Fn(S,R),a===!0&&(c.format=ur,c.type=Fr)),s.dispose(),s.depthTexture=P?c:null,s.resolveDepthBuffer=P,s.storeMultisampledDepthBuffer=P);for(let D=0;D<_.length;D++){let C=_[D];C.setSize&&C.setSize(S,R),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,S){if(f||M.toneMapping===hn&&_.length===0)return!1;if(b=S,S!==null){let R=S.width,P=S.height;s.width===R&&s.height===P||this.setSize(R,P)}return x===!1&&M.setRenderTarget(s),p=M.toneMapping,M.toneMapping=hn,!0},this.hasRenderPass=function(){return x},this.end=function(M,S){M.toneMapping=p,f=!0;let R=s,P=o;for(let D=0;D<_.length;D++){let C=_[D];C.enabled!==!1&&(C.render(M,P,R,S),C.needsSwap!==!1&&(R=P,P=P===o?l:o))}if(v!==M.outputColorSpace||g!==M.toneMapping){v=M.outputColorSpace,g=M.toneMapping,u.defines={},Xe.getTransfer(v)===gt&&(u.defines.SRGB_TRANSFER="");let D=$1[g];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(b),M.render(m,d),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var b0=new Bt,_0=new Fn(1,1),x0=new Ks(1),y0=new Fs,M0=new Ol,S0=new Xs,Qg=[],e0=[],t0=new Float32Array(16),i0=new Float32Array(9),n0=new Float32Array(4);function Ka(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Qg[r];if(a===void 0&&(a=new Float32Array(r),Qg[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nc(n,e){let t=e0[e];t===void 0&&(t=new Int32Array(e),e0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Q1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function tM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function iM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function nM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;n0.set(i),n.uniformMatrix2fv(this.addr,!1,n0),Gt(t,i)}}function rM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;i0.set(i),n.uniformMatrix3fv(this.addr,!1,i0),Gt(t,i)}}function aM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,i))return;t0.set(i),n.uniformMatrix4fv(this.addr,!1,t0),Gt(t,i)}}function sM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function oM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function lM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function cM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function hM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function uM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function dM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function pM(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Oc(n){return n.version===0&&(n.compareFunction=Dd,n.needsUpdate=!0),n}function mM(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),a=this.type===n.SAMPLER_2D_SHADOW?Oc(_0):b0,t.setTexture2D(e||a,r)}function fM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||M0,r)}function gM(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),a;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),a=this.type===n.SAMPLER_CUBE_SHADOW?Oc(x0):S0,t.setTextureCube(e||a,r)}function vM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||y0,r)}function bM(n){switch(n){case 5126:return Q1;case 35664:return eM;case 35665:return tM;case 35666:return iM;case 35674:return nM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return sM;case 35667:case 35671:return oM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return vM}}function _M(n,e){n.uniform1fv(this.addr,e)}function xM(n,e){let t=Ka(e,this.size,2);n.uniform2fv(this.addr,t)}function yM(n,e){let t=Ka(e,this.size,3);n.uniform3fv(this.addr,t)}function MM(n,e){let t=Ka(e,this.size,4);n.uniform4fv(this.addr,t)}function SM(n,e){let t=Ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function TM(n,e){let t=Ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function EM(n,e){let t=Ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wM(n,e){n.uniform1iv(this.addr,e)}function AM(n,e){n.uniform2iv(this.addr,e)}function RM(n,e){n.uniform3iv(this.addr,e)}function CM(n,e){n.uniform4iv(this.addr,e)}function PM(n,e){n.uniform1uiv(this.addr,e)}function LM(n,e){n.uniform2uiv(this.addr,e)}function IM(n,e){n.uniform3uiv(this.addr,e)}function DM(n,e){n.uniform4uiv(this.addr,e)}function NM(n,e,t){let i=this.cache,r=e.length,a=Nc(t,r),s;kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a)),s=this.type===n.SAMPLER_2D_SHADOW?Oc(_0):b0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function OM(n,e,t){let i=this.cache,r=e.length,a=Nc(t,r);kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||M0,a[s])}function FM(n,e,t){let i=this.cache,r=e.length,a=Nc(t,r),s;kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a)),s=this.type===n.SAMPLER_CUBE_SHADOW?Oc(x0):S0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function UM(n,e,t){let i=this.cache,r=e.length,a=Nc(t,r);kt(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||y0,a[s])}function zM(n){switch(n){case 5126:return _M;case 35664:return xM;case 35665:return yM;case 35666:return MM;case 35674:return SM;case 35675:return TM;case 35676:return EM;case 5124:case 35670:return wM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return LM;case 36295:return IM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return UM}}var $d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bM(t.type)}},Zd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zM(t.type)}},Qd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Kd=/(\w+)(\])?(\[|\.)?/g;function r0(n,e){n.seq.push(e),n.map[e.id]=e}function BM(n,e,t){let i=n.name,r=i.length;for(Kd.lastIndex=0;;){let a=Kd.exec(i),s=Kd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){r0(t,c===void 0?new $d(o,n,e):new Zd(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Qd(o),r0(t,h)),t=h}}}var Ya=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s);BM(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function a0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var kM=0;function GM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var s0=new ze;function VM(n){Xe._getMatrix(s0,Xe.workingColorSpace,n);let e=`mat3( ${s0.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(n)){case Pd:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function o0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+GM(n.getShaderSource(e),s)}return r}function HM(n,e){let t=VM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jM={[zu]:"Linear",[Bu]:"Reinhard",[ku]:"Cineon",[Gu]:"ACESFilmic",[Hu]:"AgX",[ju]:"Neutral",[Vu]:"Custom"};function WM(n,e){let t=jM[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new w;function qM(){return Xe.getLuminanceCoefficients(Lc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Lc.x.toFixed(4)}, ${Lc.y.toFixed(4)}, ${Lc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function YM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function KM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function yo(n){return n!==""}function l0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function c0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ep(n){return n.replace(JM,$M)}function $M(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ep(t)}var ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(n){return n.replace(ZM,QM)}function QM(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function u0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var eS={[fo]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function tS(n){return eS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iS={[Va]:"ENVMAP_MODE_REFRACTION"};function nS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rS={[yg]:"ENVMAP_BLENDING_MULTIPLY",[Mg]:"ENVMAP_BLENDING_MIX",[Sg]:"ENVMAP_BLENDING_ADD"};function aS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rS[n.combine]||"ENVMAP_BLENDING_NONE"}function sS(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=tS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nS(t),u=aS(t),m=XM(t),d=YM(a),p=r.createProgram(),v,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(v=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hn?"#define TONE_MAPPING":"",t.toneMapping!==hn?qe.tonemapping_pars_fragment:"",t.toneMapping!==hn?WM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),s=ep(s),s=l0(s,t),s=c0(s,t),o=ep(o),o=l0(o,t),o=c0(o,t),s=h0(s),o=h0(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=f+v+s,_=f+g+o,x=a0(r,r.VERTEX_SHADER,b),M=a0(r,r.FRAGMENT_SHADER,_);function S(C){if(n.debug.checkShaderErrors){let W=r.getProgramInfoLog(p)||"",F=r.getShaderInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",V=W.trim(),Y=F.trim(),X=U.trim(),N=!0,H=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,x,M);else{let se=o0(r,x,"vertex"),ue=o0(r,M,"fragment");Ue("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+se+`
`+ue)}else V!==""?Pe("WebGLProgram: Program Info Log:",V):Y!==""&&X!==""||(H=!1);H&&(C.diagnostics={runnable:N,programLog:V,vertexShader:{log:Y,prefix:v},fragmentShader:{log:X,prefix:g}})}r.deleteShader(x),r.deleteShader(M),R=new Ya(r,p),P=KM(r,p)}let R,P;r.attachShader(p,x),r.attachShader(p,M),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return R===void 0&&S(this),R},this.getAttributes=function(){return P===void 0&&S(this),P};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(p,37297)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=M,this}var oS=0,tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ip(e),t.set(e,i)),i}},ip=class{constructor(e){this.id=oS++,this.code=e,this.usedTimes=0}};function lS(n){return n===Ur||n===wc||n===Ac}function cS(n,e,t,i,r,a){let s=new Ma,o=new tp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,g,f,b,_){let x=f.fog,M=b.geometry,S=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?f.environment:null,R=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,P=e.get(p.envMap||S,R),D=m[p.type],C=i.precision;p.precision!==null&&(C=i.getMaxPrecision(p.precision),C!==p.precision&&Pe("WebGLProgram.getParameters:",p.precision,"not supported, using",C,"instead."));let W=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,F=W!==void 0?W.length:0,U,V,Y,X,N=0;if(M.morphAttributes.position!==void 0&&(N=1),M.morphAttributes.normal!==void 0&&(N=2),M.morphAttributes.color!==void 0&&(N=3),D){let Pt=mn[D];U=Pt.vertexShader,V=Pt.fragmentShader}else{U=p.vertexShader,V=p.fragmentShader;let Pt=o.getVertexShaderStage(p),ti=o.getFragmentShaderStage(p);o.update(p,Pt,ti),Y=Pt.id,X=ti.id}let H=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ue=b.isInstancedMesh===!0,me=b.isBatchedMesh===!0,Z=!!p.map,j=!!p.matcap,ee=!!P,oe=ee&&P.isPMREMTexture===!0,de=!!p.aoMap,ce=!!p.lightMap,pe=!!p.bumpMap&&p.wireframe===!1,Te=!!p.normalMap,be=!!p.displacementMap,Q=!!p.emissiveMap,he=!!p.metalnessMap,L=!!p.roughnessMap,J=p.anisotropy>0,E=p.clearcoat>0,T=p.diffuseRoughness>0,I=p.dispersion>0,q=p.retroreflectivity>0,z=p.iridescence>0,K=p.sheen>0,ie=p.transmission>0,O=J&&!!p.anisotropyMap,ae=E&&!!p.clearcoatMap,ge=E&&!!p.clearcoatNormalMap,xe=E&&!!p.clearcoatRoughnessMap,le=T&&!!p.diffuseRoughnessMap,Ve=z&&!!p.iridescenceMap,Me=z&&!!p.iridescenceThicknessMap,Ee=K&&!!p.sheenColorMap,dt=K&&!!p.sheenRoughnessMap,tt=!!p.specularMap,_e=!!p.specularColorMap,Ne=!!p.specularIntensityMap,We=ie&&!!p.transmissionMap,Ct=ie&&!!p.thicknessMap,mt=!!p.gradientMap,yt=!!p.alphaMap,Mt=p.alphaTest>0,Ae=!!p.alphaHash,$e=!!p.extensions,Je=hn;p.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Je=n.toneMapping));let ei=oe?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,jt={shaderID:D,shaderType:p.type,shaderName:p.name,vertexShader:U,fragmentShader:V,defines:p.defines,customVertexShaderID:Y,customFragmentShaderID:X,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:C,batching:me,batchingColor:me&&b._colorsTexture!==null,instancing:ue,instancingColor:ue&&b.instanceColor!==null,instancingMorph:ue&&b.morphTexture!==null,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Z,matcap:j,envMap:ee,envMapMode:ee&&P.mapping,envMapPMREM:oe,envMapMaxLod:oe?ei.length-1:null,envMapSize:oe?ei[0].width:null,aoMap:de,lightMap:ce,bumpMap:pe,normalMap:Te,displacementMap:be,emissiveMap:Q,normalMapObjectSpace:Te&&p.normalMapType===Lg,normalMapTangentSpace:Te&&p.normalMapType===Cd,packedNormalMap:Te&&p.normalMapType===Cd&&lS(p.normalMap.format),metalnessMap:he,roughnessMap:L,anisotropy:J,anisotropyMap:O,clearcoat:E,clearcoatMap:ae,clearcoatNormalMap:ge,clearcoatRoughnessMap:xe,diffuseRoughness:T,diffuseRoughnessMap:le,dispersion:I,retroreflection:q,iridescence:z,iridescenceMap:Ve,iridescenceThicknessMap:Me,sheen:K,sheenColorMap:Ee,sheenRoughnessMap:dt,specularMap:tt,specularColorMap:_e,specularIntensityMap:Ne,transmission:ie,transmissionMap:We,thicknessMap:Ct,gradientMap:mt,opaque:p.transparent===!1&&p.blending===go&&p.alphaToCoverage===!1,alphaMap:yt,alphaTest:Mt,alphaHash:Ae,combine:p.combine,mapUv:Z&&d(p.map.channel),aoMapUv:de&&d(p.aoMap.channel),lightMapUv:ce&&d(p.lightMap.channel),bumpMapUv:pe&&d(p.bumpMap.channel),normalMapUv:Te&&d(p.normalMap.channel),displacementMapUv:be&&d(p.displacementMap.channel),emissiveMapUv:Q&&d(p.emissiveMap.channel),metalnessMapUv:he&&d(p.metalnessMap.channel),roughnessMapUv:L&&d(p.roughnessMap.channel),anisotropyMapUv:O&&d(p.anisotropyMap.channel),clearcoatMapUv:ae&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:ge&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Ve&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:dt&&d(p.sheenRoughnessMap.channel),specularMapUv:tt&&d(p.specularMap.channel),specularColorMapUv:_e&&d(p.specularColorMap.channel),specularIntensityMapUv:Ne&&d(p.specularIntensityMap.channel),transmissionMapUv:We&&d(p.transmissionMap.channel),thicknessMapUv:Ct&&d(p.thicknessMap.channel),alphaMapUv:yt&&d(p.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Te||J),vertexNormals:!!M.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!M.attributes.uv&&(Z||yt),fog:!!x,useFog:p.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||M.attributes.normal===void 0&&Te===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:N,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:_.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:Z&&p.map.isVideoTexture===!0&&Xe.getTransfer(p.map.colorSpace)===gt,decodeVideoTextureEmissive:Q&&p.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(p.emissiveMap.colorSpace)===gt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ai,flipSided:p.side===Xt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$e&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&p.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)v.push(g),v.push(p.defines[g]);return p.isRawShaderMaterial===!1&&((function(g,f){g.push(f.precision),g.push(f.outputColorSpace),g.push(f.envMapMode),g.push(f.envMapPMREM),g.push(f.envMapMaxLod),g.push(f.envMapSize),g.push(f.mapUv),g.push(f.alphaMapUv),g.push(f.lightMapUv),g.push(f.aoMapUv),g.push(f.bumpMapUv),g.push(f.normalMapUv),g.push(f.displacementMapUv),g.push(f.emissiveMapUv),g.push(f.metalnessMapUv),g.push(f.roughnessMapUv),g.push(f.anisotropyMapUv),g.push(f.clearcoatMapUv),g.push(f.clearcoatNormalMapUv),g.push(f.clearcoatRoughnessMapUv),g.push(f.diffuseRoughnessMapUv),g.push(f.iridescenceMapUv),g.push(f.iridescenceThicknessMapUv),g.push(f.sheenColorMapUv),g.push(f.sheenRoughnessMapUv),g.push(f.specularMapUv),g.push(f.specularColorMapUv),g.push(f.specularIntensityMapUv),g.push(f.transmissionMapUv),g.push(f.thicknessMapUv),g.push(f.combine),g.push(f.fogExp2),g.push(f.sizeAttenuation),g.push(f.morphTargetsCount),g.push(f.numSunLights),g.push(f.numDirLights),g.push(f.numPointLights),g.push(f.numSpotLights),g.push(f.numSpotLightMaps),g.push(f.numHemiLights),g.push(f.numRectAreaLights),g.push(f.numSunLightShadows),g.push(f.numDirLightShadows),g.push(f.numPointLightShadows),g.push(f.numSpotLightShadows),g.push(f.numSpotLightShadowsWithMaps),g.push(f.numLightProbes),g.push(f.numLightProbeGrids),g.push(f.shadowMapType),g.push(f.toneMapping),g.push(f.numClippingPlanes),g.push(f.numClipIntersection),g.push(f.depthPacking)})(v,p),(function(g,f){s.disableAll(),f.instancing&&s.enable(0),f.instancingColor&&s.enable(1),f.instancingMorph&&s.enable(2),f.matcap&&s.enable(3),f.envMap&&s.enable(4),f.normalMapObjectSpace&&s.enable(5),f.normalMapTangentSpace&&s.enable(6),f.clearcoat&&s.enable(7),f.iridescence&&s.enable(8),f.alphaTest&&s.enable(9),f.vertexColors&&s.enable(10),f.vertexAlphas&&s.enable(11),f.vertexUv1s&&s.enable(12),f.vertexUv2s&&s.enable(13),f.vertexUv3s&&s.enable(14),f.vertexTangents&&s.enable(15),f.anisotropy&&s.enable(16),f.alphaHash&&s.enable(17),f.batching&&s.enable(18),f.dispersion&&s.enable(19),f.retroreflection&&s.enable(24),f.diffuseRoughness&&s.enable(25),f.batchingColor&&s.enable(20),f.gradientMap&&s.enable(21),f.packedNormalMap&&s.enable(22),f.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),f.fog&&s.enable(0),f.useFog&&s.enable(1),f.flatShading&&s.enable(2),f.logarithmicDepthBuffer&&s.enable(3),f.reversedDepthBuffer&&s.enable(4),f.skinning&&s.enable(5),f.morphTargets&&s.enable(6),f.morphNormals&&s.enable(7),f.morphColors&&s.enable(8),f.premultipliedAlpha&&s.enable(9),f.shadowMapEnabled&&s.enable(10),f.doubleSided&&s.enable(11),f.flipSided&&s.enable(12),f.useDepthPacking&&s.enable(13),f.dithering&&s.enable(14),f.transmission&&s.enable(15),f.sheen&&s.enable(16),f.opaque&&s.enable(17),f.pointsUvs&&s.enable(18),f.decodeVideoTexture&&s.enable(19),f.decodeVideoTextureEmissive&&s.enable(20),f.alphaToCoverage&&s.enable(21),f.numLightProbeGrids>0&&s.enable(22),f.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(v,p),v.push(n.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=m[p.type],g;if(v){let f=mn[v];g=Xg.clone(f.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,v){let g=h.get(v);return g!==void 0?++g.usedTimes:(g=new sS(n,v,p,r),c.push(g),h.set(v,g)),g},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function hS(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function uS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function d0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function p0(){let n=[],e=0,t=[],i=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,h,u,m){let d=n[e];return d===void 0?(d={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:m},n[e]=d):(d.id=o.id,d.object=o,d.geometry=l,d.material=c,d.materialVariant=a(o),d.groupOrder=h,d.renderOrder=o.renderOrder,d.z=u,d.group=m),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(o,l,c,h,u,m,d){d.reversedDepth===!0&&(u=-u);let p=s(o,l,c,h,u,m);c.transmission>0?i.push(p):c.transparent===!0?r.push(p):t.push(p)},unshift:function(o,l,c,h,u,m){let d=s(o,l,c,h,u,m);c.transmission>0?i.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let o=e,l=n.length;o<l;o++){let c=n[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||uS),i.length>1&&i.sort(l||d0),r.length>1&&r.sort(l||d0)}}}function dS(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new p0,n.set(e,[r])):t>=i.length?(r=new p0,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function pS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Ce};break;case"SpotLight":t={position:new w,direction:new w,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new w,halfWidth:new w,halfHeight:new w}}return n[e.id]=t,t}}}function mS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return n[e.id]=t,t}}}var fS=0;function gS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vS(n){let e=new pS,t=mS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new w);let r=new w,a=new Le,s=new Le;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let u=0,m=0,d=0,p=0,v=0,g=0,f=0,b=0,_=0,x=0,M=0,S=0,R=0,P=0;o.sort(gS);for(let C=0,W=o.length;C<W;C++){let F=o[C],U=F.color,V=F.intensity,Y=F.distance,X=null;if(F.shadow&&F.shadow.map&&(X=F.shadow.map.texture.format===Ur?F.shadow.map.texture:F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)l+=U.r*V,c+=U.g*V,h+=U.b*V;else if(F.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(F.sh.coefficients[N],V);P++}else if(F.isSunLight){let N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,se=t.get(F);se.shadowIntensity=H.intensity,se.shadowBias=H.bias,se.shadowNormalBias=H.normalBias,se.shadowRadius=H.radius,se.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=se,i.sunShadowMap[m]=X;let ue=H.getViewportCount();for(let me=0;me<ue;me++)i.sunShadowMatrix[d+me]=H.getMatrix(me),i.sunShadowCascade[d+me]=H._cascadeData[me];d+=ue,m++}i.sun[u]=N,u++}else if(F.isDirectionalLight){let N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,se=t.get(F);se.shadowIntensity=H.intensity,se.shadowBias=H.bias,se.shadowNormalBias=H.normalBias,se.shadowRadius=H.radius,se.shadowMapSize=H.mapSize,i.directionalShadow[p]=se,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=F.shadow.matrix,_++}i.directional[p]=N,p++}else if(F.isSpotLight){let N=e.get(F);N.position.setFromMatrixPosition(F.matrixWorld),N.color.copy(U).multiplyScalar(V),N.distance=Y,N.coneCos=Math.cos(F.angle),N.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),N.decay=F.decay,i.spot[g]=N;let H=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,H.updateMatrices(F),F.castShadow&&R++),i.spotLightMatrix[g]=H.matrix,F.castShadow){let se=t.get(F);se.shadowIntensity=H.intensity,se.shadowBias=H.bias,se.shadowNormalBias=H.normalBias,se.shadowRadius=H.radius,se.shadowMapSize=H.mapSize,i.spotShadow[g]=se,i.spotShadowMap[g]=X,M++}g++}else if(F.isRectAreaLight){let N=e.get(F);N.color.copy(U).multiplyScalar(V),N.halfWidth.set(.5*F.width,0,0),N.halfHeight.set(0,.5*F.height,0),i.rectArea[f]=N,f++}else if(F.isPointLight){let N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),N.distance=F.distance,N.decay=F.decay,F.castShadow){let H=F.shadow,se=t.get(F);se.shadowIntensity=H.intensity,se.shadowBias=H.bias,se.shadowNormalBias=H.normalBias,se.shadowRadius=H.radius,se.shadowMapSize=H.mapSize,se.shadowCameraNear=H.camera.near,se.shadowCameraFar=H.camera.far,i.pointShadow[v]=se,i.pointShadowMap[v]=X,i.pointShadowMatrix[v]=F.shadow.matrix,x++}i.point[v]=N,v++}else if(F.isHemisphereLight){let N=e.get(F);N.skyColor.copy(F.color).multiplyScalar(V),N.groundColor.copy(F.groundColor).multiplyScalar(V),i.hemi[b]=N,b++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let D=i.hash;D.sunLength===u&&D.directionalLength===p&&D.pointLength===v&&D.spotLength===g&&D.rectAreaLength===f&&D.hemiLength===b&&D.numSunShadows===m&&D.numDirectionalShadows===_&&D.numPointShadows===x&&D.numSpotShadows===M&&D.numSpotMaps===S&&D.numLightProbes===P||(i.sun.length=u,i.directional.length=p,i.spot.length=g,i.rectArea.length=f,i.point.length=v,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=d,i.sunShadowCascade.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,D.sunLength=u,D.directionalLength=p,D.pointLength=v,D.spotLength=g,D.rectAreaLength=f,D.hemiLength=b,D.numSunShadows=m,D.numDirectionalShadows=_,D.numPointShadows=x,D.numSpotShadows=M,D.numSpotMaps=S,D.numLightProbes=P,i.version=fS++)},setupView:function(o,l){let c=0,h=0,u=0,m=0,d=0,p=0,v=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let b=o[g];if(b.isSunLight){let _=i.sun[c];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(v),c++}else if(b.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(v),h++}else if(b.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(v),m++}else if(b.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),s.identity(),a.copy(b.matrixWorld),a.premultiply(v),s.extractRotation(a),_.halfWidth.set(.5*b.width,0,0),_.halfHeight.set(0,.5*b.height,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),d++}else if(b.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),u++}else if(b.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(v),p++}}},state:i}}function m0(n){let e=new vS(n),t=[],i=[],r=[],a={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,i.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){i.push(s)}}}function bS(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),a;return r===void 0?(a=new m0(n),e.set(t,[a])):i>=r.length?(a=new m0(n),r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}var _S=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xS=`uniform sampler2D shadow_pass;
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
}`,yS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],MS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],f0=new Le,xo=new w,Jd=new w;function SS(n,e,t){let i=new On,r=new re,a=new re,s=new ht,o=new sc,l=new oc,c={},h=t.maxTextureSize,u={[cr]:Xt,[Xt]:cr,[ai]:ai},m=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:_S,fragmentShader:xS}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let p=new nt;p.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Nt(p,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let f=this.type;function b(S,R){let P=e.update(v);m.defines.VSM_SAMPLES!==S.blurSamples&&(m.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ti(r.x,r.y,{format:Ur,type:un}):S.mapPass.width===S.map.width&&S.mapPass.height===S.map.height||S.mapPass.setSize(S.map.width,S.map.height),m.uniforms.shadow_pass.value=S.map.depthTexture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,P,m,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,P,d,v,null)}function _(S,R,P,D){let C=null,W=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(W!==void 0)C=W;else if(C=P.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=C.uuid,U=R.uuid,V=c[F];V===void 0&&(V={},c[F]=V);let Y=V[U];Y===void 0&&(Y=C.clone(),V[U]=Y,R.addEventListener("dispose",M)),C=Y}return C.visible=R.visible,C.wireframe=R.wireframe,C.side=D===ka?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:u[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,P.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(n.properties.get(C).light=P),C}function x(S,R,P,D,C,W){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&W===ka)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let U=e.update(S),V=S.material;if(Array.isArray(V)){let Y=U.groups;for(let X=0,N=Y.length;X<N;X++){let H=Y[X],se=V[H.materialIndex];if(se&&se.visible){let ue=_(S,se,D,W);S.onBeforeShadow(n,S,R,P,U,ue,H),n.renderBufferDirect(P,null,U,ue,S,H),S.onAfterShadow(n,S,R,P,U,ue,H)}}}else if(V.visible){let Y=_(S,V,D,W);S.onBeforeShadow(n,S,R,P,U,Y,null),n.renderBufferDirect(P,null,U,Y,S,null),S.onAfterShadow(n,S,R,P,U,Y,null)}}let F=S.children;for(let U=0,V=F.length;U<V;U++)x(F[U],R,P,D,C,W)}function M(S){S.target.removeEventListener("dispose",M);for(let R in c){let P=c[R],D=S.target.uuid;D in P&&(P[D].dispose(),delete P[D])}}this.render=function(S,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===eg&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Dr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=f!==this.type;U&&R.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Y=>Y.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Y=S.length;V<Y;V++){let X=S[V],N=X.shadow;if(N===void 0){Pe("WebGLShadowMap:",X,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let H=N.getFrameExtents();r.multiply(H),a.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/H.x),r.x=a.x*H.x,N.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/H.y),r.y=a.y*H.y,N.mapSize.y=a.y));let se=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=se,N.map===null||U===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ka){if(X.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ti(r.x,r.y,{format:Ur,type:un,minFilter:si,magFilter:si,generateMipmaps:!1}),N.map.texture.name=X.name+".shadowMap",N.map.depthTexture=new Fn(r.x,r.y,kn),N.map.depthTexture.name=X.name+".shadowMapDepth",N.map.depthTexture.format=qa,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Xi,N.map.depthTexture.magFilter=Xi}else X.isPointLight?(N.map=new Mo(r.x),N.map.depthTexture=new Ks(r.x,hr)):(N.map=new Ti(r.x,r.y),N.map.depthTexture=new Fn(r.x,r.y,hr)),N.map.depthTexture.name=X.name+".shadowMap",N.map.depthTexture.format=qa,this.type===fo?(N.map.depthTexture.compareFunction=se?Id:Ld,N.map.depthTexture.minFilter=si,N.map.depthTexture.magFilter=si):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Xi,N.map.depthTexture.magFilter=Xi);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget===!0||N.map.width===r.x&&N.map.height===r.y||N.map.setSize(r.x,r.y);let ue=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();X.isPointLight!==!0&&N.updateMatrices(X,P);let me=4294967294&N.camera.layers.mask?N.camera.layers:P.layers;for(let Z=0;Z<ue;Z++){let j=N.getCamera(Z);if(X.isPointLight){let ee=N.camera,oe=N.matrix,de=X.distance||ee.far;de!==ee.far&&(ee.far=de,ee.updateProjectionMatrix()),xo.setFromMatrixPosition(X.matrixWorld),ee.position.copy(xo),Jd.copy(ee.position),Jd.add(yS[Z]),ee.up.copy(MS[Z]),ee.lookAt(Jd),ee.updateMatrixWorld(),oe.makeTranslation(-xo.x,-xo.y,-xo.z),f0.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),N._frustum.setFromProjectionMatrix(f0,ee.coordinateSystem,ee.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(N.map),n.clear());let ee=N.getViewport(Z);s.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),F.viewport(s)}i=N.getFrustum(Z),x(R,P,j,X,me,this.type)}N.isPointLightShadow!==!0&&this.type===ka&&b(N,P),N.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(D,C,W)}}function TS(n,e){let t=new function(){let L=!1,J=new ht,E=null,T=new ht(0,0,0,0);return{setMask:function(I){E===I||L||(n.colorMask(I,I,I,I),E=I)},setLocked:function(I){L=I},setClear:function(I,q,z,K,ie){ie===!0&&(I*=K,q*=K,z*=K),J.set(I,q,z,K),T.equals(J)===!1&&(n.clearColor(I,q,z,K),T.copy(J))},reset:function(){L=!1,E=null,T.set(-1,0,0,0)}}},i=new function(){let L=!1,J=!1,E=null,T=null,I=null;return{setReversed:function(q){if(J!==q){let z=e.get("EXT_clip_control");q?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),J=q;let K=I;I=null,this.setClear(K)}},getReversed:function(){return J},setTest:function(q){q?oe(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(q){E===q||L||(n.depthMask(q),E=q)},setFunc:function(q){if(J&&(q=kg[q]),T!==q){switch(q){case Lu:n.depthFunc(n.NEVER);break;case Iu:n.depthFunc(n.ALWAYS);break;case Du:n.depthFunc(n.LESS);break;case vc:n.depthFunc(n.LEQUAL);break;case Nu:n.depthFunc(n.EQUAL);break;case Ou:n.depthFunc(n.GEQUAL);break;case Fu:n.depthFunc(n.GREATER);break;case Uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}T=q}},setLocked:function(q){L=q},setClear:function(q){I!==q&&(I=q,J&&(q=1-q),n.clearDepth(q))},reset:function(){L=!1,E=null,T=null,I=null,J=!1}}},r=new function(){let L=!1,J=null,E=null,T=null,I=null,q=null,z=null,K=null,ie=null;return{setTest:function(O){L||(O?oe(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(O){J===O||L||(n.stencilMask(O),J=O)},setFunc:function(O,ae,ge){E===O&&T===ae&&I===ge||(n.stencilFunc(O,ae,ge),E=O,T=ae,I=ge)},setOp:function(O,ae,ge){q===O&&z===ae&&K===ge||(n.stencilOp(O,ae,ge),q=O,z=ae,K=ge)},setLocked:function(O){L=O},setClear:function(O){ie!==O&&(n.clearStencil(O),ie=O)},reset:function(){L=!1,J=null,E=null,T=null,I=null,q=null,z=null,K=null,ie=null}}},a={},s=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],m=null,d=!1,p=null,v=null,g=null,f=null,b=null,_=null,x=null,M=new Ce(0,0,0),S=0,R=!1,P=null,D=null,C=null,W=null,F=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Y>=2);let N=null,H={},se=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),me=new ht().fromArray(se),Z=new ht().fromArray(ue);function j(L,J,E,T){let I=new Uint8Array(4),q=n.createTexture();n.bindTexture(L,q),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let z=0;z<E;z++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,T,0,n.RGBA,n.UNSIGNED_BYTE,I):n.texImage2D(J+z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,I);return q}let ee={};function oe(L){o[L]!==!0&&(n.enable(L),o[L]=!0)}function de(L){o[L]!==!1&&(n.disable(L),o[L]=!1)}ee[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),oe(n.DEPTH_TEST),i.setFunc(vc),be(!1),Q(Ru),oe(n.CULL_FACE),Te(Dr);let ce={[Ga]:n.FUNC_ADD,[ig]:n.FUNC_SUBTRACT,[ng]:n.FUNC_REVERSE_SUBTRACT};ce[rg]=n.MIN,ce[ag]=n.MAX;let pe={[sg]:n.ZERO,[og]:n.ONE,[lg]:n.SRC_COLOR,[hg]:n.SRC_ALPHA,[gg]:n.SRC_ALPHA_SATURATE,[mg]:n.DST_COLOR,[dg]:n.DST_ALPHA,[cg]:n.ONE_MINUS_SRC_COLOR,[ug]:n.ONE_MINUS_SRC_ALPHA,[fg]:n.ONE_MINUS_DST_COLOR,[pg]:n.ONE_MINUS_DST_ALPHA,[vg]:n.CONSTANT_COLOR,[bg]:n.ONE_MINUS_CONSTANT_COLOR,[_g]:n.CONSTANT_ALPHA,[xg]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(L,J,E,T,I,q,z,K,ie,O){if(L!==Dr){if(d===!1&&(oe(n.BLEND),d=!0),L===tg)I=I||J,q=q||E,z=z||T,J===v&&I===b||(n.blendEquationSeparate(ce[J],ce[I]),v=J,b=I),E===g&&T===f&&q===_&&z===x||(n.blendFuncSeparate(pe[E],pe[T],pe[q],pe[z]),g=E,f=T,_=q,x=z),K.equals(M)!==!1&&ie===S||(n.blendColor(K.r,K.g,K.b,ie),M.copy(K),S=ie),p=L,R=!1;else if(L!==p||O!==R){if(v===Ga&&b===Ga||(n.blendEquation(n.FUNC_ADD),v=Ga,b=Ga),O)switch(L){case go:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nr:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",L)}else switch(L){case go:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cu:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",L)}g=null,f=null,_=null,x=null,M.set(0,0,0),S=0,p=L,R=O}}else d===!0&&(de(n.BLEND),d=!1)}function be(L){P!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),P=L)}function Q(L){L!==Zf?(oe(n.CULL_FACE),L!==D&&(L===Ru?n.cullFace(n.BACK):L===Qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),D=L}function he(L,J,E){L?(oe(n.POLYGON_OFFSET_FILL),W===J&&F===E||(W=J,F=E,i.getReversed()&&(J=-J,E=-E),n.polygonOffset(J,E))):de(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:oe,disable:de,bindFramebuffer:function(L,J){return c[L]!==J&&(n.bindFramebuffer(L,J),c[L]=J,L===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=J),L===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=J),!0)},drawBuffers:function(L,J){let E=u,T=!1;if(L){E=h.get(J),E===void 0&&(E=[],h.set(J,E));let I=L.textures;if(E.length!==I.length||E[0]!==n.COLOR_ATTACHMENT0){for(let q=0,z=I.length;q<z;q++)E[q]=n.COLOR_ATTACHMENT0+q;E.length=I.length,T=!0}}else E[0]!==n.BACK&&(E[0]=n.BACK,T=!0);T&&n.drawBuffers(E)},useProgram:function(L){return m!==L&&(n.useProgram(L),m=L,!0)},setBlending:Te,setMaterial:function(L,J){L.side===ai?de(n.CULL_FACE):oe(n.CULL_FACE);let E=L.side===Xt;J&&(E=!E),be(E),L.blending===go&&L.transparent===!1?Te(Dr):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),i.setFunc(L.depthFunc),i.setTest(L.depthTest),i.setMask(L.depthWrite),t.setMask(L.colorWrite);let T=L.stencilWrite;r.setTest(T),T&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),he(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:be,setCullFace:Q,setLineWidth:function(L){L!==C&&(V&&n.lineWidth(L),C=L)},setPolygonOffset:he,setScissorTest:function(L){L?oe(n.SCISSOR_TEST):de(n.SCISSOR_TEST)},activeTexture:function(L){L===void 0&&(L=n.TEXTURE0+U-1),N!==L&&(n.activeTexture(L),N=L)},bindTexture:function(L,J,E){E===void 0&&(E=N===null?n.TEXTURE0+U-1:N);let T=H[E];T===void 0&&(T={type:void 0,texture:void 0},H[E]=T),T.type===L&&T.texture===J||(N!==E&&(n.activeTexture(E),N=E),n.bindTexture(L,J||ee[L]),T.type=L,T.texture=J)},unbindTexture:function(){let L=H[N];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}},compressedTexImage3D:function(){try{n.compressedTexImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}},texImage2D:function(){try{n.texImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}},texImage3D:function(){try{n.texImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}},pixelStorei:function(L,J){l[L]!==J&&(n.pixelStorei(L,J),l[L]=J)},getParameter:function(L){return l[L]!==void 0?l[L]:n.getParameter(L)},updateUBOMapping:function(L,J){let E=s.get(J);E===void 0&&(E=new WeakMap,s.set(J,E));let T=E.get(L);T===void 0&&(T=n.getUniformBlockIndex(J,L.name),n.uniformBlockBinding(J,T,T),E.set(L,T))},uniformBlockBinding:function(L,J,E){let T=s.get(J).get(L);a[T]!==E&&(n.bindBufferBase(n.UNIFORM_BUFFER,T,E),a[T]=E)},texStorage2D:function(){try{n.texStorage2D(...arguments)}catch(L){Ue("WebGLState:",L)}},texStorage3D:function(){try{n.texStorage3D(...arguments)}catch(L){Ue("WebGLState:",L)}},texSubImage2D:function(){try{n.texSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}},texSubImage3D:function(){try{n.texSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}},scissor:function(L){me.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),me.copy(L))},viewport:function(L){Z.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Z.copy(L))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),o={},l={},N=null,H={},c={},a={},h=new WeakMap,u=[],m=null,d=!1,p=null,v=null,g=null,f=null,b=null,_=null,x=null,M=new Ce(0,0,0),S=0,R=!1,P=null,D=null,C=null,W=null,F=null,me.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function ES(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,m,d=new WeakMap,p=new Set,v=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,T){return g?new OffscreenCanvas(E,T):_a("canvas")}function b(E,T,I){let q=1,z=J(E);if((z.width>I||z.height>I)&&(q=I/Math.max(z.width,z.height)),q<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let K=Math.floor(q*z.width),ie=Math.floor(q*z.height);m===void 0&&(m=f(K,ie));let O=T?f(K,ie):m;return O.width=K,O.height=ie,O.getContext("2d").drawImage(E,0,0,K,ie),Pe("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+K+"x"+ie+")."),O}return"data"in E&&Pe("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),E}return E}function _(E){return E.generateMipmaps}function x(E){n.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,T,I,q,z,K=!1){if(E!==null){if(n[E]!==void 0)return n[E];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ie;q&&(ie=e.get("EXT_texture_norm16"),ie||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=T;if(T===n.RED&&(I===n.FLOAT&&(O=n.R32F),I===n.HALF_FLOAT&&(O=n.R16F),I===n.UNSIGNED_BYTE&&(O=n.R8),I===n.UNSIGNED_SHORT&&ie&&(O=ie.R16_EXT),I===n.SHORT&&ie&&(O=ie.R16_SNORM_EXT)),T===n.RED_INTEGER&&(I===n.UNSIGNED_BYTE&&(O=n.R8UI),I===n.UNSIGNED_SHORT&&(O=n.R16UI),I===n.UNSIGNED_INT&&(O=n.R32UI),I===n.BYTE&&(O=n.R8I),I===n.SHORT&&(O=n.R16I),I===n.INT&&(O=n.R32I)),T===n.RG&&(I===n.FLOAT&&(O=n.RG32F),I===n.HALF_FLOAT&&(O=n.RG16F),I===n.UNSIGNED_BYTE&&(O=n.RG8),I===n.UNSIGNED_SHORT&&ie&&(O=ie.RG16_EXT),I===n.SHORT&&ie&&(O=ie.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(I===n.UNSIGNED_BYTE&&(O=n.RG8UI),I===n.UNSIGNED_SHORT&&(O=n.RG16UI),I===n.UNSIGNED_INT&&(O=n.RG32UI),I===n.BYTE&&(O=n.RG8I),I===n.SHORT&&(O=n.RG16I),I===n.INT&&(O=n.RG32I)),T===n.RGB_INTEGER&&(I===n.UNSIGNED_BYTE&&(O=n.RGB8UI),I===n.UNSIGNED_SHORT&&(O=n.RGB16UI),I===n.UNSIGNED_INT&&(O=n.RGB32UI),I===n.BYTE&&(O=n.RGB8I),I===n.SHORT&&(O=n.RGB16I),I===n.INT&&(O=n.RGB32I)),T===n.RGBA_INTEGER&&(I===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),I===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),I===n.UNSIGNED_INT&&(O=n.RGBA32UI),I===n.BYTE&&(O=n.RGBA8I),I===n.SHORT&&(O=n.RGBA16I),I===n.INT&&(O=n.RGBA32I)),T===n.RGB&&(I===n.UNSIGNED_SHORT&&ie&&(O=ie.RGB16_EXT),I===n.SHORT&&ie&&(O=ie.RGB16_SNORM_EXT),I===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),I===n.UNSIGNED_INT_10F_11F_11F_REV&&(O=n.R11F_G11F_B10F)),T===n.RGBA){let ae=K?Pd:Xe.getTransfer(z);I===n.FLOAT&&(O=n.RGBA32F),I===n.HALF_FLOAT&&(O=n.RGBA16F),I===n.UNSIGNED_BYTE&&(O=ae===gt?n.SRGB8_ALPHA8:n.RGBA8),I===n.UNSIGNED_SHORT&&ie&&(O=ie.RGBA16_EXT),I===n.SHORT&&ie&&(O=ie.RGBA16_SNORM_EXT),I===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),I===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return O!==n.R16F&&O!==n.R32F&&O!==n.RG16F&&O!==n.RG32F&&O!==n.RGBA16F&&O!==n.RGBA32F||e.get("EXT_color_buffer_float"),O}function R(E,T){let I;return E?T===null||T===hr||T===Fr?I=n.DEPTH24_STENCIL8:T===kn?I=n.DEPTH32F_STENCIL8:T===bo&&(I=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hr||T===Fr?I=n.DEPTH_COMPONENT24:T===kn?I=n.DEPTH_COMPONENT32F:T===bo&&(I=n.DEPTH_COMPONENT16),I}function P(E,T){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==Xi&&E.minFilter!==si?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function D(E){let T=new WeakRef(E);i.get(E).__ref=T,p.add(T),v.register(E,T,T)}function C(E){let T=i.get(E).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function W(E){U(E.target)}function F(E){V(E.target)}function U(E){E.removeEventListener("dispose",W),C(E),(function(T){let I=i.get(T);if(I.__webglInit===void 0)return;let q=T.source,z=d.get(q);if(z){let K=z[I.__cacheKey];K.usedTimes--,K.usedTimes===0&&Y(T),Object.keys(z).length===0&&d.delete(q)}i.remove(T)})(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function V(E){E.removeEventListener("dispose",F),C(E),(function(T){let I=i.get(T);I.__depthDisposeCallback&&I.__depthDisposeCallback();let q=T.depthTexture;if(q&&q.renderTarget===T&&U(q),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(I.__webglFramebuffer[K]))for(let ie=0;ie<I.__webglFramebuffer[K].length;ie++)n.deleteFramebuffer(I.__webglFramebuffer[K][ie]);else n.deleteFramebuffer(I.__webglFramebuffer[K]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[K])}else{if(Array.isArray(I.__webglFramebuffer))for(let K=0;K<I.__webglFramebuffer.length;K++)n.deleteFramebuffer(I.__webglFramebuffer[K]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let K=0;K<I.__webglColorRenderbuffer.length;K++)I.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[K]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let z=T.textures;for(let K=0,ie=z.length;K<ie;K++){let O=i.get(z[K]);O.__webglTexture&&(n.deleteTexture(O.__webglTexture),s.memory.textures--),i.remove(z[K])}i.remove(T)})(E)}function Y(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let I=E.source;delete d.get(I)[T.__cacheKey],s.memory.textures--}let X=0;function N(E,T){let I=i.get(E);if(E.isVideoTexture&&(function(q){let z=s.render.frame;h.get(q)!==z&&(h.set(q,z),q.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&I.__version!==E.version){let q=E.image;if(q===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else{if(q.complete!==!1)return void oe(I,E,T);Pe("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,I.__webglTexture,n.TEXTURE0+T)}function H(E,T){let I=i.get(E);E.version>0&&I.__version!==E.version?(function(q,z,K){if(z.image.length!==6)return;let ie=j(q,z),O=z.source;t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+K);let ae=i.get(O);if(O.version!==ae.__version||ie===!0){t.activeTexture(n.TEXTURE0+K);let ge=Xe.getPrimaries(Xe.workingColorSpace),xe=z.colorSpace===zr?null:Xe.getPrimaries(z.colorSpace),le=z.colorSpace===zr||ge===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ve=z.isCompressedTexture||z.image[0].isCompressedTexture,Me=z.image[0]&&z.image[0].isDataTexture,Ee=[];for(let Ae=0;Ae<6;Ae++)Ee[Ae]=Ve||Me?Me?z.image[Ae].image:z.image[Ae]:b(z.image[Ae],!0,r.maxCubemapSize),Ee[Ae]=L(z,Ee[Ae]);let dt=Ee[0],tt=a.convert(z.format,z.colorSpace),_e=a.convert(z.type),Ne=S(z.internalFormat,tt,_e,z.normalized,z.colorSpace),We=z.isVideoTexture!==!0,Ct=ae.__version===void 0||ie===!0,mt=O.dataReady,yt,Mt=P(z,dt);if(Z(n.TEXTURE_CUBE_MAP,z),z.isDepthTexture){if(Ne=R(z.format===ur,z.type),Ct)if(We)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ne,dt.width,dt.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ne,dt.width,dt.height,0,tt,_e,null)}else if(Ve){We&&Ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Ne,dt.width,dt.height);for(let Ae=0;Ae<6;Ae++){yt=Ee[Ae].mipmaps;for(let $e=0;$e<yt.length;$e++){let Je=yt[$e];z.format!==Gn?tt!==null?We?mt&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,0,0,Je.width,Je.height,tt,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,Ne,Je.width,Je.height,0,Je.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?mt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,0,0,Je.width,Je.height,tt,_e,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,Ne,Je.width,Je.height,0,tt,_e,Je.data)}}}else{if(yt=z.mipmaps,We&&Ct){yt.length>0&&Mt++;let Ae=J(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Ne,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Me){We?mt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ee[Ae].width,Ee[Ae].height,tt,_e,Ee[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ne,Ee[Ae].width,Ee[Ae].height,0,tt,_e,Ee[Ae].data);for(let $e=0;$e<yt.length;$e++){let Je=yt[$e].image[Ae].image;We?mt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,0,0,Je.width,Je.height,tt,_e,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,Ne,Je.width,Je.height,0,tt,_e,Je.data)}}else{We?mt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,tt,_e,Ee[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ne,tt,_e,Ee[Ae]);for(let $e=0;$e<yt.length;$e++){let Je=yt[$e];We?mt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,0,0,tt,_e,Je.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,Ne,tt,_e,Je.image[Ae])}}}_(z)&&z.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),ae.__version=O.version,z.onUpdate&&z.onUpdate(z)}q.__version=z.version})(I,E,T):t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+T)}let se={[Ha]:n.REPEAT,[ja]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},ue={[Xi]:n.NEAREST,[yc]:n.NEAREST_MIPMAP_NEAREST,[Or]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Wa]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},me={[Ig]:n.NEVER,[Dd]:n.ALWAYS,[Dg]:n.LESS,[Ld]:n.LEQUAL,[Ng]:n.EQUAL,[Id]:n.GEQUAL,[Og]:n.GREATER,[Fg]:n.NOTEQUAL};function Z(E,T){if(T.type!==kn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==si&&T.magFilter!==Wa&&T.magFilter!==Or&&T.magFilter!==Yi&&T.minFilter!==si&&T.minFilter!==Wa&&T.minFilter!==Or&&T.minFilter!==Yi||Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,se[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,se[T.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,se[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ue[T.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ue[T.minFilter]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xi||T.minFilter!==Or&&T.minFilter!==Yi||T.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function j(E,T){let I=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",W),D(T));let q=T.source,z=d.get(q);z===void 0&&(z={},d.set(q,z));let K=(function(ie){let O=[];return O.push(ie.wrapS),O.push(ie.wrapT),O.push(ie.wrapR||0),O.push(ie.magFilter),O.push(ie.minFilter),O.push(ie.anisotropy),O.push(ie.internalFormat),O.push(ie.format),O.push(ie.type),O.push(ie.generateMipmaps),O.push(ie.mipmapsAutoUpdate),O.push(ie.premultiplyAlpha),O.push(ie.flipY),O.push(ie.unpackAlignment),O.push(ie.colorSpace),O.join()})(T);if(K!==E.__cacheKey){z[K]===void 0&&(z[K]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,I=!0),z[K].usedTimes++;let ie=z[E.__cacheKey];ie!==void 0&&(z[E.__cacheKey].usedTimes--,ie.usedTimes===0&&Y(T)),E.__cacheKey=K,E.__webglTexture=z[K].texture}return I}function ee(E,T,I){return Math.floor(Math.floor(E/I)/T)}function oe(E,T,I){let q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=n.TEXTURE_3D);let z=j(E,T),K=T.source;t.bindTexture(q,E.__webglTexture,n.TEXTURE0+I);let ie=i.get(K);if(K.version!==ie.__version||z===!0){if(t.activeTexture(n.TEXTURE0+I),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let _e=Xe.getPrimaries(Xe.workingColorSpace),Ne=T.colorSpace===zr?null:Xe.getPrimaries(T.colorSpace),We=T.colorSpace===zr||_e===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let O=b(T.image,!1,r.maxTextureSize);O=L(T,O);let ae=a.convert(T.format,T.colorSpace),ge=a.convert(T.type),xe,le=S(T.internalFormat,ae,ge,T.normalized,T.colorSpace,T.isVideoTexture);Z(q,T);let Ve=T.mipmaps,Me=T.isVideoTexture!==!0,Ee=ie.__version===void 0||z===!0,dt=K.dataReady,tt=P(T,O);if(T.isDepthTexture)le=R(T.format===ur,T.type),Ee&&(Me?t.texStorage2D(n.TEXTURE_2D,1,le,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,le,O.width,O.height,0,ae,ge,null));else if(T.isDataTexture)if(Ve.length>0){Me&&Ee&&t.texStorage2D(n.TEXTURE_2D,tt,le,Ve[0].width,Ve[0].height);for(let _e=0,Ne=Ve.length;_e<Ne;_e++)xe=Ve[_e],Me?dt&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,xe.width,xe.height,ae,ge,xe.data):t.texImage2D(n.TEXTURE_2D,_e,le,xe.width,xe.height,0,ae,ge,xe.data);T.generateMipmaps=!1}else Me?(Ee&&t.texStorage2D(n.TEXTURE_2D,tt,le,O.width,O.height),dt&&(function(_e,Ne,We,Ct){let mt=_e.updateRanges;if(mt.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne.width,Ne.height,We,Ct,Ne.data);else{mt.sort((Je,ei)=>Je.start-ei.start);let yt=0;for(let Je=1;Je<mt.length;Je++){let ei=mt[yt],jt=mt[Je],Pt=ei.start+ei.count,ti=ee(jt.start,Ne.width,4),yn=ee(ei.start,Ne.width,4);jt.start<=Pt+1&&ti===yn&&ee(jt.start+jt.count-1,Ne.width,4)===ti?ei.count=Math.max(ei.count,jt.start+jt.count-ei.start):(++yt,mt[yt]=jt)}mt.length=yt+1;let Mt=t.getParameter(n.UNPACK_ROW_LENGTH),Ae=t.getParameter(n.UNPACK_SKIP_PIXELS),$e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,Ne.width);for(let Je=0,ei=mt.length;Je<ei;Je++){let jt=mt[Je],Pt=Math.floor(jt.start/4),ti=Math.ceil(jt.count/4),yn=Pt%Ne.width,k=Math.floor(Pt/Ne.width),$o=ti;t.pixelStorei(n.UNPACK_SKIP_PIXELS,yn),t.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,yn,k,$o,1,We,Ct,Ne.data)}_e.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Mt),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e)}})(T,O,ae,ge)):t.texImage2D(n.TEXTURE_2D,0,le,O.width,O.height,0,ae,ge,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,le,Ve[0].width,Ve[0].height,O.depth);for(let _e=0,Ne=Ve.length;_e<Ne;_e++)if(xe=Ve[_e],T.format!==Gn)if(ae!==null)if(Me){if(dt)if(T.layerUpdates.size>0){let We=Hd(xe.width,xe.height,T.format,T.type);for(let Ct of T.layerUpdates){let mt=xe.data.subarray(Ct*We/xe.data.BYTES_PER_ELEMENT,(Ct+1)*We/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,Ct,xe.width,xe.height,1,ae,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,xe.width,xe.height,O.depth,ae,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,le,xe.width,xe.height,O.depth,0,xe.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?dt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,xe.width,xe.height,O.depth,ae,ge,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,le,xe.width,xe.height,O.depth,0,ae,ge,xe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&Ee&&t.texStorage2D(n.TEXTURE_2D,tt,le,Ve[0].width,Ve[0].height);for(let _e=0,Ne=Ve.length;_e<Ne;_e++)xe=Ve[_e],T.format!==Gn?ae!==null?Me?dt&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,xe.width,xe.height,ae,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,le,xe.width,xe.height,0,xe.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?dt&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,xe.width,xe.height,ae,ge,xe.data):t.texImage2D(n.TEXTURE_2D,_e,le,xe.width,xe.height,0,ae,ge,xe.data)}else if(T.isDataArrayTexture)if(Me){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,le,O.width,O.height,O.depth),dt)if(T.layerUpdates.size>0){let _e=Hd(O.width,O.height,T.format,T.type);for(let Ne of T.layerUpdates){let We=O.data.subarray(Ne*_e/O.data.BYTES_PER_ELEMENT,(Ne+1)*_e/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,O.width,O.height,1,ae,ge,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ae,ge,O.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,O.width,O.height,O.depth,0,ae,ge,O.data);else if(T.isData3DTexture)Me?(Ee&&t.texStorage3D(n.TEXTURE_3D,tt,le,O.width,O.height,O.depth),dt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ae,ge,O.data)):t.texImage3D(n.TEXTURE_3D,0,le,O.width,O.height,O.depth,0,ae,ge,O.data);else if(T.isFramebufferTexture){if(Ee)if(Me)t.texStorage2D(n.TEXTURE_2D,tt,le,O.width,O.height);else{let _e=O.width,Ne=O.height;for(let We=0;We<tt;We++)t.texImage2D(n.TEXTURE_2D,We,le,_e,Ne,0,ae,ge,null),_e>>=1,Ne>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let _e=n.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),O.parentNode!==_e)return _e.appendChild(O),u.add(T),_e.onpaint=Ne=>{let We=Ne.changedElements;for(let Ct of u)We.includes(Ct.image)&&(Ct.needsUpdate=!0)},void _e.requestPaint();if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,O);else{let We=n.RGBA,Ct=n.RGBA,mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,Ct,mt,O)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(Me&&Ee){let _e=J(Ve[0]);t.texStorage2D(n.TEXTURE_2D,tt,le,_e.width,_e.height)}for(let _e=0,Ne=Ve.length;_e<Ne;_e++)xe=Ve[_e],Me?dt&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ae,ge,xe):t.texImage2D(n.TEXTURE_2D,_e,le,ae,ge,xe);T.generateMipmaps=!1}else if(Me){if(Ee){let _e=J(O);t.texStorage2D(n.TEXTURE_2D,tt,le,_e.width,_e.height)}dt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,ge,O)}else t.texImage2D(n.TEXTURE_2D,0,le,ae,ge,O);_(T)&&T.mipmapsAutoUpdate===!0&&x(q),ie.__version=K.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function de(E,T,I,q,z,K){let ie=a.convert(I.format,I.colorSpace),O=a.convert(I.type),ae=S(I.internalFormat,ie,O,I.normalized,I.colorSpace),ge=i.get(T),xe=i.get(I);if(xe.__renderTarget=T,!ge.__hasExternalTextures){let le=Math.max(1,T.width>>K),Ve=Math.max(1,T.height>>K);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,K,ae,le,Ve,T.depth,0,ie,O,null):t.texImage2D(z,K,ae,le,Ve,0,ie,O,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,z,xe.__webglTexture,0,Q(T)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,z,xe.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(E,T,I){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let q=T.depthTexture,z=q&&q.isDepthTexture?q.type:null,K=R(T.stencilBuffer,z),ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q(T),K,T.width,T.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q(T),K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,E)}else{let q=T.textures;for(let z=0;z<q.length;z++){let K=q[z],ie=a.convert(K.format,K.colorSpace),O=a.convert(K.type),ae=S(K.internalFormat,ie,O,K.normalized,K.colorSpace);he(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q(T),ae,T.width,T.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q(T),ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ae,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(E,T,I){let q=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(T.depthTexture);z.__renderTarget=T;let K=q?T.depthTexture.image[0]:T.depthTexture.image;z.__webglTexture&&K.width===T.width&&K.height===T.height||(K.width=T.width,K.height=T.height,T.depthTexture.needsUpdate=!0),q?H(T.depthTexture,0):N(T.depthTexture,0);let ie=z.__webglTexture,O=Q(T),ae=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+I:n.TEXTURE_2D,ge=T.depthTexture.format===ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===qa)he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ae,ie,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,ge,ae,ie,0);else{if(T.depthTexture.format!==ur)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ae,ie,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,ge,ae,ie,0)}}function Te(E){let T=i.get(E),I=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let q=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",z)};q.addEventListener("dispose",z),T.__depthDisposeCallback=z}T.__boundDepthTexture=q}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(I)for(let q=0;q<6;q++)pe(T.__webglFramebuffer[q],E,q);else E.texture.mipmaps.length>0?pe(T.__webglFramebuffer[0],E,0):pe(T.__webglFramebuffer,E,0);else if(I){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=n.createRenderbuffer(),ce(T.__webglDepthbuffer[q],E,!1);else{let z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,K)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ce(T.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let be=[];function Q(E){return Math.min(r.maxSamples,E.samples)}function he(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function L(E,T){let I=E.colorSpace,q=E.format,z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||I!==vi&&I!==zr&&(Xe.getTransfer(I)===gt?q===Gn&&z===Ki||Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",I)),T}function J(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=X;return E>=r.maxTextures&&Pe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,E},this.resetTextureUnits=function(){X=0},this.getTextureUnits=function(){return X},this.setTextureUnits=function(E){X=E},this.setTexture2D=N,this.setTexture2DArray=function(E,T){let I=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version?oe(I,E,T):(E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null),t.bindTexture(n.TEXTURE_2D_ARRAY,I.__webglTexture,n.TEXTURE0+T))},this.setTexture3D=function(E,T){let I=i.get(E);E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version?oe(I,E,T):t.bindTexture(n.TEXTURE_3D,I.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=H,this.rebindTextures=function(E,T,I){let q=i.get(E);T!==void 0&&de(q.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),I!==void 0&&Te(E)},this.setupRenderTarget=function(E){let T=E.texture,I=i.get(E),q=i.get(T);E.addEventListener("dispose",F),D(E);let z=E.textures,K=E.isWebGLCubeRenderTarget===!0,ie=z.length>1;if(ie||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=T.version,s.memory.textures++),K){I.__webglFramebuffer=[];for(let O=0;O<6;O++)if(T.mipmaps.length>0){I.__webglFramebuffer[O]=[];for(let ae=0;ae<T.mipmaps.length;ae++)I.__webglFramebuffer[O][ae]=n.createFramebuffer()}else I.__webglFramebuffer[O]=n.createFramebuffer()}else{if(T.mipmaps.length>0){I.__webglFramebuffer=[];for(let O=0;O<T.mipmaps.length;O++)I.__webglFramebuffer[O]=n.createFramebuffer()}else I.__webglFramebuffer=n.createFramebuffer();if(ie)for(let O=0,ae=z.length;O<ae;O++){let ge=i.get(z[O]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&he(E)===!1){I.__webglMultisampledFramebuffer=n.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let O=0;O<z.length;O++){let ae=z[O];I.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,I.__webglColorRenderbuffer[O]);let ge=a.convert(ae.format,ae.colorSpace),xe=a.convert(ae.type),le=S(ae.internalFormat,ge,xe,ae.normalized,ae.colorSpace,E.isXRRenderTarget===!0),Ve=Q(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,I.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(I.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(I.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Z(n.TEXTURE_CUBE_MAP,T);for(let O=0;O<6;O++)if(T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)de(I.__webglFramebuffer[O][ae],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,ae);else de(I.__webglFramebuffer[O],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);_(T)?x(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let O=0,ae=z.length;O<ae;O++){let ge=z[O],xe=i.get(ge),le=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(le=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,xe.__webglTexture),Z(le,ge),de(I.__webglFramebuffer,E,ge,n.COLOR_ATTACHMENT0+O,le,0),_(ge)&&x(le)}t.unbindTexture()}else{let O=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(O=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,q.__webglTexture),Z(O,T),T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)de(I.__webglFramebuffer[ae],E,T,n.COLOR_ATTACHMENT0,O,ae);else de(I.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,O,0);_(T)?x(O):T.mipmaps.length>0&&n.texParameteri(O,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Te(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let I=0,q=T.length;I<q;I++){let z=T[I];if(_(z)&&z.mipmapsAutoUpdate===!0){let K=M(E),ie=i.get(z).__webglTexture;t.bindTexture(K,ie),x(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(he(E)===!1){let T=E.textures,I=E.width,q=E.height,z=n.COLOR_BUFFER_BIT,K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=i.get(E),O=T.length>1;if(O)for(let ae=0;ae<T.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ae=0;ae<T.length;ae++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ie.__webglColorRenderbuffer[ae]);let ge=i.get(T[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,I,q,0,0,I,q,z,n.NEAREST),l===!0&&(be.length=0,be.push(n.COLOR_ATTACHMENT0+ae),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&be.push(K),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let ae=0;ae<T.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,ie.__webglColorRenderbuffer[ae]);let ge=i.get(T[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=de,this.useMultisampledRTT=he,this.dispose=function(){for(let E of p){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):U(T))}p.clear(),u.clear()}}function wS(n,e){return{convert:function(t,i=zr){let r,a=Xe.getTransfer(i);if(t===Ki)return n.UNSIGNED_BYTE;if(t===qu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Xu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===wg)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Ag)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Tg)return n.BYTE;if(t===Eg)return n.SHORT;if(t===bo)return n.UNSIGNED_SHORT;if(t===Wu)return n.INT;if(t===hr)return n.UNSIGNED_INT;if(t===kn)return n.FLOAT;if(t===un)return n.HALF_FLOAT;if(t===Rg)return n.ALPHA;if(t===Cg)return n.RGB;if(t===Gn)return n.RGBA;if(t===qa)return n.DEPTH_COMPONENT;if(t===ur)return n.DEPTH_STENCIL;if(t===Pg)return n.RED;if(t===Yu)return n.RED_INTEGER;if(t===Ur)return n.RG;if(t===Ku)return n.RG_INTEGER;if(t===Ju)return n.RGBA_INTEGER;if(t===Mc||t===Sc||t===Tc||t===Ec)if(a===gt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===$u||t===Zu||t===Qu||t===ed){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===$u)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Qu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===ed)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===td||t===id||t===nd||t===rd||t===ad||t===wc||t===sd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===td||t===id)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===nd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===rd)return r.COMPRESSED_R11_EAC;if(t===ad)return r.COMPRESSED_SIGNED_R11_EAC;if(t===wc)return r.COMPRESSED_RG11_EAC;if(t===sd)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===od||t===ld||t===cd||t===hd||t===ud||t===dd||t===pd||t===md||t===fd||t===gd||t===vd||t===bd||t===_d||t===xd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===od)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===ld)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===cd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===hd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ud)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===dd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===pd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===md)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===fd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===gd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===vd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===bd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===_d)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===xd)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===yd||t===Md||t===Sd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===yd)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Md)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Sd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Td||t===Ed||t===Ac||t===wd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Td)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Ed)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===wd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Fr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var AS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RS=`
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

}`,np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Js(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zt({vertexShader:AS,fragmentShader:RS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new La(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rp=class extends qi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,m=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new np,f={},b=t.getContextAttributes(),_=null,x=null,M=[],S=[],R=new re,P=null,D=null,C=new Lt;C.viewport=new ht;let W=new Lt;W.viewport=new ht;let F=[C,W],U=new fc,V=null,Y=null;function X(Z){let j=S.indexOf(Z.inputSource);if(j===-1)return;let ee=M[j];ee!==void 0&&(ee.update(Z.inputSource,Z.frame,c||s),ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",H);for(let Z=0;Z<M.length;Z++){let j=S[Z];j!==null&&(S[Z]=null,M[Z].disconnect(j))}V=null,Y=null,g.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(_),d=null,m=null,u=null,r=null,x=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}function H(Z){for(let j=0;j<Z.removed.length;j++){let ee=Z.removed[j],oe=S.indexOf(ee);oe>=0&&(S[oe]=null,M[oe].disconnect(ee))}for(let j=0;j<Z.added.length;j++){let ee=Z.added[j],oe=S.indexOf(ee);if(oe===-1){for(let ce=0;ce<M.length;ce++){if(ce>=S.length){S.push(ee),oe=ce;break}if(S[ce]===null){S[ce]=ee,oe=ce;break}}if(oe===-1)break}let de=M[oe];de&&de.connect(ee)}}function se(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=M[Z];return j===void 0&&(j=new Sa,M[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=M[Z];return j===void 0&&(j=new Sa,M[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=M[Z];return j===void 0&&(j=new Sa,M[Z]=j),j.getHandSpace()},this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",N),r.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ee=null,oe=null;b.depth&&(oe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=b.stencil?ur:qa,ee=b.stencil?Fr:hr);let de={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};u=this.getBinding(),m=u.createProjectionLayer(de),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new Ti(m.textureWidth,m.textureHeight,{format:Gn,type:Ki,depthTexture:new Fn(m.textureWidth,m.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let j={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ti(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(Z){if(r===null)return;let j=Z.near,ee=Z.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),U.near=W.near=C.near=j,U.far=W.far=C.far=ee,V===U.near&&Y===U.far||(r.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,Y=U.far),U.layers.mask=6|Z.layers.mask,C.layers.mask=-5&U.layers.mask,W.layers.mask=-3&U.layers.mask;let oe=Z.parent,de=U.cameras;se(U,oe);for(let ce=0;ce<de.length;ce++)se(de[ce],oe);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),(function(ce,pe,Te){Te===null?ce.matrix.copy(pe.matrixWorld):(ce.matrix.copy(Te.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(pe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(pe.projectionMatrix),ce.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=2*Tr*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)})(Z,U,oe)},this.getCamera=function(){return U},this.getFoveation=function(){if(m!==null||d!==null)return l},this.setFoveation=function(Z){l=Z,m!==null&&(m.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Z){return f[Z]};let ue=null,me=new g0;me.setAnimationLoop(function(Z,j){if(h=j.getViewerPose(c||s),p=j,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let oe=!1;ee.length!==U.cameras.length&&(U.cameras.length=0,oe=!0);for(let ce=0;ce<ee.length;ce++){let pe=ee[ce],Te=null;if(d!==null)Te=d.getViewport(pe);else{let Q=u.getViewSubImage(m,pe);Te=Q.viewport,ce===0&&(e.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(x))}let be=F[ce];be===void 0&&(be=new Lt,be.layers.enable(ce),be.viewport=new ht,F[ce]=be),be.matrix.fromArray(pe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(pe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Te.x,Te.y,Te.width,Te.height),ce===0&&(U.matrix.copy(be.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),oe===!0&&U.cameras.push(be)}let de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let ce=u.getDepthInformation(ee[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,r.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let ce=0;ce<ee.length;ce++){let pe=ee[ce].camera;if(pe){let Te=f[pe];Te||(Te=new Js,f[pe]=Te);let be=u.getCameraImage(pe);Te.sourceTexture=be}}}}for(let ee=0;ee<M.length;ee++){let oe=S[ee],de=M[ee];oe!==null&&de!==void 0&&de.update(oe,j,c||s)}ue&&ue(Z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),p=null}),this.setAnimationLoop=function(Z){ue=Z},this.dispose=function(){}}},CS=new Le,T0=new ze;function PS(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Xt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Xt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(CS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(T0),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Gd(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?i(r,a):a.isMeshLambertMaterial?(i(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,m){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*m,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function LS(n,e,t,i){let r={},a={};function s(u,m,d,p){if((function(v,g,f,b){let _=v.value,x=g+"_"+f;if(Array.isArray(_)){b[x]===void 0&&(b[x]=[]);let M=b[x],S=!1;for(let R=0;R<_.length;R++)l(_[R],M,R)===!0&&(S=!0);return S}return l(_,b,x)})(u,m,d,p)===!0){let v=u.__offset,g=u.value;if(Array.isArray(g)){let f=0;for(let b=0;b<g.length;b++){let _=g[b],x=c(_,!0);o(_,u.__data,f),f+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,u.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,u.__data)}}function o(u,m,d){typeof u=="number"||typeof u=="boolean"?m[d]=u:u.isMatrix3?(m[d]=u.elements[0],m[d+1]=u.elements[1],m[d+2]=u.elements[2],m[d+3]=0,m[d+4]=u.elements[3],m[d+5]=u.elements[4],m[d+6]=u.elements[5],m[d+7]=0,m[d+8]=u.elements[6],m[d+9]=u.elements[7],m[d+10]=u.elements[8],m[d+11]=0):ArrayBuffer.isView(u)?m.set(u.subarray(0,m.length-d),d):u.toArray(m,d)}function l(u,m,d){if(m[d]===void 0)return typeof u=="number"||typeof u=="boolean"?m[d]=u:ArrayBuffer.isView(u)?m[d]=u.slice():m[d]=u.clone(),!0;{let p=m[d];if(typeof u=="number"||typeof u=="boolean"){if(p!==u)return m[d]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(p.equals(u)===!1)return p.copy(u),!0}}return!1}function c(u,m){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=16,d.storage=48):u.isMatrix4?(d.boundary=16,d.storage=64):u.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(d.boundary=16,d.storage=u.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",u),m===!0&&(d.boundary=16,d.storage=16*Math.ceil(d.storage/16)),d}function h(u){let m=u.target;m.removeEventListener("dispose",h),n.deleteBuffer(r[m.id]),delete r[m.id],delete a[m.id]}return{bind:function(u,m){let d=m.program;i.uniformBlockBinding(u,d,r[u.id])},update:function(u,m){let d=r[u.id];d===void 0&&((function(g){let f=g.uniforms,b=0,_=16;for(let M=0,S=f.length;M<S;M++){let R=Array.isArray(f[M])?f[M]:[f[M]];for(let P=0,D=R.length;P<D;P++){let C=R[P],W=Array.isArray(C.value)?C.value:[C.value],F=Array.isArray(f[M])||Array.isArray(C.value),U=b;for(let Y=0,X=W.length;Y<X;Y++){let N=c(W[Y],F),H=b%_,se=H%N.boundary,ue=H+se;b+=se,ue!==0&&_-ue<N.storage&&(b+=_-ue),Y===0&&(U=b),b+=N.storage}let V=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new V((b-U)/Float32Array.BYTES_PER_ELEMENT),C.__offset=U}}let x=b%_;x>0&&(b+=_-x),g.__size=b,g.__cache={}})(u),d=(function(g){let f=n.createBuffer(),b=g.__size,_=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,f),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),f})(u),r[u.id]=d,u.addEventListener("dispose",h));let p=m.program;i.updateUBOMapping(u,p);let v=e.render.frame;a[u.id]!==v&&((function(g){let f=r[g.id],b=g.uniforms,_=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,f);for(let x=0,M=b.length;x<M;x++){let S=b[x];if(Array.isArray(S))for(let R=0,P=S.length;R<P;R++)s(S[R],x,R,_);else s(S,x,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),a[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);r={},a={}}}}T0.set(-1,0,0,0,1,0,0,0,1);var IS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pn=null;function DS(){return pn===null&&(pn=new wa(IS,16,16,Ur,un),pn.name="DFG_LUT",pn.minFilter=si,pn.magFilter=si,pn.wrapS=ja,pn.wrapT=ja,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}var Dc=class{constructor(e={}){let{canvas:t=Ug(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:d=Ki}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let v=d,g=new Set([Ju,Ku,Yu]),f=new Set([Ki,hr,bo,Fr,qu,Xu]),b=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,S=null,R=[],P=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,W=!1,F=null,U=null,V=null,Y=null;this._outputColorSpace=wi;let X=0,N=0,H=null,se=-1,ue=null,me=new ht,Z=new ht,j=null,ee=new Ce(0),oe=0,de=t.width,ce=t.height,pe=1,Te=null,be=null,Q=new ht(0,0,de,ce),he=new ht(0,0,de,ce),L=!1,J=new On,E=new js,T=!1,I=!1,q=new Le,z=new w,K=new ht,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function ae(){return H===null?pe:1}let ge,xe,le,Ve,Me,Ee,dt,tt,_e,Ne,We,Ct,mt,yt,Mt,Ae,$e,Je,ei,jt,Pt,ti,yn,k=i;function $o(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ah,!1),t.addEventListener("webglcontextrestored",Rh,!1),t.addEventListener("webglcontextcreationerror",Ch,!1),k===null){let G="webgl2";if(k=$o(G,A),k===null)throw $o(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}wh()}catch(A){throw t.removeEventListener("webglcontextlost",Ah,!1),t.removeEventListener("webglcontextrestored",Rh,!1),t.removeEventListener("webglcontextcreationerror",Ch,!1),Ue("WebGLRenderer: "+A.message),A}function wh(){ge=new W1(k),ge.init(),Pt=new wS(k,ge),xe=new U1(k,ge,e,Pt),le=new TS(k,ge),xe.reversedDepthBuffer&&m&&le.buffers.depth.setReversed(!0),U=k.createFramebuffer(),V=k.createFramebuffer(),Y=k.createFramebuffer(),Ve=new Y1(k),Me=new hS,Ee=new ES(k,ge,le,Me,xe,Pt,Ve),dt=new j1(C),tt=new Q_(k),ti=new O1(k,tt),_e=new q1(k,tt,Ve,ti),Ne=new J1(k,_e,tt,ti,Ve),Je=new K1(k,xe,Ee),Mt=new z1(Me),We=new cS(C,dt,ge,xe,ti,Mt),Ct=new PS(C,Me),mt=new dS,yt=new bS(ge),$e=new N1(C,dt,le,Ne,p,l),Ae=new SS(C,Ne,xe),yn=new LS(k,Ve,xe,le),ei=new F1(k,ge,Ve),jt=new X1(k,ge,Ve),Ve.programs=We.programs,C.capabilities=xe,C.extensions=ge,C.properties=Me,C.renderLists=mt,C.shadowMap=Ae,C.state=le,C.info=Ve}v!==Ki&&(D=new Z1(v,t.width,t.height,o,r,a));let Ft=new rp(C,k);function Ah(A){A.preventDefault(),Os("WebGLRenderer: Context Lost."),W=!0}function Rh(){Os("WebGLRenderer: Context Restored."),W=!1;let A=Ve.autoReset,G=Ae.enabled,$=Ae.autoUpdate,ne=Ae.needsUpdate,te=Ae.type;wh(),Ve.autoReset=A,Ae.enabled=G,Ae.autoUpdate=$,Ae.needsUpdate=ne,Ae.type=te}function Ch(A){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ym(A){let G=A.target;G.removeEventListener("dispose",ym),(function($){(function(ne){let te=Me.get(ne).programs;te!==void 0&&(te.forEach(function(fe){We.releaseProgram(fe)}),ne.isShaderMaterial&&We.releaseShaderCache(ne))})($),Me.remove($)})(G)}function Mm(A,G,$,ne){F!==null&&A.isNodeMaterial&&F.setObject(ne,A),T===!0&&Mt.setState(A,$,!1),A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=Xt,A.needsUpdate=!0,us(A,G,ne),A.side=cr,A.needsUpdate=!0,us(A,G,ne),A.side=ai):us(A,G,ne)}this.xr=Ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(de,ce,!1))},this.getSize=function(A){return A.set(de,ce)},this.setSize=function(A,G,$=!0){Ft.isPresenting?Pe("WebGLRenderer: Can't change size while VR device is presenting."):(de=A,ce=G,t.width=Math.floor(A*pe),t.height=Math.floor(G*pe),$===!0&&(t.style.width=A+"px",t.style.height=G+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,G))},this.getDrawingBufferSize=function(A){return A.set(de*pe,ce*pe).floor()},this.setDrawingBufferSize=function(A,G,$){de=A,ce=G,pe=$,t.width=Math.floor(A*$),t.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(v!==Ki){if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])}else Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,G,$,ne){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,G,$,ne),le.viewport(me.copy(Q).multiplyScalar(ae()).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,G,$,ne){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,G,$,ne),le.scissor(Z.copy(he).multiplyScalar(ae()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(A){le.setScissorTest(L=A)},this.setOpaqueSort=function(A){Te=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,$=!0){let ne=0;if(A){let te=!1;if(H!==null){let fe=H.texture.format;te=g.has(fe)}if(te){let fe=H.texture.type,ye=f.has(fe),Se=$e.getClearColor(),we=$e.getClearAlpha(),Oe=Se.r,it=Se.g,at=Se.b;ye?(b[0]=Oe,b[1]=it,b[2]=at,b[3]=we,k.clearBufferuiv(k.COLOR,0,b)):(_[0]=Oe,_[1]=it,_[2]=at,_[3]=we,k.clearBufferiv(k.COLOR,0,_))}else ne|=k.COLOR_BUFFER_BIT}G&&(ne|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(ne|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&k.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ah,!1),t.removeEventListener("webglcontextrestored",Rh,!1),t.removeEventListener("webglcontextcreationerror",Ch,!1),$e.dispose(),mt.dispose(),yt.dispose(),Ee.dispose(),Me.dispose(),dt.dispose(),Ne.dispose(),_e.dispose(),ti.dispose(),yn.dispose(),We.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Sm),Ft.removeEventListener("sessionend",Tm),vr.stop()},this.renderBufferDirect=function(A,G,$,ne,te,fe){G===null&&(G=ie);let ye=te.isMesh&&te.matrixWorld.determinantAffine()<0,Se=(function(et,bt,$t,ke,Ge){bt.isScene!==!0&&(bt=ie),Ee.resetTextureUnits();let Bi=bt.fog,Ih=ke.isMeshStandardMaterial||ke.isMeshLambertMaterial||ke.isMeshPhongMaterial?bt.environment:null,ds=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Xe.workingColorSpace,ps=ke.isMeshStandardMaterial||ke.isMeshLambertMaterial&&!ke.envMap||ke.isMeshPhongMaterial&&!ke.envMap,en=dt.get(ke.envMap||Ih,ps),Kr=ke.vertexColors===!0&&!!$t.attributes.color&&$t.attributes.color.itemSize===4,Mn=!!$t.attributes.tangent&&(!!ke.normalMap||ke.anisotropy>0),Dh=!!$t.morphAttributes.position,Jr=!!$t.morphAttributes.normal,bb=!!$t.morphAttributes.color,Nh=hn;ke.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Nh=C.toneMapping));let Im=$t.morphAttributes.position||$t.morphAttributes.normal||$t.morphAttributes.color,_b=Im!==void 0?Im.length:0,je=Me.get(ke),Sn=S.state.lights;if(T===!0&&(I===!0||et!==ue)){let vt=et===ue&&ke.id===se;Mt.setState(ke,et,vt)}let ki=!1,Oh=!1;ke.version===je.__version?je.needsLights&&je.lightsStateVersion!==Sn.state.version||Ge.isBatchedMesh&&je.batching===!1?ki=!0:Ge.isBatchedMesh||je.batching!==!0?Ge.isBatchedMesh&&je.batchingColor===!0&&Ge._colorsTexture===null||Ge.isBatchedMesh&&je.batchingColor===!1&&Ge._colorsTexture!==null||Ge.isInstancedMesh&&je.instancing===!1?ki=!0:Ge.isInstancedMesh||je.instancing!==!0?Ge.isSkinnedMesh&&je.skinning===!1?ki=!0:Ge.isSkinnedMesh||je.skinning!==!0?Ge.isInstancedMesh&&je.instancingColor===!0&&Ge.instanceColor===null||Ge.isInstancedMesh&&je.instancingColor===!1&&Ge.instanceColor!==null||Ge.isInstancedMesh&&je.instancingMorph===!0&&Ge.morphTexture===null||Ge.isInstancedMesh&&je.instancingMorph===!1&&Ge.morphTexture!==null||je.envMap!==en||ke.fog===!0&&je.fog!==Bi?ki=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===Mt.numPlanes&&je.numIntersection===Mt.numIntersection?je.vertexAlphas!==Kr||je.vertexTangents!==Mn||je.morphTargets!==Dh||je.morphNormals!==Jr||je.morphColors!==bb||je.morphTargetsCount!==_b||je.numLightProbeGrids!==Rm(S.state.lightProbeGridArray)?ki=!0:je.outputColorSpace===ds&&je.toneMapping===Nh||(Oh=!0):ki=!0:ki=!0:ki=!0:ki=!0:(ki=!0,je.__version=ke.version);let Kn=je.currentProgram;ki!==!0&&Oh!==!0||(Kn=Oh===!0?(function(vt,Di,Gi,fs,Nm){let br=Me.get(vt),Om=br.currentProgram.id+","+fs+","+Nm,gs=br.programVariants.get(Om);return gs===void 0?(gs=us(vt,Di,Gi),br.programVariants.set(Om,gs)):(br.currentProgram=gs,br.uniformsList=null,br.outputColorSpace=fs,br.toneMapping=Nm),gs})(ke,bt,Ge,ds,Nh):us(ke,bt,Ge),F&&ke.isNodeMaterial&&F.onUpdateProgram(ke,Kn,je));let Dm=!1,ms=!1,Fh=!1,_t=Kn.getUniforms(),Li=je.uniforms;if(le.useProgram(Kn.program)&&(Dm=!0,ms=!0,Fh=!0),ke.id!==se&&(se=ke.id,ms=!0),Dm||ue!==et){le.buffers.depth.getReversed()&&et.reversedDepth!==!0&&(et._reversedDepth=!0,et.updateProjectionMatrix()),_t.setValue(k,"projectionMatrix",et.projectionMatrix),_t.setValue(k,"viewMatrix",et.matrixWorldInverse);let vt=_t.map.cameraPosition;vt!==void 0&&vt.setValue(k,z.setFromMatrixPosition(et.matrixWorld)),xe.logarithmicDepthBuffer&&_t.setValue(k,"logDepthBufFC",2/(Math.log(et.far+1)/Math.LN2)),(ke.isMeshPhongMaterial||ke.isMeshToonMaterial||ke.isMeshLambertMaterial||ke.isMeshBasicMaterial||ke.isMeshStandardMaterial||ke.isShaderMaterial)&&_t.setValue(k,"isOrthographic",et.isOrthographicCamera===!0),ue!==et&&(ue=et,ms=!0,Fh=!0)}if(je.needsLights&&(Sn.state.sunShadowMap.length>0&&_t.setValue(k,"sunShadowMap",Sn.state.sunShadowMap,Ee),Sn.state.directionalShadowMap.length>0&&_t.setValue(k,"directionalShadowMap",Sn.state.directionalShadowMap,Ee),Sn.state.spotShadowMap.length>0&&_t.setValue(k,"spotShadowMap",Sn.state.spotShadowMap,Ee),Sn.state.pointShadowMap.length>0&&_t.setValue(k,"pointShadowMap",Sn.state.pointShadowMap,Ee)),Ge.isSkinnedMesh){_t.setOptional(k,Ge,"bindMatrix"),_t.setOptional(k,Ge,"bindMatrixInverse");let vt=Ge.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),_t.setValue(k,"boneTexture",vt.boneTexture,Ee))}Ge.isBatchedMesh&&(_t.setOptional(k,Ge,"batchingTexture"),_t.setValue(k,"batchingTexture",Ge._matricesTexture,Ee),_t.setOptional(k,Ge,"batchingIdTexture"),_t.setValue(k,"batchingIdTexture",Ge._indirectTexture,Ee),_t.setOptional(k,Ge,"batchingColorTexture"),Ge._colorsTexture!==null&&_t.setValue(k,"batchingColorTexture",Ge._colorsTexture,Ee));let Uh=$t.morphAttributes;if(Uh.position===void 0&&Uh.normal===void 0&&Uh.color===void 0||Je.update(Ge,$t,Kn),(ms||je.receiveShadow!==Ge.receiveShadow)&&(je.receiveShadow=Ge.receiveShadow,_t.setValue(k,"receiveShadow",Ge.receiveShadow)),(ke.isMeshStandardMaterial||ke.isMeshLambertMaterial||ke.isMeshPhongMaterial)&&ke.envMap===null&&bt.environment!==null&&(Li.envMapIntensity.value=bt.environmentIntensity),Li.dfgLUT!==void 0&&(Li.dfgLUT.value=DS()),ms){if(_t.setValue(k,"toneMappingExposure",C.toneMappingExposure),je.needsLights&&(xi=Fh,(Ii=Li).ambientLightColor.needsUpdate=xi,Ii.lightProbe.needsUpdate=xi,Ii.sunLights.needsUpdate=xi,Ii.sunLightShadows.needsUpdate=xi,Ii.directionalLights.needsUpdate=xi,Ii.directionalLightShadows.needsUpdate=xi,Ii.pointLights.needsUpdate=xi,Ii.pointLightShadows.needsUpdate=xi,Ii.spotLights.needsUpdate=xi,Ii.spotLightShadows.needsUpdate=xi,Ii.rectAreaLights.needsUpdate=xi,Ii.hemisphereLights.needsUpdate=xi),Bi&&ke.fog===!0&&Ct.refreshFogUniforms(Li,Bi),Ct.refreshMaterialUniforms(Li,ke,pe,ce,S.state.transmissionRenderTarget[et.id]),je.needsLights&&je.numLightProbeGrids>0){let vt=x,Di=0;for(let Gi of S.state.lightProbeGridArray)Gi.texture!==null&&(vt.textures[Di]=Gi.texture,vt.min[Di]=Gi.boundingBox.min,vt.max[Di]=Gi.boundingBox.max,vt.resolution[Di]=Gi.resolution,Di++);for(let Gi in vt)vt[Gi].length=Di;Li.probesSH.value=vt.textures,Li.probesMin.value=vt.min,Li.probesMax.value=vt.max,Li.probesResolution.value=vt.resolution}Ya.upload(k,Cm(je),Li,Ee)}var Ii,xi;if(ke.isShaderMaterial&&ke.uniformsNeedUpdate===!0&&(Ya.upload(k,Cm(je),Li,Ee),ke.uniformsNeedUpdate=!1),ke.isSpriteMaterial&&_t.setValue(k,"center",Ge.center),_t.setValue(k,"modelViewMatrix",Ge.modelViewMatrix),_t.setValue(k,"normalMatrix",Ge.normalMatrix),_t.setValue(k,"modelMatrix",Ge.matrixWorld),ke.uniformsGroups!==void 0){let vt=ke.uniformsGroups;for(let Di=0,Gi=vt.length;Di<Gi;Di++){let fs=vt[Di];yn.update(fs,Kn),yn.bind(fs,Kn)}}return Kn})(A,G,$,ne,te);le.setMaterial(ne,ye);let we=$.index,Oe=1;if(ne.wireframe===!0){if(we=_e.getWireframeAttribute($),we===void 0)return;Oe=2}let it=$.drawRange,at=$.attributes.position,Re=it.start*Oe,Qe=(it.start+it.count)*Oe;fe!==null&&(Re=Math.max(Re,fe.start*Oe),Qe=Math.min(Qe,(fe.start+fe.count)*Oe)),we!==null?(Re=Math.max(Re,0),Qe=Math.min(Qe,we.count)):at!=null&&(Re=Math.max(Re,0),Qe=Math.min(Qe,at.count));let Wt=Qe-Re;if(Wt<0||Wt===1/0)return;let St;ti.setup(te,ne,Se,$,we);let Tt=ei;if(we!==null&&(St=tt.get(we),Tt=jt,Tt.setIndex(St)),te.isMesh)ne.wireframe===!0?(le.setLineWidth(ne.wireframeLinewidth*ae()),Tt.setMode(k.LINES)):Tt.setMode(k.TRIANGLES);else if(te.isLine){let et=ne.linewidth;et===void 0&&(et=1),le.setLineWidth(et*ae()),te.isLineSegments?Tt.setMode(k.LINES):te.isLineLoop?Tt.setMode(k.LINE_LOOP):Tt.setMode(k.LINE_STRIP)}else te.isPoints?Tt.setMode(k.POINTS):te.isSprite&&Tt.setMode(k.TRIANGLES);if(te.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Tt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let et=te._multiDrawStarts,bt=te._multiDrawCounts,$t=te._multiDrawCount,ke=we?tt.get(we).bytesPerElement:1,Ge=Me.get(ne).currentProgram.getUniforms();for(let Bi=0;Bi<$t;Bi++)Ge.setValue(k,"_gl_DrawID",Bi),Tt.render(et[Bi]/ke,bt[Bi])}else if(te.isInstancedMesh)Tt.renderInstances(Re,Wt,te.count);else if($.isInstancedBufferGeometry){let et=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,bt=Math.min($.instanceCount,et);Tt.renderInstances(Re,Wt,bt)}else Tt.render(Re,Wt)},this.compile=function(A,G,$=null){$===null&&($=A),F!==null&&F.renderStart(A,G,$),S=yt.get($),S.init(G),P.push(S),$.traverseVisible(function(te){te.isLight&&te.layers.test(G.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),A!==$&&A.traverseVisible(function(te){te.isLight&&te.layers.test(G.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),I=this.localClippingEnabled,T=Mt.init(this.clippingPlanes,I),T===!0&&Mt.setGlobalState(this.clippingPlanes,G),F!==null&&Ae.render(S.state.shadowsArray,$,G);let ne=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let fe=te.material;if(fe)if(Array.isArray(fe))for(let ye=0;ye<fe.length;ye++){let Se=fe[ye];Mm(Se,$,G,te),ne.add(Se)}else Mm(fe,$,G,te),ne.add(fe)}),S=P.pop(),F!==null&&F.renderEnd(),ne},this.compileAsync=function(A,G,$=null){let ne=this.compile(A,G,$);return new Promise(te=>{function fe(){ne.forEach(function(ye){let Se=Me.get(ye).currentProgram;(Se===void 0||Se.isReady())&&ne.delete(ye)}),ne.size!==0?setTimeout(fe,10):te(A)}ge.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ph=null;function Sm(){vr.stop()}function Tm(){vr.start()}let vr=new g0;function Lh(A,G,$,ne){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let fe=G.isArrayCamera?E:J;if(!A.frustumCulled||A.intersectsFrustum(fe)){ne&&K.setFromMatrixPosition(A.matrixWorld).applyMatrix4(q);let ye=Ne.update(A),Se=A.material;Se.visible&&M.push(A,ye,Se,$,K.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let fe=G.isArrayCamera?E:J;if(!A.frustumCulled||A.intersectsFrustum(fe)){let ye=Ne.update(A),Se=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),K.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),K.copy(ye.boundingSphere.center)),K.applyMatrix4(A.matrixWorld).applyMatrix4(q)),Array.isArray(Se)){let we=ye.groups;for(let Oe=0,it=we.length;Oe<it;Oe++){let at=we[Oe],Re=Se[at.materialIndex];Re&&Re.visible&&M.push(A,ye,Re,$,K.z,at,G)}}else Se.visible&&M.push(A,ye,Se,$,K.z,null,G)}}}let te=A.children;for(let fe=0,ye=te.length;fe<ye;fe++)Lh(te[fe],G,$,ne)}function Em(A,G,$,ne){let{opaque:te,transmissive:fe,transparent:ye}=A;S.setupLightsView($),T===!0&&Mt.setGlobalState(C.clippingPlanes,$),ne&&le.viewport(me.copy(ne)),te.length>0&&Zo(te,G,$),fe.length>0&&Zo(fe,G,$),ye.length>0&&Zo(ye,G,$),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function wm(A,G,$,ne){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ne.id]===void 0){let at=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ne.id]=new Ti(1,1,{generateMipmaps:!0,type:at?un:Ki,minFilter:Yi,samples:Math.max(4,xe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let te=S.state.transmissionRenderTarget[ne.id],fe=ne.viewport||me;te.setSize(fe.z*C.transmissionResolutionScale,fe.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Se=C.getActiveCubeFace(),we=C.getActiveMipmapLevel();C.setRenderTarget(te),C.getClearColor(ee),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),O&&$e.render($);let Oe=C.toneMapping;C.toneMapping=hn;let it=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),S.setupLightsView(ne),T===!0&&Mt.setGlobalState(C.clippingPlanes,ne),Zo(A,$,ne),Ee.updateMultisampleRenderTarget(te),Ee.updateRenderTargetMipmap(te),ge.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Re=0,Qe=G.length;Re<Qe;Re++){let Wt=G[Re],{object:St,geometry:Tt,material:et,group:bt}=Wt;if(et.side===ai&&St.layers.test(ne.layers)){let $t=et.side;et.side=Xt,et.needsUpdate=!0,Am(St,$,ne,Tt,et,bt),et.side=$t,et.needsUpdate=!0,at=!0}}at===!0&&(Ee.updateMultisampleRenderTarget(te),Ee.updateRenderTargetMipmap(te))}C.setRenderTarget(ye,Se,we),C.setClearColor(ee,oe),it!==void 0&&(ne.viewport=it),C.toneMapping=Oe}function Zo(A,G,$){let ne=G.isScene===!0?G.overrideMaterial:null;for(let te=0,fe=A.length;te<fe;te++){let ye=A[te],{object:Se,geometry:we,group:Oe}=ye,it=ye.material;it.allowOverride===!0&&ne!==null&&(it=ne),Se.layers.test($.layers)&&Am(Se,G,$,we,it,Oe)}}function Am(A,G,$,ne,te,fe){F!==null&&te.isNodeMaterial&&F.setObject(A,te),A.onBeforeRender(C,G,$,ne,te,fe),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(C,G,$,ne,A,fe),te.transparent===!0&&te.side===ai&&te.forceSinglePass===!1?(te.side=Xt,te.needsUpdate=!0,C.renderBufferDirect($,G,ne,te,A,fe),te.side=cr,te.needsUpdate=!0,C.renderBufferDirect($,G,ne,te,A,fe),te.side=ai):C.renderBufferDirect($,G,ne,te,A,fe),A.onAfterRender(C,G,$,ne,te,fe)}function Rm(A){let G=0;for(let $ of A)$.texture!==null&&G++;return G}function us(A,G,$){G.isScene!==!0&&(G=ie);let ne=Me.get(A),te=S.state.lights,fe=S.state.shadowsArray,ye=te.state.version,Se=We.getParameters(A,te.state,fe,G,$,S.state.lightProbeGridArray),we=We.getProgramCacheKey(Se),Oe=ne.programs;ne.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,ne.fog=G.fog;let it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ne.envMap=dt.get(A.envMap||ne.environment,it),ne.envMapRotation=ne.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",ym),Oe=new Map,ne.programs=Oe,ne.programVariants=new Map);let at=Oe.get(we);if(at!==void 0){if(ne.currentProgram===at&&ne.lightsStateVersion===ye)return Pm(A,Se),at}else Se.uniforms=We.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,$,Se),A.onBeforeCompile(Se,C),at=We.acquireProgram(Se,we),Oe.set(we,at),ne.uniforms=Se.uniforms;let Re=ne.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Re.clippingPlanes=Mt.uniform),Pm(A,Se),ne.needsLights=(function(Qe){return Qe.isMeshLambertMaterial||Qe.isMeshToonMaterial||Qe.isMeshPhongMaterial||Qe.isMeshStandardMaterial||Qe.isShadowMaterial||Qe.isShaderMaterial&&Qe.lights===!0})(A),ne.lightsStateVersion=ye,ne.needsLights&&(Re.ambientLightColor.value=te.state.ambient,Re.lightProbe.value=te.state.probe,Re.sunLights.value=te.state.sun,Re.sunLightShadows.value=te.state.sunShadow,Re.directionalLights.value=te.state.directional,Re.directionalLightShadows.value=te.state.directionalShadow,Re.spotLights.value=te.state.spot,Re.spotLightShadows.value=te.state.spotShadow,Re.rectAreaLights.value=te.state.rectArea,Re.ltc_1.value=te.state.rectAreaLTC1,Re.ltc_2.value=te.state.rectAreaLTC2,Re.pointLights.value=te.state.point,Re.pointLightShadows.value=te.state.pointShadow,Re.hemisphereLights.value=te.state.hemi,Re.sunShadowMatrix.value=te.state.sunShadowMatrix,Re.sunShadowCascade.value=te.state.sunShadowCascade,Re.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Re.spotLightMatrix.value=te.state.spotLightMatrix,Re.spotLightMap.value=te.state.spotLightMap,Re.pointShadowMatrix.value=te.state.pointShadowMatrix),ne.numLightProbeGrids=Rm(S.state.lightProbeGridArray),ne.currentProgram=at,ne.uniformsList=null,at}function Cm(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Ya.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Pm(A,G){let $=Me.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Lm(A){let G=Me.get(A);return G.__readFormat===A.format&&G.__readType===A.type||(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=xe.textureFormatReadable(A.format),G.__typeReadable=xe.textureTypeReadable(A.type)),G}vr.setAnimationLoop(function(A){Ph&&Ph(A)}),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(A){Ph=A,Ft.setAnimationLoop(A),A===null?vr.stop():vr.start()},Ft.addEventListener("sessionstart",Sm),Ft.addEventListener("sessionend",Tm),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0)return void Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(W===!0)return;F!==null&&F.renderStart(A,G);let $=Ft.enabled===!0&&Ft.isPresenting===!0,ne=D!==null&&(H===null||$)&&D.begin(C,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ft.enabled!==!0||Ft.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(G),G=Ft.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,G,H),S=yt.get(A,P.length),S.init(G),S.state.textureUnits=Ee.getTextureUnits(),P.push(S),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?E.setFromArrayCamera(G):J.setFromProjectionMatrix(q,Od,G.reversedDepth),I=this.localClippingEnabled,T=Mt.init(this.clippingPlanes,I),M=mt.get(A,R.length),M.init(),R.push(M),this.info.render.frame++,Ft.enabled===!0&&Ft.isPresenting===!0){let fe=C.xr.getDepthSensingMesh();fe!==null&&Lh(fe,G,-1/0,C.sortObjects)}Lh(A,G,0,C.sortObjects),M.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&M.sort(Te,be),O=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,O&&$e.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),T===!0&&Mt.beginShadows();let te=S.state.shadowsArray;if(Ae.render(te,A,G),T===!0&&Mt.endShadows(),(ne&&D.hasRenderPass())===!1){let fe=M.opaque,ye=M.transmissive;if(S.setupLights(),G.isArrayCamera){let Se=G.cameras;if(ye.length>0)for(let we=0,Oe=Se.length;we<Oe;we++)wm(fe,ye,A,Se[we]);O&&$e.render(A);for(let we=0,Oe=Se.length;we<Oe;we++){let it=Se[we];Em(M,A,it,it.viewport)}}else ye.length>0&&wm(fe,ye,A,G),O&&$e.render(A),Em(M,A,G)}H!==null&&N===0&&(Ee.updateMultisampleRenderTarget(H),Ee.updateRenderTargetMipmap(H)),ne&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,G),ti.resetDefaultState(),se=-1,ue=null,P.pop(),P.length>0?(S=P[P.length-1],Ee.setTextureUnits(S.state.textureUnits),T===!0&&Mt.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,R.pop(),M=R.length>0?R[R.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,G,$){let ne=Me.get(A);ne.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Me.get(A.texture).__webglTexture=G,Me.get(A.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:$,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let $=Me.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,$=0){H=A,X=G,N=$;let ne=null,te=!1,fe=!1;if(A){let ye=Me.get(A);if(ye.__useDefaultFramebuffer!==void 0)return le.bindFramebuffer(k.FRAMEBUFFER,ye.__webglFramebuffer),me.copy(A.viewport),Z.copy(A.scissor),j=A.scissorTest,le.viewport(me),le.scissor(Z),le.setScissorTest(j),void(se=-1);if(ye.__webglFramebuffer===void 0)Ee.setupRenderTarget(A);else if(ye.__hasExternalTextures)Ee.rebindTextures(A,Me.get(A.texture).__webglTexture,Me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Oe=A.depthTexture;if(ye.__boundDepthTexture!==Oe){if(Oe!==null&&Me.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(A)}}let Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(fe=!0);let we=Me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ne=Array.isArray(we[G])?we[G][$]:we[G],te=!0):ne=A.samples>0&&Ee.useMultisampledRTT(A)===!1?Me.get(A).__webglMultisampledFramebuffer:Array.isArray(we)?we[$]:we,me.copy(A.viewport),Z.copy(A.scissor),j=A.scissorTest}else me.copy(Q).multiplyScalar(pe).floor(),Z.copy(he).multiplyScalar(pe).floor(),j=L;if($!==0&&(ne=U),le.bindFramebuffer(k.FRAMEBUFFER,ne)&&le.drawBuffers(A,ne),le.viewport(me),le.scissor(Z),le.setScissorTest(j),te){let ye=Me.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,ye.__webglTexture,$)}else if(fe){let ye=G;for(let Se=0;Se<A.textures.length;Se++){let we=Me.get(A.textures[Se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Se,we.__webglTexture,$,ye)}}else if(A!==null&&$!==0){let ye=Me.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,$)}se=-1},this.readRenderTargetPixels=function(A,G,$,ne,te,fe,ye,Se=0){if(!A||!A.isWebGLRenderTarget)return void Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye],Array.isArray(we)&&(we=we[0])),we){le.bindFramebuffer(k.FRAMEBUFFER,we);try{let Oe=A.textures[Se],it=Oe.format,at=Oe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Se);let Re=Lm(Oe);if(Re.__formatReadable===!1)return void Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)return void Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");G>=0&&G<=A.width-ne&&$>=0&&$<=A.height-te&&k.readPixels(G,$,ne,te,Pt.convert(it),Pt.convert(at),fe)}finally{let Oe=H!==null?Me.get(H).__webglFramebuffer:null;le.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,ne,te,fe,ye,Se=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye],Array.isArray(we)&&(we=we[0])),we){if(G>=0&&G<=A.width-ne&&$>=0&&$<=A.height-te){le.bindFramebuffer(k.FRAMEBUFFER,we);let Oe=A.textures[Se],it=Oe.format,at=Oe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Se);let Re=Lm(Oe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.bufferData(k.PIXEL_PACK_BUFFER,fe.byteLength,k.STREAM_READ),k.readPixels(G,$,ne,te,Pt.convert(it),Pt.convert(at),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Wt=H!==null?Me.get(H).__webglFramebuffer:null;le.bindFramebuffer(k.FRAMEBUFFER,Wt);let St=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bg(k,St,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,fe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Qe),k.deleteSync(St),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,$=0){let ne=Math.pow(2,-$),te=Math.floor(A.image.width*ne),fe=Math.floor(A.image.height*ne),ye=G!==null?G.x:0,Se=G!==null?G.y:0;Ee.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,ye,Se,te,fe),le.unbindTexture()},this.copyTextureToTexture=function(A,G,$=null,ne=null,te=0,fe=0){let ye,Se,we,Oe,it,at,Re,Qe,Wt,St=A.isCompressedTexture?A.mipmaps[fe]:A.image;if($!==null)ye=$.max.x-$.min.x,Se=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,Oe=$.min.x,it=$.min.y,at=$.isBox3?$.min.z:0;else{let en=Math.pow(2,-te);ye=Math.floor(St.width*en),Se=Math.floor(St.height*en),we=A.isDataArrayTexture?St.depth:A.isData3DTexture?Math.floor(St.depth*en):1,Oe=0,it=0,at=0}ne!==null?(Re=ne.x,Qe=ne.y,Wt=ne.z):(Re=0,Qe=0,Wt=0);let Tt=Pt.convert(G.format),et=Pt.convert(G.type),bt;G.isData3DTexture?(Ee.setTexture3D(G,0),bt=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ee.setTexture2DArray(G,0),bt=k.TEXTURE_2D_ARRAY):(Ee.setTexture2D(G,0),bt=k.TEXTURE_2D),le.activeTexture(k.TEXTURE0),le.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),le.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),le.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let $t=le.getParameter(k.UNPACK_ROW_LENGTH),ke=le.getParameter(k.UNPACK_IMAGE_HEIGHT),Ge=le.getParameter(k.UNPACK_SKIP_PIXELS),Bi=le.getParameter(k.UNPACK_SKIP_ROWS),Ih=le.getParameter(k.UNPACK_SKIP_IMAGES);le.pixelStorei(k.UNPACK_ROW_LENGTH,St.width),le.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St.height),le.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),le.pixelStorei(k.UNPACK_SKIP_ROWS,it),le.pixelStorei(k.UNPACK_SKIP_IMAGES,at);let ds=A.isDataArrayTexture||A.isData3DTexture,ps=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let en=Me.get(A),Kr=Me.get(G),Mn=Me.get(en.__renderTarget),Dh=Me.get(Kr.__renderTarget);le.bindFramebuffer(k.READ_FRAMEBUFFER,Mn.__webglFramebuffer),le.bindFramebuffer(k.DRAW_FRAMEBUFFER,Dh.__webglFramebuffer);for(let Jr=0;Jr<we;Jr++)ds&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Me.get(A).__webglTexture,te,at+Jr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Me.get(G).__webglTexture,fe,Wt+Jr)),k.blitFramebuffer(Oe,it,Oe+ye,it+Se,Re,Qe,Re+ye,Qe+Se,k.DEPTH_BUFFER_BIT,k.NEAREST);le.bindFramebuffer(k.READ_FRAMEBUFFER,null),le.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||Me.has(A)){let en=Me.get(A),Kr=Me.get(G);le.bindFramebuffer(k.READ_FRAMEBUFFER,V),le.bindFramebuffer(k.DRAW_FRAMEBUFFER,Y);for(let Mn=0;Mn<we;Mn++)ds?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,en.__webglTexture,te,at+Mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,en.__webglTexture,te),ps?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kr.__webglTexture,fe,Wt+Mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Kr.__webglTexture,fe),te!==0?k.blitFramebuffer(Oe,it,Oe+ye,it+Se,Re,Qe,Re+ye,Qe+Se,k.COLOR_BUFFER_BIT,k.NEAREST):ps?k.copyTexSubImage3D(bt,fe,Re,Qe,Wt+Mn,Oe,it,ye,Se):k.copyTexSubImage2D(bt,fe,Re,Qe,Oe,it,ye,Se);le.bindFramebuffer(k.READ_FRAMEBUFFER,null),le.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ps?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(bt,fe,Re,Qe,Wt,ye,Se,we,Tt,et,St.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(bt,fe,Re,Qe,Wt,ye,Se,we,Tt,St.data):k.texSubImage3D(bt,fe,Re,Qe,Wt,ye,Se,we,Tt,et,St):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,fe,Re,Qe,ye,Se,Tt,et,St.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,fe,Re,Qe,St.width,St.height,Tt,St.data):k.texSubImage2D(k.TEXTURE_2D,fe,Re,Qe,ye,Se,Tt,et,St);le.pixelStorei(k.UNPACK_ROW_LENGTH,$t),le.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ke),le.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),le.pixelStorei(k.UNPACK_SKIP_ROWS,Bi),le.pixelStorei(k.UNPACK_SKIP_IMAGES,Ih),fe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(bt),le.unbindTexture()},this.initRenderTarget=function(A){Me.get(A).__webglFramebuffer===void 0&&Ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ee.setTextureCube(A,0):A.isData3DTexture?Ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ee.setTexture2DArray(A,0):Ee.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){X=0,N=0,H=null,le.reset(),ti.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Od}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};function ap(n,e){if(e===Rd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Xa||e===_o){let t=n.getIndex();if(t===null){let a=[],s=n.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Xa)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function E0(n){let e=new Map,t=new Map,i=n.clone();return w0(n,i,function(r,a){e.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function w0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)w0(n.children[i],e.children[i],t)}var Uc=class extends cn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new zc(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wp(t)})}load(e,t,i,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Bn.extractUrlBase(e);s=Bn.resolveURL(c,this.path)}else s=Bn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Na(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===L0){try{s[Ye.KHR_BINARY_GLTF]=new Ap(e)}catch(u){r&&r(u);return}a=JSON.parse(s[Ye.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Np(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],m=a.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:s[u]=new hp;break;case Ye.KHR_DRACO_MESH_COMPRESSION:s[u]=new Rp(a,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:s[u]=new Cp;break;case Ye.KHR_MESH_QUANTIZATION:s[u]=new Pp;break;default:m.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,a){i.parse(e,t,r,a)})}};function NS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function At(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cp=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],vi);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new uo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ho(h),c.distance=u;break;case"spot":c=new co(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},hp=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return ri}extendParams(e,t,i){let r=[];e.color=new Ce(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],vi),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",a.baseColorTexture,wi))}return Promise.all(r)}},up=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},dp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(a,a)}return Promise.all(r)}},pp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},mp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},fp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],vi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,wi)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],vi),Promise.all(r)}},_p=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},xp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let a=i.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],vi),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,wi)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return At(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){let i=At(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Tp=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}},Ep=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,m=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,m,r.mode,r.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(d),h,u,m,r.mode,r.filter),d})})}else return null}},wp=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Oi.TRIANGLES&&c.mode!==Oi.TRIANGLE_STRIP&&c.mode!==Oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=i.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],m=c[0].count,d=[];for(let p of u){let v=new Le,g=new w,f=new It,b=new w(1,1,1),_=new Hs(p.geometry,p.material,m);for(let M=0;M<m;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,M),l.SCALE&&b.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,v.compose(g,f,b));let x=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];_.instanceColor=new Nn(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let R=_.geometry;x=new nt,x.name=R.name;for(let P in R.attributes)x.setAttribute(P,R.attributes[P]);for(let P in R.morphAttributes)x.morphAttributes[P]=R.morphAttributes[P];R.index!==null&&x.setIndex(R.index),x.morphTargetsRelative=R.morphTargetsRelative;for(let P of R.groups)x.addGroup(P.start,P.count,P.materialIndex);R.boundingBox!==null&&(x.boundingBox=R.boundingBox.clone()),R.boundingSphere!==null&&(x.boundingSphere=R.boundingSphere.clone()),x.drawRange.start=R.drawRange.start,x.drawRange.count=R.drawRange.count,x.userData=Object.assign({},R.userData),_.geometry=x}let S=l[M];x.setAttribute(M,new Nn(S.array,S.itemSize,S.normalized))}xt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},L0="glTF",To=12,A0={JSON:1313821514,BIN:5130562},Ap=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,To),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==L0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-To,a=new DataView(e,To),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===A0.JSON){let c=new Uint8Array(e,To+s,o);this.content=i.decode(c)}else if(l===A0.BIN){let c=To+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=Ip[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=Ip[h]||h.toLowerCase();if(s[h]!==void 0){let m=i.accessors[e.attributes[h]],d=Ja[m.componentType];c[u]=d.name,l[u]=m.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,m){r.decodeDracoFile(h,function(d){for(let p in d.attributes){let v=d.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}u(d)},o,c,vi,m)})})}},Cp=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Pp=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Bc=class extends on{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=i[a+s];return t}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(i-t)/h,m=u*u,d=m*u,p=e*c,v=p-c,g=-2*d+3*m,f=d-m,b=1-g,_=f-m+u;for(let x=0;x!==o;x++){let M=s[v+x+o],S=s[v+x+l]*h,R=s[p+x+o],P=s[p+x]*h;a[x]=b*M+_*S+g*R+f*P}return a}},OS=new It,Lp=class extends Bc{interpolate_(e,t,i,r){let a=super.interpolate_(e,t,i,r);return OS.fromArray(a).normalize().toArray(a),a}},Oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ja={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},R0={9728:Xi,9729:si,9984:yc,9985:Wa,9986:Or,9987:Yi},C0={33071:ja,33648:xc,10497:Ha},sp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ip={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},FS={CUBICSPLINE:void 0,LINEAR:Rc,STEP:Ad},op={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function US(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Lr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cr})),n.DefaultMaterial}function kr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function fn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zS(n,e,t){let i=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(n);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let m=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;s.push(m)}if(r){let m=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(m)}if(a){let m=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(m)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],m=c[2];return i&&(n.morphAttributes.position=h),r&&(n.morphAttributes.normal=u),a&&(n.morphAttributes.color=m),n.morphTargetsRelative=!0,n})}function BS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kS(n){let e,t=n.extensions&&n.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lp(t.attributes):e=n.indices+":"+lp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+lp(n.targets[i]);return e}function lp(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Dp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function GS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var VS=new Le,Np=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new NS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&s<98?(this.textureLoader=new lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new po(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Na(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:i,userData:{}};return kr(a,o,r),fn(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return i.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){i.load(Bn.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=sp[r.type],o=Ja[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new pt(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=sp[r.type],c=Ja[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,m=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,v,g;if(d&&d!==u){let f=Math.floor(m/d),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,_=t.cache.get(b);_||(v=new c(o,f*d,r.count*d/h),_=new Er(v,d/h),t.cache.add(b,_)),g=new nr(_,l,m%d/h,p)}else o===null?v=new c(r.count*l):v=new c(o,m,r.count*l),g=new pt(v,l,p);if(r.sparse!==void 0){let f=sp.SCALAR,b=Ja[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new b(s[1],_,r.sparse.count*f),S=new c(s[2],x,r.sparse.count*l);o!==null&&(g=new pt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,P=M.length;R<P;R++){let D=M[R];if(g.setX(D,S[R*l]),l>=2&&g.setY(D,S[R*l+1]),l>=3&&g.setZ(D,S[R*l+2]),l>=4&&g.setW(D,S[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=i.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let m=(a.samplers||{})[s.sampler]||{};return h.magFilter=R0[m.magFilter]||si,h.minFilter=R0[m.minFilter]||Yi,h.wrapS=C0[m.wrapS]||Ha,h.wrapT=C0[m.wrapT]||Ha,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xi&&h.minFilter!==si,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)h=i.getDependency("bufferView",s.bufferView).then(function(m){return new Promise(function(d,p){t.parse(m,d,p)})});else{if(s.bufferView!==void 0)l=i.getDependency("bufferView",s.bufferView).then(function(m){c=!0;let d=new Blob([m],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(m){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let f=new Bt(g);f.needsUpdate=!0,d(f)}),t.load(Bn.resolveURL(m,a.path),v,void 0,p)})})}let u=h.then(function(m){return c===!0&&o.revokeObjectURL(l),fn(m,s),m.userData.mimeType=s.mimeType||GS(s.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),m});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){let a=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),a.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Aa,di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new rr,di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||a||s){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Lr}loadMaterial(e){let t=this,i=this.json,r=this.extensions,a=i.materials[e],s,o={},l=a.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let u=r[Ye.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let m=u.baseColorFactor;o.color.setRGB(m[0],m[1],m[2],vi),o.opacity=m[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,wi)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=ai);let h=a.alphaMode||op.OPAQUE;if(h===op.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===op.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==ri&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new re(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==ri&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==ri){let u=a.emissiveFactor;o.emissive=new Ce().setRGB(u[0],u[1],u[2],vi)}return a.emissiveTexture!==void 0&&s!==ri&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,wi)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),fn(u,a),t.associations.set(u,{materials:e}),a.extensions&&kr(r,u,a),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function a(o){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return P0(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=kS(c),u=r[h];if(u)s.push(u.promise);else{let m;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?m=a(c):m=P0(new nt,c,t),c.mode===Oi.TRIANGLE_STRIP?m=m.then(d=>ap(d,_o)):c.mode===Oi.TRIANGLE_FAN&&(m=m.then(d=>ap(d,Xa))),r[h]={primitive:c,promise:m},s.push(m)}}return Promise.all(s)}loadMesh(e){let t=this,i=this.json,r=this.extensions,a=i.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?US(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let v=h[d],g=s[d],f,b=c[d];if(g.mode===Oi.TRIANGLES||g.mode===Oi.TRIANGLE_STRIP||g.mode===Oi.TRIANGLE_FAN||g.mode===void 0){let _=a.isSkinnedMesh===!0,x=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=_&&x?new Gs(v,b):new Nt(v,b),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(g.mode===Oi.LINES)f=new Ar(v,b);else if(g.mode===Oi.LINE_STRIP)f=new wr(v,b);else if(g.mode===Oi.LINE_LOOP)f=new Ws(v,b);else if(g.mode===Oi.POINTS)f=new qs(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&BS(f,a),f.name=t.createUniqueName(a.name||"mesh_"+e),fn(f,a),g.extensions&&kr(r,f,g),t.assignFinalMaterial(f),u.push(f)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return a.extensions&&kr(r,u[0],a),u[0];let m=new Wi;a.extensions&&kr(r,m,a),t.associations.set(m,{meshes:e});for(let d=0,p=u.length;d<p;d++)m.add(u[d]);return m})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Lt(dn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Ir(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),fn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let m=new Le;a!==null&&m.fromArray(a.array,c*16),l.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Vs(o,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,m=r.channels.length;u<m;u++){let d=r.channels[u],p=r.samplers[d.sampler],v=d.target,g=v.node,f=r.parameters!==void 0?r.parameters[p.input]:p.input,b=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let m=u[0],d=u[1],p=u[2],v=u[3],g=u[4],f=[];for(let _=0,x=m.length;_<x;_++){let M=m[_],S=d[_],R=p[_],P=v[_],D=g[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let C=i._createAnimationTracks(M,S,R,P,D);if(C)for(let W=0;W<C.length;W++)f.push(C[W])}let b=new Da(a,void 0,f);return fn(b,r),b})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){let s=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],a=i._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)s.push(i.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],m=c[2];m!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(m,VS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new w().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Ea:c.length>1?h=new Wi:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,m=c.length;u<m;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),fn(h,a),a.extensions&&kr(i,h,a),a.matrix!==void 0){let u=new Le;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,a=new Wi;i.name&&(a.name=r.createUniqueName(i.name)),fn(a,i),i.extensions&&kr(t,a,i);let s=i.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let m=l[h];m.parent!==null?a.add(E0(m)):a.add(m)}let c=h=>{let u=new Map;for(let[m,d]of r.associations)(m instanceof di||m instanceof Bt)&&u.set(m,d);return h.traverse(m=>{let d=r.associations.get(m);d!=null&&u.set(m,d)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,i,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}dr[a.path]===dr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(dr[a.path]){case dr.weights:h=Un;break;case dr.rotation:h=ln;break;case dr.translation:case dr.scale:h=zn;break;default:i.itemSize===1?h=Un:h=zn;break}let u=r.interpolation!==void 0?FS[r.interpolation]:Rc,m=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let v=new h(l[d]+"."+dr[a.path],t.array,m,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),s.push(v)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Dp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof ln?Lp:Bc;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HS(n,e,t){let i=e.attributes,r=new Dt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let h=Dp(Ja[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new w,l=new w;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let m=t.json.accessors[u.POSITION],d=m.min,p=m.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),m.normalized){let v=Dp(Ja[m.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;let s=new ui;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=s}function P0(n,e,t){let i=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){n.setAttribute(o,l)})}for(let s in i){let o=Ip[s]||s.toLowerCase();o in n.attributes||r.push(a(i[s],o))}if(e.indices!==void 0&&!n.index){let s=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(s)}return Xe.workingColorSpace!==vi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),fn(n,e),HS(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?zS(n,e.targets,t):n})}var I0={type:"change"},Fp={type:"start"},N0={type:"end"},kc=new sn,D0=new Si,jS=Math.cos(70*dn.DEG2RAD),Vt=new w,bi=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Op=1e-6,Gc=class extends mo{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:or.ROTATE,MIDDLE:or.DOLLY,RIGHT:or.PAN},this.touches={ONE:lr.ROTATE,TWO:lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new It,this._lastTargetPosition=new w,this._quat=new It().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ba,this._sphericalDelta=new Ba,this._scale=1,this._panOffset=new w,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new w,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qS.bind(this),this._onPointerDown=WS.bind(this),this._onPointerUp=XS.bind(this),this._onContextMenu=eT.bind(this),this._onMouseWheel=JS.bind(this),this._onKeyDown=$S.bind(this),this._onTouchStart=ZS.bind(this),this._onTouchMove=QS.bind(this),this._onMouseDown=YS.bind(this),this._onMouseMove=KS.bind(this),this._interceptControlDown=tT.bind(this),this._interceptControlUp=iT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=st.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(I0),this.update(),this.state=st.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=bi:i>Math.PI&&(i-=bi),r<-Math.PI?r+=bi:r>Math.PI&&(r-=bi),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Vt.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(kc.origin.copy(this.object.position),kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kc.direction))<jS?this.object.lookAt(this.target):(D0.setFromNormalAndCoplanarPoint(this.object.up,this.target),kc.intersectPlane(D0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Op||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Op||this._lastTargetPosition.distanceToSquared(this.target)>Op?(this.dispatchEvent(I0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?bi/60*this.autoRotateSpeed*e:bi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Vt.copy(r).sub(this.target);let a=Vt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(bi*this._rotateDelta.x/t.clientHeight),this._rotateUp(bi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(bi*this._rotateDelta.x/t.clientHeight),this._rotateUp(bi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function WS(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function XS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(N0),this.state=st.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function YS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case or.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=st.DOLLY;break;case or.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=st.ROTATE}break;case or.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Fp)}function KS(n){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function JS(n){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(n.preventDefault(),this.dispatchEvent(Fp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(N0))}function $S(n){this.enabled!==!1&&this._handleKeyDown(n)}function ZS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case lr.ROTATE:if(this.enableRotate===!1){this.state=st.NONE;break}this._handleTouchStartRotate(n),this.state=st.TOUCH_ROTATE;break;case lr.PAN:if(this.enablePan===!1){this.state=st.NONE;break}this._handleTouchStartPan(n),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case lr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=st.TOUCH_DOLLY_PAN;break;case lr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Fp)}function QS(n){switch(this._trackPointer(n),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=st.NONE}}function eT(n){this.enabled!==!1&&n.preventDefault()}function tT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nT=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],rT=["#vistas",".barra","#pasos","#b-sonido"],aT=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],O0=["#pasos"];function F0({camara:n,controles:e,lienzo:t,mallas:i,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:h=!1,cambio:u=()=>{}}){let m={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function d(){let j=t.getBoundingClientRect();if(!j.width||!j.height)return null;let ee=Te=>{let be=document.querySelector(Te);if(!be||be.hidden||be.closest("[hidden]"))return null;let Q=be.getBoundingClientRect(),he=j.left+j.width*.3,L=j.right-j.width*.3;return Q.width&&Q.height&&Q.right>he&&Q.left<L&&Q.bottom>j.top&&Q.top<j.bottom?Q:null},oe=j.top+j.height*.5,de=Te=>(Te.top+Te.bottom)/2,ce=Te=>{let be=0,Q=j.height;for(let he of rT){let L=O0.includes(he);if(L&&!Te)continue;let J=ee(he);J&&(L?de(J)<oe:J.top-j.top<j.height*.5)&&(be=Math.max(be,J.bottom-j.top+6))}for(let he of aT){let L=O0.includes(he);if(L&&!Te)continue;let J=ee(he);J&&(L?de(J)>=oe:J.bottom-j.top>j.height*.5)&&(Q=Math.min(Q,J.top-j.top-6))}return{a:be,b:Q}},pe=ce(!0);return pe.b-pe.a<j.height*.3&&(pe=ce(!1)),pe.b-pe.a<j.height*.3?{a:0,b:j.height}:pe}function p(){let j=t.clientWidth,ee=t.clientHeight;if(!(!j||!ee)){if(m.a<=.5&&Math.abs(m.b-ee)<=.5)n.clearViewOffset(),n.aspect=j/ee,m.puesto=!1;else{let oe=Math.max(1,m.b-m.a);n.aspect=j/oe,n.setViewOffset(j,oe,0,-m.a,j,ee),m.puesto=!0}m.aspecto=n.aspect,n.updateProjectionMatrix(),u()}}function v(j){if(j-m.t>160){m.t=j;let ce=d();ce&&(m.b||(m.a=ce.a,m.b=ce.b),m.ta=ce.a,m.tb=ce.b)}let ee=(ce,pe)=>Math.abs(ce-pe)<.5,oe=ee(m.a,m.ta)?m.ta:m.a+(m.ta-m.a)*.22,de=ee(m.b,m.tb)?m.tb:m.b+(m.tb-m.b)*.22;(oe!==m.a||de!==m.b||Math.abs(n.aspect-m.aspecto)>1e-6)&&(m.a=oe,m.b=de,p())}function g(){m.a=0,m.b=0,m.t=-1e9,m.puesto&&(n.clearViewOffset(),m.puesto=!1)}let f=new sr,b=new w,_=new w,x=new Dt,M={rescates:0,dobles:0},S=!1,R=0,P=0,D=-1e9,C=new w(1e9,0,0);function W(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function F(j,ee,oe){_.subVectors(ee,j);let de=_.length();return f.set(j,_.divideScalar(de)),f.near=0,f.far=de,f.intersectObjects(oe,!1).length}function U(j=i(),ee=n.position){if(!j.length)return!1;for(let oe of nT)if(b.copy(ee).addScaledVector(oe,4),F(b,ee,j)<=F(ee,b,j))return!1;return!0}function V(j=i()){return j.length?(n.getWorldDirection(_),f.set(n.position,_),f.near=0,f.far=c,f.intersectObjects(j,!1).length>0):!1}function Y(){let j=i(),ee=new Dt,oe=new w,de=new sr,ce={dentro:null,pegada:null};for(let pe of j){if(ee.setFromObject(pe),ee.isEmpty())continue;let Te=ee.max.x-ee.min.x>.03&&ee.max.z-ee.min.z>.03;ee.getCenter(oe),de.set(oe.clone().setY(ee.max.y+.05),new w(0,-1,0));let be=de.intersectObject(pe,!1)[0];de.set(oe.clone().setY(ee.min.y-.05),new w(0,1,0));let Q=de.intersectObject(pe,!1)[0];if(be){if(!ce.pegada&&Te&&(ce.pegada={p:[be.point.x+5e-4,be.point.y+.012,be.point.z],t:[be.point.x,be.point.y-.2,be.point.z]}),!ce.dentro&&Q&&be.point.y-Q.point.y>.004){let he=be.point.clone().lerp(Q.point,.5);U(j,he)&&(ce.dentro={p:he.toArray(),t:[he.x+.1,he.y-.08,he.z+.08]})}if(ce.dentro&&ce.pegada)break}}return ce}let X=(j,ee)=>!!o({clientX:j,clientY:ee}),N=()=>n.position.distanceTo(e.target);function H(j){if(h&&v(j),e.enablePan&&j-D>2e3){D=j,x.makeEmpty();for(let oe of i())x.expandByObject(oe)}if(e.enablePan&&!x.isEmpty()&&e.target.clamp(x.min,x.max),S||!s()||j-R<220||(R=j,C.distanceToSquared(n.position)<1e-10&&!P))return;C.copy(n.position);let ee=i();U(ee)||V(ee)?++P>=2&&(P=0,M.rescates++,a()):P=0}e.addEventListener("start",()=>{S=!0}),e.addEventListener("end",()=>{S=!1,C.set(1e9,0,0)});let se=new Set,ue=null,me=null;t.addEventListener("pointerdown",j=>{se.add(j.pointerId),ue=se.size===1?{x:j.clientX,y:j.clientY,t:performance.now(),id:j.pointerId}:null,se.size>1&&(me=null)});let Z=j=>{se.delete(j.pointerId),ue?.id===j.pointerId&&(ue=null)};return t.addEventListener("pointercancel",Z),t.addEventListener("pointerup",j=>{let ee=ue;Z(j);let oe=performance.now();if(!ee||ee.id!==j.pointerId||oe-ee.t>300||Math.hypot(j.clientX-ee.x,j.clientY-ee.y)>10){me=null;return}if(me&&oe-me.t<380&&Math.hypot(j.clientX-me.x,j.clientY-me.y)<36){me=null,o(j)&&setTimeout(()=>{s()!==!1&&(M.dobles++,a())},0);return}me=o(j)?{x:j.clientX,y:j.clientY,t:oe}:null}),W(),Object.assign(M,{limites:W,revisar:H,sinMarco:g,dentro:U,pegada:V,posesDePrueba:Y,libreEn:X,distancia:N,marco:()=>({a:m.a,b:m.b}),medirMarco:d})}function Up(n){let e=n.object,t=e.position.clone(),i=n.target.clone(),r=n.enableDamping;n.enableDamping=!1,n.update(),e.position.copy(t),n.target.copy(i),n.update(),e.lookAt(i),n.enableDamping=r}var Vn=new Lt;function zp(n,e,t,i=.9){let r=new Dt;for(let m of e)m&&r.expandByObject(m);if(r.isEmpty())return null;let a=r.getCenter(new w),s=new w(...t).normalize(),o=[];for(let m=0;m<8;m++)o.push(new w(m&1?r.max.x:r.min.x,m&2?r.max.y:r.min.y,m&4?r.max.z:r.min.z));Vn.fov=n.fov,Vn.aspect=n.aspect,Vn.near=.005,Vn.far=20,Vn.updateProjectionMatrix();let l=new w,c=m=>(Vn.position.copy(a).addScaledVector(s,m),Vn.lookAt(a),Vn.updateMatrixWorld(),o.every(d=>(l.copy(d).project(Vn),l.z<1&&Math.abs(l.x)<=i&&Math.abs(l.y)<=i))),h=.02,u=5;for(let m=0;m<32;m++){let d=(h+u)/2;c(d)?u=d:h=d}return{p:a.clone().addScaledVector(s,u),t:a,d:u}}function U0(n){let e=new Set,t=!1;n.addEventListener("pointerdown",r=>{t||(r.isPrimary&&e.clear(),e.add(r.pointerId))},!0);let i=r=>e.delete(r.pointerId);return addEventListener("pointerup",i,!0),addEventListener("pointercancel",i,!0),{reenviando:()=>t,otros:r=>[...e].some(a=>a!==r.pointerId),pasarAOrbita({id:r,x:a,y:s},o="touch"){t=!0;try{n.dispatchEvent(new PointerEvent("pointerdown",{pointerId:r,pointerType:o,isPrimary:!0,clientX:a,clientY:s,button:0,buttons:1,bubbles:!0,cancelable:!0}))}catch{}finally{t=!1}}}}function z0(n,e){return Object.fromEntries(e.map(t=>[t,n[t]]))}var Vc=["ligera","media","alta"],Hc={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},sT=1e3/24,oT=1e3/12,lT=45,cT=250,hT=3e3;function uT(n){try{let e=n?.getExtension("WEBGL_debug_renderer_info");return String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n?.getParameter(n.RENDERER)||"")}catch{return""}}var dT=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,pT=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function mT(){try{let n=document.createElement("canvas");n.width=n.height=1;let e=n.getContext("webgl2")||n.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function fT({gl:n,nav:e=globalThis.navigator||{}}={}){let t=uT(n),i=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return dT.test(t)?(s="ligera",o=`dibujo por software (${t})`):i&&i<=2?(s="ligera",o=`memoria de ${i} GB`):pT.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(i&&i<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":i&&i<=4?`memoria de ${i} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:i??null,nucleos:r}}function B0({renderer:n,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let i=new URLSearchParams(t).get("calidad"),r=Vc.includes(i)?i:null,a=fT({gl:n?.getContext?.()||mT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return Hc[s.nivel]},dpr(p=globalThis.devicePixelRatio||1){return Math.min(p,Hc[s.nivel].dpr)},dprCampo(p=globalThis.devicePixelRatio||1){return Math.min(p,Hc[s.nivel].dprCampo)},poner:u,bajar:m,cuadro:d,cps:0},o=0,l=[],c=0;function h(p=!1){let v=Hc[s.nivel];if(zm({holgura:v.holgura,cuadros:v.cuadros}),!p)try{e?.(v,s)}catch(g){console.warn("calidad:",g)}}function u(p,v=""){return!Vc.includes(p)||p===s.nivel?!1:(s.nivel=p,s.historia.push({nivel:p,razon:v,t:Math.round(performance.now())}),h(),!0)}function m(p="cuadros lentos"){let v=Vc.indexOf(s.nivel);return v>0?u(Vc[v-1],p):!1}function d(p=performance.now()){let v=p-o;if(o=p,!(v>0)||v>cT||(l.push(v),l.length<lT))return;let g=[...l].sort((b,_)=>b-_),f=g[g.length>>1];s.cps=Math.round(1e3/f),l=[],!(s.forzada||p-c<hT)&&(f>oT&&s.nivel!=="ligera"?(c=p,u("ligera",`${s.cps} cuadros por segundo`)):f>sT&&(c=p,m(`${s.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=s,s}function k0(n,e){let t=0;return n?.traverse?.(i=>{for(let r of[].concat(i.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let h=e/Math.max(l,c),u=document.createElement("canvas");u.width=Math.max(1,Math.round(l*h)),u.height=Math.max(1,Math.round(c*h)),u.getContext("2d").drawImage(o,0,0,u.width,u.height),s.image=u,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Bp(n,e){let t=0;return n?.traverse?.(i=>{if(i.userData?.cvContornoJunto){i.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!i.userData?.cvContorno)return;let r=i.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=i.scale.clone();i.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);i.visible!==o&&(i.visible=o),o||t++}),t}function G0(n,e,t){var r,a;if(!n||!e)return;if(!n.userData.cvDetalles||n.userData.cvDetallesN!==n.children.length){let s=[];n.traverse(o=>{(o.userData?.cv_detalle||/_detalle/.test(o.name))&&s.push(o)}),n.userData.cvDetalles=s,n.userData.cvDetallesN=n.children.length}let i=e.position;for(let s of n.userData.cvDetalles)(r=s.userData).cvVisible??(r.cvVisible=s.visible),s.visible=s.userData.cvVisible&&(t===1/0||s.getWorldPosition((a=s.userData).cvPos||(a.cvPos=s.position.clone())).distanceTo(i)<t)}var V0=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(n),a,s=WebAssembly.instantiate(r,{}).then(function(f){a=f.instance,a.exports.__wasm_call_ctors()});function o(f){for(var b=new Uint8Array(f.length),_=0;_<f.length;++_){var x=f.charCodeAt(_);b[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<f.length;++_)b[M++]=b[_]<60?i[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,M)}function l(f,b,_,x,M,S,R){var P=f.exports.sbrk,D=x+3&-4,C=P(D*M),W=P(S.length),F=new Uint8Array(f.exports.memory.buffer);F.set(S,W);var U=b(C,x,M,W,S.length);if(U==0&&R&&R(C,D,M),_.set(F.subarray(C,C+x*M)),P(C-P(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],m=0;function d(f){var b={object:new Worker(f),pending:0,requests:{}};return b.object.onmessage=function(_){var x=_.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function p(f){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(_),M=u.length;M<f;++M)u[M]=d(x);for(var M=f;M<u.length;++M)u[M].object.postMessage({});u.length=f,URL.revokeObjectURL(x)}function v(f,b,_,x,M){for(var S=u[0],R=1;R<u.length;++R)u[R].pending<S.pending&&(S=u[R]);return new Promise(function(P,D){var C=new Uint8Array(_),W=++m;S.pending+=f,S.requests[W]={resolve:P,reject:D},S.object.postMessage({id:W,count:f,size:b,source:C,mode:x,filter:M},[C.buffer])})}function g(f){var b=f.data;self.ready.then(function(_){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],x,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:b.id,count:b.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(f){p(f)},decodeVertexBuffer:function(f,b,_,x,M){l(a,a.exports.meshopt_decodeVertexBuffer,f,b,_,x,a.exports[c[M]])},decodeIndexBuffer:function(f,b,_,x){l(a,a.exports.meshopt_decodeIndexBuffer,f,b,_,x)},decodeIndexSequence:function(f,b,_,x){l(a,a.exports.meshopt_decodeIndexSequence,f,b,_,x)},decodeGltfBuffer:function(f,b,_,x,M,S){l(a,a.exports[h[M]],f,b,_,x,a.exports[c[S]])},decodeGltfBufferAsync:function(f,b,_,x,M){return u.length>0?v(f,b,_,h[x],c[M]):s.then(function(){var S=new Uint8Array(f*b);return l(a,a.exports[h[x]],S,f,b,_,a.exports[c[M]]),S})}}})();var H0=20,gT=n=>n<=1800,Hp=(n,e)=>gT(e)&&n.planos&&n.celulas?.length?n.planos.filter(t=>t.capa>0):[],j0=(n,e)=>Hp(n,e).length>0,vT=24,bT=window.requestIdleCallback?n=>requestIdleCallback(n,{timeout:400}):n=>setTimeout(n,60),wo=7,Eo=[0,1.9,3.8,7.6,15.2,30.4,60.8],_T=[...Eo.slice(1),121.6],Wc=jm();function Yt(n,e=n){return Gm(n,e)}function kp(n,e,t){let i=n.getContext("2d");if(i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="copy",i.globalAlpha=1,i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",Wc){i.filter=`blur(${t.toFixed(2)}px)`,i.drawImage(e,0,0,n.width,n.height),i.filter="none";return}let r=Math.max(1,t*1.4),a=Yt(Math.max(2,Math.round(e.width/r)),Math.max(2,Math.round(e.height/r)));a.getContext("2d").drawImage(e,0,0,a.width,a.height),i.drawImage(a,0,0,n.width,n.height)}function jc(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function W0(n,e,t,i,r,a,s,o){let l=i*.42,c=e/(2*t),h=Math.floor((-r-c)/l)-1,u=Math.floor((-r+c)/l)+1,m=Math.floor((-a-c)/l)-1,d=Math.floor((-a+c)/l)+1;for(let p=h;p<=u;p++)for(let v=m;v<=d;v++){let g=(p+jc(p,v,s))*l,f=(v+jc(v,p,s+1))*l,b=l*(.55+.6*jc(p,v,s+2));o(e/2-(g+r)*t,e/2-(f+a)*t,b*t,jc(p,v,s+3))}}var q0=new Map;function X0(n){let e=q0.get(n);if(e)return e;e=Yt(n);let t=e.getContext("2d"),i=t.createImageData(n,n),r=i.data,a=12345;for(let s=0;s<r.length;s+=4){a=Math.imul(a,1664525)+1013904223>>>0;let o=a/4294967296;a=Math.imul(a,1664525)+1013904223>>>0;let l=(o+a/4294967296)/2,c=Math.round(128+(l-.5)*120);r[s]=r[s+1]=r[s+2]=c,r[s+3]=255}return t.putImageData(i,0,0),q0.set(n,e),e}function Gp(n,e=[],t=!0){e[0]=n;let i=n.width,r=n.height;for(let a=1;a<wo;a++){i=Math.max(2,Math.ceil(i/2)),r=Math.max(2,Math.ceil(r/2));let s=e[a];(!s||s.width!==i||s.height!==r)&&(s=e[a]=Yt(i,r));let o=s.getContext("2d");o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="copy",o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",Wc&&t&&(o.filter="blur(0.7px)"),o.drawImage(e[a-1],0,0,i,r),Wc&&t&&(o.filter="none")}return e}function xT(n,e,t,i,r,a,s,o=1,l=Eo){let c=0;for(;c+1<wo&&l[c+1]<=t;)c++;let h=c+1<wo?Math.max(0,(t-l[c])/(l[c+1]-l[c])):0,u=m=>n.drawImage(m,i,r,a,s);n.globalAlpha=o,u(e[c]),h>.02&&(n.globalAlpha=o*h,u(e[c+1])),n.globalAlpha=1}var Y0=new Map;function $0(n,e,t,i,r,a,s,o){if(i<.02||!t){n.drawImage(e,r,a,s,o);return}if(i>.98){n.drawImage(t,r,a,s,o);return}let l=`${e.width}x${e.height}`,c=Y0.get(l);c||Y0.set(l,c=Yt(e.width,e.height));let h=c.getContext("2d");h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="copy",h.globalAlpha=1-i,h.drawImage(e,0,0),h.globalCompositeOperation="lighter",h.globalAlpha=i,h.imageSmoothingEnabled=!0,h.drawImage(t,0,0,c.width,c.height),h.globalCompositeOperation="source-over",h.globalAlpha=1,n.drawImage(c,r,a,s,o)}function yT(n,e,t,i,r,a,s,o){let l=0;for(;l+1<wo&&o[l+1]<=t;)l++;let c=l+1<wo?Math.max(0,Math.min(1,(t-o[l])/(o[l+1]-o[l]))):0;$0(n,e[l],e[l+1],c,i,r,a,s)}function Vp(n,e,t){for(t<.999&&(n.globalCompositeOperation="source-over",n.fillStyle=`rgba(0,0,0,${(1-t).toFixed(4)})`,n.fillRect(0,0,e,e));t>1.001;){let i=Math.min(t,2);n.globalCompositeOperation="lighter",n.globalAlpha=i-1,n.drawImage(n.canvas,0,0),n.globalAlpha=1,t/=i}}var K0=n=>{let e=Math.round(Math.min(1,Math.abs(n))*255);return`rgb(${e},${e},${e})`};function J0(n,e,t){t>.002?(n.globalCompositeOperation="lighter",n.fillStyle=K0(t),n.fillRect(0,0,e,e)):t<-.002&&(n.globalCompositeOperation="difference",n.fillStyle="#fff",n.fillRect(0,0,e,e),n.globalCompositeOperation="lighter",n.fillStyle=K0(t),n.fillRect(0,0,e,e),n.globalCompositeOperation="difference",n.fillStyle="#fff",n.fillRect(0,0,e,e))}function MT(n,e,t,i){n.globalAlpha=1,Vp(n,e,t),i>=1?(J0(n,e,-.5*(i-1)/i),Vp(n,e,i)):(Vp(n,e,i),J0(n,e,.5*(1-i))),n.globalCompositeOperation="source-over"}var qc=class{constructor(e){this.c=e,this.gv=zh(e),this.g=this.gv,this.sal=null,this.D=0,this.baldosas=new Map,this.F=null,this.claveF=null,this.nivelesF=[],this.piramideLista=!1,this.vinetas=new Map,this.tmp=[],this.dibujadas=0,this.texturas=$r,this.fotos=Qr,this.vPlanos=ea,this.planos=new Map,this.Fp=[null,null,null],this.FpM=[null,null,null],this.nivelesP=[null,[],[]],this.capaHecha=[null,{},{}],this.capas=[]}tamano(e){if(e===this.D)return;this.D=e,this.c.width=this.c.height=e;for(let i of[...this.baldosas.values(),...this.planos.values(),...this.vinetas.values(),...this.tmp,this.F,...this.nivelesF,...this.Fp,...this.FpM,...this.nivelesP.flat(),...this.bordes||[],this.polvoC,this._mancha,this.sal])Vm(i);this._mancha=null,this.blando&&(this.sal=Yt(e),this.g=zh(this.sal)),this.max=e>760?14:vT,this.P=Math.ceil(e/10),this.baldosas.clear(),this.vinetas.clear(),this.tmp=[],this.planos.clear(),this.F=Yt(e+2*this.P),this.claveF=null,this.nivelesF=[];let t=Math.ceil((e+2*this.P)/2);this.Fp=[null,Yt(e+2*this.P),Yt(e+2*this.P)],this.FpM=[null,Yt(t),Yt(t)],this.nivelesP=[null,[],[]],this.capaHecha=[null,{},{}],this.bordes=null,this.polvoC=null}asegurar(){if(this.blando)return;this.blando=!0;let e=this.D;this.D=0,e&&this.tamano(e),this.claveF=null}lienzoTmp(e,t){let i=this.tmp[e];return(!i||i.width!==t)&&(i=this.tmp[e]=Yt(t)),i}baldosa(e,t,i,r,a="dibujo"){let s=`${e.id}|${t}|${i}|${r}|${a}`,o=this.baldosas.get(s);if(o)return this.baldosas.delete(s),this.baldosas.set(s,o),o;if(this.baldosas.size>=this.max){let l=this.baldosas.keys().next().value;o=this.baldosas.get(l),this.baldosas.delete(l)}else o=Yt(this.D);return a==="foto"?Qm(o.getContext("2d"),this.D,e,t,i*t,r*t):a==="realista"?this.hornearRealista(o,e,t,i*t,r*t):bs(o.getContext("2d"),this.D,e,t,i*t,r*t,{fondoPlano:!0,plano:j0(e,t)?0:null}),this.dibujadas++,this.baldosas.set(s,o),o}hornearRealista(e,t,i,r,a){let s=this.D,o=Math.ceil(s*.05),l=s+2*o,c=s/i,h=s/600,u=this.lienzoTmp(0,l),m=this.lienzoTmp(1,l),d=this.lienzoTmp(2,Math.ceil(l/2)),p=this.lienzoTmp(3,l);bs(u.getContext("2d"),l,t,i*l/s,r,a,{fondoPlano:!0,estilo:"realista",plano:j0(t,i)?0:null}),kp(m,u,.7*h),kp(d,u,1.4*h);let v=p.getContext("2d");v.setTransform(1,0,0,1,0,0),v.globalCompositeOperation="copy",v.fillStyle="rgba(0,0,0,0)",v.fillRect(0,0,l,l),v.globalCompositeOperation="source-over",W0(v,l,c,i,r,a,11,(_,x,M,S)=>{if(S<.45)return;let R=v.createRadialGradient(_,x,0,_,x,M);R.addColorStop(0,`rgba(0,0,0,${(.35+.5*S).toFixed(2)})`),R.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=R,v.fillRect(_-M,x-M,2*M,2*M)});let g=d.getContext("2d");g.globalCompositeOperation="destination-in",g.drawImage(p,0,0,d.width,d.height),g.globalCompositeOperation="source-over";let f=m.getContext("2d");f.globalCompositeOperation="source-over",f.drawImage(d,0,0,l,l),f.globalCompositeOperation="multiply",W0(f,l,c,i,r,a,23,(_,x,M,S)=>{let R=f.createRadialGradient(_,x,0,_,x,M),P=.04+.08*S;R.addColorStop(0,`rgba(205, 190, 165, ${P.toFixed(3)})`),R.addColorStop(1,"rgba(205, 190, 165, 0)"),f.fillStyle=R,f.fillRect(_-M,x-M,2*M,2*M)}),f.globalCompositeOperation="source-over";let b=e.getContext("2d");b.setTransform(1,0,0,1,0,0),b.globalCompositeOperation="copy",b.globalAlpha=1,b.drawImage(m,-o,-o),b.globalCompositeOperation="soft-light",b.globalAlpha=.32,b.drawImage(X0(s),0,0),b.globalCompositeOperation="source-over",b.globalAlpha=1}baldosaPlano(e,t,i,r,a,s="realista"){let o=`${e.id}|${t}|${i}|${r}|p${a}|${s}`,l=this.planos.get(o);if(l)return this.planos.delete(o),this.planos.set(o,l),l;if(this.planos.size>=H0){let h=this.planos.keys().next().value;l=this.planos.get(h),this.planos.delete(h)}else l=Yt(this.D);let c=this.D;if(s==="realista"){let h=this.lienzoTmp(4,c);bs(h.getContext("2d"),c,e,t,i*t,r*t,{estilo:s,plano:a}),kp(l,h,.7*c/600);let u=l.getContext("2d");u.globalCompositeOperation="source-atop",u.globalAlpha=.07,u.drawImage(X0(c),0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1}else bs(l.getContext("2d"),c,e,t,i*t,r*t,{estilo:s,plano:a});return this.dibujadasP=(this.dibujadasP||0)+1,this.planos.set(o,l),l}capa(e,t){let i=this.capaHecha[e],r=t?"full":"mitad";if(i[r])return t?this.Fp[e]:this.FpM[e];i[r]=!0;let{m:a,fov:s,bx:o,by:l,i0:c,i1:h,j0:u,j1:m,r:d}=this.cv,p=this.D,v=t?1:.5,g=t?this.Fp[e]:this.FpM[e],f=g.getContext("2d");f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="copy",f.fillStyle="rgba(0,0,0,0)",f.fillRect(0,0,g.width,g.height),f.globalCompositeOperation="source-over";let b=(_,x)=>{f.globalAlpha=x;for(let M=c;M<=h;M++)for(let S=u;S<=m;S++)f.drawImage(this.baldosaPlano(a,s,M,S,e,_),(o+M*p)*v,(l+S*p)*v,p*v,p*v)};return d<1&&b("dibujo",d>0?1-d:1),d>0&&b("realista",d),f.globalAlpha=1,g}componer(e,t,i,r,a=0,s=!1){let o=this.D,l=this.P,c=o+2*l,h=o/t,u=Math.round(-i*h+l),m=Math.round(-r*h+l),d=Math.round(a*100)/100;if(this.texturas!==$r){this.texturas=$r;for(let S of[...this.baldosas.keys()])S.endsWith("|realista")&&this.baldosas.delete(S);for(let S of[...this.planos.keys()])S.endsWith("|realista")&&this.planos.delete(S);this.claveF=null}if(this.vPlanos!==ea&&(this.vPlanos=ea,this.baldosas.clear(),this.planos.clear(),this.claveF=null),this.fotos!==Qr){this.fotos=Qr;for(let S of[...this.baldosas.keys()])S.endsWith("|foto")&&this.baldosas.delete(S);this.claveF=null}let p=`${e.id}|${t}|${u}|${m}|${s?"foto":d}`;if(p===this.claveF)return;this.claveF=p,this.piramideLista=!1,this.capaHecha=[null,{},{}],this.bordesListos=!1,this.tMov=performance.now();let v=this.F.getContext("2d");v.setTransform(1,0,0,1,0,0);let g=Math.floor(-u/o),f=Math.floor((c-1-u)/o),b=Math.floor(-m/o),_=Math.floor((c-1-m)/o),x=o/2;this.vista={m:e,fov:t,i0:g,i1:f,j0:b,j1:_,estilo:s?"foto":d===0?"dibujo":d===1?"realista":null,a0:Math.floor((-u-x)/o),a1:Math.floor((c-1-u+x)/o),b0:Math.floor((-m-x)/o),b1:Math.floor((c-1-m+x)/o)},this.precargar();let M=(S,R)=>{v.globalAlpha=R;for(let P=g;P<=f;P++)for(let D=b;D<=_;D++)v.drawImage(this.baldosa(e,t,P,D,S),u+P*o,m+D*o);v.globalAlpha=1};if(s){this.capas=[],M("foto",1);return}d<1&&M("dibujo",1),d>0&&M("realista",d),this.capas=Hp(e,t),this.cv={m:e,fov:t,bx:u,by:m,i0:g,i1:f,j0:b,j1:_,r:d}}precargar(){this.esperando||(this.esperando=!0,bT(()=>{this.esperando=!1;let e=performance.now()-(this.tMov||0);if(e<400){this.esperando=!0,setTimeout(()=>{this.esperando=!1,this.precargar()},420-e);return}let t=this.vista;if(!t||!t.estilo||(t.a1-t.a0+1)*(t.b1-t.b0+1)>this.max-2)return;for(let s=t.a0;s<=t.a1;s++)for(let o=t.b0;o<=t.b1;o++){if(this.baldosas.has(`${t.m.id}|${t.fov}|${s}|${o}|${t.estilo}`))continue;let l=this.dibujadas;this.baldosa(t.m,t.fov,s,o,t.estilo),this.precargadas=(this.precargadas||0)+(this.dibujadas-l);for(let c=t.i0;c<=t.i1;c++)for(let h=t.j0;h<=t.j1;h++)this.baldosa(t.m,t.fov,c,h,t.estilo);this.precargar();return}let i=Hp(t.m,t.fov).map(s=>s.capa);if(t.estilo!=="foto"&&i.length&&(t.a1-t.a0+1)*(t.b1-t.b0+1)*i.length<=H0){for(let s=t.a0;s<=t.a1;s++)for(let o=t.b0;o<=t.b1;o++)for(let l of i)if(!this.planos.has(`${t.m.id}|${t.fov}|${s}|${o}|p${l}|${t.estilo}`)){this.baldosaPlano(t.m,t.fov,s,o,l,t.estilo);for(let c=t.i0;c<=t.i1;c++)for(let h=t.j0;h<=t.j1;h++)for(let u of i)this.baldosaPlano(t.m,t.fov,c,h,u,t.estilo);this.precargar();return}}if(t.estilo==="foto")return;let r=t.estilo==="dibujo"?"realista":"dibujo",a=(t.i1-t.i0+1)*(t.j1-t.j0+1);if(r==="realista"&&!Km(t.m.id)){Xm&&t.m.id!=="vacia"&&Zr(t.m.id);return}if(!((t.a1-t.a0+1)*(t.b1-t.b0+1)+a>this.max-2))for(let s=t.i0;s<=t.i1;s++)for(let o=t.j0;o<=t.j1;o++){if(this.baldosas.has(`${t.m.id}|${t.fov}|${s}|${o}|${r}`))continue;let l=this.dibujadas;this.baldosa(t.m,t.fov,s,o,r),this.precargadas=(this.precargadas||0)+(this.dibujadas-l),this.precargar();return}}))}pendientes(){let e=this.vista;if(!e||!e.estilo)return 0;let t=(e.a1-e.a0+1)*(e.b1-e.b0+1),i=(e.i1-e.i0+1)*(e.j1-e.j0+1);if(t>this.max-2)return 0;let r=(o,l,c)=>!this.baldosas.has(`${e.m.id}|${e.fov}|${o}|${l}|${c}`),a=0;for(let o=e.a0;o<=e.a1;o++)for(let l=e.b0;l<=e.b1;l++)a+=r(o,l,e.estilo);let s=e.estilo==="dibujo"?"realista":"dibujo";if(e.estilo!=="foto"&&t+i<=this.max-2)for(let o=e.i0;o<=e.i1;o++)for(let l=e.j0;l<=e.j1;l++)a+=r(o,l,s);return a}halos(e,t,i){let r=Math.abs(t),a=Math.min(1,r/1.2)*Math.max(0,Math.min(1,(7-r)/5))*i;if(a<.03)return;let s=this.D,o=this.P,l=s+2*o;if(!this.bordesListos){this.piramideLista||(Gp(this.F,this.nivelesF),this.piramideLista=!0),this.bordes||(this.bordes=[Yt(l),Yt(l)]);let[u,m]=this.bordes,d=u.getContext("2d"),p=m.getContext("2d");d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="copy",d.globalAlpha=1,d.imageSmoothingEnabled=!0,d.drawImage(this.nivelesF[3],0,0,l,l),d.globalCompositeOperation="difference",d.drawImage(this.F,0,0),d.globalCompositeOperation="lighter",d.drawImage(u,0,0),d.drawImage(u,0,0),d.globalCompositeOperation="source-over",p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="copy",p.fillStyle="#fff",p.fillRect(0,0,l,l),p.globalCompositeOperation="difference",p.drawImage(u,0,0),p.globalCompositeOperation="source-over",this.bordesListos=!0}let[c,h]=this.bordes;e.globalCompositeOperation=t>0?"lighter":"multiply",e.globalAlpha=Math.min(1,a*(t>0?.55:1)),e.drawImage(t>0?c:h,-o-s*.004,-o-s*.004,l+s*.008,l+s*.008),e.globalAlpha=1,e.globalCompositeOperation="source-over"}polvo(){if(this.polvoC?.width===this.D)return this.polvoC;let e=this.D,t=this.polvoC=Yt(e),i=t.getContext("2d"),r=9001,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<13;s++){let o=e*(.12+.76*a()),l=e*(.12+.76*a()),c=e*(.006+.022*a()**2);if(a()<.45)i.strokeStyle=`rgba(70, 60, 45, ${(.1+.08*a()).toFixed(3)})`,i.lineWidth=c*.35,i.beginPath(),i.arc(o,l,c*1.6,0,Math.PI*2),i.stroke();else{let h=i.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,`rgba(60, 50, 35, ${(.28+.2*a()).toFixed(3)})`),h.addColorStop(1,"rgba(60, 50, 35, 0)"),i.fillStyle=h,i.fillRect(o-c,l-c,2*c,2*c)}}return t}manchaDedo(){if(this._mancha?.width===this.D)return this._mancha;let e=this.D,t=this._mancha=Yt(e),i=t.getContext("2d"),r=e*.58,a=e*.42,s=e*.36,o=i.createRadialGradient(r,a,0,r,a,s);o.addColorStop(0,"rgba(238, 232, 214, .62)"),o.addColorStop(.6,"rgba(238, 232, 214, .38)"),o.addColorStop(1,"rgba(238, 232, 214, 0)"),i.fillStyle=o,i.fillRect(0,0,e,e),Wc&&(i.filter=`blur(${(e/160).toFixed(1)}px)`),i.strokeStyle="rgba(255, 252, 240, .35)",i.lineWidth=e/90;for(let l=0;l<7;l++)i.beginPath(),i.ellipse(r,a+l*e*.012,s*(.25+l*.08),s*(.18+l*.06),-.4,.3,2.6),i.stroke();return i.filter="none",t}vineta(e,t=!1){let i=e.id+(t?"|r":""),r=this.vinetas.get(i);if(r)return r;let a=this.D,s=e.fondo[0],o=e.fondo[1],l=(m,d)=>parseInt(m.slice(1+2*d,3+2*d),16),c=[0,1,2].map(m=>Math.round(255*l(o,m)/l(s,m)));r=Yt(a);let h=r.getContext("2d"),u=h.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);return u.addColorStop(0,"#fff"),t?(u.addColorStop(.6,"#fdf9f2"),u.addColorStop(1,"#e4d4b8")):u.addColorStop(1,`rgb(${c.join(",")})`),h.fillStyle=u,h.fillRect(0,0,a,a),this.vinetas.set(i,r),r}pintar(e){let t=this.D,i=this.P,r=t+2*i,a=this.g,s=e.real||0;this.tMov=performance.now(),this.componer(e.m,e.fov,e.dx,e.dy,s,!!e.foto);let o=this.capas.length>0&&e.foco!==void 0,l=h=>o?Math.min(Math.abs(e.foco+h)*(e.dof??1),30)*t/300:e.sigma*t/300,c=l(0);if(c>.4&&!this.piramideLista&&(Gp(this.F,this.nivelesF),this.piramideLista=!0),a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",c<=.4?a.drawImage(this.F,-i,-i):xT(a,this.nivelesF,c,-i,-i,r,r),o)for(let h of this.capas){let u=h.capa,m=l(h.z);if(m<=Eo[1]/2){a.drawImage(this.capa(u,!0),-i,-i);continue}let d=this.capa(u,!1);if(m<Eo[1]){$0(a,this.capa(u,!0),d,m/Eo[1]*2-1,-i,-i,r,r);continue}this.capaHecha[u].piramide||(Gp(d,this.nivelesP[u],!1),this.capaHecha[u].piramide=!0),yT(a,this.nivelesP[u],m,-i,-i,r,r,_T)}if(s>0&&e.foco!==void 0&&this.halos(a,e.foco,s),a.globalCompositeOperation="multiply",e.foto?a.drawImage(this.vineta(e.m,!0),0,0):(s<1&&(a.globalAlpha=1-s,a.drawImage(this.vineta(e.m),0,0)),s>0&&(a.globalAlpha=s,a.drawImage(this.vineta(e.m,!0),0,0))),a.globalAlpha=1,a.globalCompositeOperation="source-over",e.lavado>.002&&(a.fillStyle=`rgba(246, 236, 207, ${e.lavado.toFixed(3)})`,a.fillRect(0,0,t,t)),e.polvo&&s>0&&(a.globalAlpha=s,a.drawImage(this.polvo(),0,0),a.globalAlpha=1),e.mancha&&a.drawImage(this.manchaDedo(),0,0),MT(a,t,e.b,e.c),this.sal){let h=this.gv;h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over",h.globalAlpha=1,h.drawImage(this.sal,0,0)}return Qo(e.m,e.fov,e.dx,e.dy)}};var ev=`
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
}`,tv=`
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
}`,iv=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,nv=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`,ST=`
attribute vec3 aColor; attribute float aGrosor; attribute float aRadio;
uniform float uMinRadio;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * aGrosor;
  gl_Position = aRadio < uMinRadio ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,TT=`
varying vec3 vColor;
void main() { gl_FragColor = vec4(vColor, 1.0);
  #include <colorspace_fragment>
}`,ET=`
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
}`,wT=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,AT={value:0},$a={value:new w},Gr={value:0},jp=new Map,rv=new Ce("#fff3c4"),Wp=new Ce("#c9c2ae"),Yc={led:null};function RT(n){let e=new Ce("#"+n),t={};return e.getHSL(t,wi),new Ce().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,wi)}var Xc=!1;var CT={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function av(n){let e=n.userData||{},t=e.cv_tipo||"toon",i=e.cv_hex||"888888";if(jp.has(n.name))return jp.get(n.name);let r;if(t==="flama"||t==="luz")r=new Zt({vertexShader:ET,fragmentShader:wT,transparent:!0,depthWrite:!1,blending:Nr,side:ai,uniforms:{uColor:{value:new Ce("#"+i)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:AT,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new ri({color:"#"+i}),t==="led"&&(Yc.led=r,r.color.copy(Wp));else{let a=i==="2B2D33",s=i==="FFF4D6";r=new Zt({vertexShader:ev,fragmentShader:tv,uniforms:{uColor:{value:new Ce("#"+i)},uSol:$a,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Gr,...Xc?{uPapel:{value:t==="toon"?CT[i]??.2:0}}:{}},...Xc?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:ai})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=i,jp.set(n.name,r),r}function Ao(n,e,t=null){let i=new Nt(n.geometry,t||new Zt({vertexShader:iv,fragmentShader:nv,side:Xt,uniforms:{uGrosor:{value:e},uColor:{value:RT(n.material.userData.hex)}}}));return i.raycast=()=>{},t||(i.userData.cvContorno=!0),n.add(i),i}var PT=new Set(["toon","metal","coral"]),Z0=new Map;function Q0(n){let e=Z0.get(n);return e||(e=new ri({visible:!1,side:n.side}),e.name=n.name,e.userData=n.userData,Z0.set(n,e)),e}function sv(n,{cuerpoDe:e=()=>null,sinJuntar:t=()=>!1}={}){n.updateMatrixWorld(!0);let i=new Map;n.traverse(p=>{if(!p.isMesh||p.isSkinnedMesh||p.userData.cvContorno||p.userData.cvJunta||p.morphTargetInfluences?.length)return;let v=p.geometry,g=p.material,f=g?.userData?.tipo;if(!v?.attributes?.position||!v.attributes.normal||Array.isArray(g))return;let b=PT.has(f)&&g.isShaderMaterial&&g.uniforms.uOpacidad?.value===1&&!g.transparent?"toon":f==="plano"&&g.isMeshBasicMaterial&&!g.map&&!g.transparent?"plano":null;if(!b||t(p))return;let _=e(p)||n;for(let M=p;M&&M!==_;M=M.parent)if(!M.visible||M.userData?.cv_detalle||/_detalle/.test(M.name))return;let x=i.get(_);x||i.set(_,x={toon:[],plano:[]}),x[b].push(p)});let r=new Le,a=new Le,s=new ze,o=new w,l=new w,c=(p,v)=>{let g=0,f=0;for(let D of v){let C=D.geometry;g+=C.attributes.position.count,f+=C.index?C.index.count:C.attributes.position.count}let b=new Float32Array(g*3),_=new Float32Array(g*3),x=g>65535?new Uint32Array(f):new Uint16Array(f),M=[];r.copy(p.matrixWorld).invert();let S=0,R=0;for(let D of v){let C=D.geometry,W=C.attributes.position,F=C.attributes.normal,U=W.count,V=C.index,Y=V?V.count:U;a.multiplyMatrices(r,D.matrixWorld),s.getNormalMatrix(a);let X=a.determinant()<0;for(let N=0;N<U;N++)o.fromBufferAttribute(W,N).applyMatrix4(a),b[(S+N)*3]=o.x,b[(S+N)*3+1]=o.y,b[(S+N)*3+2]=o.z,o.fromBufferAttribute(F,N).applyMatrix3(s).normalize(),_[(S+N)*3]=o.x,_[(S+N)*3+1]=o.y,_[(S+N)*3+2]=o.z;for(let N=0;N+2<Y;N+=3){let H=V?V.getX(N):N,se=V?V.getX(N+1):N+1,ue=V?V.getX(N+2):N+2;x[R+N]=S+H,x[R+N+1]=S+(X?ue:se),x[R+N+2]=S+(X?se:ue)}M.push({o:D,a:S,n:U}),S+=U,R+=Y}let P=new nt;return P.setAttribute("position",new pt(b,3)),P.setAttribute("normal",new pt(_,3)),P.setIndex(new pt(x,1)),P.computeBoundingSphere(),P.computeBoundingBox(),{geo:P,tramos:M,nv:g}},h=(p,v,g,f)=>{let b=new Nt(v,g);return b.name=f,b.userData.cvJunta=!0,b.raycast=()=>{},p.add(b),b},u=0,m=0,d=performance.now();for(let[p,v]of i){let g=v.toon.map(b=>[b,b.children.find(_=>_.userData.cvContorno)]).filter(([,b])=>b),f=v.toon.length>1&&g.length===v.toon.length?c(p,v.toon):null;if(g.length>1){let b=f||c(p,g.map(([C])=>C)),{tramos:_,nv:x}=b,M=b.geo;f&&(M=new nt,M.setAttribute("position",f.geo.attributes.position),M.setAttribute("normal",f.geo.attributes.normal),M.setIndex(f.geo.index),M.boundingSphere=f.geo.boundingSphere.clone(),M.boundingBox=f.geo.boundingBox.clone());let S=new Float32Array(x*3),R=new Float32Array(x),P=new Float32Array(x);_.forEach(({o:C,a:W,n:F},U)=>{let V=g[U][1],Y=V.material.uniforms.uColor.value,X=V.material.uniforms.uGrosor.value;C.geometry.boundingSphere||C.geometry.computeBoundingSphere(),C.getWorldScale(l);let N=C.geometry.boundingSphere.radius*Math.max(l.x,l.y,l.z);for(let H=W;H<W+F;H++)S[H*3]=Y.r,S[H*3+1]=Y.g,S[H*3+2]=Y.b,R[H]=X,P[H]=N;C.remove(V),V.material.dispose()}),M.setAttribute("aColor",new pt(S,3)),M.setAttribute("aGrosor",new pt(R,1)),M.setAttribute("aRadio",new pt(P,1));let D=h(p,M,new Zt({vertexShader:ST,fragmentShader:TT,side:Xt,uniforms:{uMinRadio:{value:0}}}),"cv_junta_contorno");D.userData.cvContornoJunto=!0,u+=g.length,m+=1}if(v.toon.length>1){let{geo:b,tramos:_,nv:x}=f||c(p,v.toon),M=new Float32Array(x*3),S=new Uint8Array(x*4),R=new Uint8Array(x*4),P=D=>Math.max(0,Math.min(255,Math.round(D*255)));for(let{o:D,a:C,n:W}of _){let F=D.material.uniforms,U=F.uColor.value,V=F.uSombra.value,Y=[P(V.x),P(V.y),P(V.z),F.uMetal.value>.5?255:0],X=[P(F.uLuz.value/2),P(F.uGris.value),P(F.uPapel?.value??0),0];for(let N=C;N<C+W;N++)M[N*3]=U.r,M[N*3+1]=U.g,M[N*3+2]=U.b,S.set(Y,N*4),R.set(X,N*4)}b.setAttribute("aColor",new pt(M,3)),b.setAttribute("aSombra",new pt(S,4,!0)),b.setAttribute("aPar",new pt(R,4,!0)),h(p,b,new Zt({vertexShader:ev,fragmentShader:tv,side:ai,defines:{JUNTO:1,...Xc?{GRANO:1}:{}},uniforms:{uSol:$a,uOpacidad:{value:1},uAtenuar:Gr,uElegida:{value:0},...Xc?{uPapel:{value:1}}:{}}}),"cv_junta");for(let D of v.toon)D.material=Q0(D.material);u+=v.toon.length,m+=1}if(v.plano.length>1){let{geo:b,tramos:_,nv:x}=c(p,v.plano),M=new Float32Array(x*3);for(let{o:S,a:R,n:P}of _){let D=S.material.color;for(let C=R;C<R+P;C++)M[C*3]=D.r,M[C*3+1]=D.g,M[C*3+2]=D.b}b.setAttribute("color",new pt(M,3)),h(p,b,new ri({vertexColors:!0,side:v.plano[0].material.side}),"cv_junta_plano");for(let S of v.plano)S.material=Q0(S.material);u+=v.plano.length,m+=1}}for(let p=n;p;p=p.parent)p.userData&&delete p.userData.cvDetalles;return{antes:u,despues:m,ms:Math.round(performance.now()-d)}}function Kc(n="#a8323e"){return new Zt({vertexShader:iv,fragmentShader:nv,side:Xt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Ce(n)}}})}function ov(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,240,190,.55)"),t.addColorStop(1,"rgba(255,240,190,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new Ys(n);return i.colorSpace=wi,i}var Jc=n=>{let e=Math.ceil(n/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function lv(n,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),i=null;try{i=JSON.parse(localStorage.getItem(n))}catch{}(!i||typeof i!="object"||!i.errores)&&(i=t());let r=()=>{try{localStorage.setItem(n,JSON.stringify(i))}catch{}};return{datos:()=>i,pasos(a){i.pasos+=a,r()},error(a){i.errores[a]=(i.errores[a]||0)+1,r()},pregunta(a){i.preguntas.total++,a&&i.preguntas.bien++,r()},examen(a,s){i.examenes.push({bien:a,de:s}),r()},reto(a){i.retos.push(a),r()},anotar(a,s){(i[a]||(i[a]=[])).push(s),r()},guardar:r,reiniciar(){i=t(),r()}}}function cv(n,e,t){let i=Math.max(0,Math.round((Date.now()-n.inicio)/6e4)),r=n.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=n.examenes[n.examenes.length-1];return[["Tiempo de la sesión",i<1?"menos de 1 min":`${i} min`],["Pasos de Guíame completados",String(n.pasos)],...e.map(([o,l])=>[l,String(n.errores[o]||0)]),["Preguntas contestadas bien",`${n.preguntas.bien} de ${n.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${n.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":Jc(a)]]}function hv(n,e){n.replaceChildren(...e.map(([t,i])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=i,r.append(a,s),r}))}function LT(n){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(n).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function $c(n,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let i=document.createElement("p");i.className="kit-respuesta-nota",i.setAttribute("role","alert"),i.hidden=!0;let r=u=>{i.textContent=u||"",i.hidden=!u},a=u=>{let m=e(u);return typeof m=="string"?r(m):m!==!1&&(r(""),t.reset()),m};if(n.opciones?.length){let u=document.createElement("div");u.className="kit-respuesta-ops",u.setAttribute("role","group"),u.setAttribute("aria-label",n.etiqueta);for(let m of n.opciones){let d=document.createElement("button");d.type="button",d.className="boton",d.textContent=String(m),d.dataset.valor=String(m),d.addEventListener("click",()=>a(m)),u.append(d)}return t.append(u,i),t.addEventListener("submit",m=>m.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=n.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",n.unidad?`${n.etiqueta} en ${n.unidad}`:n.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=n.unidad||"",s.append(o,l,c);let h=document.createElement("button");return h.type="submit",h.className="boton principal",h.textContent=n.boton||"Responder",t.append(s,h,i),t.addEventListener("submit",u=>{u.preventDefault();let m=LT(l.value);if(!Number.isFinite(m)){r(`Escribe el número${n.unidad?` en ${n.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(m)}),t}var $i=n=>document.getElementById(n);function Fi(n,e,t=!1){let i=document.createElement("button");return i.type="button",i.className="boton"+(t?" principal":""),i.textContent=n,i.addEventListener("click",e),i}function uv({preguntas:n,reto:e,retos:t,sesion:i,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:h=null}){let u={i:0,aciertos:0},m={activo:!1,t0:0,reloj:0,i:0},d=t?.length?t:e?[e]:[],p=()=>d[m.i],v=new Proxy({},{get:(U,V)=>p()?.[V]});function g(U=!0,V="preguntas"){$i("prueba").hidden=!U,U&&(V==="preguntas"&&(u.i=0,u.aciertos=0,f()),$i("prueba-cerrar").focus())}function f(){let[U,V,Y,X]=n[u.i],N=$i("prueba-cuerpo"),H=document.createElement("p");H.className="prueba-num",H.textContent=`Pregunta ${u.i+1} de ${n.length}`;let se=document.createElement("p");se.className="prueba-pregunta",se.textContent=U,se.id="prueba-q";let ue=document.createElement("div");ue.className="prueba-ops",ue.setAttribute("role","group"),ue.setAttribute("aria-labelledby","prueba-q");let me=document.createElement("p");me.className="prueba-explica",me.hidden=!0;let Z=document.createElement("div");Z.className="prueba-botones";let j=V.map((ee,oe)=>oe);if(c)for(let ee=j.length-1;ee>0;ee--){let oe=Math.floor(Math.random()*(ee+1));[j[ee],j[oe]]=[j[oe],j[ee]]}j.forEach(ee=>{let oe=V[ee],de=document.createElement("button");de.type="button",de.className="prueba-op",de.textContent=oe,de.dataset.k=String(ee),de.addEventListener("click",()=>{let ce=ee===Y;ce&&u.aciertos++,i?.pregunta(ce),ue.querySelectorAll("button").forEach(Te=>{Te.disabled=!0,+Te.dataset.k===Y&&(Te.dataset.estado="bien")}),ce||(de.dataset.estado="mal"),me.textContent=(ce?"¡Correcto! ":`No: es «${V[Y]}». `)+X,me.hidden=!1;let pe=u.i===n.length-1;Z.replaceChildren(Fi(pe?"Ver resultado":"Siguiente",()=>{pe?b():(u.i++,f())},!0)),Z.querySelector("button").focus()}),ue.appendChild(de)}),Z.append(Fi("Saltar al reto",_)),u.i===0&&r&&Z.append(Fi("Resumen de la sesión",()=>{g(!1),r(!0)})),N.replaceChildren(H,se,ue,me,Z)}function b(){i?.examen(u.aciertos,n.length);let U=document.createElement("p");U.className="prueba-resultado",U.textContent=`${u.aciertos} de ${n.length} bien`;let V=document.createElement("p");V.className="prueba-explica",V.textContent=u.aciertos===n.length?a:s;let Y=document.createElement("div");Y.className="prueba-botones",Y.append(Fi("Reto práctico",_,!0),Fi("Repetir preguntas",()=>g(!0))),$i("prueba-cuerpo").replaceChildren(U,V,Y)}function _(){let U=document.createElement("p");U.className="prueba-pregunta",U.textContent=v.titulo;let V=document.createElement("p");V.className="prueba-explica",V.textContent=v.texto;let Y=document.createElement("div");Y.className="prueba-botones",Y.append(Fi(v.boton,C,!0));let X=[U,V,Y];if(d.length>1){let N=document.createElement("p");N.className="prueba-num",N.textContent=`Reto ${m.i+1} de ${d.length}`,X.unshift(N),Y.append(Fi("Otro reto",()=>{D(m.i+1),_()}))}$i("prueba-cuerpo").replaceChildren(...X)}let x=null,M=null,S=document.documentElement;function R(){M?.disconnect(),M=null,x?.remove(),x=null,S.style.removeProperty("--reto-alto")}function P(){R();let U=p(),V=U?.pide;if(!h||!V)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let Y=document.createElement("p");Y.className="paso-texto",Y.textContent=U.datos?.texto||U.texto;let X=document.createElement("div");X.className="kit-reto-respuesta",X.append($c({etiqueta:V.etiqueta,unidad:V.unidad,opciones:V.opciones,boton:V.boton||"Listo"},H=>h.alResponder(V.variable,H,U))),x.append(Y,X),(h.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let N=()=>{x&&S.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};N(),typeof ResizeObserver=="function"&&(M=new ResizeObserver(N),M.observe(x))}function D(U){return!m.activo&&d.length&&(m.i=(U%d.length+d.length)%d.length),p()}function C(){g(!1),l&&p().arranque&&l({...p().arranque}),p().empezar?.(p()),Object.assign(m,{activo:!0,t0:performance.now()}),$i("reto-reloj").hidden=!1,clearInterval(m.reloj),m.reloj=setInterval(()=>{let U=v.limite-(performance.now()-m.t0);$i("reto-reloj").textContent=`Reto · ${Jc(Math.max(0,U))}`,$i("reto-reloj").classList.toggle("poco",U<2e4),U<=0&&F(!1,v.fueraDeTiempo,"tiempo")},250),P(),p().alEmpezar?.(p())}function W(U,{final:V=!1}={}){if(!m.activo)return null;let Y=(p().condiciones||[]).find(X=>X.f&&!X.f(U));return Y?V?(F(!1,`Faltó: ${Y.texto.charAt(0).toLowerCase()}${Y.texto.slice(1)}.`,"condicion"),!1):null:(F(!0),!0)}function F(U,V="",Y=U?"logrado":"tiempo"){if(!m.activo)return;let X=performance.now()-m.t0;m.activo=!1,clearInterval(m.reloj),$i("reto-reloj").hidden=!0,R();let N=p();i?.reto({ok:U,ms:Math.round(X),motivo:Y,...N.id?{reto:N.id}:{}});let H=document.createElement("p");H.className="prueba-resultado",H.textContent=U?`¡Lo lograste en ${Jc(X)}!`:"Esta vez no";let se=document.createElement("p");se.className="prueba-explica",se.textContent=U?typeof N.bien=="function"?N.bien(X):N.bien:V;let ue=document.createElement("div");ue.className="prueba-botones",U&&d.length>1?ue.append(Fi("Siguiente reto",()=>{D(m.i+1),_()},!0),Fi("Repetir reto",C)):ue.append(Fi("Repetir reto",C,!0)),ue.append(Fi("Cerrar",()=>g(!1))),i&&r&&ue.append(Fi("Resumen de la sesión",()=>{g(!1),r(!0)})),$i("prueba-cuerpo").replaceChildren(H,se,ue),$i("prueba").hidden=!1,ue.querySelector("button").focus(),U&&o(30)}return{abrir:g,mostrarReto:_,empezarReto:C,terminarReto:F,revisar:W,irReto:D,actual:p,retos:d,reto:m,estado:u,campo:()=>x}}var pr=n=>document.getElementById(n),Ro=(n,e)=>typeof n?.texto=="function"?n.texto(e):n?.texto??"";function dv({pasos:n,sesion:e,listo:t,alListo:i,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(d){l.activa=d,l.paso=0,l.marcados=0,l.usado={};let p=pr("paso-acciones");p&&(p.dataset.paso=""),d&&o&&o({...s||{}})}function h(d){if(!l.activa)return;for(;l.paso<n.length&&n[l.paso].hecho(d);)l.paso++;let p=Math.min(l.paso+1,n.length),v=l.paso>=n.length;pr("paso-num").textContent=v?"¡Listo!":`Paso ${p} de ${n.length}`,v&&i?.(),pr("paso-texto").textContent=v?t:Ro(n[l.paso],d);let g=v?null:n[l.paso],f=g?.acciones,b=pr("paso-acciones");if(b.dataset.paso!==String(v?-1:l.paso)){b.dataset.paso=String(v?-1:l.paso);let _=(f||[]).map(([x,M])=>{let S=document.createElement("button");return S.type="button",S.className="boton",S.textContent=x,S.addEventListener("click",M),S});g?.pide&&a&&_.push($c(g.pide,x=>a(g.pide.variable,x,g))),b.replaceChildren(..._),b.hidden=!_.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),pr("pasos-barra-txt").textContent=`${p}/${n.length}`,pr("pasos-relleno").style.width=`${Math.min(l.paso,n.length)/n.length*100}%`,pr("pasos-pastilla").textContent=v?"¡Listo!":`Paso ${p} · ${n[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((_,x)=>{_.dataset.estado=x<l.paso?"hecho":x===l.paso?"actual":"",_.setAttribute("aria-label",`${x+1}. ${n[x].titulo}${x<l.paso?" (hecho)":""}`)})}function u(d){let p=n[l.paso];return p?{paso:p,n:l.paso+1,de:n.length,texto:Ro(p,d),control:typeof p.control=="function"?p.control(d):p.control,sentido:p.sentido?.(d)??0,cadaCuadro:!!p.cadaCuadro}:null}function m(d=pr("pasos-lista")){d.replaceChildren(...n.map((p,v)=>{let g=document.createElement("li");return g.textContent=p.titulo,g.dataset.corto=p.corto||p.titulo,g.dataset.k=String(v),g}))}return{G:l,reiniciar:c,evaluar:h,actual:u,llenarLista:m,pasos:n}}var gn=n=>document.getElementById(n),pv=(n,e,t)=>Math.min(t,Math.max(e,n));function mv(n){gn("ficha-titulo").textContent=n[0],gn("ficha-sirve").textContent=n[1],gn("ficha-uso").textContent=n[2],gn("ficha-error").textContent=n[3],gn("ficha").hidden=!1}function fv({partes:n,parteDe:e,parteEn:t,camara:i,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:h=.0015}){let u=Kc(),m=new rr({color:u.uniforms.uColor.value}),d=null,p={nombre:null,t:0,i:0,f:.4};function v(x){if(d?.nombre===x)return;g();let M=n[x];if(!M)return;let S=[];M.traverse(C=>{C.isMesh&&C.material.userData?.tipo&&e(C)===x&&S.push(C)});let R=[],P=new Map;for(let C of S){if(C.material.userData.tipo==="vidrio"){let W=new Ar(new Ra(C.geometry,30),m);W.renderOrder=3,C.add(W),R.push(W)}else{let W=Ao(C,h,u);W.renderOrder=3,R.push(W)}if(C.material.isShaderMaterial){if(!P.has(C.material)){let W=C.material.clone();W.uniforms.uSol=$a,W.uniforms.uAtenuar={value:0},P.set(C.material,W)}C.userData.materialOriginal=C.material,C.material=P.get(C.material)}}let D=[];M.traverse(C=>{C.userData?.cvJunta&&C.material.uniforms?.uElegida&&e(C)===x&&(C.material.uniforms.uElegida.value=1,D.push(C))}),d={nombre:x,base:S,extras:R,juntas:D},gn("etiqueta").textContent=o(x),c()}function g(){if(d){for(let x of d.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of d.juntas)x.material.uniforms.uElegida.value=0;for(let x of d.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);d=null,gn("etiqueta").hidden=!0,gn("etiqueta-linea").toggleAttribute("hidden",!0)}}function f(x,M){let S=1/0,R=1/0,P=-1/0,D=-1/0;for(let C=0;C<8;C++){let W=new w(C&1?x.max.x:x.min.x,C&2?x.max.y:x.min.y,C&4?x.max.z:x.min.z).project(i),F=(W.x+1)/2*M.width,U=(1-W.y)/2*M.height;S=Math.min(S,F),P=Math.max(P,F),R=Math.min(R,U),D=Math.max(D,U)}return{x0:S,y0:R,x1:P,y1:D}}function b(){let x=new Dt;for(let M of d.base)x.expandByObject(M);return x}function _(){let x=gn("etiqueta"),M=gn("etiqueta-linea");if(!d||!l()){x.hidden=!0,M.toggleAttribute("hidden",!0);return}let S=b(),R=S.getCenter(new w).project(i),{r:P,arriba:D,abajo:C}=s(),W=a.getBoundingClientRect(),F=(R.x+1)/2*P.width,U=(1-R.y)/2*P.height;if(R.z>1||F<0||F>P.width||U<0||U>P.height){x.hidden=!0,M.toggleAttribute("hidden",!0);return}x.hidden=!1,M.toggleAttribute("hidden",!1);let V=x.offsetWidth,Y=x.offsetHeight,X=8,N=26,H=f(S,P),se=(be,Q)=>be+p.f*(Q-be),ue=[{lx:H.x1+N+V/2,ly:U,aire:P.width-X-(H.x1+N+V),dx:se(F,H.x1),dy:U},{lx:H.x0-N-V/2,ly:U,aire:H.x0-N-V-X,dx:se(F,H.x0),dy:U},{lx:F,ly:H.y0-N-Y/2,aire:H.y0-N-Y-D,dx:F,dy:se(U,H.y0)},{lx:F,ly:H.y1+N+Y/2,aire:C-(H.y1+N+Y),dx:F,dy:se(U,H.y1)}],me=be=>[pv(be.lx,V/2+X,P.width-V/2-X),pv(be.ly,D+Y/2,Math.max(D+Y/2,C-Y/2))],Z=performance.now();if(p.nombre!==d.nombre||Z-p.t>250){let be=z=>{let[K,ie]=me(z);return[-.4,0,.4].every(O=>!t({clientX:P.left+K+O*V,clientY:P.top+ie}))},Q=(z,K)=>K.aire>z.aire?K:z,he=ue.map((z,K)=>({q:z,i:K})).filter(z=>z.q.aire>=0),L=he.filter(z=>be(z.q)),J=z=>z.find(K=>K.i<2)||(z.length?z.reduce((K,ie)=>Q(K.q,ie.q)===ie.q?ie:K):null),E=J(L)||J(he);p.i=E?E.i:ue.indexOf(Q(Q(ue[0],ue[1]),Q(ue[2],ue[3])));let T=ue[p.i],I=p.i===0?H.x1:p.i===1?H.x0:F,q=p.i<2?U:p.i===2?H.y0:H.y1;p.f=[.4,.6,.2,0,.8].find(z=>t({clientX:P.left+F+z*(I-F),clientY:P.top+U+z*(q-U)})===d.nombre)??.4,p.nombre=d.nombre,p.t=Z,ue[p.i]={...T,dx:F+p.f*(I-F),dy:U+p.f*(q-U)}}let j=ue[p.i],[ee,oe]=me(j);x.dataset.lado=String(ue.indexOf(j));let de=P.left-W.left,ce=P.top-W.top;x.style.left=`${de+ee}px`,x.style.top=`${ce+oe}px`;let pe=M.querySelector("line"),Te=M.querySelector("circle");pe.setAttribute("x1",ee),pe.setAttribute("y1",oe),pe.setAttribute("x2",j.dx),pe.setAttribute("y2",j.dy),Te.setAttribute("cx",j.dx),Te.setAttribute("cy",j.dy)}return{seleccionar:v,quitar:g,colocar:_,caja:b,rectPantalla:f,material:u,actual:()=>d}}var IT=(n,e,t)=>Math.min(t,Math.max(e,n));function gv(n,e,t){let i=(o,l,c)=>{let h=o*Math.PI/180,u=d=>(50+d*Math.sin(h)).toFixed(2),m=d=>(50-d*Math.cos(h)).toFixed(2);return`<line x1="${u(l)}" y1="${m(l)}" x2="${u(c)}" y2="${m(c)}"/>`},r="",a="";if(e.continua)for(let o=0;o<24;o++)r+=i(o*15,42.5,o%6?45.5:48);else for(let o=0;o<=10;o++)r+=i(-135+27*o,42.5,o%5?45.5:48.5);for(let o=0;o<20;o++)a+=i(o*18,31,35.5);let s=document.createElement("div");return s.className="perilla",s.dataset.control=e.id,s.tabIndex=0,s.setAttribute("role","slider"),s.setAttribute("aria-label",e.aria),s.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="aro" cx="50" cy="50" r="48"/><g class="marca">${r}</g>
      <g class="giro"><circle class="cuerpo" cx="50" cy="50" r="38"/><g class="moleteado">${a}</g><line class="indice" x1="50" y1="16" x2="50" y2="28"/></g>
      <circle class="centro" cx="50" cy="50" r="7"/></svg><span class="perilla-nombre">${e.nombre}</span><span class="perilla-valor"></span>`,n.appendChild(s),DT(s,e.id,t),s}function DT(n,e,t){let i=null,r=()=>{i=null,n.classList.remove("activa")};n.addEventListener("pointerdown",a=>{if(i||!t.activo())return;a.preventDefault();let s=n.querySelector("svg").getBoundingClientRect(),o=s.left+s.width/2,l=s.top+s.height/2,c=performance.now();i={id:a.pointerId,cx:o,cy:l,x0:a.clientX,y0:a.clientY,uy:a.clientY,a:Math.atan2(a.clientY-l,a.clientX-o),t:c,tu:c,v:0,circulo:!1,movio:!1},t.empezar?.(e,"mano"),n.classList.add("activa");try{n.setPointerCapture(a.pointerId)}catch{}}),n.addEventListener("pointermove",a=>{if(!i||a.pointerId!==i.id||!t.activo())return;let s=performance.now(),o=Math.max(1,s-i.tu),l=Math.atan2(a.clientY-i.cy,a.clientX-i.cx);if(!i.movio&&Math.hypot(a.clientX-i.x0,a.clientY-i.y0)>6){i.movio=!0;let c=i.x0-i.cx,h=i.y0-i.cy,u=Math.hypot(c,h),m=a.clientX-i.x0,d=a.clientY-i.y0;i.circulo=u>20&&Math.abs(-h*m+c*d)>1.2*Math.abs(c*m+h*d)}if(i.movio){let c;if(i.circulo){let h=l-i.a;h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),c=h*45}else c=i.uy-a.clientY;t.mover(e,c),i.v=i.v*.6+c/o*.4}i.a=l,i.uy=a.clientY,i.tu=s}),n.addEventListener("pointerup",a=>{if(!i||a.pointerId!==i.id)return;let s=i;if(r(),!s.movio){t.tocar&&performance.now()-s.t<700&&t.tocar(e);return}performance.now()-s.tu<80&&Math.abs(s.v)>.05&&t.soltar?.(e,s.v)}),n.addEventListener("pointercancel",a=>{i&&a.pointerId===i.id&&r()}),n.addEventListener("lostpointercapture",a=>{i&&a.pointerId===i.id&&setTimeout(()=>{i&&i.id===a.pointerId&&r()},0)}),n.addEventListener("wheel",a=>{t.activo()&&(a.preventDefault(),t.empezar?.(e,"rueda"),t.mover(e,IT(-a.deltaY*(a.deltaMode===1?8:.25),-40,40)))},{passive:!1}),n.addEventListener("keydown",a=>{let s={ArrowUp:6,ArrowRight:6,ArrowDown:-6,ArrowLeft:-6}[a.key];s?(a.preventDefault(),t.empezar?.(e,"tecla"),t.mover(e,s)):t.tocar&&(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t.tocar(e))})}function vv(n,e,t,i){n.querySelector(".giro").setAttribute("transform",`rotate(${e.toFixed(1)} 50 50)`),n.querySelector(".perilla-valor").textContent=t,n.setAttribute("aria-valuetext",i)}var Ie=null,vn=null,Po=null,Mv=null,Co=null,Ui=!1,Sv=!1,Tv="codice-volumen",jr=(()=>{try{let n=parseFloat(localStorage.getItem(Tv));return n>=0&&n<=1?n:.6}catch{return .6}})();var Ev=n=>n*n*1.1;function NT(n){jr=Math.min(1,Math.max(0,n));try{localStorage.setItem(Tv,String(jr))}catch{}Po&&Po.gain.setTargetAtTime(Ev(jr),Ie.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(jr*100)&&(e.value=Math.round(jr*100))}function wv(){if(!Ie){let n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;Ie=new n,vn=Ie.createGain(),vn.gain.value=0;let e=Ie.createBiquadFilter(),t=Ie.createBiquadFilter(),i=Ie.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,i.threshold.value=-20,i.knee.value=10,i.ratio.value=8,i.attack.value=.002,i.release.value=.2,Po=Ie.createGain(),Po.gain.value=Ev(jr),vn.connect(e).connect(t).connect(i).connect(Po).connect(Ie.destination);let r=Ie.sampleRate,a=Ie.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;Mv=a}Ui=!Ui,Ui&&(Ie.resume?.(),BT()),vn.gain.setTargetAtTime(Ui?1:0,Ie.currentTime,.015),Cv();for(let n of Object.keys(Xp))Av(n);return Ui}var OT=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),FT=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],Zc={},Xp={},Qc={},UT=.2;function zT(n){let e=n.getChannelData(0),t=Math.max(1,Math.round(n.sampleRate*.03)),i=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];i=Math.max(i,Math.sqrt(a/t))}return i>1e-4?Math.min(4,UT/i):1}var bv=!1;function BT(){if(!(bv||!Ie)){bv=!0;for(let n of FT)fetch(new URL(n+".mp3",OT)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,i)=>Ie.decodeAudioData(e,t,i))).then(e=>{Zc[n]=e,Qc[n]=zT(e),(window.__sonidosReales||(window.__sonidosReales=[])).push(n);for(let t of Object.keys(Xp))Av(t)}).catch(()=>{})}}function Hn(n,{gan:e=1,tono:t=1,desde:i=0,dur:r=0,cuando:a=0}={}){let s=Zc[n];if(!s)return!1;if(mr>=Rv)return!0;e*=Qc[n]||1;let o=Ie.currentTime+a,l=Ie.createBufferSource(),c=Ie.createGain();return l.buffer=s,l.playbackRate.value=t,mr++,l.onended=()=>{mr--},r?(c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(e,o+.04),c.gain.setValueAtTime(e,o+r-.08),c.gain.linearRampToValueAtTime(1e-4,o+r)):c.gain.value=e,l.connect(c).connect(vn),r?l.start(o,i,r+.02):l.start(o,i),!0}function Av(n){let e=Xp[n];if(!e||!Ie)return;let t=Ui&&e.on&&Zc[n];if(t&&!e.nodo){let i=Ie.createBufferSource(),r=Ie.createGain(),a=Zc[n];i.buffer=a,i.loop=!0,i.loopStart=.15,i.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Ie.currentTime),r.gain.setTargetAtTime(e.vol*.6*(Qc[n]||1),Ie.currentTime,.12),i.connect(r).connect(vn),i.start(0,.15),e.nodo={f:i,g:r},mi("bucle:"+n)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(Qc[n]||1),Ie.currentTime,.12);else if(!t&&e.nodo){let{f:i,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Ie.currentTime,.08),i.stop(Ie.currentTime+.5)}}function mi(n){(window.__sonidos||(window.__sonidos=[])).push(n)}var Rv=8,_v={},mr=0;function kT(n,e){let t=performance.now();return t-(_v[n]??-1e9)<e?!1:(_v[n]=t,!0)}function li(n,{f:e=2e3,q:t=3,dur:i=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Ie.createBufferSource(),o=Ie.createBiquadFilter(),l=Ie.createGain();s.buffer=Mv,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,n),l.gain.exponentialRampToValueAtTime(1e-4,n+i),s.connect(o).connect(l).connect(vn),mr++,s.onended=()=>{mr--},s.start(n,Math.random()*.5,i+.02)}function Vr(n,{f:e=800,dur:t=.06,gan:i=.2,forma:r="sine"}={}){let a=Ie.createOscillator(),s=Ie.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(i,n),s.gain.exponentialRampToValueAtTime(1e-4,n+t),a.connect(s).connect(vn),mr++,a.onended=()=>{mr--},a.start(n),a.stop(n+t+.02)}var _i=(n,e=90)=>Ui&&Ie&&Ie.state!=="closed"&&mr<Rv&&kT(n,e),Ai={revolver(){if(!_i("revolver",150)||(mi("revolver"),Hn("clic",{gan:.8,tono:.8})))return;let n=Ie.currentTime;li(n,{f:2600,q:5,dur:.025,gan:.55}),Vr(n,{f:950,dur:.045,gan:.18,forma:"triangle"}),li(n+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(n=.5){if(!_i("trinquete",45)||(mi("trinquete"),Hn("perilla",{gan:.2+.25*Math.min(1,n),tono:.92+Math.random()*.16})))return;let e=Ie.currentTime;li(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,n)})},interruptor(){if(!_i("interruptor",90)||(mi("interruptor"),Hn("interruptor",{gan:.8})))return;let n=Ie.currentTime;li(n,{f:1800,q:2,dur:.02,gan:.5}),Vr(n,{f:180,dur:.05,gan:.25}),li(n+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!_i("pinza",120)||(mi("pinza"),Hn("clic",{gan:.6,tono:1.15})))return;let n=Ie.currentTime;li(n,{f:3e3,q:4,dur:.02,gan:.5}),Vr(n,{f:1250,dur:.07,gan:.12,forma:"triangle"}),li(n+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!_i("vidrio",200)||(mi("vidrio"),Hn("vidrio",{gan:.6})))return;let n=Ie.currentTime;li(n,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,i]of[[2390,.06,.35],[3710,.035,.25]])Vr(n+.003,{f:e,dur:i,gan:t});li(n+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!_i("crujido",500))return;mi("crujido");let n=Ie.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;li(n+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}Vr(n,{f:2400,dur:.18,gan:.03})},pesa(){if(!_i("pesa",90)||(mi("pesa"),Hn("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let n=Ie.currentTime;li(n,{f:1500,q:4,dur:.018,gan:.45}),Vr(n,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(n=.6){if(!_i("tope",120))return;mi("tope");let e=Ie.currentTime;li(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,n),tipo:"lowpass"}),Vr(e,{f:140,dur:.07,gan:.2*Math.min(1,n)})},gota(n=.5){if(!_i("gota",70))return;mi("gota");let e=Ie.currentTime,t=Ie.createOscillator(),i=Ie.createGain(),r=900+900*n;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.18,e+.005),i.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(i).connect(vn),t.start(e),t.stop(e+.09)},verter(n=.5){if(!_i("verter",100)||(mi("verter"),Hn("agua",{gan:.25+.35*Math.min(1,n),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Ie.currentTime,t=Math.min(1,n);li(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!_i("hervor",250))return;mi("hervor");let n=Ie.currentTime;for(let e=0;e<3;e++)li(n+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(_i("servir",1200)&&(mi("servir"),!Hn("agua",{gan:.6,desde:.25,dur:1.4})))for(let n=0;n<6;n++)li(Ie.currentTime+n*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!_i("vertido",400))return;mi("vertido");let n=Ie.currentTime;li(n,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function Lo(n){Sv=n,Cv()}function Cv(){if(!Ie)return;let n=Ui&&Sv;if(n&&!Co){let e=Ie.createOscillator(),t=Ie.createOscillator(),i=Ie.createBiquadFilter(),r=Ie.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,i.type="lowpass",i.frequency.value=420,r.gain.setValueAtTime(0,Ie.currentTime),r.gain.linearRampToValueAtTime(.012,Ie.currentTime+.3),e.connect(i),t.connect(i),i.connect(r).connect(vn),e.start(),t.start(),Co={o:e,o2:t,g:r},mi("zumbido")}else if(!n&&Co){let e=Co,t=Ie.currentTime;Co=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function bn(n=10){(window.__vibraciones||(window.__vibraciones=[])).push(n);try{navigator.vibrate?.(n)}catch{}}var Za=!1,xv=0;function Hr(n){Za=n,clearTimeout(xv),n&&(xv=setTimeout(()=>Hr(!1),6e3)),qp()}function qp(){let n=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!n||!e)return;let t=Ui&&Za&&!n.hidden;if(e.hidden=!t,!t)return;let i=n.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(i.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,i.right-r)))}px`}function yv(){let n=document.getElementById("b-sonido");if(!n||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),i=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",i.type="range",i.id="volumen",i.min="0",i.max="100",i.step="5",i.value=String(Math.round(jr*100)),i.setAttribute("aria-label","Volumen del sonido"),i.addEventListener("input",()=>{NT(+i.value/100),Hr(!0)}),i.addEventListener("change",()=>{_i("prueba-volumen",250)&&Hn("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>n.click()),e.append(t,i,r),n.after(e),n.addEventListener("click",a=>{if(Ui&&!Za){a.stopImmediatePropagation(),a.preventDefault(),Hr(!0);return}if(Ui&&Za){Hr(!1);return}setTimeout(()=>Hr(Ui),0)},!0),addEventListener("pointerdown",a=>{Za&&!e.contains(a.target)&&!n.contains(a.target)&&Hr(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&Za&&Hr(!1)}),new MutationObserver(qp).observe(n,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",qp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",yv):yv());var GT=Fm({"./laminillas/cebolla.js":()=>import("./parte-ZOE7M7A7.js"),"./laminillas/charco.js":()=>import("./parte-KDHCKVRK.js"),"./laminillas/diatomeas.js":()=>import("./parte-CA6M72WR.js"),"./laminillas/hoja.js":()=>import("./parte-OLJXO4XL.js"),"./laminillas/maguey.js":()=>import("./parte-JS4XBBNW.js"),"./laminillas/mejilla.js":()=>import("./parte-5UE4WDIX.js"),"./laminillas/raiz.js":()=>import("./parte-TL6YLDHO.js"),"./laminillas/sangre.js":()=>import("./parte-Y3IKOWDF.js"),"./laminillas/yogur.js":()=>import("./parte-RBSCDJJX.js")});Um("microscopio");var VT=n=>import("./parte-3ETGZ2VW.js").then(e=>e.bienvenida(n)).catch(e=>vs(e,"bienvenida")),HT="microscopio-detalle.glb",jv=fetch(HT).then(n=>n.ok?n.arrayBuffer():Promise.reject(new Error(n.status)));jv.catch(()=>{});var B=n=>document.getElementById(n),zi=(n,e,t)=>Math.min(Math.max(n,e),t),Wv=n=>n<.5?2*n*n:1-(-2*n+2)**2/2,jo={micro_ocular:["Ocular (10×)","Amplía 10 veces la imagen que forma el objetivo.","Acerca un ojo sin tocar la lente y deja el otro abierto.","Tocar la lente con el dedo: la imagen queda con una mancha borrosa."],micro_tubo:["Tubo","Lleva la imagen del objetivo hasta el ocular.","No se mueve: solo sostiene el ocular en su lugar.","Cargar el microscopio por el tubo: se puede desajustar."],micro_revolver:["Revólver","Cambia el objetivo que queda sobre la muestra.","Gíralo de lado hasta que haga clic en el objetivo que quieres.","Dejarlo a medias: ningún objetivo queda alineado y no se ve nada."],micro_objetivo_4x:["Objetivo 4×","Es el aumento más bajo: 10 × 4 = 40× en total.","Empieza siempre con él para encontrar la muestra.","Empezar directo en 40×: el campo es tan chico que no encuentras nada."],micro_objetivo_10x:["Objetivo 10×","Aumento medio: 10 × 10 = 100× en total.","Cámbiate a él cuando ya enfocaste con el 4×; afina solo con el micrométrico.","Volver a usar el macrométrico: pierdes el enfoque que ya tenías."],micro_objetivo_40x:["Objetivo 40×","Aumento alto: 10 × 40 = 400× en total; se ven los núcleos.","Enfoca solo con el micrométrico: queda a menos de 1 mm de la laminilla.","Usar el macrométrico: el objetivo choca y rompe la laminilla."],micro_objetivo_100x:["Objetivo 100×","Aumento máximo: 10 × 100 = 1000× en total.","Lleva una gota de aceite de inmersión sobre la laminilla (nivel prepa).","Usarlo sin aceite: la imagen se ve borrosa y oscura."],micro_platina:["Platina","Sostiene la laminilla sobre el orificio por donde pasa la luz.","Súbela o bájala con los tornillos de enfoque.","Subirla mirando por el ocular: el objetivo puede chocar con la laminilla."],micro_pinza:["Pinza","Sujeta la laminilla para que no se mueva.","Ábrela, apoya la laminilla contra la mordaza y suéltala con cuidado.","Soltarla de golpe: la laminilla se puede romper."],micro_laminilla:["Laminilla","Vidrio delgado donde va la muestra.","Ponla con la muestra centrada sobre el orificio de la platina.","Confundir una burbuja con una célula: la burbuja es redonda, de borde negro grueso y centro claro."],micro_carro:["Carro","Mueve la laminilla con precisión para recorrer la muestra.","Usa sus dos perillas: una para cada dirección.","Olvidar que la imagen se mueve al revés y buscar hacia el otro lado."],micro_carro_perilla_x:["Perilla del carro (X)","Mueve la laminilla a la izquierda y a la derecha.","Arrástrala de lado; la imagen se mueve al lado contrario.","Girarla rápido con aumento alto: la muestra se sale del campo."],micro_carro_perilla_y:["Perilla del carro (Y)","Mueve la laminilla hacia adelante y hacia atrás.","Arrástrala de lado; la imagen se mueve al revés.","Moverla sin mirar: pierdes la zona que estabas viendo."],micro_condensador:["Condensador","Concentra la luz sobre la muestra.","Déjalo arriba, casi pegado a la platina.","Bajarlo mucho: la imagen se ve oscura y sin detalle."],micro_diafragma_palanca:["Diafragma","Regula cuánta luz pasa y el contraste.","Mueve la palanca hasta que se vean bien los bordes de las células.","Dejarlo muy abierto (imagen lavada) o muy cerrado (imagen oscura)."],micro_tornillo_macro:["Tornillo macrométrico","Enfoque grueso: sube y baja la platina varios milímetros.","Úsalo con 4× y 10×; sube la platina mirando de lado.","Usarlo con 40× (el objetivo choca con la laminilla) o forzarlo al llegar al tope."],micro_tornillo_micro:["Tornillo micrométrico","Enfoque fino: mueve la platina muy poco.","Gíralo despacio mientras miras por el ocular.","Buscar el enfoque con él desde muy lejos: tardas muchísimo."],micro_cremallera:["Cremallera y piñón","Convierten el giro de los tornillos en la subida y bajada de la platina: el piñón (rueda dentada del eje) empuja la cremallera (barra dentada).","Gira el macro o el micro: el piñón gira y la cremallera sube o baja con la platina.","Forzar el tornillo al llegar al tope: se barren los dientes y la platina ya no sube pareja."],micro_guia_platina:["Guía de la platina","Riel en cola de milano del brazo: la platina se desliza por él sin ladearse.","No se toca: la platina sube y baja por ella al girar los tornillos.","Forzar la platina con la mano o apretar el tornillo en el tope: la guía se atora o se desajusta."],micro_luz_led:["Fuente de luz LED","Ilumina la muestra desde abajo.","Se prende con el interruptor y se regula con la perilla de intensidad.","Mirar directo a la luz al máximo: deslumbra."],micro_interruptor:["Interruptor","Prende y apaga la luz.","Tócalo; empieza siempre con la intensidad baja.","Prender con la intensidad al máximo: al mirar todo se ve blanco."],micro_perilla_luz:["Perilla de intensidad","Regula qué tan fuerte es la luz.","Arrástrala hacia arriba para subirla, poco a poco.","Dejarla al máximo: la imagen se lava y cansa la vista."],micro_brazo:["Brazo","Une la base con la cabeza; por aquí se carga.","Carga con una mano en el brazo y la otra bajo la base.","Cargarlo de un solo lado: se ladea y se puede caer."],micro_base:["Base","Sostiene todo el microscopio y guarda la fuente de luz.","Ponlo sobre una mesa firme, lejos de la orilla.","Dejarlo en la orilla de la mesa: se puede caer."]},Pi=[{clave:"4x",aum:4,fov:4500,max:.004,tol:9e-4},{clave:"10x",aum:10,fov:1800,max:.003,tol:18e-5},{clave:"40x",aum:40,fov:450,max:6e-4,tol:4e-5},{clave:"100x",aum:100,fov:180,max:2e-4,tol:2e-5,aceite:!0}],jT=.12,rh=-.02,Pv=3e-4,sh=.025,oh=.015,y={luz:!1,intensidad:.3,diafragma:.5,rev:0,revVis:0,revVel:0,platina:-.01,micro:0,carroX:0,carroY:0,modo:"normal",arrastrandoRev:!1,muestra:"cebolla",macroCrudo:-.01,conocer:!1,polvo:!0,laminilla:!0,mancha:!1},qv={luz:!1,intensidad:.3,diafragma:.5,rev:0,revVis:0,revVel:0,revT:0,revInicio:0,platina:-.01,micro:0,carroX:0,carroY:0,arrastrandoRev:!1,macroCrudo:-.01,revClic:!0,laminilla:!0,mancha:!1,pinza:0,pinzaVuelve:!1,lam:0,pendiente:null},Rt=()=>(Math.round(y.rev)%4+4)%4,Qa={macro:{nodo:"micro_tornillo_macro",zonas:[[.026,0,0,.029],[-.026,0,0,.029]]},micro:{nodo:"micro_tornillo_micro",zonas:[[.043,0,0,.021],[-.043,0,0,.021]]},revolver:{nodo:"micro_revolver",zonas:[[0,.012,0,.045]]},carroY:{nodo:"micro_carro_perilla_y",zonas:[[0,0,0,.021,.0095]]},carroX:{nodo:"micro_carro_perilla_x",zonas:[[0,-5e-4,0,.028,.0095]]},diafragma:{nodo:"micro_diafragma_palanca",zonas:[[.017,0,.027,.017]]},intensidad:{nodo:"micro_perilla_luz",zonas:[[.007,0,0,.022]]},interruptor:{nodo:"micro_interruptor",zonas:[[.004,0,0,.021]]},pinza:{nodo:"micro_pinza",zonas:[[-.0045,0,.014,.008]]},laminilla:{nodo:"micro_laminilla",zonas:[[.031,7e-4,0,.009],[-.031,7e-4,0,.009]]}},Xv=.9,Yv=.062,WT=.016,Lv=()=>y.pinza>.5||y.lam>0||!y.laminilla;function Kv(n){let e=n==="pinza"?y.pinza:y.lam,t=.05,i=Math.min(e,1-t),r=Dv(n,i).project(Ze),a=Dv(n,i+t).project(Ze),s=ut.domElement.getBoundingClientRect();return{vx:(a.x-r.x)/2*s.width/t,vy:-(a.y-r.y)/2*s.height/t}}function Iv(n,e,t){let{vx:i,vy:r}=Kv(n),a=i*i+r*r;return a<1?0:(e*i+t*r)/a}function Dv(n,e){let t=n==="pinza"?ot.micro_pinza:ot.micro_laminilla;if(n==="pinza"){let i=t.userData.q0.clone().multiply(Zp.setFromAxisAngle($p,e*Xv));return t.parent.localToWorld(new w(-.0085,0,.022).applyQuaternion(i).add(t.position))}return t.parent.localToWorld(t.userData.p0.clone().setZ(t.userData.p0.z+e*Yv))}var Nv=0,qT=new Set(["macro","micro","carroX","carroY","diafragma","intensidad"]);function sm(n,e,t,i=!0){if(lt.activa&&(lt.usado[n]=!0),n==="macro"){let r=rh,a=Pi[Rt()].max-y.micro,s=y.macroCrudo-t*4e-5;i&&nE(s>a?s-a:s<r?r-s:0),y.macroCrudo=zi(s,r,a);let o=fE[Rt()];rE(o&&Math.abs(y.macroCrudo+y.micro)<o?0-y.micro:y.macroCrudo)}else n==="micro"?aE(y.micro-t*2e-6):n==="revolver"?(y.rev+=e/110,y.revVis=y.rev,y.revVel=0):n==="carroX"?(y.carroX=zi(y.carroX+e*1e-4,-sh,sh),em()):n==="carroY"?(y.carroY=zi(y.carroY+e*1e-4,-oh,oh),em()):n==="diafragma"?y.diafragma=zi(y.diafragma+e/160,0,1):n==="intensidad"?y.intensidad=zi(y.intensidad-t/160,0,1):n==="pinza"?(y.pinzaVuelve=!1,y.pinza=zi(y.pinza+Iv("pinza",e,t),0,1)):n==="laminilla"&&(y.pinza<.5?performance.now()-Nv>3e3&&(Nv=performance.now(),Ci("Primero abre la pinza: arrástrala hasta su tope.")):(y.lam=zi(y.lam+Iv("laminilla",e,t),0,1),y.lam>.02&&y.laminilla&&(y.laminilla=!1)));Be()}var jn=B0({alCambiar:n=>{if(ut.setPixelRatio(Jv()),Wn.children.length){Bp(Wn,n.contornoMin),Ho();for(let e of Xn)e.clave=null;Be()}}}),ut=new Dc({antialias:jn.p.antialias,alpha:!0});ut.setPixelRatio(jn.dpr());ut.setClearColor(0,0);function Jv(){return y.modo==="ocular"?Math.min(globalThis.devicePixelRatio||1,3):jn.dpr()}var Wn=new Us,Ze=new Lt(30,1,.005,10),XT=new w(-.5,.78,.55).normalize(),rt,om={completa:{t:[0,.13,0],d:[1,.95,1],tam:.2},tornillos:{t:[.03,.085,-.05],d:[1,.3,.55],tam:.14},revolver:{t:[0,.155,.005],d:[.35,.3,1],tam:.1},platina:{t:[.015,.115,0],d:[.5,1.1,1],tam:.12},luz:{t:[.045,.06,0],d:[1,.45,.6],tam:.15}},eh={t:[.043,.062,-.008],d:[1,.25,.3],caja:[.155,.165]},zt=null,Wo="completa",ns=!1,$v=0,lh=null;function Zv(n){let e=dn.degToRad(Ze.fov),t=2*Math.atan(Math.tan(e/2)*Ze.aspect);return n/Math.sin(Math.min(e,t)/2)*(Ze.aspect<1?.72:1.04)}function YT(n,e){let t=Math.tan(dn.degToRad(Ze.fov)/2);return Math.max(e/2/t,n/2/(t*Ze.aspect))*1.05}function Fo(n){let e=om[n],t=new w(...e.t);return{p:t.clone().addScaledVector(new w(...e.d).normalize(),Zv(e.tam)),t}}var KT=["revolver","macro","micro","diafragma","intensidad","interruptor","pinza"];function JT(){let n=ot.micro_revolver&&zp(Ze,KT.map(t=>ot[Qa[t].nodo]),eh.d,.92);if(n)return n;let e=new w(...eh.t);return{p:e.clone().addScaledVector(new w(...eh.d).normalize(),YT(...eh.caja)),t:e}}var $T={tornillos:{piezas:["macro","micro","diafragma"],d:[1,.3,.35],margen:.72},revolver:{piezas:["revolver"],d:[1,.45,.55],margen:.6},luz:{piezas:["intensidad","interruptor"],d:[1,.5,.6],margen:.6},diafragma:{piezas:["diafragma","macro"],d:[1,.15,.25],margen:.66},carro:{piezas:["carroX","carroY"],d:[1,.35,.3],margen:.55},platina:{piezas:["pinza","laminilla"],d:[.6,1,.8],margen:.66}},Jp={macro:"tornillos",micro:"tornillos",revolver:"revolver",intensidad:"luz",interruptor:"luz",diafragma:"diafragma",carroX:"carro",carroY:"carro",pinza:"platina",laminilla:"platina"};function ZT(n){let e=$T[Jp[n]],t=e&&e.piezas.map(i=>ot[Qa[i].nodo]).filter(Boolean);return t?.length&&zp(Ze,t,e.d,e.margen)||null}var ch=null;function vh(n=!1,e=0){let t=JT(),i=!n&&lt.activa&&ci?.control?ZT(ci.control):null,r=i||t,a=u=>u.p.distanceTo(u.t),s=u=>Math.atan2(u.p.x-u.t.x,u.p.z-u.t.z),o=u=>Math.acos(dn.clamp((u.p.y-u.t.y)/a(u),-1,1));ch||(ch={minDistance:rt.minDistance,maxDistance:rt.maxDistance,maxPolarAngle:rt.maxPolarAngle});let l=s(t),c=s(r),h=o(r);if(Object.assign(rt,{enabled:!0,minDistance:Math.min(a(t)*.4,a(r)*.9),maxDistance:a(t)*1.2,minPolarAngle:Math.min(.3,h-.1),maxPolarAngle:Math.max(1.55,h+.1),minAzimuthAngle:Math.min(l-1.2,c-.3),maxAzimuthAngle:Math.max(l+1.2,c+.3)}),e){qo(r,e);return}Up(rt),bh(r),Ri=!0}function QT(){ch&&(Object.assign(rt,ch,{minPolarAngle:0,minAzimuthAngle:-1/0,maxAzimuthAngle:1/0}),lh?.limites())}function Qv(){let n=ot.micro_ocular.getWorldPosition(new w),e=new w(0,.7071,.7071);return{p:n.clone().addScaledVector(e,.06),t:n.clone().addScaledVector(e,-.02)}}function bh(n){Ze.position.copy(n.p),rt&&(rt.target.copy(n.t),rt.update()),Ze.lookAt(n.t)}function Yn(n,e=!1){Ho(),ns=!1,Wo=n,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===n))),qo(Fo(n),e?0:850)}function qo(n,e,t){if(zt?.alTerminar){let i=zt.alTerminar;zt=null,i()}if(!e){bh(n),zt=null,t?.();return}zt={t0:performance.now(),dur:e,p0:Ze.position.clone(),p1:n.p,q0:(rt?.target||n.t).clone(),q1:n.t,alTerminar:t}}var ot={},es=[],_h=[],ts={},eE={micro_base:.0011,micro_brazo:.0011,micro_platina:.001,micro_tubo:9e-4,micro_tornillo_macro:9e-4},is=new ks(new Ta({map:ov(),color:16773568,transparent:!0,depthWrite:!1,blending:Nr}));is.scale.set(.07,.07,1);var eb={micro_pinon:"micro_cremallera"};function xh(n){for(;n;){let e=eb[n.name]||n.name;if(jo[e])return e;n=n.parent}return null}function tE(n){n.traverse(r=>{(jo[r.name]||eb[r.name])&&(ot[r.name]=r)});let e=[];n.traverse(r=>{r.isMesh&&e.push(r)});let t=Object.fromEntries(Object.entries(Qa).map(([r,a])=>[a.nodo,r]));for(let r of Object.keys(Qa))ts[r]={material:Kc(),mallas:[]};for(let r of e){let a=xh(r);r.material=av(r.material),_h.push(r);let s=r.material.userData.tipo;if(a&&a!=="micro_laminilla"&&(s==="toon"||s==="metal"||s==="coral")){Ao(r,eE[a]||8e-4);let o=t[a];if(o){let l=Ao(r,.0018,ts[o].material);l.visible=!1,l.renderOrder=2,ts[o].mallas.push(l)}}}let i=new ri({visible:!1});for(let[r,a]of Object.entries(Qa))for(let[s,o,l,c,h]of a.zonas){let u=new Nt(h?new Cr(c,c,h,16):new Ia(c,12,8),i);u.position.set(s,o,l),u.userData.control=r,ot[a.nodo].add(u),es.push(u)}if(ot.revolver0=ot.micro_revolver.quaternion.clone(),new URLSearchParams(location.search).get("juntar")!=="0"){let r=sv(n,{cuerpoDe:a=>{for(;a;a=a.parent)if(ot[a.name]===a)return a;return null}});window.__juntas=r}ot.micro_luz_led.add(is),is.position.set(0,.006,0),hh()}var $p=new w(0,1,0),Zp=new It;function iE(){let n=y.revVis-Math.floor(y.revVis);if(n<.001||n>1-.001)return 1/0;let e=Pi[(Math.floor(y.revVis)%4+4)%4].max,t=Pi[(Math.ceil(y.revVis)%4+4)%4].max,i=Math.min(e,t);return n<.1?e+(i-e)*(n/.1):n>.9?i+(t-i)*((n-.9)/.1):i}function hh(){var t,i;if(!ot.micro_platina)return;ot.micro_platina.position.y=jT+Math.min(y.platina+y.micro,iE()),ot.micro_tornillo_macro.rotation.x=y.platina/.01*Math.PI*2,ot.micro_tornillo_micro.rotation.x=y.micro/2e-4*Math.PI*2,ot.micro_pinon&&(ot.micro_pinon.rotation.x=(y.platina+y.micro)/.01*Math.PI*2),ot.micro_revolver.quaternion.copy(ot.revolver0).multiply(Zp.setFromAxisAngle($p,-y.revVis*Math.PI/2)),ot.micro_carro.position.set(y.carroX,0,-y.carroY);let n=ot.micro_laminilla,e=ot.micro_pinza;(t=n.userData).p0||(t.p0=n.position.clone()),(i=e.userData).q0||(i.q0=e.quaternion.clone()),n.position.z=n.userData.p0.z+y.lam*Yv,e.quaternion.copy(e.userData.q0).multiply(Zp.setFromAxisAngle($p,y.pinza*Xv)),ot.micro_carro_perilla_x.rotation.y=y.carroX/.004*Math.PI*2,ot.micro_carro_perilla_y.rotation.y=y.carroY/.004*Math.PI*2,ot.micro_diafragma_palanca.rotation.y=(y.diafragma-.5)*1.1,ot.micro_perilla_luz.rotation.x=-y.intensidad*Math.PI*1.6,ot.micro_interruptor.rotation.y=y.luz?-.28:0,Yc.led&&Yc.led.color.copy(Wp).lerp(rv,y.luz?.35+.65*y.intensidad:0),is.visible=y.luz,is.material.opacity=.25+.75*y.intensidad,is.scale.setScalar(.045+.04*y.intensidad)}var tb,ib=4e3;function Ci(n,e=ib){rs(),y.modo==="ocular"?(B("o-pista-nota").textContent=n,B("o-pista-nota").hidden=!1):lt.activa?B("paso-nota").textContent=n:(B("aviso-texto").textContent=n,B("aviso").hidden=!1),tb=setTimeout(rs,e)}function rs(){clearTimeout(tb),B("aviso").hidden=!0,B("o-aviso").hidden=!0,B("paso-nota").textContent="",B("o-pista-nota").hidden=!0,B("o-pista-nota").textContent=""}var Ov=0,Fv=0,th=0;function nE(n){if(n<=0){th=0;return}th+=n,th>8e-4&&performance.now()-Fv>2500&&(Fv=performance.now(),th=0,cs.error("tope"))}function rE(n){let e=Pi[Rt()].max-y.micro,t=y.platina;y.platina=zi(n,rh,e);let i=n>=e-1e-9?e:n<=rh+1e-9?rh:null;i!==null&&Math.abs(t-i)>1e-9&&(bn(10),i===e&&Rt()>=2&&(os.activo&&(os.roto=!0),window.__sesion?.error("choque"),Ci(`¡Alto! Con el ${Pi[Rt()].aum}× usa solo el micrométrico: el objetivo tocó la laminilla.`),performance.now()-Ov>1200&&(Ov=performance.now(),Ai.crujido()))),Be()}function aE(n){let e=-Pv,t=Math.min(Pv,Pi[Rt()].max-y.platina),i=y.micro;y.micro=zi(n,e,t);let r=n>=t-1e-12?t:n<=e+1e-12?e:null;r!==null&&Math.abs(i-r)>1e-12&&bn(10),Be()}function lm(){y.revClic=!0,Ai.revolver(),bn(10)}function Xr(){y.rev=Math.round(y.rev),y.revClic=!1,fr()||lm();let n=Pi[Rt()];y.platina+y.micro>n.max&&(y.platina=n.max-y.micro,Ci(`¡Cuidado! Con el ${n.aum}× la platina tuvo que bajar para no chocar.`)),n.aceite&&Ci("El 100× necesita aceite de inmersión (nivel prepa)."),Be()}function fr(){return Math.abs(y.revVis-y.rev)>.001||Math.abs(y.revVel)>.001}function nb(){y.revClic===!1&&lm(),y.revVis=y.rev,y.revVel=0,y.revT=0,y.revInicio=0,Be()}function cm(){fr()||y.arrastrandoRev||(y.rev+=Rt()===2?2:1,Xr())}function qn(n=!y.luz){n!==y.luz&&Ai.interruptor(),y.luz=n,Lo(n),Be()}function hm(n){if(y.modo!=="normal")return;let e=jo[n];e&&(mv(e),B("pista").hidden=!0,lE(n))}function Uo(n=!y.conocer){y.conocer=n,B("b-conocer").setAttribute("aria-pressed",String(n)),B("conocer-banda").hidden=!n,B("pista").hidden=n||lt.activa,n||(yh(!1),B("ficha").hidden=!0,Xo()),Ke&&Eh()}var Wr=Object.keys(jo),rb={micro_revolver:[.35,.3,1],micro_objetivo_4x:[.35,.2,1],micro_objetivo_10x:[.35,.2,1],micro_objetivo_40x:[1,.2,0],micro_objetivo_100x:[-.3,.2,1],micro_platina:[.5,1.1,1],micro_pinza:[.5,1.1,1],micro_laminilla:[.5,1.2,1],micro_carro:[.6,.9,1],micro_carro_perilla_x:[1,.3,.6],micro_carro_perilla_y:[1,.3,.6],micro_condensador:[1,.1,.7],micro_diafragma_palanca:[1,.12,.7],micro_tornillo_macro:[1,.3,.55],micro_tornillo_micro:[1,.3,.55],micro_cremallera:[.45,.2,1],micro_guia_platina:[.45,.2,1],micro_luz_led:[1,.3,.8],micro_interruptor:[1,.45,.6],micro_perilla_luz:[1,.45,.6],micro_brazo:[1,.45,-.25]};function sE(){let n=ut.domElement.getBoundingClientRect(),e=0;for(let r of[B("vistas"),document.querySelector(".barra"),B("mini"),B("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.left<n.right-1&&a.bottom<n.top+n.height*.6&&(e=Math.max(e,a.bottom-n.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),i=t.left>n.left+n.width/2||t.height===0?n.height:Math.min(n.height,t.top-n.top-8);return{r:n,arriba:e>n.height*.6?0:e,abajo:Math.max(i,e+60)}}var Qi=fv({partes:ot,parteDe:xh,parteEn:Go,camara:Ze,lienzo:ut.domElement,escena:B("escena"),zonaLibre:sE,titulo:n=>jo[n][0],activo:()=>y.modo==="normal",cambio:()=>Be()}),oE=Qi.material,lE=Qi.seleccionar,Xo=Qi.quitar,cE=Qi.colocar,Qp=Qi.caja,hE=Qi.rectPantalla,Jt={activo:!1,i:0};function uE(n){let e=Qp(),t=e.getCenter(new w),i=e.getSize(new w).length(),r=new w(...rb[n]||[1,.95,1]).normalize(),a=Math.max(Zv(Math.max(i*.55,.06))*1.4,.24),s=t.clone();return{p:s.clone().addScaledVector(r,a),t:s}}function as(n){Jt.i=zi(n,0,Wr.length-1);let e=Wr[Jt.i];hm(e),B("rec-num").textContent=`${Jt.i+1} de ${Wr.length}`,B("rec-ant").disabled=Jt.i===0,B("rec-sig").disabled=Jt.i===Wr.length-1,ns=!1,qo(uE(e),900)}function dE(n=0){y.modo==="normal"&&(y.conocer||Uo(!0),Jt.activo=!0,B("conocer-banda").hidden=!0,B("recorrido").hidden=!1,B("escena").classList.add("enfoque"),B("ficha-cerrar").setAttribute("aria-label","Salir del recorrido"),as(n))}function yh(n=!0){Jt.activo&&(Jt.activo=!1,B("recorrido").hidden=!0,B("escena").classList.remove("enfoque"),B("ficha-cerrar").setAttribute("aria-label","Cerrar ficha"),B("conocer-banda").hidden=!y.conocer,B("ficha").hidden=!0,Xo(),n&&Yn("completa"))}function pE(){let n=Pi[Rt()];B("estado").textContent=`Objetivo ${n.aum}× · ${y.luz?"luz prendida":"luz apagada"}`;for(let e of["b-luz","o-luz"])B(e).textContent=y.luz?"Apagar luz":"Prender luz",B(e).setAttribute("aria-pressed",String(y.luz));B("ocular-info").textContent=`Objetivo ${n.aum}× · aumento total ${n.aum*10}×`,B("o-revolver").textContent=`Girar revólver (ahora ${n.aum}×)`,B("b-laminilla").textContent=y.laminilla?`Laminilla: ${Et[y.muestra].corto}`:"Sin laminilla",B("o-laminilla-txt").textContent=y.laminilla?Et[y.muestra].corto:"Ninguna",B("o-lam-mano").textContent=y.laminilla?"Quitar la laminilla":"Poner la laminilla";for(let e of["b-laminilla","o-laminilla"])B(e).setAttribute("aria-label",`Cambiar laminilla (ahora: ${Et[y.muestra].nombre})`);BE(),ew(),Th()}var Io=!0,Ri=!0,Uv=0,mE=new URLSearchParams(location.search).get("render3d")==="siempre";function Be(){Io=!0}var fE=[6e-4,2e-4,0,0];function em(){let n=Jn(y.muestra),e=Math.cos(n.giro),t=Math.sin(n.giro),i=-y.carroX*1e6,r=-y.carroY*1e6,a=i*e+r*t,s=-i*t+r*e,o=n.limite||{rx:Bh.rx*.7,ry:Bh.ry*.7},l=Math.hypot(a/o.rx,s/o.ry);l>1&&(a/=l,s/=l,y.carroX=-(a*e-s*t)*1e-6,y.carroY=-(a*t+s*e)*1e-6)}function Mh(){let n=Jn(y.muestra),e=0,t=0;if(n.id==="mejilla"){let i=n.celulas.reduce((r,a)=>Math.hypot(a.wx,a.wy)<Math.hypot(r.wx,r.wy)?a:r);e=i.wx,t=i.wy}y.carroX=e?-e*1e-6:0,y.carroY=t?-t*1e-6:0,Kt=null,Be()}var ih={},um={},tm=null;function gr(n,e=!0){return Et[n]?(e&&(tm=n),ih[n]||(ih[n]=Promise.all([GT(`./laminillas/${n}.js`),kh(n)]).then(([t])=>(um[n]=t.default,$m(n,t.default.planos||[]),Be(),t.default)).catch(t=>(delete ih[n],vs(t,"datos de la laminilla"),null)))):Promise.resolve(null)}function im(n){Et[n]&&(gr(n),y.arrastrandoRev&&(y.arrastrandoRev=!1,Xr()),fr()&&nb(),y.muestra=n,y.laminilla=!0,y.lam=0,y.pinza=0,y.pinzaVuelve=!1,y.pendiente=null,Ai.vidrio(),Jn(n),Mh(),document.querySelectorAll("#cajon [data-muestra]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.muestra===n))),xn(De.v),Be())}function Yr(n=!0){B("cajon").hidden=!n,n&&(Ko().then(lb),kh()),n&&B("cajon").querySelector("[aria-pressed=true]")?.focus()}function gE(){let n=B("cajon-lista");n.innerHTML="";for(let[e,t]of Object.entries(Et)){let i=document.createElement("div"),r=document.createElement("button");if(i.className="laminilla-tarjeta",r.type="button",r.className="laminilla",r.dataset.muestra=e,r.setAttribute("aria-pressed",String(e===y.muestra)),r.innerHTML=`<span class="laminilla-nombre"></span><span class="laminilla-tincion"></span>
      <dl class="laminilla-ve"><div><dt>4×</dt><dd></dd></div><div><dt>10×</dt><dd></dd></div><div><dt>40×</dt><dd></dd></div></dl>`,r.querySelector(".laminilla-nombre").textContent=t.nombre,r.querySelector(".laminilla-tincion").textContent=t.tincion,r.querySelectorAll("dd").forEach((s,o)=>s.textContent=t.ve[o]),t.tejidos){let s=document.createElement("ul");s.className="laminilla-tejidos",s.setAttribute("aria-label",t.tejidosEtiqueta||"Tejidos que se ven");for(let[o,l]of t.tejidos){let c=document.createElement("li"),h=document.createElement("b");h.textContent=o,c.append(h,` ${l}`),s.appendChild(c)}r.appendChild(s)}if(t.credito){let s=document.createElement("span");s.className="laminilla-credito",s.textContent=`Foto: «${t.credito.titulo}», ${t.credito.autor} · ${t.credito.licencia}`,r.appendChild(s)}if(t.fichaFotos){let s=document.createElement("span");s.className="laminilla-credito",s.dataset.creditos=e,r.appendChild(s)}r.addEventListener("click",()=>TE(e));let a=document.createElement("details");a.className="laminilla-guia",a.dataset.guia=e,a.innerHTML='<summary>Guía de la laminilla</summary><div class="guia-tarjetas" aria-live="polite"></div>',a.addEventListener("toggle",()=>{a.open&&gr(e,!1).then(s=>bE(a,s))}),i.append(r,a),n.appendChild(i)}}var vE=[["que","Qué es"],["buscar","Qué buscar"],["truco","Truco"],["error","Error común"]];function bE(n,e){let t=n.querySelector(".guia-tarjetas");if(t.dataset.lista)return;if(!e?.guia){t.textContent="No se pudo cargar la guía.";return}t.dataset.lista="1",t.textContent="";for(let[o,l]of vE){let c=document.createElement("section"),h=document.createElement("h3"),u=document.createElement("p");c.className=`guia-tarjeta g-${o}`,h.textContent=l,u.textContent=e.guia[o],c.append(h,u),t.appendChild(c)}let i=e.guia.reto,r=document.createElement("section");r.className="guia-tarjeta g-reto",r.innerHTML='<h3>Mini reto</h3><p class="reto-pregunta"></p><div class="reto-opciones" role="group"></div><p class="reto-porque" hidden></p>',r.querySelector(".reto-pregunta").textContent=i.pregunta;let a=r.querySelector(".reto-opciones"),s=r.querySelector(".reto-porque");i.opciones.forEach((o,l)=>{let c=document.createElement("button");c.type="button",c.className="reto-op",c.textContent=o,c.addEventListener("click",()=>{a.querySelectorAll("button").forEach((h,u)=>{h.disabled=!0,h.dataset.res=u===i.correcta?"bien":u===l?"mal":""}),s.textContent=(l===i.correcta?"¡Bien! ":"Era otra: ")+i.porque,s.hidden=!1}),a.appendChild(c)}),t.appendChild(r)}var Xn=[{lienzo:B("mini-campo"),velo:B("mini-velo")},{lienzo:B("campo"),velo:B("velo")}];function uh(){let n=Pi[Rt()],e=y.arrastrandoRev?Math.min(1,Math.abs(y.revVis-Math.round(y.revVis))*7):0,t=y.platina+y.micro,i=Math.abs(t),r=y.luz?(.25+1.3*y.intensidad)*(.35+.9*y.diafragma):0,a=.6+.9*(1-y.diafragma),s=.55+.9*y.diafragma,o=Math.min(i/n.tol*s,30)+(n.aceite?5:0);return{o:n,desalineado:e,foco:t,d:i,b:r,c:a,blur:o,dof:s}}function _E(n=1){let e=uh();if(fi.id)return{control:null,texto:`Cambiando la laminilla: ${Et[fi.id].nombre.toLowerCase()}…`};if(!y.laminilla&&y.modo==="ocular")return{control:null,texto:"No hay laminilla en la platina."};if(!y.laminilla)return y.pinza<.5?{control:"pinza",sentido:1,texto:"No hay laminilla en la platina: abre con el dedo la pinza (el brazo curvo sobre la platina) hasta su tope."}:{control:"laminilla",sentido:-1,texto:"Ahora desliza la laminilla por una orilla hasta el centro de la platina."};if(y.pendiente&&y.pendiente!==y.muestra)return y.pinza<.5?{control:"pinza",sentido:1,texto:"Cambia la laminilla: abre con el dedo la pinza (el brazo curvo sobre la platina) hasta su tope."}:{control:"laminilla",sentido:1,texto:"Ahora saca la laminilla tomándola por una orilla."};if(!y.luz)return{control:"interruptor",sentido:0,texto:"Está oscuro: abajo, toca el interruptor rojo de la base para prender la luz."};if(e.desalineado>.3)return{control:null,texto:"El revólver no está en posición: gira con el dedo el disco de los objetivos hasta que encaje."};if(e.b<.3)return{control:"intensidad",sentido:1,texto:"Muy oscuro: gira la perilla de la luz, en la base junto al interruptor, para subirla."};if(e.b>1.55)return{control:"diafragma",sentido:-1,texto:"Demasiada luz, todo blanco: mueve la palanquita del diafragma, bajo la platina, para cerrarlo un poco."};if(e.o.aceite)return{control:null,texto:"El 100× necesita aceite de inmersión (nivel prepa)."};if(e.d>e.o.tol*8&&Rt()<2)return{control:"macro",sentido:e.foco<0?1:-1,texto:e.foco<0?"Borroso: gira el tornillo grande, a un lado del brazo, para subir la platina.":"Borroso: gira el tornillo grande, a un lado del brazo, para bajar la platina."};if(e.blur>.6)return{control:"micro",sentido:e.foco<0?1:-1,texto:"Casi: afina despacio con el tornillo chico, al centro del grande."};if(y.mancha)return{control:null,texto:"Hay una mancha borrosa: es grasa del dedo en la lente. Límpiala con papel para lentes."};if(n===0)return{control:null,texto:"Solo se ve vidrio: arrastra la imagen para mover la laminilla."};if(y.diafragma>.85)return{control:"diafragma",sentido:-1,texto:"Se ve lavado: mueve la palanquita del diafragma, bajo la platina, para cerrarlo un poco y ver los bordes."};let t=Et[y.muestra];return{control:null,texto:`¡Enfocado! ${t.nombre}: ${t.ve[Math.min(Rt(),2)]}`}}var dh=[{titulo:"Prende la luz",texto:"Toca el interruptor rojo, en la base, a la derecha: se prende la luz. Déjala baja.",control:"interruptor",sentido:()=>0,hecho:()=>y.luz},{titulo:"Objetivo 4×",texto:"Gira con el dedo el revólver (el disco que carga los objetivos) hasta que el más corto, el 4×, quede sobre la laminilla y encaje.",control:"revolver",sentido:()=>1,hecho:n=>Rt()===0&&n.desalineado<.05},{titulo:"Sube la platina",texto:"Gira el tornillo grande, abajo a un lado del brazo: la platina sube. Mira de lado y detente cuando el objetivo quede cerca de la laminilla.",control:"macro",sentido:n=>n.foco<0?1:-1,hecho:n=>Rt()===0&&n.d<Pi[0].tol*8},{titulo:"Enfoca",texto:()=>y.modo==="ocular"?"Gira despacio el tornillo chico (el micrométrico, al centro del grande) hasta que las células se vean nítidas.":"Toca el ocular (arriba del tubo) para mirar por él y gira despacio el tornillo chico (el micrométrico, al centro del grande) hasta que las células se vean nítidas.",control:"micro",sentido:n=>n.foco<0?1:-1,hecho:n=>lt.usado.micro&&n.blur<.6},{titulo:"Diafragma",texto:"Mueve la palanquita del diafragma, debajo de la platina, hasta que se vean bien los bordes de las células.",control:"diafragma",sentido:()=>y.diafragma>.5?-1:1,hecho:n=>lt.usado.diafragma&&n.b>.45&&n.b<1.45&&y.diafragma>.2&&y.diafragma<.8},{titulo:"Objetivo 10×",texto:"Gira con el dedo el revólver al objetivo que sigue, el 10×. Son 100 aumentos: objetivo 10× por ocular 10×.",control:"revolver",sentido:()=>1,hecho:n=>Rt()===1&&n.desalineado<.05},{titulo:"Enfoca a 10×",corto:"Afina",texto:"Gira despacio solo el tornillo chico (el micrométrico) hasta que las células se vean nítidas. Con el grande, a 10× chocarías con la laminilla.",control:"micro",sentido:n=>n.foco<0?1:-1,hecho:n=>Rt()===1&&n.desalineado<.05&&n.blur<.6},{titulo:"Baja la platina",corto:"Bajar",texto:"Terminaste de observar: gira el tornillo grande (el macrométrico) hasta que la platina quede hasta abajo.",control:"macro",sentido:()=>-1,hecho:()=>y.platina<=-.008},{titulo:"Regresa a 4×",corto:"4×",texto:"Gira el revólver hasta el objetivo más corto (4×): así el siguiente empieza bien y nada choca.",control:"revolver",sentido:()=>1,hecho:n=>Rt()===0&&n.desalineado<.05},{titulo:"Quita la laminilla",corto:"Quitar",texto:"Abre la pinza (el brazo curvo que detiene la laminilla) hasta su tope y saca la laminilla tomándola por una orilla.",control:()=>y.pinza<.5&&y.laminilla?"pinza":"laminilla",sentido:()=>1,hecho:()=>!y.laminilla},{titulo:"Limpia el ocular",corto:"Limpiar",texto:"Limpia la lente del ocular con papel para lentes (nunca con el dedo ni con la ropa).",control:null,acciones:[["Papel para lentes",()=>EE()],["Con el dedo",()=>wE()]],hecho:()=>!y.polvo&&!y.mancha},{titulo:"Baja la luz",corto:"Luz baja",texto:"Gira la perilla de la luz, junto al interruptor, hasta el mínimo antes de apagar.",control:"intensidad",sentido:()=>-1,hecho:()=>y.intensidad<=.12},{titulo:"Apaga",corto:"Apagar",texto:"Apaga el microscopio: toca el interruptor rojo de la base.",control:"interruptor",sentido:()=>0,hecho:()=>!y.luz}];function nm(){!y.laminilla&&y.lam===1||(y.laminilla=!1,y.lam=1,y.pinza=0,y.pinzaVuelve=!1,dm(),Ai.vidrio(),bn(10),Be())}function rm(){y.laminilla||(y.lam=0,y.pinza=0,y.pinzaVuelve=!1,pm(),Be())}function dm(){y.pendiente&&y.pendiente!==y.muestra&&(y.muestra=y.pendiente,Jn(y.muestra),ab(),xn(De.v)),y.pendiente=null}function pm(){y.laminilla=!0,y.lam=0,Ai.vidrio(),bn(10),Mh(),ss.ocular&&!fi.id&&(ss.ocular=!1,setTimeout(()=>{y.modo==="normal"&&y.laminilla&&ls()},450))}var fi={id:null,t0:0,fase:0,habia:!0,siguiente:null},xE=[300,700,1150,1450],ss={ocular:!1};function ph(n){if(fi.id){fi.fase<2?fi.id=n:fi.siguiente=n;return}Object.assign(fi,{id:n,t0:performance.now(),fase:0,habia:y.laminilla||y.lam<1,siguiente:null}),y.pinzaVuelve=!1,y.pendiente=null,Be()}function yE(n){let e=fi,t=n-e.t0,[i,r,a,s]=xE,o=(l,c)=>{let h=Math.min(1,Math.max(0,(t-l)/(c-l)));return h*h*(3-2*h)};if(y.pinza=t<a?o(0,i):1-o(a,s),y.lam=t<r?e.habia?o(i,r):1:1-o(r,a),e.fase===0&&t>=i&&(e.fase=1,e.habia&&(y.laminilla=!1,Ai.vidrio()),Be()),e.fase===1&&t>=r&&(e.fase=2,y.muestra=e.id,Jn(e.id),ab(),xn(De.v)),e.fase===2&&t>=a&&(e.fase=3,pm(),Be()),t>=s){y.pinza=0,y.lam=0,e.id=null,Ai.pinza(),bn(12);let l=e.siguiente;e.siguiente=null,l&&l!==y.muestra&&ph(l),Be()}hh()}function ME(){y.lam>=.5?(y.lam=1,y.laminilla=!1,dm(),Ai.vidrio()):pm(),Be()}function SE(){y.pinza>.85?(y.pinza=1,bn(8)):y.pinza>0&&(y.pinzaVuelve=!0),Be()}function TE(n){if(Yr(!1),gr(n,!1),fi.id){ph(n);return}if(!(n===y.muestra&&y.laminilla)){if(y.modo==="ocular"&&!lt.activa){ph(n);return}!y.laminilla&&y.lam===1?(y.pendiente=n,dm(),Ci(`Pon la laminilla de ${Et[n].corto.toLowerCase()}: abre la pinza y deslízala por una orilla hasta el centro.`)):(y.pendiente=n,Ci(`Para cambiarla: abre la pinza y saca la laminilla por una orilla; luego pon la de ${Et[n].corto.toLowerCase()}.`)),y.modo==="ocular"?(ss.ocular=!0,Jo().then(()=>Ci("Cambia la laminilla: abre la pinza y sácala por una orilla; luego pon la nueva. Después regresas al ocular."))):Yn("platina"),Be()}}function ab(){document.querySelectorAll("#cajon [data-muestra]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.muestra===y.muestra)))}function EE(){let n=y.polvo||y.mancha;y.polvo=!1,y.mancha=!1,Ci(n?"Lente limpia: el papel para lentes quita el polvo y la grasa sin rayar.":"La lente ya estaba limpia."),Be()}function wE(){y.mancha=!0,window.__sesion?.error("mancha"),Ci("¡Ups! El dedo deja grasa en la lente: todo se ve con una mancha borrosa. Límpiala con papel para lentes."),Be()}var mm=dv({pasos:dh,sesion:{pasos:n=>window.__sesion?.pasos(n)},listo:"Usaste el microscopio como en el laboratorio y lo dejaste limpio y apagado.",alListo:()=>{lt.tListo||(lt.tListo=setTimeout(IE,ib))},alCambiarPaso:n=>{Ht.paso!==n&&(Ht.paso=n,Ht.choques=0,zo("arriba",!1))}}),lt=mm.G,AE=n=>mm.evaluar(n);function RE(n){let e=dh[lt.paso];if(!e)return{control:null,texto:"¡Listo! Usaste el microscopio como en el laboratorio."};let t=y.modo==="ocular";return{control:typeof e.control=="function"?e.control(n):e.control,sentido:e.sentido?.(n)??0,texto:t?`Paso ${lt.paso+1} de ${dh.length} · ${Ro(e,n)}`:Ro(e,n)}}var Ht={paso:-1,choques:0,lado:"arriba",min:!1,auto:!1},CE=()=>innerWidth<600;function zo(n,e){let t=B("pasos");Ht.lado=n,Ht.auto=e,n==="abajo"?t.dataset.lado="abajo":delete t.dataset.lado,t.classList.toggle("minimizada",Ht.min||e)}function sb(n){Ht.min=n,Ht.auto=!1,Ht.choques=0,n?B("pasos").classList.add("minimizada"):zo("arriba",!1),B(n?"pasos-pastilla":"pasos-min").focus({preventScroll:!0}),Be()}function PE(){let n=B("flecha-n");if(!n.hidden)return n.getBoundingClientRect();let e=ci.control&&window.__demo?.pantallaControl(ci.control);return e?{left:e.x-30,right:e.x+30,top:e.y-30,bottom:e.y+30}:null}function LE(){let n=B("pasos");if(!lt.activa||n.hidden||y.modo!=="normal"||!CE()||Ht.min||zt)return;let e=PE();if(!e)return;let t=n.getBoundingClientRect(),i=6,r=e.right>t.left-i&&e.left<t.right+i&&e.bottom>t.top-i&&e.top<t.bottom+i;Ht.choques=r?Ht.choques+1:0,!(Ht.choques<2)&&(Ht.choques=0,!Ht.auto&&(Ht.lado==="arriba"?zo("abajo",!1):zo("arriba",!0),Be()))}function IE(){lt.tListo=null,!(!lt.activa||lt.paso<dh.length)&&(lt.activa=!1,B("pasos").hidden=!0,B("b-guia").setAttribute("aria-pressed","false"),B("pista").hidden=!1,Be())}function Sh(n=!0){clearTimeout(lt.tListo),lt.tListo=null,rs(),mm.reiniciar(n),n&&!y.laminilla&&(y.laminilla=!0,y.lam=0,y.pinza=0,y.pendiente=null,Ai.vidrio()),B("pasos").hidden=!n,B("pasos").classList.remove("desplegada"),B("pasos-barra").setAttribute("aria-expanded","false"),Ht.paso=-1,Ht.min=!1,zo("arriba",!1),B("b-guia").setAttribute("aria-pressed",String(n)),n&&(B("ficha").hidden=!0,B("pista").hidden=!0),Be()}var DE="microscopio-sesion-v1",cs=lv(DE,["choque","mancha","tope"]);window.__sesion=cs;var NE=[["choque","Choques del objetivo con la laminilla"],["mancha","Manchas en la lente (dedo)"],["huella","Huellas en la muestra (laminilla por el centro)"],["tope","Forzar el tornillo en el tope"]];function Yo(n=!0){B("resumen").hidden=!n,n&&(hv(B("resumen-lista"),cv(cs.datos(),NE,ob.length)),B("resumen-ok").focus())}B("resumen-ok").addEventListener("click",()=>Yo(!1));B("resumen-cerrar").addEventListener("click",()=>Yo(!1));B("resumen-nueva").addEventListener("click",()=>{cs.reiniciar(),Yo(!0)});var ob=[["¿Con qué objetivo se empieza siempre a observar?",["40×","4×","100×","10×"],1,"Con el 4× el campo es grande y es fácil encontrar la muestra; luego se sube de aumento."],["Con el objetivo de 40×, ¿qué tornillo usas para enfocar?",["El macrométrico, rápido","Los dos al mismo tiempo","Solo el micrométrico","Ninguno: ya queda enfocado"],2,"Con 40× el objetivo queda a menos de 1 mm de la laminilla: el macro la rompería. Solo el micro, despacio."],["¿Para qué sirve el diafragma?",["Para subir la platina","Para regular la luz y el contraste","Para cambiar el aumento","Para mover la laminilla"],1,"Abierto da más luz (imagen lavada); cerrado da más contraste y más profundidad de foco, pero menos luz."],["Si mueves la laminilla hacia la derecha, ¿hacia dónde se mueve la imagen en el ocular?",["Hacia la izquierda","Hacia la derecha","Hacia arriba","No se mueve"],0,"El microscopio invierte la imagen: todo se mueve al revés."],["¿Qué convierte el giro de los tornillos de enfoque en la subida de la platina?",["El revólver","El condensador","La pinza","La cremallera y el piñón"],3,"El piñón del eje de los tornillos empuja la cremallera de la platina, que sube por su guía."]],Bo=uv({preguntas:ob,sesion:cs,abrirResumen:Yo,vibrar:bn,perfecto:"¡Perfecto! Ahora demuéstralo con el microscopio.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico.",reto:{titulo:"Reto: enfoca la mejilla a 40× sin romper la laminilla en menos de 2 minutos.",texto:"El microscopio empieza apagado, con el 4× y la platina abajo. Prende la luz, enfoca con 4×, sube a 10× y luego a 40×; con 40× usa solo el micrométrico.",boton:"Empezar reto (2 min)",limite:12e4,fueraDeTiempo:"Se acabó el tiempo (2 min). Recuerda: 4× para encontrar, 10× y luego 40× solo con el micrométrico.",bien:"Mejilla enfocada a 40× (400× en total) sin tocar la laminilla: núcleo azul y membrana delgada.",empezar(){lt.activa&&Sh(!1),y.modo==="ocular"&&Jo(!0),Object.assign(y,qv),Lo(!1),im("mejilla"),os.roto=!1},alEmpezar(){Ci("¡Reto! Enfoca la mejilla a 40× en menos de 2 minutos."),Be()}}}),os=Bo.reto,fm=Bo.abrir,OE=Bo.empezarReto;function FE(n,e){if(os.activo){if(os.roto){Bo.terminarReto(!1,"Se rompió la laminilla: con el 40× subiste la platina hasta tocar el objetivo. Usa solo el micrométrico.","rota");return}y.muestra==="mejilla"&&y.laminilla!==!1&&y.luz&&Rt()===2&&n.desalineado<.05&&n.b>.3&&n.blur<.6&&e>0&&Bo.terminarReto(!0)}}B("b-prueba").addEventListener("click",()=>fm(!0));B("prueba-cerrar").addEventListener("click",()=>fm(!1));var De={v:0,foto:!1,boton:B("o-estilo"),anim:0,arrastre:null,movio:!1},gm=()=>!!Et[y.muestra]?.foto,qr=()=>!!Et[y.muestra]?.soloFoto||gm()&&De.foto,UE={id:"vacia",soloFoto:!0,vacia:!0,fondo:["#fbf6e8","#efe6cf"],fondoR:"#fcf6e8",celulas:[],giro:0,foto:{w:1,h:1,um:1}};document.addEventListener("foto-lista",()=>Be());function xn(n,e=!1){!e&&De.anim&&(cancelAnimationFrame(De.anim),De.anim=0),De.v=Math.max(0,Math.min(1,Math.round(n*100)/100));let t=De.v>=.5,i=De.v===0?"Dibujo":De.v===1?"Realista":`${Math.round(De.v*100)} % realista`,r=!!Et[y.muestra]?.soloFoto,a=qr(),s=gm()&&!r;B("o-estilo-txt").textContent=a?"Foto":t?"Realista":"Dibujo",De.boton.setAttribute("aria-pressed",String(t||a)),De.boton.setAttribute("aria-disabled",String(r)),De.boton.setAttribute("aria-label",r?"Imagen: foto real (esta laminilla solo tiene foto)":s?`Imagen: ${a?"foto real":i}. Toca para pasar de dibujo a realista y a la foto real`:`Imagen: ${i}. Toca para cambiar entre dibujo y realista; arrástralo de lado para mezclar`),De.boton.classList.toggle("es-foto",a),De.boton.style.setProperty("--mezcla",De.v),De.v>0&&Et[y.muestra]&&(Ko(),Zr(y.muestra),De.v>=.5&&Zm(y.muestra)),Th(),Be()}function zE(n){let e=De.v,t=performance.now();cancelAnimationFrame(De.anim);let i=r=>{let a=Math.min(1,(r-t)/350);xn(e+(n-e)*(1-(1-a)**2),!0),De.anim=a<1?requestAnimationFrame(i):0};De.anim=requestAnimationFrame(i)}De.boton.addEventListener("pointerdown",n=>{De.arrastre={x:n.clientX,v:De.v,id:n.pointerId},De.movio=!1});De.boton.addEventListener("pointermove",n=>{let e=De.arrastre;if(!(!e||n.pointerId!==e.id)){if(!De.movio&&Math.abs(n.clientX-e.x)>6){De.movio=!0;try{De.boton.setPointerCapture(n.pointerId)}catch{}}De.movio&&(De.foto=!1,xn(e.v+(n.clientX-e.x)/140))}});for(let n of["pointerup","pointercancel"])De.boton.addEventListener(n,()=>{De.arrastre=null});De.boton.addEventListener("click",()=>{if(De.movio){De.movio=!1;return}if(gm()&&!Et[y.muestra].soloFoto){if(De.foto){De.foto=!1,xn(0);return}if(De.v>=.5){De.foto=!0,xn(1);return}}zE(De.v>=.5?0:1)});De.boton.addEventListener("keydown",n=>{let e={ArrowRight:.1,ArrowUp:.1,ArrowLeft:-.1,ArrowDown:-.1}[n.key];e&&(n.preventDefault(),De.foto=!1,xn(De.v+e))});function ko(n){if(!(n&&y.modo!=="ocular")&&!!y.ojo!==n){y.ojo=n,B("ocular").classList.toggle("ojo",n),n&&(B("alternativos").open=!1,B("ojo-salir").focus({preventScroll:!0}));for(let e of Xn)e.clave=null;Ri=!0,Be()}}function BE(){let n=(y.platina+y.micro)*1e3;for(let[t,i]of[["ojo-macro","macro"],["ojo-micro","micro"]]){let r=B(t);r.setAttribute("aria-valuenow",String(Math.round(Math.max(-100,Math.min(100,n*10))))),r.setAttribute("aria-valuetext",`Platina a ${n.toFixed(i==="macro"?1:2)} mm del foco`),r.style.backgroundPositionX=`${((i==="macro"?y.platina/.01:y.micro/2e-4)*240).toFixed(1)}px`}let e=B("ojo-luz");e.setAttribute("aria-valuenow",String(y.luz?Math.round(y.intensidad*100):0)),e.setAttribute("aria-valuetext",y.luz?`Luz prendida al ${Math.round(y.intensidad*100)} %`:"Luz apagada"),e.dataset.prendida=String(y.luz),e.style.setProperty("--luz",y.luz?y.intensidad:0)}function kE(){for(let n of document.querySelectorAll(".ojo-tira")){let e=n.dataset.control,t=null;n.addEventListener("pointerdown",r=>{if(!t){r.preventDefault(),t={id:r.pointerId,x0:r.clientX,x:r.clientX,t:performance.now(),movio:!1},Kt=null,e==="macro"&&(y.macroCrudo=y.platina);try{n.setPointerCapture(r.pointerId)}catch{}}}),n.addEventListener("pointermove",r=>{!t||r.pointerId!==t.id||(!t.movio&&Math.abs(r.clientX-t.x0)>5&&(t.movio=!0),t.movio&&am(e,(r.clientX-t.x)*(e==="micro"?.7:1)),t.x=r.clientX)});let i=r=>{if(!t||r.pointerId!==t.id)return;let a=t;t=null,!a.movio&&e==="intensidad"&&performance.now()-a.t<700&&qn()};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("keydown",r=>{let a={ArrowUp:6,ArrowRight:6,ArrowDown:-6,ArrowLeft:-6}[r.key];a?(r.preventDefault(),e==="macro"&&(y.macroCrudo=y.platina),am(e,a)):e==="intensidad"&&(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),qn())})}B("ojo-salir").addEventListener("click",()=>ko(!1)),addEventListener("keydown",n=>{n.key==="Escape"&&y.ojo&&B("cajon").hidden&&!Ot.abierta&&ko(!1)})}var Ot={lista:{},abierta:!1};function Ko(){return qm().then(n=>(Ot.creditos!==n&&(Ot.lista=n.fotos||{},Ot.creditos=n,cb(),delete B("o-texturas").dataset.muestra,Th(),lb()),n))}function lb(){document.querySelectorAll("[data-creditos]").forEach(n=>{let e=Object.entries(Ot.lista).filter(([t])=>t.startsWith(n.dataset.creditos+"-")).map(([,t])=>`«${t.titulo}», ${t.autor} · ${t.licencia}`);n.textContent=e.length?`${e.length>1?"Fotos reales":"Foto real"}: ${e.join("; ")}`:""})}document.addEventListener("texturas-listas",()=>Be());function vm(){let n=`${y.muestra}-${Pi[Rt()].clave}`;return Object.keys(Ot.lista).filter(e=>e===n||e.startsWith(n+"-")).map(e=>Ot.lista[e])}function bm(){let n=vm();return n[(Ot.i||0)%(n.length||1)]}function Zi(n,e){let t=document.createElement("a");return t.href=e,t.target="_blank",t.rel="noopener",t.textContent=n,t}function cb(){let n=bm(),e=B("o-verfoto");e.hidden!==!n&&(e.hidden=!n),Et[y.muestra]?.fichaFotos&&Th(),n&&Ot.abierta&&Ot.actual!==n&&_m(n),!n&&Ot.abierta&&hs(!1)}var zv=null;function GE(){return zv||(zv=import("./parte-Q7TUSPX3.js").then(({visorMosaico:n})=>n(B("foto-lienzo"),{menos:B("foto-menos"),mas:B("foto-mas"),nivel:B("foto-nivel")})))}function _m(n){let e=Et[y.muestra],t=B("foto-img"),i=B("foto-lienzo"),r=`Foto por microscopio de ${e.nombre.toLowerCase()} (${n.tincion})`;Ot.actual=n,t.hidden=!!n.mosaico,i.hidden=B("foto-zoom").hidden=!n.mosaico,n.mosaico?(t.removeAttribute("src"),i.setAttribute("aria-label",`${r}. Arrastra para recorrerla; con dos dedos, doble toque o el botón + se acerca.`),GE().then(s=>{Ot.actual===n&&s.abrir("fotos/"+n.mosaico)})):t.src="fotos/"+n.archivo,t.alt=r,B("foto-pie").textContent=`${e.nombre} · ${n.aumento_pantalla||n.aumento_original} · ${n.tincion}`,B("foto-nota").hidden=!n.nota_pantalla,B("foto-nota").textContent=n.nota_pantalla||"",B("foto-credito").replaceChildren(`Foto: «${n.titulo}», ${n.autor} · `,Zi(n.licencia,n.licencia_url)," · ",Zi("Wikimedia Commons",n.enlace),n.cambios?`. Cambios: ${n.cambios}.`:"");let a=vm().length;B("foto-otra").hidden=a<2,B("foto-otra").textContent=`Otra foto (${(Ot.i||0)%(a||1)+1}/${a})`,hb(B("foto-texturas"),!0)}function hb(n,e){let t=Et[y.muestra].credito;if(t){n.hidden=!1,n.replaceChildren(e?"Foto real explorable: «":"Foto: ",...e?[Zi(t.titulo,t.enlace),`», ${t.autor}, `]:[Zi(t.autorCorto||t.autor,t.enlace)," ("],Zi(t.licencia,t.licencia_url),e?`. Cambios: ${t.cambios}.`:")");return}if(!e&&Et[y.muestra].fichaFotos){let a=vm(),s=a.length?["Foto real: "]:[];a.forEach((o,l)=>{l&&s.push(" · "),s.push(Zi(o.autor_corto||o.autor,o.enlace)," (",Zi(o.licencia,o.licencia_url),")")}),n.replaceChildren(...s);return}let i=Jm(Ot.creditos||{},y.muestra);if(n.hidden=e&&!i.length,!i.length){n.replaceChildren();return}let r=[e?"Texturas del modo Realista, recortadas de fotos reales y repetidas dentro de las células dibujadas: ":"Texturas: "];i.forEach((a,s)=>{s&&r.push(e?"; ":" · "),e?r.push(`${a.partes.join(", ")}, de «`,Zi(a.titulo,a.enlace),`», ${a.autor}, `,Zi(a.licencia,a.licencia_url)):r.push(Zi(a.autor_corto||a.autor,a.enlace)," (",Zi(a.licencia,a.licencia_url),")")}),e&&r.push(". Cambios: recorte, solo el detalle en gris, orillas fundidas; se giran, escalan y mezclan con el color de cada célula."),n.replaceChildren(...r)}function Th(){let n=B("o-texturas"),e=Et[y.muestra]?.fichaFotos,t=e?`${y.muestra}|${Pi[Rt()].clave}`:y.muestra;n.dataset.muestra!==t&&(hb(n,!1),n.dataset.muestra=t),n.classList.toggle("visible",(De.v>0||qr()||!!Et[y.muestra]?.credito||!!e&&n.childNodes.length>0)&&!n.hidden)}function hs(n=!0){let e=bm();n&&!e||(n&&!Ot.abierta&&(Ot.i=0),Ot.abierta=n,n&&_m(e),B("foto-tarjeta").hidden=!n,n?B("foto-cerrar").focus():B("o-verfoto").hidden||B("o-verfoto").focus())}B("o-verfoto").addEventListener("click",()=>hs(!0));B("foto-cerrar").addEventListener("click",()=>hs(!1));B("foto-otra").addEventListener("click",()=>{Ot.i=(Ot.i||0)+1,_m(bm())});B("foto-tarjeta").addEventListener("click",n=>{n.target===B("foto-tarjeta")&&hs(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&Ot.abierta&&hs(!1)});var Qt={on:!1,mod:null,clave:null};B("o-senalar").addEventListener("click",async()=>{Qt.on=!Qt.on,B("o-senalar").setAttribute("aria-pressed",String(Qt.on)),Qt.on&&!Qt.mod&&(Qt.mod=await import("./parte-F3TAPAS6.js")),gr(y.muestra),Qt.clave=null,Be()});function VE(n){let e=n.getBoundingClientRect(),t=[];for(let s of[".ojo-franja","#ojo-salir","#o-aviso","#pasos"]){let o=document.querySelector(s);if(!o||o.hidden||!o.offsetParent)continue;let l=o.getBoundingClientRect();l.width&&l.right>e.left&&l.left<e.right&&l.bottom>e.top&&l.top<e.bottom&&t.push({x:l.left-e.left,y:l.top-e.top,w:l.width,h:l.height})}let i=innerWidth,r=innerHeight,a=e.width;return e.left<0&&t.push({x:-1,y:-1,w:-e.left+1,h:a+2}),e.right>i&&t.push({x:i-e.left,y:-1,w:e.right-i+1,h:a+2}),e.top<0&&t.push({x:-1,y:-1,w:a+2,h:-e.top+1}),e.bottom>r&&t.push({x:-1,y:r-e.top,w:a+2,h:e.bottom-r+1}),t}function HE(n){let e=B("senales"),t=Qt.on&&!!Qt.mod&&y.modo==="ocular";if(e.hidden===t&&(e.hidden=!t),!t){Qt.clave=null;return}let i=e.clientWidth,r=um[y.muestra],a=y.carroX*1e6,s=y.carroY*1e6,o=qr()?"foto":De.v>=.5?"realista":"dibujo",l=y.laminilla?y.luz?r?null:"Cargando…":"Prende la luz para ver las señales":"No hay laminilla",c={plano:null,items:[]};fi.id||fr()||n.desalineado>0?l="":l===null&&(c=Qt.mod.senalesVisibles({m:Jn(y.muestra),datos:r,aum:n.o.aum,fov:n.o.fov,dx:a,dy:s,D:i,estilo:o,focoT:n.o.aceite?void 0:n.foco/n.o.tol,dof:n.dof,capas:n.o.fov<=1800&&o!=="foto"}),c.plano?c.items.length||(l=`En foco: ${c.plano.nombre.toLowerCase()} · aquí no hay nada que señalar en ${n.o.aum}×`):l=n.o.aum>=40?"Enfoca con el micrométrico para ver las señales":"Enfoca para ver las señales");let h=VE(e),u=JSON.stringify([i,l,c.plano?.id,c.items.map(m=>[m.nombre,Math.round(m.x),Math.round(m.y)]),h.map(m=>[Math.round(m.x),Math.round(m.y),Math.round(m.w)])]);u!==Qt.clave&&(Qt.clave=u,Qt.n=Qt.mod.dibujarSenales(e,{items:l?[]:c.items,plano:c.plano,aviso:l,obstaculos:h}),e.setAttribute("aria-label","Señales: "+(l||[...e.querySelectorAll(".senal")].map(m=>m.textContent).join(", "))))}var ci={control:null};function jE(){let n=uh(),e=0,t=jn.dprCampo(),i=y.luz&&n.desalineado<1;for(let[s,o]of Xn.entries()){if(o.velo.style.opacity=String(y.luz?n.desalineado:1),s===1&&y.modo==="normal")continue;let l=o.lienzo.getBoundingClientRect().width;if(!l)continue;o.campo||(o.campo=new qc(o.lienzo)),s===1&&y.ojo&&o.campo.D||o.campo.tamano(Math.max(48,Math.min(900,Math.round(l*t*(s===0?.5:1)))));let c=Math.max(.1,Math.exp(-n.d/(n.o.tol*14))),h=Jn(y.muestra),u=y.carroX*1e6,m=y.carroY*1e6,d=[o.campo.D,y.muestra,Rt(),u.toFixed(1),m.toFixed(1),c.toFixed(3),n.blur.toFixed(2),n.b.toFixed(3),n.c.toFixed(3),De.v,$r,Qr,ea,qr(),y.polvo,n.foco.toExponential(3),n.dof.toFixed(3),y.laminilla,y.mancha].join("|");if(fr()){o.clave=null,o.campo.tMov=performance.now(),e=o.vistas??e;continue}i&&o.clave!==d?(o.vistas=o.campo.pintar({m:y.laminilla?h:UE,fov:n.o.fov,dx:u,dy:m,sigma:n.blur,lavado:1-c,b:n.b,c:n.c,real:De.v,foto:qr()||!y.laminilla,mancha:y.mancha,polvo:y.polvo,foco:n.o.aceite?void 0:n.foco/n.o.tol,dof:n.dof}),o.clave=d,o.vigia||(o.vigia=Hm({nombre:s===0?"el ocular chico del microscopio":"el campo del microscopio",lienzo:()=>o.lienzo,debeVerse:()=>{let p=uh();return y.luz&&p.desalineado<.05&&!fr()&&p.b>=.5&&o.clave!==null&&o.lienzo.getBoundingClientRect().width>0&&(s===0||y.modo!=="normal")},detalle:()=>`${y.laminilla?y.muestra:"sin laminilla"} ${Rt()}, ${qr()?"foto":`estilo ${De.v}`}, lado ${o.campo.D}${Bm.activo?", seguro":""}`,alFallar:()=>{km();for(let p of Xn)p.campo?.asegurar(),p.clave=null;setTimeout(Be,60)}})),o.vigia()):i||(o.vistas=y.laminilla?Qo(h,n.o.fov,u,m):0,o.clave=null),e=o.vistas}tm&&tm!==y.muestra&&gr(y.muestra),HE(n),cb(),FE(n,e),AE(n),ci=lt.activa&&!ss.ocular?RE(n):_E(e),WE(),B("o-pista-guia").textContent=ci.texto;let r=y.modo==="ocular"&&!y.laminilla&&!fi.id;B("o-poner-lam").hidden===r&&(B("o-poner-lam").hidden=!r,B("ocular-pista").classList.toggle("con-boton",r)),nh.base??(nh.base=B("pista").textContent),B("pista").textContent=(!y.laminilla||y.pendiente)&&!lt.activa?ci.texto:nh.base,B("mini").setAttribute("aria-label","Ocular en vivo: "+ci.texto+" Toca para verlo grande.");for(let[s,o]of Object.entries(ts)){let l=(y.modo==="ocular"||y.modo==="normal"&&(lt.activa||!y.laminilla||y.pendiente))&&s===ci.control;for(let c of o.mallas)c.visible=l}let a=y.modo==="ocular"?ZE[ci.control]:null;for(let[s,o]of Object.entries(Vo))o.classList.toggle("guiado",s===a)}var Yp={pinza:"platina",laminilla:"platina"},Bv="";function WE(){let n=lt.activa&&ci.control||"",e=n?`${y.modo}:${lt.paso}:${Jp[n]||n}`:"";e!==Bv&&(Ke&&y.modo==="ocular"||(Bv=e,n&&y.modo==="normal"&&Yp[n]&&Yp[n]!==Wo?Yn(Yp[n]):n&&y.modo==="ocular"&&Jp[n]&&vh(!1,700)))}var nh={base:null},qE=new Set(["macro","micro","intensidad"]);function XE(){let n=ci,e=y.modo==="ocular"?B("flecha"):B("flecha-n"),t=y.modo==="ocular"?B("flecha-n"):B("flecha");if(t.hidden=!0,!(y.modo==="ocular"||y.modo==="normal"&&(lt.activa||!y.laminilla||y.pendiente))||!n.control||!es.length||B("alternativos")?.open){e.hidden=!0;return}let a=(es.find(h=>h.userData.control===n.control&&h.getWorldPosition(new w).x>=0)||es.find(h=>h.userData.control===n.control)).getWorldPosition(new w).project(Ze),s=ut.domElement.getBoundingClientRect(),o=e.parentElement.getBoundingClientRect(),l=s.left-o.left+(a.x+1)/2*s.width,c=s.top-o.top+(1-a.y)/2*s.height;if(a.z>1||l<0||c<0||l>o.width||c>o.height){e.hidden=!0;return}e.hidden=!1,e.style.left=`${l}px`,e.style.top=`${c}px`,e.dataset.tipo=n.sentido===0?"toque":qE.has(n.control)?n.sentido>0?"arriba":"abajo":n.sentido>0?"derecha":"izquierda"}var mh=new sr,kv=new re,Ke=null,Kt=null,ah=null,fh=()=>y.modo==="normal"||y.modo==="ocular",YE=["platina","macroCrudo","micro","rev","revVis","revVel","carroX","carroY","diafragma","intensidad","pinza","pinzaVuelve","lam","laminilla"];function KE(n){let e=Ke;Ke=null,Kt=null,e.antes&&performance.now()-e.t<400&&Object.assign(y,e.antes),y.arrastrandoRev&&(y.arrastrandoRev=!1,Xr());try{n.releasePointerCapture(e.id)}catch{}rt.enabled=fh(),window.__registro?.push({control:e.control,dosDedos:!0}),Be(),ah.pasarAOrbita({id:e.id,x:e.ux,y:e.uy},e.tipo)}function ub(n){let e=ut.domElement.getBoundingClientRect();kv.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Wn.updateMatrixWorld(),Ze.updateMatrixWorld(),mh.setFromCamera(kv,Ze)}var Gv=Object.fromEntries(Object.entries(Qa).map(([n,e])=>[e.nodo,n]));function xm(n){ub(n);let e=mh.intersectObjects(_h,!1)[0],t=e&&xh(e.object);if(t==="micro_laminilla"&&Lv()){let r=ot.micro_laminilla.worldToLocal(e.point.clone()).x;return Math.abs(r)<WT?"huella":"laminilla"}if(t&&t!=="micro_laminilla"&&Gv[t])return Gv[t];if(t&&t.startsWith("micro_objetivo"))return"revolver";let i=mh.intersectObjects(es,!1).find(r=>r.object.userData.control!=="laminilla"||Lv());return i?i.object.userData.control:null}function Go(n){ub(n);let e=mh.intersectObjects(_h,!1)[0];return e?xh(e.object):null}function JE(){let n=ut.domElement;ah=U0(n),n.addEventListener("pointerdown",t=>{if(ah.reenviando()||y.modo==="viaje"||performance.now()-$v<500)return;if(Ke?.control){KE(n);return}if(Ke||ah.otros(t))return;let i=y.conocer&&y.modo==="normal"?null:xm(t);if(Ke={id:t.pointerId,x:t.clientX,y:t.clientY,ux:t.clientX,uy:t.clientY,t:performance.now(),tu:performance.now(),vx:0,vy:0,control:i,movio:!1,antes:i?z0(y,YE):null,tipo:t.pointerType},i==="macro"&&(y.macroCrudo=y.platina),i==="huella"&&(Ci("Tómala por las orillas para no dejar huellas en la muestra."),window.__sesion?.error("huella")),Kt=null,i&&(rt.enabled=!1),i){zt=null;try{n.setPointerCapture(t.pointerId)}catch{}i==="revolver"&&(y.arrastrandoRev=!0)}},{capture:!0}),n.addEventListener("pointermove",t=>{if(!Ke||t.pointerId!==Ke.id)return;let i=performance.now(),r=Math.max(1,i-Ke.tu),a=t.clientX-Ke.ux,s=t.clientY-Ke.uy;Math.hypot(t.clientX-Ke.x,t.clientY-Ke.y)>8&&(Ke.movio=!0),Ke.control&&Ke.movio&&(sm(Ke.control,a,s),Ke.vx=Ke.vx*.6+a/r*.4,Ke.vy=Ke.vy*.6+s/r*.4),Ke.ux=t.clientX,Ke.uy=t.clientY,Ke.tu=i});let e=t=>{if(!Ke||t.pointerId!==Ke.id)return;let i=Ke;if(Ke=null,rt.enabled=fh(),i.control==="revolver"&&(y.arrastrandoRev=!1,i.movio&&Xr()),i.control==="pinza"&&(i.movio?SE():y.pinza>0&&(y.pinzaVuelve=!0,Be())),i.control==="laminilla"&&i.movio&&y.pinza>=.5&&ME(),window.__registro?.push({control:i.control,ms:Math.round(performance.now()-i.t),desde_ultimo:Math.round(performance.now()-i.tu),v:+Math.hypot(i.vx,i.vy).toFixed(3),movio:i.movio}),i.movio){i.control&&qT.has(i.control)&&performance.now()-i.tu<80&&Math.hypot(i.vx,i.vy)>.05&&(Kt={control:i.control,vx:i.vx*.6,vy:i.vy*.6});return}if(!(performance.now()-i.t>700)){if(y.conocer&&y.modo==="normal"){let r=Go(t);Jt.activo?r&&as(Wr.indexOf(r)):r?hm(r):(B("ficha").hidden=!0,Xo());return}i.control==="interruptor"?qn():i.control==="revolver"?cm():!i.control&&y.modo==="normal"&&Go(t)==="micro_ocular"&&ls()}};n.addEventListener("pointerup",e),n.addEventListener("lostpointercapture",t=>{Ke&&t.pointerId===Ke.id&&setTimeout(()=>{Ke&&Ke.id===t.pointerId&&Eh()},0)}),n.addEventListener("pointercancel",t=>{!Ke||t.pointerId!==Ke.id||(Ke=null,rt.enabled=fh(),y.arrastrandoRev&&(y.arrastrandoRev=!1,Xr()))})}var $E=[{id:"macro",nombre:"Macro",aria:"Tornillo macrométrico (enfoque grueso)",continua:!0},{id:"micro",nombre:"Micro",aria:"Tornillo micrométrico (enfoque fino)",continua:!0},{id:"intensidad",nombre:"Luz",aria:"Luz: toca para prender o apagar; gira para cambiar la intensidad",continua:!1},{id:"diafragma",nombre:"Diafragma",aria:"Diafragma: gira a la derecha para abrir",continua:!1}],ZE={macro:"macro",micro:"micro",intensidad:"intensidad",interruptor:"intensidad",diafragma:"diafragma"},Vo={},db=(n,e)=>n==="diafragma"?{vx:e,vy:0}:{vx:0,vy:-e};function am(n,e){let t=db(n,e);sm(n,t.vx,t.vy)}function QE(){for(let n of $E)Vo[n.id]=gv(B("consola"),n,{activo:()=>y.modo==="ocular",mover:am,empezar(e,t){t==="mano"&&(Kt=null),e==="macro"&&(y.macroCrudo=y.platina)},tocar(e){e==="intensidad"&&qn()},soltar(e,t){Kt={control:e,...db(e,t*.6)}}})}function ew(){let n={macro:y.platina/.01*360,micro:y.micro/2e-4*360,intensidad:-135+270*y.intensidad,diafragma:-135+270*y.diafragma},e={macro:"grueso",micro:"fino",intensidad:y.luz?`${Math.round(y.intensidad*100)} %`:"apagada",diafragma:`${Math.round(y.diafragma*100)} % abierto`},t={macro:`Platina a ${((y.platina+y.micro)*1e3).toFixed(1)} mm del foco`,micro:`Platina a ${((y.platina+y.micro)*1e3).toFixed(2)} mm del foco`,intensidad:y.luz?`Luz prendida al ${Math.round(y.intensidad*100)} %`:"Luz apagada",diafragma:`Diafragma ${Math.round(y.diafragma*100)} % abierto`};for(let[i,r]of Object.entries(Vo))vv(r,n[i],e[i],t[i]);Vo.intensidad.dataset.prendida=String(y.luz)}function tw(){let n=B("campo"),e=null,t=null,i=null,r=null;n.addEventListener("pointerdown",s=>{if(!e){e=[s.clientX,s.clientY],t=s.pointerId,i={x:s.clientX,y:s.clientY,t:s.timeStamp,cx:y.carroX,cy:y.carroY};try{n.setPointerCapture(s.pointerId)}catch{}}}),n.addEventListener("pointermove",s=>{if(!e||s.pointerId!==t)return;let o=Pi[Rt()].fov/n.getBoundingClientRect().width;y.carroX=zi(y.carroX-(s.clientX-e[0])*o*1e-6,-sh,sh),y.carroY=zi(y.carroY-(s.clientY-e[1])*o*1e-6,-oh,oh),em(),e=[s.clientX,s.clientY],Be()});let a=s=>{s.pointerId===t&&(e=null,t=null)};n.addEventListener("pointerup",s=>{if(s.pointerId!==t)return;let o=s.timeStamp;i&&o-i.t<300&&Math.hypot(s.clientX-i.x,s.clientY-i.y)<10?r&&o-r.t<380&&Math.hypot(s.clientX-r.x,s.clientY-r.y)<40?(y.carroX=r.cx,y.carroY=r.cy,r=null,ko(!y.ojo)):r={...i,t:o}:r=null,a(s)}),n.addEventListener("pointercancel",a)}var Vv=B("cortina");function gh(n,e){return new Promise(t=>{let i=performance.now(),r=a=>{let s=Math.min(1,(a-i)/n);e(Wv(s)),s<1?requestAnimationFrame(r):t()};requestAnimationFrame(r)})}function Oo(n){Vv.style.setProperty("--r",`${(1-n)*150}%`),Vv.hidden=n<=0}function pb(n){ut.domElement.parentElement!==n&&n.appendChild(ut.domElement),ut.setPixelRatio(Jv()),Ho()}function Eh(){Ke=null,Kt=null,y.arrastrandoRev&&(y.arrastrandoRev=!1,Xr()),rt&&(rt.enabled=fh())}async function ls(n=!1){if(rs(),y.modo!=="normal"||!ot.micro_ocular)return;if(Ko(),ss.ocular=!1,Eh(),yh(!1),Xo(),rt.enabled=!1,B("ficha").hidden=!0,!n){y.modo="viaje",rt.enabled=!1;let t=new Promise(i=>qo(Qv(),1e3,i));await gh(1e3,i=>Oo(Math.max(0,(i-.45)/.55))),await t}y.modo="ocular",rt.enabled=!1,Mh(),B("escena").hidden=!0,B("ocular").hidden=!1,pb(B("lienzo-o")),vh(),Be();let e=document.querySelector(".campo");if(n){Oo(0),e.style.clipPath="";return}e.style.clipPath="circle(0% at 50% 50%)",Oo(0),await gh(550,t=>e.style.clipPath=`circle(${(t*50).toFixed(2)}% at 50% 50%)`),e.style.clipPath=""}async function Jo(){if(rs(),y.modo!=="ocular")return;ko(!1),Eh(),y.modo="viaje";let n=document.querySelector(".campo");await gh(400,t=>n.style.clipPath=`circle(${((1-t)*50).toFixed(2)}% at 50% 50%)`),Oo(1),B("ocular").hidden=!0,B("escena").hidden=!1,n.style.clipPath="",pb(B("lienzo")),QT(),bh(Qv()),Be();let e=new Promise(t=>qo(Fo(Wo),1e3,t));await gh(600,t=>Oo(1-t)),await e,y.modo="normal",rt.enabled=!0}var Hv=!1;function Ho(){let n=ut.domElement.parentElement||B("lienzo"),e=n.clientWidth,t=n.clientHeight;if(!e||!t)return;ut.setSize(e,t),Ri=!0;let i=mb();ct.a=ct.ta=i?i.a:0,ct.b=ct.tb=i?i.b:t,ct.t=performance.now(),fb()}var ct={a:0,b:0,ta:0,tb:0,t:0};function mb(){let n=ut.domElement.getBoundingClientRect();if(!n.height||!n.width||y.ojo)return null;let e=s=>{if(!s||s.hidden||s.closest("[hidden]"))return null;let o=s.getBoundingClientRect(),l=n.left+n.width*.3,c=n.right-n.width*.3;return o.width&&o.height&&o.right>l&&o.left<c&&o.bottom>n.top&&o.top<n.bottom?o:null},t=0,i=n.height,r=y.modo==="ocular"?[]:[B("vistas"),document.querySelector(".barra"),B("mini"),B("b-sonido"),B("pasos")],a=y.modo==="ocular"?[document.querySelector(".o-barra")]:[document.querySelector(".acciones"),B("pista"),document.querySelector(".zona-conocer"),B("reto-reloj"),B("pasos")];for(let s of r){let o=e(s);o&&o.top-n.top<n.height*.5&&(t=Math.max(t,o.bottom-n.top+6))}for(let s of a){let o=e(s);o&&o.bottom-n.top>n.height*.5&&(i=Math.min(i,o.top-n.top-6))}return i-t<n.height*.3?{a:0,b:n.height}:{a:t,b:i}}function fb(){let n=ut.domElement.clientWidth,e=ut.domElement.clientHeight;if(!(!n||!e)){if(ct.a<=.5&&Math.abs(ct.b-e)<=.5)Ze.clearViewOffset(),Ze.aspect=n/e;else{let t=Math.max(1,ct.b-ct.a);Ze.aspect=n/t,Ze.setViewOffset(n,t,0,-ct.a,n,e)}Ze.updateProjectionMatrix()}}function iw(n,e){if(n-ct.t>150){ct.t=n,LE();let s=mb();s&&(ct.ta=s.a,ct.tb=s.b)}let t=Math.min(1,e/140),i=(s,o)=>Math.abs(s-o)<.5,r=i(ct.a,ct.ta)?ct.ta:ct.a+(ct.ta-ct.a)*t,a=i(ct.b,ct.tb)?ct.tb:ct.b+(ct.tb-ct.b)*t;(r!==ct.a||a!==ct.b)&&(ct.a=r,ct.b=a,fb(),Ri=!0)}var Do=null;function nw(){let n=[Math.floor(y.platina/.01*24),Math.floor(y.micro/2e-4*24)];if(Do){let e=Math.abs(n[0]-Do[0])+Math.abs(n[1]-Do[1]);e&&Ai.trinquete(Math.min(1,e/3))}Do=n}function rw(){Object.assign(y,qv),Lo(!1),Do=null,Kt=null,Ke=null,y.modo==="normal"&&Yn("completa",!0),Be()}function gb(){if(Hv)return;Hv=!0,$v=performance.now(),B("b-sonido").hidden=!1,B("portada").hidden=!0,B("escena").hidden=!1,B("lienzo").appendChild(ut.domElement),Ho();let n=new ResizeObserver(()=>{Ho(),y.modo==="ocular"?vh():y.modo==="normal"&&!ns&&!zt&&bh(Fo(Wo)),Be()});n.observe(B("lienzo")),n.observe(B("lienzo-o")),rt=new Gc(Ze,ut.domElement),Object.assign(rt,{enableDamping:!0,enablePan:!1,minDistance:.12,maxDistance:1.6,maxPolarAngle:1.5,rotateSpeed:.8}),rt.addEventListener("start",()=>{ns=!0}),lh=F0({camara:Ze,controles:rt,lienzo:ut.domElement,mallas:()=>_h,volver:()=>Yn("completa"),lejos:()=>Math.max(...Object.keys(om).map(a=>{let s=Fo(a);return s.p.distanceTo(s.t)})),activo:()=>y.modo==="normal"&&!zt&&!Ke&&!y.ojo,libre:a=>!xm(a)&&!(y.conocer&&Go(a))}),Yn("completa",!0),JE(),tw(),kE();let e=a=>{B("cargando").textContent="No se pudo cargar el microscopio.",vs(a||"no cargó el modelo","modelo 3D")};jv.then(a=>new Uc().setMeshoptDecoder(V0).parse(a,"",s=>{k0(s.scene,jn.p.texturas),Wn.add(s.scene),tE(s.scene),Bp(Wn,jn.p.contornoMin),rw(),B("cargando").hidden=!0,Be(),document.dispatchEvent(new Event("microscopio-listo")),VT({clave:"microscopio-bienvenida-v1",pieza:"un tornillo, el revólver o la laminilla"}),setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>{Ym(),Ko(),Zr(y.muestra),gr(y.muestra)}),1500)},e)).catch(e);let t=performance.now(),i=ut.domElement;i.addEventListener("webglcontextlost",a=>{a.preventDefault(),No=!0,Kp(new Error("contexto WebGL perdido")),setTimeout(()=>{if(No)try{ut.forceContextRestore()}catch(s){Kp(s)}},1200)}),i.addEventListener("webglcontextrestored",()=>{No=!1;for(let a of Xn)a.clave=null;Be()}),ut.setAnimationLoop(a=>{if(!No)try{r(a)}catch(s){Kp(s),Io=!0}});function r(a){let s=Math.min(50,a-t);if(t=a,zt){let c=Math.min(1,(a-zt.t0)/zt.dur),h=Wv(c);Ze.position.lerpVectors(zt.p0,zt.p1,h);let u=new w().lerpVectors(zt.q0,zt.q1,h);if(rt.target.copy(u),Ze.lookAt(u),c>=1){let m=zt.alTerminar;zt=null,rt&&Up(rt),m?.()}}else y.modo==="normal"?(rt.update(),lh?.revisar(a)):y.modo==="ocular"&&rt.update()&&(Ri=!0);if(Kt){sm(Kt.control,Kt.vx*s,Kt.vy*s,!1);let c=Math.exp(-s/90);Kt.vx*=c,Kt.vy*=c,Math.hypot(Kt.vx,Kt.vy)<.01&&(Kt=null)}if(!y.arrastrandoRev&&fr()){y.revT=(y.revT||0)+s;for(let c=0;c<8&&y.revT>=16.7;c++,y.revT-=16.7)y.revVel=(y.revVel+(y.rev-y.revVis)*.11)*.74,y.revVis+=y.revVel;y.revClic===!1&&Math.abs(y.revVis-y.rev)<.04&&lm(),y.revInicio||(y.revInicio=a),(Math.abs(y.revVis-y.rev)<1e-4&&Math.abs(y.revVel)<1e-4||a-y.revInicio>1400)&&nb(),Io=!0}else y.revInicio=0;let o=fr()||y.arrastrandoRev;B("o-revolver").disabled!==o&&(B("o-revolver").disabled=o),Io&&(Io=!1,Ri=!0,nw(),hh(),pE(),jE()),fi.id&&(yE(a),Ri=!0),y.pinzaVuelve&&(y.pinza=Math.max(0,y.pinza-s/160),y.pinza===0&&(y.pinzaVuelve=!1,Ai.pinza(),bn(12)),hh(),Ri=!0),zt&&(Ri=!0),y.modo==="ocular"&&ci.control&&ts[ci.control]&&a-Uv>66&&(Uv=a,ts[ci.control].material.uniforms.uGrosor.value=.0016+.0012*(.5+.5*Math.sin(a/220)),Ri=!0),Qi.actual()&&(oE.uniforms.uGrosor.value=.0012+8e-4*(.5+.5*Math.sin(a/260)));let l=Qi.actual()&&y.modo==="normal"?1:0;Gr.value!==l&&(Ri=!0,Gr.value+=Math.sign(l-Gr.value)*Math.min(Math.abs(l-Gr.value),s/250)),y.ojo||iw(a,s),cE(),XE(),(y.modo!=="ocular"||Ri||mE)&&!y.ojo&&(Ri=!1,$a.value.copy(XT).transformDirection(Ze.matrixWorldInverse),jn.p.lejos!==1/0&&G0(Wn,Ze,jn.p.lejos),ut.render(Wn,Ze),jn.cuadro(a),vb(a))}}var No=!1,vb=Wm({nombre:"la vista 3D del microscopio",lienzo:()=>ut.domElement,debeVerse:()=>B("cargando").hidden&&!No});function Kp(n){if(String(n&&n.message||n)==="contexto WebGL perdido"){(window.__errores||(window.__errores=[])).push("contexto WebGL perdido");return}vs(n,"microscopio")}B("empezar").addEventListener("click",gb);addEventListener("pageshow",n=>{n.persisted&&location.reload()});QE();B("b-conocer").addEventListener("click",()=>Uo());B("b-usar").addEventListener("click",()=>Uo(!1));B("ficha-cerrar").addEventListener("click",()=>{Jt.activo?yh():(B("ficha").hidden=!0,Xo())});B("b-recorrido").addEventListener("click",()=>dE(0));B("rec-ant").addEventListener("click",()=>as(Jt.i-1));B("rec-sig").addEventListener("click",()=>as(Jt.i+1));addEventListener("keydown",n=>{!Jt.activo||y.modo!=="normal"||!B("cajon").hidden||(n.key==="ArrowRight"?(n.preventDefault(),as(Jt.i+1)):n.key==="ArrowLeft"?(n.preventDefault(),as(Jt.i-1)):n.key==="Escape"&&(n.preventDefault(),yh()))});for(let n of["b-luz","o-luz"])B(n).addEventListener("click",()=>qn());B("o-revolver").addEventListener("click",cm);B("o-lam-mano").addEventListener("click",()=>y.laminilla?nm():rm());B("o-poner-lam").addEventListener("click",()=>{if(!(y.modo!=="ocular"||y.laminilla||fi.id)){if(lt.activa){ss.ocular=!0,Jo().then(()=>Ci("Pon la laminilla: abre la pinza y deslízala por una orilla hasta el centro. Después regresas al ocular."));return}ph(y.pendiente||y.muestra)}});B("b-ocular").addEventListener("click",()=>ls());B("b-guia").addEventListener("click",()=>Sh(!lt.activa));B("pasos-barra").addEventListener("click",()=>{let n=!B("pasos").classList.contains("desplegada");B("pasos").classList.toggle("desplegada",n),B("pasos-barra").setAttribute("aria-expanded",String(n)),Be()});B("pasos-min").addEventListener("click",()=>sb(!0));B("pasos-pastilla").addEventListener("click",()=>sb(!1));gE();for(let n of["o-centrar","cajon-centrar"])B(n).addEventListener("click",()=>{Mh(),n==="cajon-centrar"&&Yr(!1)});for(let n of["b-laminilla","o-laminilla"])B(n).addEventListener("click",()=>Yr(!0));B("cajon-cerrar").addEventListener("click",()=>Yr(!1));addEventListener("keydown",n=>{n.key==="Escape"&&!B("cajon").hidden&&Yr(!1)});B("pasos-cerrar").addEventListener("click",()=>Sh(!1));B("aviso-cerrar").addEventListener("click",rs);B("mini").addEventListener("click",()=>ls());B("o-volver").addEventListener("click",()=>Jo());B("o-vertodo").addEventListener("click",()=>{y.modo==="ocular"&&vh(!0)});document.querySelectorAll("#vistas button").forEach(n=>n.addEventListener("click",()=>Yn(n.dataset.vista)));B("b-sonido").addEventListener("click",()=>{let n=wv();B("b-sonido").dataset.activo=String(n),B("b-sonido").setAttribute("aria-label",n?"Silenciar":"Activar sonido"),Lo(y.luz)});var _n=new URLSearchParams(location.search).get("captura");if(_n){window.__registro=[],window.__demo={sonda3d:()=>(ut.render(Wn,Ze),vb(performance.now(),!0).ultima),campoDebe:(e=1)=>!!Xn[e].vigia?.debe(),muestras:()=>Et,E:y,cambio:Be,ponerEstilo:xn,estilo:()=>De.v,vistaEstilo:()=>qr()?"foto":De.v>=.5?"realista":"dibujo",abrirFoto:hs,ponerOjo:ko,ojo:()=>!!y.ojo,baldosas:()=>Xn.map(e=>(e.campo?.dibujadas??0)-(e.campo?.precargadas??0)),precargadas:()=>Xn.map(e=>e.campo?.precargadas??0),pendientes:()=>Xn.reduce((e,t)=>e+(t.campo?.pendientes()??0),0),pantallaControl(e,t=0){let i=es.filter(s=>s.userData.control===e)[t];if(!i)return null;Wn.updateMatrixWorld(),Ze.updateMatrixWorld();let r=i.getWorldPosition(new w).project(Ze),a=ut.domElement.getBoundingClientRect();return{x:a.left+(r.x+1)/2*a.width,y:a.top+(1-r.y)/2*a.height}},controlEn:(e,t)=>xm({clientX:e,clientY:t}),camara:()=>Ze.position.toArray().map(e=>+e.toFixed(4)),cam:()=>Ze.position.toArray().map(e=>+e.toFixed(5)),camaraKit:()=>lh,ponerCam(e,t){Ze.position.set(...e),t&&rt.target.set(...t),rt.update(),ns=!0,Be()},objetivo:()=>rt.target.toArray(),viajando:()=>!!zt,vista:()=>Wo,guia:()=>ci.control,paso:()=>lt.paso,abrirGuia:Sh,modo:()=>y.modo,irA:Yn,abrirOcular:ls,cerrarOcular:Jo,ponerMuestra:im,abrirCajon:Yr,modoConocer:Uo,abrirPrueba:fm,empezarReto:OE,reto:()=>({...os}),abrirResumen:Yo,aviso:Ci,vectorMano:Kv,cambiando:()=>!!fi.id,cargarLaminilla:gr,laminilla:(e=y.muestra)=>um[e]||null,senales:()=>({on:Qt.on,n:Qt.n??0,textos:[...B("senales").querySelectorAll(".senal")].map(e=>e.textContent),plano:B("senales").querySelector(".senales-plano")?.textContent||null}),estadoFoco:()=>{let e=uh();return{focoT:e.foco/e.o.tol,tol:e.o.tol,dof:e.dof}},irPaso(e){lt.paso=e,lt.marcados=e,Be()},tarjeta:()=>({...Ht,mini:B("pasos").classList.contains("minimizada")}),cambioRapido:()=>{nm(),rm()},quitarLaminilla:nm,ponerLaminilla:rm,sesion:()=>JSON.parse(JSON.stringify(cs.datos())),perilla(e){let t=Vo[e].querySelector("svg").getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2,r:t.width/2}},orbitado:()=>ns,DIR_PARTE:rb,recorrido:()=>({activo:Jt.activo,i:Jt.i,parte:Wr[Jt.i],total:Wr.length}),seleccion:()=>Qi.actual()?.nombre||null,rectSeleccion(){if(!Qi.actual())return null;Ze.updateMatrixWorld();let e=ut.domElement.getBoundingClientRect(),t=hE(Qp(),e);return{x0:t.x0+e.left,x1:t.x1+e.left,y0:t.y0+e.top,y1:t.y1+e.top}},centroSeleccion(){if(!Qi.actual())return null;Ze.updateMatrixWorld();let e=Qp().getCenter(new w).project(Ze),t=ut.domElement.getBoundingClientRect();return{x:t.left+(e.x+1)/2*t.width,y:t.top+(1-e.y)/2*t.height}},parteEn:(e,t)=>Go({clientX:e,clientY:t}),poseCompleta:()=>Fo("completa").p.toArray().map(e=>+e.toFixed(4))};let n=new URLSearchParams(location.search);document.addEventListener("microscopio-listo",async()=>{n.get("m")&&im(n.get("m")),n.get("planos")!=="no"&&await gr(y.muestra),await Ko(),await Zr(y.muestra),n.get("estilo")==="realista"&&xn(1),n.get("cajon")&&Yr(!0),_n==="ficha"&&(qn(!0),Uo(!0),hm("micro_revolver")),_n.startsWith("ocular")&&(qn(!0),y.intensidad=.5,n.get("k")!==null?(y.rev=+n.get("k"),Xr()):cm(),y.revVis=y.rev,y.platina=_n==="ocular"?0:_n==="ocular-borroso"?-6e-4:-.01,_n==="ocular-apagado"&&(y.luz=!1),ls(!0)),_n==="enfocado"&&(qn(!0),y.intensidad=.5,y.platina=0,Be()),om[_n]&&(qn(!0),y.intensidad=.5,y.platina=0,Yn(_n,!0),Be())}),_n!=="frio"&&gb()}
